import { pickEmoji } from "./emojis";
import { HTML } from "./frontend";

export interface Env {
  DB: D1Database;
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

function err(message: string, status = 400): Response {
  return json({ error: message }, status);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const method = request.method;

    // ── GET / ──────────────────────────────────────────────────────
    if (method === "GET" && (url.pathname === "/" || url.pathname === "")) {
      return new Response(HTML, {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    // CORS preflight
    if (method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS });
    }

    // ── GET /stadium/scoreboard ─────────────────────────────────────
    // 全体の得票数 + 各陣営の絵文字一覧
    if (method === "GET" && url.pathname === "/stadium/scoreboard") {
      const [counts, emojis] = await Promise.all([
        env.DB.prepare(
          "SELECT choice, COUNT(*) as count FROM votes GROUP BY choice"
        ).all<{ choice: string; count: number }>(),

        env.DB.prepare(
          "SELECT choice, emoji FROM votes ORDER BY updated_at DESC"
        ).all<{ choice: string; emoji: string }>(),
      ]);

      const score = { japan: 0, brazil: 0 };
      for (const row of counts.results) {
        if (row.choice === "japan") score.japan = row.count;
        if (row.choice === "brazil") score.brazil = row.count;
      }

      const supporters = { japan: [] as string[], brazil: [] as string[] };
      for (const row of emojis.results) {
        if (row.choice === "japan") supporters.japan.push(row.emoji);
        if (row.choice === "brazil") supporters.brazil.push(row.emoji);
      }

      return json({ score, supporters });
    }

    // ── POST /stadium/kickoff ───────────────────────────────────────
    // 初回投票（絵文字払い出し）
    if (method === "POST" && url.pathname === "/stadium/kickoff") {
      const body = await request.json<{ voterId: string; choice: string }>();
      const { voterId, choice } = body ?? {};

      if (!voterId || typeof voterId !== "string") {
        return err("voterId が必要です");
      }
      if (choice !== "japan" && choice !== "brazil") {
        return err("choice は 'japan' または 'brazil' のみ有効です");
      }

      // 既存チェック
      const existing = await env.DB.prepare(
        "SELECT emoji FROM votes WHERE id = ?"
      )
        .bind(voterId)
        .first<{ emoji: string }>();

      if (existing) {
        return err("すでに投票済みです。選び直す場合は /stadium/switch を使用してください", 409);
      }

      const emoji = pickEmoji();

      await env.DB.prepare(
        "INSERT INTO votes (id, choice, emoji, created_at, updated_at) VALUES (?, ?, ?, unixepoch(), unixepoch())"
      )
        .bind(voterId, choice, emoji)
        .run();

      return json({ emoji, choice, message: "⚽ キックオフ！投票受付完了！" }, 201);
    }

    // ── POST /stadium/switch ────────────────────────────────────────
    // 選び直し（絵文字はそのまま）
    if (method === "POST" && url.pathname === "/stadium/switch") {
      const body = await request.json<{ voterId: string; choice: string }>();
      const { voterId, choice } = body ?? {};

      if (!voterId || typeof voterId !== "string") {
        return err("voterId が必要です");
      }
      if (choice !== "japan" && choice !== "brazil") {
        return err("choice は 'japan' または 'brazil' のみ有効です");
      }

      const existing = await env.DB.prepare(
        "SELECT choice, emoji FROM votes WHERE id = ?"
      )
        .bind(voterId)
        .first<{ choice: string; emoji: string }>();

      if (!existing) {
        return err("まだ投票していません。まず /stadium/kickoff で投票してください", 404);
      }

      if (existing.choice === choice) {
        return err(`すでに ${choice} を選択中です`);
      }

      await env.DB.prepare(
        "UPDATE votes SET choice = ?, updated_at = unixepoch() WHERE id = ?"
      )
        .bind(choice, voterId)
        .run();

      return json({
        emoji: existing.emoji,
        choice,
        message: "🔄 陣営変更！フォーメーション切替完了！",
      });
    }

    // ── GET /stadium/myticket?voterId=xxx ──────────────────────────
    // 自分の投票状況確認
    if (method === "GET" && url.pathname === "/stadium/myticket") {
      const voterId = url.searchParams.get("voterId");
      if (!voterId) return err("voterId が必要です");

      const row = await env.DB.prepare(
        "SELECT choice, emoji, created_at, updated_at FROM votes WHERE id = ?"
      )
        .bind(voterId)
        .first<{ choice: string; emoji: string; created_at: number; updated_at: number }>();

      if (!row) {
        return json({ voted: false });
      }

      return json({ voted: true, ...row });
    }

    return err("エンドポイントが見つかりません", 404);
  },
};

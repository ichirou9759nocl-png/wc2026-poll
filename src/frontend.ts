export const HTML = `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>⚽ WC2026 投票 | 日本 vs ブラジル</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Segoe UI', 'Helvetica Neue', sans-serif;
      background: #0a0e1a;
      color: #fff;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* ── ヘッダー ── */
    header {
      text-align: center;
      padding: 28px 16px 16px;
      position: relative;
    }
    header .badge {
      display: inline-block;
      background: linear-gradient(135deg, #f5a623, #e8481e);
      color: #fff;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
      padding: 4px 12px;
      border-radius: 20px;
      margin-bottom: 8px;
    }
    header h1 {
      font-size: clamp(20px, 5vw, 32px);
      font-weight: 900;
      letter-spacing: 1px;
      line-height: 1.2;
    }
    header .sub {
      margin-top: 6px;
      font-size: 13px;
      color: #aab;
    }
    .trophy { font-size: 36px; display: block; margin-bottom: 4px; }

    /* ── 質問エリア ── */
    .question {
      text-align: center;
      margin: 24px 16px 0;
      font-size: clamp(14px, 3.5vw, 18px);
      font-weight: 600;
      color: #e0e4f0;
      line-height: 1.5;
    }

    /* ── メインコンテンツ ── */
    main {
      max-width: 960px;
      margin: 0 auto;
      padding: 20px 12px 40px;
    }

    /* ── スコアボード ── */
    .scoreboard {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      margin-bottom: 20px;
    }
    .score-num {
      font-size: clamp(36px, 10vw, 72px);
      font-weight: 900;
      line-height: 1;
      min-width: 80px;
      text-align: center;
    }
    .score-jp  { color: #e8002d; text-shadow: 0 0 20px rgba(232,0,45,0.5); }
    .score-br  { color: #009c3b; text-shadow: 0 0 20px rgba(0,156,59,0.5); }
    .score-vs  {
      font-size: clamp(18px, 4vw, 28px);
      font-weight: 700;
      color: #667;
    }

    /* ── 陣営パネル ── */
    .field {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .panel {
      border-radius: 16px;
      padding: 20px 16px;
      position: relative;
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
      min-height: 320px;
      display: flex;
      flex-direction: column;
    }
    .panel::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 16px;
      border: 2px solid transparent;
      transition: border-color 0.3s;
    }
    .panel.active::before { border-color: #fff6; }

    .panel-jp {
      background: linear-gradient(160deg, #1a0510 0%, #3d0015 40%, #1a0510 100%);
    }
    .panel-br {
      background: linear-gradient(160deg, #021a08 0%, #004d1a 40%, #021a08 100%);
    }

    /* フラッグ装飾 */
    .panel-flag {
      font-size: clamp(32px, 8vw, 52px);
      text-align: center;
      line-height: 1;
      margin-bottom: 4px;
    }
    .panel-name {
      text-align: center;
      font-size: clamp(14px, 3.5vw, 20px);
      font-weight: 800;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 14px;
    }
    .panel-jp .panel-name { color: #ff4d6d; }
    .panel-br .panel-name { color: #00e676; }
    .panel-nickname {
      text-align: center;
      font-size: clamp(10px, 2.5vw, 13px);
      font-weight: 700;
      letter-spacing: 3px;
      opacity: 0.5;
      margin-top: -10px;
      margin-bottom: 14px;
    }

    /* 投票ボタン */
    .vote-btn {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 10px;
      font-size: clamp(13px, 3vw, 16px);
      font-weight: 800;
      cursor: pointer;
      transition: all 0.15s;
      letter-spacing: 0.5px;
      margin-bottom: 14px;
    }
    .vote-btn:active { transform: scale(0.97); }
    .panel-jp .vote-btn {
      background: linear-gradient(135deg, #e8002d, #ff6b6b);
      color: #fff;
    }
    .panel-jp .vote-btn:hover { background: linear-gradient(135deg, #ff1a45, #ff8080); }
    .panel-br .vote-btn {
      background: linear-gradient(135deg, #009c3b, #00e676);
      color: #fff;
    }
    .panel-br .vote-btn:hover { background: linear-gradient(135deg, #00b844, #33ffaa); }

    .vote-btn:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .vote-btn.selected {
      background: linear-gradient(135deg, #f5a623, #f5d020) !important;
      color: #1a0a00 !important;
      animation: pulse 1.5s ease-in-out infinite;
    }
    @keyframes pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(245,166,35,0.6); }
      50%       { box-shadow: 0 0 0 8px rgba(245,166,35,0); }
    }

    /* 絵文字ウォール */
    .emoji-wall {
      flex: 1;
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      align-content: flex-start;
      min-height: 80px;
      padding: 8px;
      background: rgba(0,0,0,0.2);
      border-radius: 10px;
    }
    .emoji-wall span {
      font-size: clamp(18px, 4vw, 26px);
      line-height: 1;
      transition: transform 0.2s;
      display: inline-block;
    }
    .emoji-wall span:hover { transform: scale(1.3); }
    .emoji-wall span.me {
      animation: bounce 0.5s ease;
      filter: drop-shadow(0 0 6px gold);
    }
    @keyframes bounce {
      0%,100% { transform: scale(1); }
      40%      { transform: scale(1.5); }
      70%      { transform: scale(0.9); }
    }

    /* ── マイステータス ── */
    .my-status {
      text-align: center;
      margin-top: 24px;
      padding: 16px;
      background: rgba(255,255,255,0.05);
      border-radius: 12px;
      font-size: 15px;
    }
    .my-status .my-emoji {
      font-size: 40px;
      display: block;
      margin-bottom: 6px;
    }
    .my-status strong { color: #f5a623; }

    /* ── リアルタイム更新インジケーター ── */
    .update-bar {
      text-align: center;
      font-size: 11px;
      color: #556;
      padding: 8px;
      letter-spacing: 0.5px;
    }
    .dot {
      display: inline-block;
      width: 6px;
      height: 6px;
      background: #00e676;
      border-radius: 50%;
      margin-right: 4px;
      animation: blink 2s ease-in-out infinite;
    }
    @keyframes blink {
      0%,100% { opacity: 1; } 50% { opacity: 0.2; }
    }

    /* ── トースト ── */
    #toast {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%) translateY(80px);
      background: #1e2240;
      border: 1px solid #3a4060;
      color: #fff;
      padding: 12px 24px;
      border-radius: 40px;
      font-size: 14px;
      font-weight: 600;
      transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
      z-index: 100;
      white-space: nowrap;
    }
    #toast.show { transform: translateX(-50%) translateY(0); }

    /* ── レスポンシブ ── */
    @media (max-width: 480px) {
      .field { grid-template-columns: 1fr; }
      .panel { min-height: 220px; }
    }
  </style>
</head>
<body>

<header>
  <span class="trophy">🏆</span>
  <div class="badge">FIFA World Cup 2026</div>
  <h1>⚽ どっちが勝つ？</h1>
  <p class="sub">あなたの予想を絵文字で表明しよう</p>
</header>

<p class="question">「日本代表 🇯🇵 と ブラジル代表 🇧🇷<br>どちらが勝つと思いますか？」</p>

<main>
  <!-- スコアボード -->
  <div class="scoreboard">
    <div class="score-num score-jp" id="score-jp">-</div>
    <div class="score-vs">VS</div>
    <div class="score-num score-br" id="score-br">-</div>
  </div>

  <!-- 陣営パネル -->
  <div class="field">
    <!-- 日本 -->
    <div class="panel panel-jp" id="panel-jp">
      <div class="panel-flag">🇯🇵</div>
      <div class="panel-name">日本</div>
      <div class="panel-nickname">SAMURAI BLUE</div>
      <button class="vote-btn" id="btn-jp" onclick="vote('japan')">
        🗳️ 日本を応援する
      </button>
      <div class="emoji-wall" id="wall-jp"></div>
    </div>

    <!-- ブラジル -->
    <div class="panel panel-br" id="panel-br">
      <div class="panel-flag">🇧🇷</div>
      <div class="panel-name">ブラジル</div>
      <div class="panel-nickname">SELEÇÃO</div>
      <button class="vote-btn" id="btn-br" onclick="vote('brazil')">
        🗳️ ブラジルを応援する
      </button>
      <div class="emoji-wall" id="wall-br"></div>
    </div>
  </div>

  <!-- マイステータス -->
  <div class="my-status" id="my-status" style="display:none">
    <span class="my-emoji" id="my-emoji"></span>
    <div>あなたは <strong id="my-choice-label"></strong> を応援中！</div>
    <div style="margin-top:4px;color:#889;font-size:12px">
      もう一方のボタンで陣営を変更できます
    </div>
  </div>

  <div class="update-bar">
    <span class="dot"></span>LIVE · 5秒ごとに自動更新
  </div>
</main>

<div id="toast"></div>

<script>
  // ── 状態管理 ──────────────────────────────
  let voterId = localStorage.getItem('wc2026_voter_id');
  if (!voterId) {
    voterId = crypto.randomUUID();
    localStorage.setItem('wc2026_voter_id', voterId);
  }

  let myEmoji   = localStorage.getItem('wc2026_emoji') || null;
  let myChoice  = localStorage.getItem('wc2026_choice') || null;

  // ── トースト ──────────────────────────────
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 2800);
  }

  // ── UI 更新 ───────────────────────────────
  function renderStatus() {
    const statusEl = document.getElementById('my-status');
    if (!myEmoji) { statusEl.style.display = 'none'; return; }

    statusEl.style.display = 'block';
    document.getElementById('my-emoji').textContent = myEmoji;
    document.getElementById('my-choice-label').textContent =
      myChoice === 'japan' ? '日本 🇯🇵' : 'ブラジル 🇧🇷';

    const btnJp = document.getElementById('btn-jp');
    const btnBr = document.getElementById('btn-br');
    const panelJp = document.getElementById('panel-jp');
    const panelBr = document.getElementById('panel-br');

    btnJp.classList.toggle('selected', myChoice === 'japan');
    btnBr.classList.toggle('selected', myChoice === 'brazil');
    panelJp.classList.toggle('active', myChoice === 'japan');
    panelBr.classList.toggle('active', myChoice === 'brazil');

    btnJp.textContent = myChoice === 'japan' ? '✅ 日本を応援中！' : '🔄 日本に変更する';
    btnBr.textContent = myChoice === 'brazil' ? '✅ ブラジルを応援中！' : '🔄 ブラジルに変更する';
  }

  function renderScoreboard(data) {
    document.getElementById('score-jp').textContent = data.score.japan;
    document.getElementById('score-br').textContent = data.score.brazil;

    renderWall('wall-jp', data.supporters.japan);
    renderWall('wall-br', data.supporters.brazil);
  }

  function renderWall(wallId, emojis) {
    const wall = document.getElementById(wallId);
    wall.innerHTML = emojis.map(e => {
      const isMe = (e === myEmoji);
      return \`<span class="\${isMe ? 'me' : ''}" title="\${isMe ? 'あなた！' : ''}">\${e}</span>\`;
    }).join('');
  }

  // ── API 呼び出し ──────────────────────────
  async function fetchScoreboard() {
    try {
      const res = await fetch('/stadium/scoreboard');
      if (!res.ok) return;
      const data = await res.json();
      renderScoreboard(data);
    } catch (_) {}
  }

  async function vote(choice) {
    const btnJp = document.getElementById('btn-jp');
    const btnBr = document.getElementById('btn-br');
    btnJp.disabled = true;
    btnBr.disabled = true;

    try {
      const endpoint = myChoice ? '/stadium/switch' : '/stadium/kickoff';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ voterId, choice }),
      });
      const data = await res.json();

      if (!res.ok) {
        toast('⚠️ ' + (data.error || 'エラーが発生しました'));
        return;
      }

      myEmoji  = data.emoji;
      myChoice = choice;
      localStorage.setItem('wc2026_emoji',  myEmoji);
      localStorage.setItem('wc2026_choice', myChoice);

      toast(data.message + '  あなたの絵文字: ' + myEmoji);
      renderStatus();
      await fetchScoreboard();
    } catch (_) {
      toast('⚠️ 通信エラーが発生しました');
    } finally {
      btnJp.disabled = false;
      btnBr.disabled = false;
    }
  }

  // ── 初期化 ────────────────────────────────
  async function init() {
    // 既投票チェック
    if (voterId) {
      try {
        const res = await fetch('/stadium/myticket?voterId=' + encodeURIComponent(voterId));
        if (res.ok) {
          const data = await res.json();
          if (data.voted) {
            myEmoji  = data.emoji;
            myChoice = data.choice;
            localStorage.setItem('wc2026_emoji',  myEmoji);
            localStorage.setItem('wc2026_choice', myChoice);
          }
        }
      } catch (_) {}
    }

    renderStatus();
    await fetchScoreboard();

    // 5秒ごとに自動更新
    setInterval(fetchScoreboard, 5000);
  }

  init();
</script>
</body>
</html>
`;

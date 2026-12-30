/* Boba Mind - 2026 跨年限定《2026 年度人生檢討報告》30 題大題庫、16 種稱號（含 SSR）與手繪 SVG */
window.BobaReview2026Data = (function () {
  const INK = "#433229";

  function wrapSvg(inner) {
    return `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;
  }

  const svgs = {
    hero: wrapSvg(`
      <ellipse cx="80" cy="136" rx="52" ry="9" fill="#E9D8C8"/>
      <rect x="34" y="34" width="92" height="90" rx="14" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <path d="M34 56 H126" stroke="${INK}" stroke-width="2.3"/>
      <rect x="34" y="34" width="92" height="22" rx="10" fill="#F2D7D5" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="54" cy="34" r="5" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <circle cx="106" cy="34" r="5" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <path d="M52 74 H88 M52 86 H82" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <!-- 撕開的日曆捲角與星星 -->
      <path d="M92 124 L126 94 L126 112 C126 119 120 124 114 124 Z" fill="#F5EDE2" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <circle cx="103" cy="80" r="14" fill="#F9EAE0" stroke="#B85C60" stroke-width="2" stroke-dasharray="3 2"/>
      <path d="M97 80 L101 84 L110 75" stroke="#B85C60" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M126 26 L128 32 L134 34 L128 36 L126 42 L124 36 L118 34 L124 32 Z" fill="#F2CB77" stroke="${INK}" stroke-width="1.4"/>
    `),
    "mvp-sloth": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="8" fill="#E8DFD2"/>
      <rect x="28" y="88" width="104" height="32" rx="14" fill="#EFE3D3" stroke="${INK}" stroke-width="2.4"/>
      <path d="M44 88 C44 64 62 56 80 56 C98 56 116 64 116 88 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <path d="M58 58 L64 42 L74 52 L80 38 L86 52 L96 42 L102 58 Z" fill="#F2CB77" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M62 76 Q66 72 70 76 M90 76 Q94 72 98 76" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M74 84 Q80 88 86 84" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M114 52 H124 L115 62 H125" stroke="#9D887C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    `),
    "night-poet": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#DFE3EC"/>
      <circle cx="80" cy="78" r="38" fill="#E6E1F0" stroke="${INK}" stroke-width="2.4"/>
      <path d="M74 48 C62 56 62 86 78 96 C92 104 102 98 106 90 C92 94 78 82 78 66 C78 58 80 52 84 48 Z" fill="#F5D78D" stroke="${INK}" stroke-width="2"/>
      <rect x="42" y="96" width="52" height="26" rx="8" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2"/>
      <path d="M50 105 H86 M50 113 H76" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M114 44 L116 50 L122 52 L116 54 L114 60 L112 54 L106 52 L112 50 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="1.5"/>
    `),
    "delivery-vip": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="8" fill="#F1DFD6"/>
      <path d="M56 54 H104 L98 122 C97 127 93 130 87 130 H73 C67 130 63 127 62 122 Z" fill="#F5EDE2" stroke="${INK}" stroke-width="2.4"/>
      <path d="M60 76 H100 L98 122 C97 126 93 128 87 128 H73 C67 128 63 126 62 122 Z" fill="#E6C3A1"/>
      <path d="M80 28 V90" stroke="#D88C8E" stroke-width="5" stroke-linecap="round"/>
      <path d="M80 28 V90" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="72" cy="116" r="4" fill="${INK}"/><circle cx="81" cy="119" r="4" fill="${INK}"/><circle cx="89" cy="115" r="4" fill="${INK}"/>
      <rect x="94" y="42" width="38" height="22" rx="11" fill="#F2CB77" stroke="${INK}" stroke-width="2"/>
      <path d="M104 53 H122" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `),
    "high-energy-master": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="8" fill="#E0EAD5"/>
      <rect x="38" y="48" width="76" height="62" rx="14" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <rect x="114" y="66" width="12" height="26" rx="4" fill="#D5C7B6" stroke="${INK}" stroke-width="2.2"/>
      <rect x="46" y="56" width="60" height="46" rx="8" fill="#CBE0B6"/>
      <path d="M80 62 L69 80 H78 L73 96 L89 76 H80 Z" fill="#F2CB77" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M116 32 L118 38 L124 40 L118 42 L116 48 L114 42 L108 40 L114 38 Z" fill="#D88C8E" stroke="${INK}" stroke-width="1.4"/>
    `),
    "beef-noodle-4am": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="9" fill="#E8D8C8"/>
      <path d="M32 76 H128 C126 112 108 128 80 128 C52 128 34 112 32 76 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <path d="M38 80 H122 C120 108 104 122 80 122 C56 122 40 108 38 80 Z" fill="#D7A179"/>
      <rect x="52" y="64" width="22" height="16" rx="5" fill="#9E6248" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="96" cy="70" rx="13" ry="8" fill="#8FA776" stroke="${INK}" stroke-width="1.8"/>
      <path d="M60 44 Q57 34 64 26 M82 40 Q79 30 86 22 M102 44 Q99 34 106 26" stroke="#D88C8E" stroke-width="2" stroke-linecap="round"/>
      <circle cx="67" cy="100" r="2.4" fill="${INK}"/><circle cx="93" cy="100" r="2.4" fill="${INK}"/>
      <path d="M75 106 Q80 110 85 106" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `),
    "year-still-blur": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#E8DFD2"/>
      <circle cx="80" cy="80" r="38" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="80" cy="80" r="30" fill="#FAF4EC" stroke="#D5C5B5" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M80 56 V80 L98 90" stroke="#D88C8E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="80" cy="80" r="3.5" fill="${INK}"/>
      <circle cx="118" cy="48" r="13" fill="#F2CB77" stroke="${INK}" stroke-width="2"/>
      <path d="M115 44 Q118 40 121 44 Q121 48 118 49 V51" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
    `),
    "nonsense-reply": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#F2E2E2"/>
      <path d="M36 52 H112 C120 52 126 58 126 66 V98 C126 106 120 112 112 112 H64 L44 126 L48 112 H36 C28 112 22 106 22 98 V66 C22 58 28 52 36 52 Z" fill="#F7E5E5" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M46 76 Q58 66 70 76 T94 76 T108 76" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <circle cx="52" cy="94" r="3" fill="${INK}"/><circle cx="74" cy="94" r="3" fill="${INK}"/><circle cx="96" cy="94" r="3" fill="#D88C8E"/>
    `),
    "vanish-pro": wrapSvg(`
      <ellipse cx="80" cy="136" rx="46" ry="8" fill="#E3E6EB"/>
      <path d="M46 114 C44 68 56 44 80 44 C104 44 116 68 114 114 C106 106 98 118 90 110 C82 102 78 118 70 110 C62 102 54 118 46 114 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="68" cy="76" r="2.5" fill="${INK}"/><circle cx="92" cy="76" r="2.5" fill="${INK}"/>
      <path d="M75 84 Q80 87 85 84" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <rect x="92" y="34" width="38" height="18" rx="9" fill="#D88C8E" stroke="${INK}" stroke-width="1.8"/>
      <path d="M100 43 H122" stroke="#FFFDF9" stroke-width="2.2" stroke-linecap="round"/>
    `),
    "pure-love-scarred": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#F2DCE0"/>
      <path d="M80 118 C80 118 36 90 36 62 C36 46 50 38 64 42 C72 44 77 50 80 56 C83 50 88 44 96 42 C110 38 124 46 124 62 C124 90 80 118 80 118 Z" fill="#F0B7BC" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- 可愛OK繃 -->
      <rect x="58" y="64" width="46" height="18" rx="7" transform="rotate(-16 58 64)" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <circle cx="78" cy="70" r="1.5" fill="${INK}"/><circle cx="85" cy="68" r="1.5" fill="${INK}"/>
      <circle cx="81" cy="76" r="1.5" fill="${INK}"/><circle cx="88" cy="74" r="1.5" fill="${INK}"/>
    `),
    "fermenting-bread": wrapSvg(`
      <ellipse cx="80" cy="136" rx="52" ry="9" fill="#EADCC6"/>
      <path d="M36 106 C32 64 56 44 80 44 C104 44 128 64 124 106 C122 122 108 126 80 126 C52 126 38 122 36 106 Z" fill="#F4CE7C" stroke="${INK}" stroke-width="2.5"/>
      <path d="M60 88 H70 M90 88 H100" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M76 98 Q80 101 84 98" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="114" cy="40" r="6" fill="#EAF1E2" stroke="#8FA776" stroke-width="2"/>
      <circle cx="44" cy="46" r="5" fill="#EAF1E2" stroke="#8FA776" stroke-width="2"/>
    `),
    "revenge-night-champ": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#E3DEED"/>
      <rect x="46" y="42" width="68" height="86" rx="14" fill="#433229" stroke="${INK}" stroke-width="2.5"/>
      <rect x="54" y="52" width="52" height="62" rx="8" fill="#FCEEC8"/>
      <circle cx="69" cy="78" r="4" fill="${INK}"/><circle cx="91" cy="78" r="4" fill="${INK}"/>
      <path d="M74 90 Q80 95 86 90" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M114 34 L117 41 L124 43 L117 45 L114 52 L111 45 L104 43 L111 41 Z" fill="#F2CB77" stroke="${INK}" stroke-width="1.5"/>
    `),
    "shopping-victim": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="8" fill="#F1E0D6"/>
      <rect x="40" y="64" width="80" height="58" rx="12" fill="#E7C29E" stroke="${INK}" stroke-width="2.5"/>
      <path d="M40 78 H120 M80 64 V122" stroke="#D88C8E" stroke-width="3"/>
      <path d="M64 64 C54 48 76 42 80 64 C84 42 106 48 96 64" fill="#F7E5E5" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="50" y="88" width="22" height="14" rx="4" fill="#FFFDF9" stroke="${INK}" stroke-width="1.6"/>
      <path d="M55 95 H67" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    `),
    "calm-facade": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#E2D5CA"/>
      <path d="M44 70 H110 L104 118 C102 124 96 128 88 128 H66 C58 128 52 124 50 118 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <path d="M110 78 H120 C126 78 128 96 118 98 H107" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="M48 76 H106 L102 92 H52 Z" fill="#C9A88D"/>
      <path d="M62 88 H71 M83 88 H92" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="66" cy="96" r="2.4" fill="${INK}"/><circle cx="88" cy="96" r="2.4" fill="${INK}"/>
      <path d="M73 104 H81" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `),
    "sticker-master": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#F0E2E2"/>
      <path d="M44 64 L52 40 L68 54 H92 L108 40 L116 64 C122 78 118 112 80 116 C42 112 38 78 44 64 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="66" cy="78" r="2.6" fill="${INK}"/><circle cx="94" cy="78" r="2.6" fill="${INK}"/>
      <path d="M74 86 Q80 91 86 86" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M42 84 H54 M42 91 H52 M106 84 H118 M108 91 H118" stroke="#9D887C" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="118" cy="108" r="13" fill="#EAF1E2" stroke="#8FA776" stroke-width="2"/>
      <path d="M113 108 L117 112 L124 104" stroke="#8FA776" stroke-width="2.2" stroke-linecap="round"/>
    `),
    "quilt-guardian": wrapSvg(`
      <ellipse cx="80" cy="136" rx="52" ry="8" fill="#E6DDD0"/>
      <rect x="30" y="64" width="100" height="58" rx="18" fill="#D88C8E" stroke="${INK}" stroke-width="2.5"/>
      <path d="M30 84 Q80 94 130 84" stroke="${INK}" stroke-width="2" fill="none"/>
      <circle cx="80" cy="56" r="18" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/>
      <path d="M71 54 H77 M83 54 H89" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M76 61 Q80 64 84 61" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M112 36 H122 L113 46 H123" stroke="#9D887C" stroke-width="2" stroke-linecap="round"/>
    `),
    "survivor-ssr": wrapSvg(`
      <ellipse cx="80" cy="136" rx="52" ry="9" fill="#F3E1BE"/>
      <!-- 金色皇冠與星光發亮生存盾 -->
      <path d="M46 58 C46 46 80 34 80 34 C80 34 114 46 114 58 C114 96 80 122 80 122 C80 122 46 96 46 58 Z" fill="#FFF9E6" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M60 44 L66 28 L76 37 L80 24 L84 37 L94 28 L100 44 Z" fill="#F2CB77" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M66 78 L76 88 L96 66" stroke="#D88C8E" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M30 48 L33 54 L39 56 L33 58 L30 64 L27 58 L21 56 L27 54 Z" fill="#F2CB77" stroke="${INK}" stroke-width="1.4"/>
      <path d="M128 74 L131 80 L137 82 L131 84 L128 90 L125 84 L119 82 L125 80 Z" fill="#F7E5E5" stroke="${INK}" stroke-width="1.4"/>
    `)
  };

  // 30 題完整大題庫（10 大面向 × 各 3 題），隨機不重複抽 8 題
  // 維度：sloth（擺爛值）、anxiety（內耗值）、delivery（外送/網購依賴）、shyness（社恐值）、energy（能量值）、romance（戀愛腦值）
  const questionBank = [
    // 1. 口頭禪
    {
      id: 1,
      category: "口頭禪",
      question: "回想一下整個 2026 年，你最常脫口而出的一句口頭禪是？",
      options: [
        { key: "A", text: "「算了啦／沒關係」然後繼續躺好", feedback: "把這句刻成 2026 墓誌銘（誤）大概能直接省一半力氣 🛋️", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 2, energy: 1, romance: 0 }, tags: ["mvp_sloth", "fermenting"] },
        { key: "B", text: "「蛋雕！這個真的先不要」", feedback: "該丟該放棄的都能一句蛋雕，這算另類果斷喔 ✨", scores: { sloth: 2, anxiety: 1, delivery: 1, shyness: 1, energy: 5, romance: 0 }, tags: ["high_energy"] },
        { key: "C", text: "「我等下是不是講錯話了……」", feedback: "嘴上說沒事，回家在腦內回放 4K 檢討會兩小時 🌙", scores: { sloth: 1, anxiety: 5, delivery: 1, shyness: 4, energy: 1, romance: 1 }, tags: ["night_poet"] },
        { key: "D", text: "「不管了！先點杯喝的壓壓驚」", feedback: "有事就用手搖跟甜食消災，非常標準的台灣解決方案 🧋", scores: { sloth: 2, anxiety: 2, delivery: 5, shyness: 1, energy: 2, romance: 0 }, tags: ["delivery_vip"] }
      ]
    },
    {
      id: 2,
      category: "口頭禪",
      question: "遇到別人分享超荒謬的消息，你在聊天室裡最常用的起手式？",
      options: [
        { key: "A", text: "「真的假的笑死」接著貼出一張迷因梗圖", feedback: "只要我丟出梗圖的速度夠快，沒人發現我在敷衍 🤡", scores: { sloth: 3, anxiety: 0, delivery: 1, shyness: 2, energy: 3, romance: 0 }, tags: ["nonsense_reply"] },
        { key: "B", text: "只回一張貓咪點頭貼圖就優雅收工", feedback: "靠貓咪貼圖走遍天下，省電效率高達 99% 🐱", scores: { sloth: 4, anxiety: 0, delivery: 0, shyness: 4, energy: 1, romance: 0 }, tags: ["sticker_master"] },
        { key: "C", text: "狂打兩百字真情實感幫對方氣憤分析", feedback: "你的情緒價值永遠滿格送出，記得留點電量給自己呀 🍜", scores: { sloth: 0, anxiety: 3, delivery: 1, shyness: 0, energy: 4, romance: 3 }, tags: ["beef_noodle"] },
        { key: "D", text: "已讀心裡OS三句，兩天後才發現沒送出", feedback: "腦內已聊天五百回合，實際視窗一片荒蕪 👻", scores: { sloth: 3, anxiety: 2, delivery: 0, shyness: 5, energy: 1, romance: 0 }, tags: ["vanish_pro"] }
      ]
    },
    {
      id: 3,
      category: "口頭禪",
      question: "同事或同學問你「最近還好嗎？」，你最真實的標準回答？",
      options: [
        { key: "A", text: "微笑說「都很好呀！」轉頭眼神死喝冰美式", feedback: "表面影帝影后級演技，內心尖叫分貝早已破表 ☕", scores: { sloth: 1, anxiety: 4, delivery: 1, shyness: 2, energy: 3, romance: 0 }, tags: ["calm_facade"] },
        { key: "B", text: "「有在呼吸就算活著了謝謝關心」", feedback: "能把「有呼吸」列為年度 KPI 也是真誠到有點好笑 🫧", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 2, energy: 1, romance: 0 }, tags: ["mvp_sloth"] },
        { key: "C", text: "「快撐過這波了！這週過完我就無敵」", feedback: "雖然每週都在講同一句，但你還真的就這樣撐過整年 💛", scores: { sloth: 1, anxiety: 2, delivery: 1, shyness: 0, energy: 5, romance: 0 }, tags: ["high_energy", "ssr_spark"] },
        { key: "D", text: "「好想下班／好想回家睡覺」每日念十遍", feedback: "靈魂已準時打卡下班，只剩軀殼在配合演出 🛏️", scores: { sloth: 4, anxiety: 2, delivery: 1, shyness: 3, energy: 1, romance: 0 }, tags: ["quilt_guardian", "year_blur"] }
      ]
    },

    // 2. 存款流向
    {
      id: 4,
      category: "存款流向",
      question: "如果調閱 2026 你的帳單圓餅圖，佔比最荒謬卻無法解釋的是？",
      options: [
        { key: "A", text: "外送平台運費＋手搖加料的微糖小確幸", feedback: "這不叫亂花錢，這叫每天幫自己買一點繼續奮鬥的續命水 🧋", scores: { sloth: 2, anxiety: 1, delivery: 5, shyness: 2, energy: 1, romance: 0 }, tags: ["delivery_vip"] },
        { key: "B", text: "半夜一點打開網拍免運門檻湊出來的廢物", feedback: "夜深人靜的時候，購物車真的會自動長出神奇療癒力 🛍️", scores: { sloth: 2, anxiety: 3, delivery: 5, shyness: 1, energy: 1, romance: 0 }, tags: ["shopping_victim"] },
        { key: "C", text: "請朋友或曖昧對象吃飯喝咖啡的貼心局", feedback: "錢沒有不見，只是換成別人的快樂……明年記得疼自己！🥺", scores: { sloth: 0, anxiety: 2, delivery: 2, shyness: 0, energy: 3, romance: 5 }, tags: ["pure_love", "beef_noodle"] },
        { key: "D", text: "意外有存下一筆小小的緊急預備金", feedback: "在一堆漲價與誘惑裡居然能守住荷包，2026 大勝利 ✨", scores: { sloth: 0, anxiety: 1, delivery: 0, shyness: 1, energy: 5, romance: 0 }, tags: ["high_energy"] }
      ]
    },
    {
      id: 5,
      category: "存款流向",
      question: "發薪日或拿到一筆小收入的隔週，你最常出現的經濟奇蹟？",
      options: [
        { key: "A", text: "月初覺得自己是石油大亨，月中開始找友善時光", feedback: "短短十天體驗從皇帝到超商乞丐（誤）的極限三溫暖 💸", scores: { sloth: 2, anxiety: 3, delivery: 4, shyness: 1, energy: 2, romance: 0 }, tags: ["shopping_victim", "ssr_spark"] },
        { key: "B", text: "先繳房租水電、再幫貓狗或推坑小物買單", feedback: "表面精算打平，心裡其實一直在為喜歡的小事付錢 ✨", scores: { sloth: 1, anxiety: 2, delivery: 3, shyness: 1, energy: 4, romance: 1 }, tags: ["calm_facade"] },
        { key: "C", text: "什麼都懶得出門買，宅在家裡意外沒怎麼花", feedback: "終極社恐兼被窩防守省錢大法，不出門零消費！🛡️", scores: { sloth: 4, anxiety: 1, delivery: 1, shyness: 5, energy: 2, romance: 0 }, tags: ["quilt_guardian", "vanish_pro"] },
        { key: "D", text: "直接記帳拆信封，每週額度超標就自我檢討", feedback: "高度自律又有韌性，完全沒在開玩笑的生存大師 💪", scores: { sloth: 0, anxiety: 1, delivery: 0, shyness: 1, energy: 5, romance: 0 }, tags: ["high_energy"] }
      ]
    },
    {
      id: 6,
      category: "存款流向",
      question: "每次下單買看起來很酷但可能用不到的小物，你的內心理由？",
      options: [
        { key: "A", text: "「工作這麼苦，這兩百塊算精神賠償費」", feedback: "2026 的療癒稅繳得很準時喔，精神健康無價（吧）📦", scores: { sloth: 2, anxiety: 2, delivery: 5, shyness: 1, energy: 2, romance: 0 }, tags: ["shopping_victim"] },
        { key: "B", text: "買回家供奉在桌上，證明我也有生活情調", feedback: "使用次數 1 次，放在桌上帶來的好心情 365 天 🎀", scores: { sloth: 3, anxiety: 2, delivery: 3, shyness: 2, energy: 2, romance: 1 }, tags: ["year_blur", "fermenting"] },
        { key: "C", text: "放入購物車放一個月，最後冷靜全部刪除", feedback: "懂得延遲滿足的狠人，連網拍演算法都拐不到你 🧾", scores: { sloth: 0, anxiety: 2, delivery: 1, shyness: 1, energy: 5, romance: 0 }, tags: ["calm_facade", "high_energy"] },
        { key: "D", text: "為了湊免運順手多買了三樣其實沒想要的", feedback: "為了省 60 元運費多花 390 元，經典台灣數學謎題 😂", scores: { sloth: 2, anxiety: 2, delivery: 5, shyness: 1, energy: 1, romance: 0 }, tags: ["delivery_vip", "shopping_victim"] }
      ]
    },

    // 3. 熬夜與早睡
    {
      id: 7,
      category: "熬夜與早睡",
      question: "明明 2026 許願說要「11 點睡覺」，結果晚上 11 點半你在做什麼？",
      options: [
        { key: "A", text: "剛洗好澡開始滑短影音，一滑就凌晨兩點", feedback: "深夜兩點才覺得這一天終於真正屬於自己，冠軍頒給你 🏆", scores: { sloth: 3, anxiety: 2, delivery: 2, shyness: 2, energy: 2, romance: 0 }, tags: ["night_champ"] },
        { key: "B", text: "閉眼腦袋瘋狂重播五年前做過的蠢事", feedback: "4K 超高畫質睡前黑歷史播放器準時開播，抱抱你 🫂", scores: { sloth: 1, anxiety: 5, delivery: 0, shyness: 3, energy: 1, romance: 1 }, tags: ["night_poet"] },
        { key: "C", text: "已經鑽進棉被裡發出穩定的呼吸聲睡著了", feedback: "2026 最令人羨慕超能力：準時睡覺不拖泥帶水！🌙", scores: { sloth: 2, anxiety: 0, delivery: 0, shyness: 2, energy: 5, romance: 0 }, tags: ["high_energy"] },
        { key: "D", text: "等某個人的晚安訊息，結果滑到手機砸到臉", feedback: "手機砸臉的痛都沒有期待落空的酸痛（拍拍肩）🥹", scores: { sloth: 2, anxiety: 3, delivery: 1, shyness: 1, energy: 1, romance: 5 }, tags: ["pure_love"] }
      ]
    },
    {
      id: 8,
      category: "熬夜與早睡",
      question: "深夜一點半肚子餓又睡不著時，你的 2026 年習慣動作？",
      options: [
        { key: "A", text: "在房間穩定滾動等待天亮，餓到直接關機", feedback: "靠省電待機撐過消夜攻擊，棉被守護力滿點 🛏️", scores: { sloth: 5, anxiety: 1, delivery: 0, shyness: 3, energy: 1, romance: 0 }, tags: ["quilt_guardian", "fermenting"] },
        { key: "B", text: "打開外送 App 點鹽酥雞＋無糖綠（假裝健康）", feedback: "無糖綠就是你的心靈免死金牌，外送 VIP 實至名歸 🍟", scores: { sloth: 2, anxiety: 1, delivery: 5, shyness: 1, energy: 2, romance: 0 }, tags: ["delivery_vip", "night_champ"] },
        { key: "C", text: "朋友一喊「走啦吃牛肉麵」竟然就真的出門了", feedback: "凌晨四點牛肉麵永遠少不了你的身影，太夠義氣了 🍜", scores: { sloth: 0, anxiety: 2, delivery: 2, shyness: 0, energy: 4, romance: 3 }, tags: ["beef_noodle"] },
        { key: "D", text: "喝杯溫開水看五分鐘書，明天還要上班乖乖睡", feedback: "超強大人自制力，請把這份穩重分一點給大家吧 ☕", scores: { sloth: 0, anxiety: 1, delivery: 0, shyness: 1, energy: 5, romance: 0 }, tags: ["calm_facade"] }
      ]
    },
    {
      id: 9,
      category: "熬夜與早睡",
      question: "星期日晚上突然想起明天要上班／上課，你通常是幾點睡著的？",
      options: [
        { key: "A", text: "捨不得週日結束，報復性撐到兩點半才閉眼", feedback: "越要面對現實越不想睡著，結果週一早上靈魂還在去年 😵", scores: { sloth: 3, anxiety: 3, delivery: 1, shyness: 2, energy: 1, romance: 0 }, tags: ["night_champ", "year_blur"] },
        { key: "B", text: "在床上翻來覆去焦慮明天待辦事項到兩點", feedback: "身體還沒出門上班，精神已經在加班了啦 🕯️", scores: { sloth: 1, anxiety: 5, delivery: 0, shyness: 2, energy: 2, romance: 0 }, tags: ["night_poet"] },
        { key: "C", text: "下午早早睡滿回血，晚上反而精神好到整理房間", feedback: "能在混亂裡自己調回節奏，真的有兩把刷子 ✨", scores: { sloth: 1, anxiety: 1, delivery: 1, shyness: 2, energy: 5, romance: 0 }, tags: ["high_energy"] },
        { key: "D", text: "從星期五晚上一路半發酵式斷斷續續睡到星期一", feedback: "週末都在穩穩發酵中，難怪皮膚氣色還撐得住 🥐", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 4, energy: 1, romance: 0 }, tags: ["fermenting", "mvp_sloth"] }
      ]
    },

    // 4. 回訊息習慣
    {
      id: 10,
      category: "回訊息習慣",
      question: "通訊軟體未讀紅點破 99+ 時，2026 年的你採取哪種處世哲學？",
      options: [
        { key: "A", text: "通知早就關勿擾焊死了，看到緣分到再回", feedback: "人間蒸發界的隱形冠軍，能找到你的人真是不簡單 🔋", scores: { sloth: 3, anxiety: 1, delivery: 0, shyness: 5, energy: 1, romance: 0 }, tags: ["vanish_pro"] },
        { key: "B", text: "只回最重要幾則，其他用一張貼圖和平結束", feedback: "一隻胖貓圖就能終結一串麻煩對話，大師請收我為徒 🐱", scores: { sloth: 3, anxiety: 0, delivery: 1, shyness: 4, energy: 2, romance: 0 }, tags: ["sticker_master"] },
        { key: "C", text: "超怕被討厭！洗澡衝出來也要把每則都認真回完", feedback: "對別人的訊息超有責任感，記得別太委屈自己喘口氣 💙", scores: { sloth: 0, anxiety: 4, delivery: 1, shyness: 1, energy: 3, romance: 3 }, tags: ["beef_noodle", "calm_facade"] },
        { key: "D", text: "跳出一堆正經長訊，我都用超荒謬幹話回過去", feedback: "只要回得夠離奇，別人反而猜不透你到底有沒有生氣 😂", scores: { sloth: 2, anxiety: 1, delivery: 1, shyness: 1, energy: 4, romance: 0 }, tags: ["nonsense_reply"] }
      ]
    },
    {
      id: 11,
      category: "回訊息習慣",
      question: "朋友傳了 45 秒長語音過來，你在 2026 年點開的瞬間心理反應？",
      options: [
        { key: "A", text: "默默關掉靜靜等晚上有勇氣再戴耳機聽", feedback: "看到語音秒數破 30 秒，社恐雷達直接響起警報 🚨", scores: { sloth: 2, anxiety: 3, delivery: 0, shyness: 5, energy: 1, romance: 0 }, tags: ["vanish_pro"] },
        { key: "B", text: "點語音轉文字功能，讀歪了也直接順著亂回", feedback: "把語音轉錯的荒謬字當真繼續接話，幽默感天選之人 🤣", scores: { sloth: 3, anxiety: 0, delivery: 1, shyness: 2, energy: 3, romance: 0 }, tags: ["nonsense_reply"] },
        { key: "C", text: "邊喝茶邊配 2 倍速聽完，立刻語音聊回去", feedback: "電量還很充沛！這種朋友相處起來超爽快 ✨", scores: { sloth: 0, anxiety: 1, delivery: 1, shyness: 0, energy: 5, romance: 1 }, tags: ["high_energy"] },
        { key: "D", text: "聽三秒覺得好像沒急事，先傳一張「收到👍」貼圖", feedback: "不點破又不失禮貌的敷衍天花板，貼圖之神在此 🙏", scores: { sloth: 4, anxiety: 1, delivery: 0, shyness: 4, energy: 2, romance: 0 }, tags: ["sticker_master"] }
      ]
    },
    {
      id: 12,
      category: "回訊息習慣",
      question: "如果 2026 你不小心已讀忘記回別人三天才想起來：",
      options: [
        { key: "A", text: "心裡慌成一團編了四行道歉才按送出", feedback: "半夜三點還在為忘記回訊內耗，你真的太善良了 🥺", scores: { sloth: 1, anxiety: 5, delivery: 0, shyness: 3, energy: 1, romance: 1 }, tags: ["night_poet"] },
        { key: "B", text: "假裝沒事只先丟一張剛拍的搞笑貓貓圖開啟新局", feedback: "只要我假裝失憶得夠自然，前情提要就不存在 🐈", scores: { sloth: 3, anxiety: 1, delivery: 1, shyness: 2, energy: 3, romance: 0 }, tags: ["sticker_master", "year_blur"] },
        { key: "C", text: "已經拖三天了乾脆直接失蹤當這件事沒發生過", feedback: "從已讀忘記變成正式人間蒸發，沒事下次見面再聊 🌫️", scores: { sloth: 5, anxiety: 1, delivery: 0, shyness: 5, energy: 0, romance: 0 }, tags: ["vanish_pro", "mvp_sloth"] },
        { key: "D", text: "坦白說「抱歉這幾天忙到炸掉！現在才看」然後解決", feedback: "真誠不拖泥帶水的處理方式，意外穩重滿分喔 👏", scores: { sloth: 0, anxiety: 1, delivery: 0, shyness: 1, energy: 5, romance: 0 }, tags: ["calm_facade"] }
      ]
    },

    // 5. 想蛋雕的惡習
    {
      id: 13,
      category: "想蛋雕的惡習",
      question: "年底盤點自己最想在 2027 年一腳蛋雕（斷捨離）掉的壞習慣？",
      options: [
        { key: "A", text: "太容易替別人操心、明明不是我的事也內耗半天", feedback: "2026 把情緒價值批發出去太多了，明年請先留一半給自己 🍜", scores: { sloth: 0, anxiety: 5, delivery: 0, shyness: 2, energy: 2, romance: 3 }, tags: ["beef_noodle", "night_poet"] },
        { key: "B", text: "一進被窩滑手機就忘記時間，每天後悔昨天幹嘛不睡", feedback: "報復性熬夜選手年終心聲大合唱：手機真的很香但眼圈好黑 🦉", scores: { sloth: 3, anxiety: 2, delivery: 2, shyness: 2, energy: 1, romance: 0 }, tags: ["night_champ"] },
        { key: "C", text: "每次壓力大就打開網購跟外送，貨到又問自己買這幹嘛", feedback: "一邊收包裹開心一邊看對帳單心痛，經典療癒稅輪迴 📦", scores: { sloth: 2, anxiety: 3, delivery: 5, shyness: 1, energy: 1, romance: 0 }, tags: ["shopping_victim", "delivery_vip"] },
        { key: "D", text: "做什麼都只立 flag 三分鐘熱度，然後原地繼續擺爛", feedback: "立了 18 次要早睡運動學英文，唯一完整達成：繼續呼吸 🛋️", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 2, energy: 1, romance: 0 }, tags: ["mvp_sloth", "fermenting"] }
      ]
    },
    {
      id: 14,
      category: "想蛋雕的惡習",
      question: "每次下定決心「從明天開始我要徹底改變生活作息！」結果隔天：",
      options: [
        { key: "A", text: "明天再開始好了，今天先好好在床上發酵", feedback: "明天永遠在明天，穩穩發酵的人生最省氣力了 🥐", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 3, energy: 1, romance: 0 }, tags: ["fermenting", "quilt_guardian"] },
        { key: "B", text: "堅持了兩天，第三天被鳥事氣到點珍奶炸雞慰勞自己", feedback: "兩天也算贏了兩天！至少下午茶是真的香噴噴 🧋", scores: { sloth: 2, anxiety: 2, delivery: 5, shyness: 1, energy: 2, romance: 0 }, tags: ["delivery_vip"] },
        { key: "C", text: "表面照表操課超穩重，只有自己知道差點在桌前哭出來", feedback: "外表超靠譜但內心早就在尖叫，辛苦了表面大人 🥺", scores: { sloth: 0, anxiety: 4, delivery: 1, shyness: 2, energy: 4, romance: 0 }, tags: ["calm_facade"] },
        { key: "D", text: "跌倒了幾次還是有改掉一點點，算對得起今年的自己", feedback: "沒有追求滿分卻也默默升級了，這就是倖存者的強大 ✨", scores: { sloth: 2, anxiety: 2, delivery: 1, shyness: 1, energy: 4, romance: 0 }, tags: ["ssr_spark"] }
      ]
    },
    {
      id: 15,
      category: "想蛋雕的惡習",
      question: "遇到「超麻煩但遲早得處理的雜事」，你的真實拖延紀錄？",
      options: [
        { key: "A", text: "壓線前兩小時爆發光速超能力把它搞定", feedback: "平常悠哉發酵、死線前兩小時腎上腺素全開的存活傳說 ⚡", scores: { sloth: 3, anxiety: 2, delivery: 1, shyness: 1, energy: 4, romance: 0 }, tags: ["ssr_spark", "year_blur"] },
        { key: "B", text: "拖一拖奇蹟似地被時間解決或被我徹底蛋雕了", feedback: "只要我拖得夠久，問題本身說不定會先累倒（請小心勿模仿）🤣", scores: { sloth: 5, anxiety: 0, delivery: 1, shyness: 3, energy: 1, romance: 0 }, tags: ["mvp_sloth"] },
        { key: "C", text: "還沒處理前每天心裡掛念內耗，反而是煩惱比較累", feedback: "事情本身只要 10 分鐘，你的內耗卻花了整整兩週 🌀", scores: { sloth: 2, anxiety: 5, delivery: 0, shyness: 2, energy: 1, romance: 0 }, tags: ["night_poet"] },
        { key: "D", text: "痛定思痛一口氣解決完，再點好東西慶祝自己超棒", feedback: "做完馬上犒賞自己，這種正向循環很可以延續到 2027 🎉", scores: { sloth: 0, anxiety: 1, delivery: 3, shyness: 0, energy: 5, romance: 0 }, tags: ["high_energy"] }
      ]
    },

    // 6. 感情／曖昧狀態
    {
      id: 16,
      category: "感情／曖昧狀態",
      question: "2026 年度如果幫你的感情與心動紀錄寫一句總結，最貼近哪項？",
      options: [
        { key: "A", text: "陪了、聊了、熬夜安慰了，最後還是發我好人卡或沒下文", feedback: "純愛戰士（傷痕累累版）報到！2027 祝你遇見雙向奔赴 ❤️‍🩹", scores: { sloth: 0, anxiety: 3, delivery: 1, shyness: 1, energy: 2, romance: 5 }, tags: ["pure_love"] },
        { key: "B", text: "沒談什麼驚天動地戀愛，倒是一整年穩定愛著手機跟棉被", feedback: "棉被不會已讀不回也不會劈腿，完美伴侶無誤 🛌", scores: { sloth: 4, anxiety: 0, delivery: 2, shyness: 4, energy: 2, romance: 0 }, tags: ["quilt_guardian", "fermenting"] },
        { key: "C", text: "差一點就暈船了，還好突然清醒自己喊出蛋雕", feedback: "及時踩煞車保護心臟，這一年戀愛防護力給過喔 🛡️", scores: { sloth: 1, anxiety: 2, delivery: 1, shyness: 2, energy: 4, romance: 2 }, tags: ["ssr_spark", "calm_facade"] },
        { key: "D", text: "幫別人分析感情問題講得頭頭是道，輪到自己就當機", feedback: "標準凌晨四點首席愛情軍師，自己的局卻還要重看攻略 😂", scores: { sloth: 1, anxiety: 3, delivery: 1, shyness: 1, energy: 3, romance: 4 }, tags: ["beef_noodle"] }
      ]
    },
    {
      id: 17,
      category: "感情／曖昧狀態",
      question: "遇到心儀對象突然冷掉或曖昧沒下文時，你今年是怎麼走過來的？",
      options: [
        { key: "A", text: "嘴上說不在乎，晚上在歌單與對話紀錄裡難過一週", feedback: "純愛濾鏡開到極致，還好今年這些心碎你都挺過來了 🎧", scores: { sloth: 1, anxiety: 4, delivery: 1, shyness: 2, energy: 1, romance: 5 }, tags: ["pure_love", "night_poet"] },
        { key: "B", text: "直接找美食外送或下單喜歡的小物大吃一場安慰自己", feedback: "失落什麼的先用一頓好吃的墊胃，心情立刻回血 40% 🍰", scores: { sloth: 2, anxiety: 1, delivery: 5, shyness: 1, energy: 3, romance: 2 }, tags: ["delivery_vip", "shopping_victim"] },
        { key: "C", text: "用一句超怪的玩笑化解尷尬，瀟灑關掉視窗轉身去睡", feedback: "笑著鬧著就把門關上了，誰也沒猜透你其實有點在意 🃏", scores: { sloth: 2, anxiety: 1, delivery: 1, shyness: 2, energy: 3, romance: 2 }, tags: ["nonsense_reply", "sticker_master"] },
        { key: "D", text: "根本懶得重新認識陌生人，佛系待機：有緣會來敲門吧", feedback: "把戀愛交給宇宙自動排程，你只負責安穩躺平 🥐", scores: { sloth: 5, anxiety: 0, delivery: 1, shyness: 4, energy: 2, romance: 0 }, tags: ["fermenting", "mvp_sloth"] }
      ]
    },
    {
      id: 18,
      category: "感情／曖昧狀態",
      question: "今年有沒有為了「某個人」做過一件現在回想有點蠢卻很真實的事？",
      options: [
        { key: "A", text: "反覆修改一句五字的訊息十分鐘，最後選最普通那句", feedback: "這年頭為了五個字寫十篇草稿，絕對是純愛級心動訊號 💌", scores: { sloth: 0, anxiety: 4, delivery: 0, shyness: 3, energy: 2, romance: 5 }, tags: ["pure_love"] },
        { key: "B", text: "明明自己超需要睡覺，還是聽他講廢話到凌晨四點", feedback: "情緒價值給到滿出來，明年也記得被這樣溫柔接住喔 🍜", scores: { sloth: 0, anxiety: 2, delivery: 1, shyness: 0, energy: 3, romance: 5 }, tags: ["beef_noodle", "pure_love"] },
        { key: "C", text: "有過一點小期待，還好沒傻到把全部生活節奏打亂", feedback: "保有心動能力又能顧好自己日常，超健康的平衡！🌿", scores: { sloth: 1, anxiety: 1, delivery: 1, shyness: 1, energy: 5, romance: 3 }, tags: ["high_energy"] },
        { key: "D", text: "今年誰也沒讓我早起過，這項蠢事額度圓滿保留", feedback: "保護了完整睡眠品質與內在平靜，堪稱年度最明智投資 🛌", scores: { sloth: 4, anxiety: 0, delivery: 1, shyness: 4, energy: 2, romance: 0 }, tags: ["quilt_guardian", "vanish_pro"] }
      ]
    },

    // 7. 社交電量
    {
      id: 19,
      category: "社交電量",
      question: "在 2026 年一場熱鬧的多人聚會中，通常撐到第幾分鐘你的電量就見紅？",
      options: [
        { key: "A", text: "出門穿鞋的時候就已經想回家蓋被子了", feedback: "社交電量出廠預設 2%，週末被窩才是永久充電座 🪫", scores: { sloth: 4, anxiety: 2, delivery: 1, shyness: 5, energy: 0, romance: 0 }, tags: ["vanish_pro", "quilt_guardian"] },
        { key: "B", text: "笑著聊天一小時，其實在數還剩幾分鐘能體面告辭", feedback: "全靠專業成人禮貌撐場，一上捷運／進家門秒變省電模式 😮‍💨", scores: { sloth: 1, anxiety: 3, delivery: 1, shyness: 3, energy: 3, romance: 0 }, tags: ["calm_facade"] },
        { key: "C", text: "跟對頻的朋友待在一起可以越講越多話、完全不累！", feedback: "能替自己挑到會幫你充電的好朋友，超幸福的耶 💖", scores: { sloth: 0, anxiety: 1, delivery: 2, shyness: 0, energy: 5, romance: 2 }, tags: ["high_energy", "beef_noodle"] },
        { key: "D", text: "只要大家開始尬聊，我就開始丟諧音梗或亂講笑話救場", feedback: "全場尷尬終結者，但回家也是直接癱在床上發酵 🥐", scores: { sloth: 2, anxiety: 1, delivery: 1, shyness: 1, energy: 4, romance: 0 }, tags: ["nonsense_reply"] }
      ]
    },
    {
      id: 20,
      category: "社交電量",
      question: "難得放假兩天完全沒出門踏出家門一步，你的真實感受是？",
      options: [
        { key: "A", text: "爽爆！只要不出門，這世界的鳥事都傷害不到我", feedback: "週末被窩最高防禦結界啟動！外人請勿擅闖領地 🛡️", scores: { sloth: 5, anxiety: 0, delivery: 3, shyness: 5, energy: 1, romance: 0 }, tags: ["quilt_guardian"] },
        { key: "B", text: "第一天超快樂，第二天傍晚突然微內耗覺得自己太廢", feedback: "明明已經很累了，休假休息一下還會愧疚，明年不准這樣囉！🫂", scores: { sloth: 3, anxiety: 5, delivery: 2, shyness: 3, energy: 1, romance: 0 }, tags: ["night_poet", "fermenting"] },
        { key: "C", text: "兩天都有叫喜歡的外送＋開團購拆包裹，根本度假", feedback: "不用人擠人就能把外送與網購快樂拉滿，居家 VIP 體驗 🧋", scores: { sloth: 3, anxiety: 0, delivery: 5, shyness: 3, energy: 2, romance: 0 }, tags: ["delivery_vip", "shopping_victim"] },
        { key: "D", text: "順便洗衣服收房間補充睡眠，星期一準備繼續戰鬥", feedback: "連在家都能安靜回血到滿格，超級會照顧自己 🌿", scores: { sloth: 1, anxiety: 0, delivery: 1, shyness: 2, energy: 5, romance: 0 }, tags: ["high_energy"] }
      ]
    },
    {
      id: 21,
      category: "社交電量",
      question: "朋友臨時揪出門但你已經進入「睡衣模式」，2026 的成功率大約幾成？",
      options: [
        { key: "A", text: "0 成！脫掉外出服就等於宣告今日結束營業", feedback: "一旦換上寬鬆睡衣，全台灣沒人請得動你出門 😂", scores: { sloth: 5, anxiety: 0, delivery: 1, shyness: 5, energy: 1, romance: 0 }, tags: ["quilt_guardian", "vanish_pro"] },
        { key: "B", text: "嘴上喊不要不要，講完五分鐘還是默默開始找襪子", feedback: "重情重義又有點心軟，總會在朋友需要時出現 🍜", scores: { sloth: 1, anxiety: 2, delivery: 1, shyness: 1, energy: 4, romance: 3 }, tags: ["beef_noodle"] },
        { key: "C", text: "傳一張超可愛哭哭貓咪貼圖：「下次一定🥹」（其實沒有下次）", feedback: "用最溫柔的貓咪貼圖完成最堅定的拒絕，高手過招 🐱", scores: { sloth: 4, anxiety: 0, delivery: 1, shyness: 4, energy: 2, romance: 0 }, tags: ["sticker_master"] },
        { key: "D", text: "說走就走！2026 靠這些臨時衝動局撐起快樂回憶", feedback: "永遠保有說走就走的能量火花，這份活力超迷人 ✨", scores: { sloth: 0, anxiety: 1, delivery: 2, shyness: 0, energy: 5, romance: 2 }, tags: ["high_energy"] }
      ]
    },

    // 8. 上班／上課摸魚
    {
      id: 22,
      category: "上班／上課摸魚",
      question: "2026 年在辦公桌／書桌前假裝認真的經典時刻，你最擅長哪一招？",
      options: [
        { key: "A", text: "開著密密麻麻的表格，其實全神貫注在選下午茶點什麼", feedback: "眼神越嚴肅、點單越精準，這叫雙核多工手搖系統 🧋", scores: { sloth: 3, anxiety: 1, delivery: 5, shyness: 1, energy: 2, romance: 0 }, tags: ["delivery_vip"] },
        { key: "B", text: "表面點頭寫筆記超靠譜，內心其實想尖叫三百秒", feedback: "表面穩重、內心尖叫系大人代表！演技值得頒獎 🏆", scores: { sloth: 1, anxiety: 4, delivery: 1, shyness: 2, energy: 3, romance: 0 }, tags: ["calm_facade"] },
        { key: "C", text: "跟戰友在旁邊私聊傳超荒謬迷因忍笑忍到內傷", feedback: "只要憋笑沒笑出聲就不算摸魚，還順便續了半天命 😂", scores: { sloth: 2, anxiety: 0, delivery: 1, shyness: 1, energy: 4, romance: 0 }, tags: ["nonsense_reply"] },
        { key: "D", text: "靈魂早放空漂浮，純靠本能反應在過每天下午三點", feedback: "人在位子上、靈魂還在去年某個星期日放假 ☁️", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 3, energy: 1, romance: 0 }, tags: ["year_blur", "mvp_sloth"] }
      ]
    },
    {
      id: 23,
      category: "上班／上課摸魚",
      question: "遇到那種「明明講五分鐘就好」卻開了一小時的會議或長課，你通常？",
      options: [
        { key: "A", text: "偷偷切頁逛網購先把喜歡的放進購物車等下單", feedback: "開會時間長短直接正比你的網購清車清單長度 🛍️", scores: { sloth: 3, anxiety: 1, delivery: 5, shyness: 2, energy: 2, romance: 0 }, tags: ["shopping_victim"] },
        { key: "B", text: "保持標準微笑偶爾附和一句「對，沒錯」其實全放空", feedback: "貼圖式真人回話大法：「好喔」「收到」「完全認同」🐱", scores: { sloth: 3, anxiety: 1, delivery: 0, shyness: 3, energy: 2, romance: 0 }, tags: ["year_blur", "sticker_master"] },
        { key: "C", text: "邊聽邊狂抄重點幫自己跟旁邊夥伴拆解待辦事", feedback: "抗壓與整理能力超強，在混亂職場裡難得靠譜 ✨", scores: { sloth: 0, anxiety: 2, delivery: 0, shyness: 0, energy: 5, romance: 0 }, tags: ["high_energy"] },
        { key: "D", text: "內耗想著完了這些事做完是不是又要加班到八點", feedback: "會議還沒開完，下班焦慮已經先佔滿半顆腦袋 🌀", scores: { sloth: 1, anxiety: 5, delivery: 1, shyness: 2, energy: 1, romance: 0 }, tags: ["night_poet"] }
      ]
    },
    {
      id: 24,
      category: "上班／上課摸魚",
      question: "如果 2026 的忙碌日常拍成紀錄片，你的背景配樂最接近？",
      options: [
        { key: "A", text: "一首接一首的 Lofi 輕音樂配穩定呼吸泡在沙發裡", feedback: "世界再捲你也穩穩照自己的時差慢慢發酵 🍞", scores: { sloth: 5, anxiety: 0, delivery: 1, shyness: 3, energy: 2, romance: 0 }, tags: ["fermenting", "mvp_sloth"] },
        { key: "B", text: "凌晨兩點才加速響起的快樂夜店電音（雖然只是在滑手機）", feedback: "夜深人靜才開機的標準報復性熬夜電音體質 🌙", scores: { sloth: 3, anxiety: 2, delivery: 2, shyness: 2, energy: 2, romance: 0 }, tags: ["night_champ"] },
        { key: "C", text: "前面一堆崩潰雜音，最後竟然變熱血生存主題曲！", feedback: "鳥事一堆、波折不斷，結果你真的活蹦亂跳撐到歲末了 👑", scores: { sloth: 1, anxiety: 3, delivery: 1, shyness: 1, energy: 5, romance: 0 }, tags: ["ssr_spark", "high_energy"] },
        { key: "D", text: "外送抵達提示音效《叮咚！》全年單曲循環", feedback: "只要門鈴響起或管理室來電，今日最悅耳樂章立刻奏響 🔔", scores: { sloth: 2, anxiety: 1, delivery: 5, shyness: 2, energy: 2, romance: 0 }, tags: ["delivery_vip"] }
      ]
    },

    // 9. 外送與飲食
    {
      id: 25,
      category: "外送與飲食",
      question: "忙碌了一整天不知道晚餐要吃什麼時，你 2026 年的最後防線總是？",
      options: [
        { key: "A", text: "「管它的先點飲料加料＋炸物，熱量明天再說」", feedback: "靠外送與手搖維持生活平靜，外送平台感謝您全年照顧 🥤", scores: { sloth: 2, anxiety: 1, delivery: 5, shyness: 2, energy: 2, romance: 0 }, tags: ["delivery_vip"] },
        { key: "B", text: "滑外送滑了 40 分鐘沒決定，最後泡碗泡麵或吃吐司", feedback: "看菜單看了三千家，終究懶到回防自家茶水間 🥖", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 3, energy: 1, romance: 0 }, tags: ["fermenting", "mvp_sloth"] },
        { key: "C", text: "偶爾自己切水果煮青菜湯，至少撐住一餐均衡營養", feedback: "偶爾能煮碗熱湯顧好腸胃，你已經比很多人厲害囉 🌿", scores: { sloth: 0, anxiety: 1, delivery: 0, shyness: 1, energy: 5, romance: 0 }, tags: ["high_energy"] },
        { key: "D", text: "朋友問吃啥就揪一揪去吃深夜麵攤順便倒垃圾聊天", feedback: "有熱湯又有傾訴對象，食物是順便、療癒談心才是主餐 🍜", scores: { sloth: 1, anxiety: 2, delivery: 2, shyness: 0, energy: 3, romance: 3 }, tags: ["beef_noodle"] }
      ]
    },
    {
      id: 26,
      category: "外送與飲食",
      question: "收到外送員送錯餐點、或奶茶甜度冰塊做錯時的 2026 真實應對：",
      options: [
        { key: "A", text: "不想講電話或退換太麻煩，算了喝下去也能活", feedback: "連這點小委屈都懶得生氣，隨和擺爛等級已入化境 😂", scores: { sloth: 5, anxiety: 0, delivery: 3, shyness: 4, energy: 1, romance: 0 }, tags: ["mvp_sloth", "vanish_pro", "sticker_master"] },
        { key: "B", text: "客氣用文字客服拍照回報，快速拿到補償券結束這局", feedback: "冷靜留證據＋快速解決問題，標準進階存活手段 ✨", scores: { sloth: 0, anxiety: 1, delivery: 3, shyness: 1, energy: 5, romance: 0 }, tags: ["calm_facade"] },
        { key: "C", text: "氣自己剛剛為什麼沒看備註內耗十分鐘才慢慢喝完", feedback: "明明不是你的錯還偷偷自責或悶半天，拍拍你 🥹", scores: { sloth: 1, anxiety: 5, delivery: 3, shyness: 3, energy: 1, romance: 0 }, tags: ["night_poet"] },
        { key: "D", text: "立刻拍下來發限動笑說「難道這就是宇宙安排的新口味」", feedback: "不管多荒謬都要先拿出來開玩笑變搞笑題材！🤣", scores: { sloth: 2, anxiety: 0, delivery: 4, shyness: 0, energy: 4, romance: 0 }, tags: ["nonsense_reply"] }
      ]
    },
    {
      id: 27,
      category: "外送與飲食",
      question: "今年喝了這麼多手搖與咖啡，如果一定要選一樣支撐你熬過 2026 的補給品：",
      options: [
        { key: "A", text: "下午三點準時報到的珍奶／濃厚奶茶！沒喝沒靈魂", feedback: "珍奶不是飲料，是社畜合法且必要的水泥（精神支柱）🧋", scores: { sloth: 2, anxiety: 1, delivery: 5, shyness: 1, energy: 2, romance: 0 }, tags: ["delivery_vip"] },
        { key: "B", text: "大杯無糖美式！靠它把臉上的疲倦完美偽裝掉", feedback: "美式支撐著你的穩重外殼，辛苦撐場整年了 ☕", scores: { sloth: 0, anxiety: 3, delivery: 2, shyness: 1, energy: 4, romance: 0 }, tags: ["calm_facade", "high_energy"] },
        { key: "C", text: "深夜便利商店隨便拿的一罐溫牛奶或熱玉米湯", feedback: "陪你在凌晨時分慢慢冷靜下來的微小溫暖 🌙", scores: { sloth: 2, anxiety: 3, delivery: 1, shyness: 3, energy: 2, romance: 2 }, tags: ["night_champ", "pure_love"] },
        { key: "D", text: "懶得下樓買，喝了一整年自家水龍頭濾水壺白開水", feedback: "連手搖都懶得出門拿的被窩與沙發終極信徒 🛌", scores: { sloth: 5, anxiety: 0, delivery: 0, shyness: 5, energy: 2, romance: 0 }, tags: ["quilt_guardian", "fermenting"] }
      ]
    },

    // 10. 跨年與 2027 期望
    {
      id: 28,
      category: "跨年與2027期望",
      question: "眼看日曆就要翻完來到 2027 了，你現在對「今年要過完了」最真實的反應？",
      options: [
        { key: "A", text: "等一下！我寫日期連 2026 都還沒喊順口欸！！", feedback: "感覺上週才剛過完去年，怎麼又要倒數跨年了啦 ⏳", scores: { sloth: 3, anxiety: 2, delivery: 1, shyness: 1, energy: 2, romance: 0 }, tags: ["year_blur"] },
        { key: "B", text: "太好了這堆荒謬鳥事終於翻頁，竟然還活著真猛！", feedback: "穿過各種莫名其妙關卡竟然穩穩活下來，你絕對是 SSR 級奇蹟 ✨", scores: { sloth: 1, anxiety: 2, delivery: 1, shyness: 1, energy: 5, romance: 0 }, tags: ["ssr_spark"] },
        { key: "C", text: "跨年夜只想裹棉被點鹽酥雞看直播，外面好冷不想人擠人", feedback: "把跨年過成史上最舒服被窩守護派對，懂過生活 🛋️", scores: { sloth: 4, anxiety: 0, delivery: 4, shyness: 5, energy: 1, romance: 0 }, tags: ["quilt_guardian", "delivery_vip"] },
        { key: "D", text: "其實有點緊張明年會不會更累，但還是許了幾個小願望", feedback: "帶著一點忐忑也還是準備好往前走一步，抱抱溫柔的你 💛", scores: { sloth: 1, anxiety: 4, delivery: 1, shyness: 2, energy: 3, romance: 2 }, tags: ["night_poet", "pure_love"] }
      ]
    },
    {
      id: 29,
      category: "跨年與2027期望",
      question: "如果能用三個字決定你「2027 年最想要的人生狀態」：",
      options: [
        { key: "A", text: "「睡超飽／準時躺」不要再深夜報復滑手機！", feedback: "把睡眠時數還給身體，2027 先拿回屬於自己的被窩自由 🌙", scores: { sloth: 3, anxiety: 2, delivery: 1, shyness: 2, energy: 2, romance: 0 }, tags: ["night_champ", "fermenting"] },
        { key: "B", text: "「零內耗／鬆一點」少替別人的鳥事抓狂", feedback: "把多餘的情緒消耗通通蛋雕，只留能量愛自己與愛你的人 🌿", scores: { sloth: 1, anxiety: 3, delivery: 1, shyness: 2, energy: 4, romance: 1 }, tags: ["beef_noodle"] },
        { key: "C", text: "「爆暴富／有存款」可以不看價格加珍奶雙倍配料", feedback: "明年一定要少繳網購療癒稅、荷包滿滿安心花 💰", scores: { sloth: 1, anxiety: 2, delivery: 4, shyness: 1, energy: 3, romance: 0 }, tags: ["shopping_victim", "high_energy"] },
        { key: "D", text: "「有人愛／雙向奔赴」今年賠出去的真心都要賺回來", feedback: "給出去這麼多純愛，新的一年換宇宙把偏愛雙倍發還給你 💌", scores: { sloth: 0, anxiety: 2, delivery: 1, shyness: 1, energy: 3, romance: 5 }, tags: ["pure_love"] }
      ]
    },
    {
      id: 30,
      category: "跨年與2027期望",
      question: "最後一張 2026 日曆撕下來以前，你想對撐完這一整年的自己說？",
      options: [
        { key: "A", text: "「雖然一路微崩壞＋擺爛，但還是平安活過來了，很讚！」", feedback: "看淡荒謬還能給自己一個肯定微笑，年度倖存光芒已經亮起 ✨", scores: { sloth: 3, anxiety: 2, delivery: 1, shyness: 1, energy: 4, romance: 0 }, tags: ["ssr_spark"] },
        { key: "B", text: "「老實說今年我真的蠻拼的，只是很少讓人看到而已」", feedback: "表面再淡定穩重，都該好好肯定咬牙撐完每道關卡的自己 ☕", scores: { sloth: 0, anxiety: 3, delivery: 1, shyness: 2, energy: 4, romance: 1 }, tags: ["calm_facade", "high_energy"] },
        { key: "C", text: "「算了沒寫完的檢討等 2027 再檢討，先跨年再說」", feedback: "連年度檢討都能一秒順延到明年，時間跨界擺爛大師 🏆", scores: { sloth: 5, anxiety: 0, delivery: 1, shyness: 2, energy: 1, romance: 0 }, tags: ["year_blur", "mvp_sloth", "sticker_master"] },
        { key: "D", text: "「感謝手機、外送員跟床單，沒有你們我撐不到年底」", feedback: "把感謝頒給全台灣陪你熬夜點餐的夥伴，好暖好真實 🛵", scores: { sloth: 3, anxiety: 1, delivery: 4, shyness: 3, energy: 2, romance: 0 }, tags: ["delivery_vip", "quilt_guardian"] }
      ]
    }
  ];

  // 16 種擴充稱號（含第 16 款 SSR 隱藏款）
  const results = [
    {
      id: "mvp-sloth",
      code: "NO. 01",
      name: "年度擺爛 MVP",
      summary: "2026 唯一達成的目標：有呼吸",
      badgeText: "擺爛殿堂級",
      isSsr: false,
      theme: "oat-milk-minimal",
      tagKey: "mvp_sloth",
      ideal: { sloth: 26, anxiety: 4, delivery: 8, shyness: 16, energy: 6, romance: 1 },
      description:
        "2026 年初立過的十個目標，你到十二月還完好無損地保留著——全部原封不動留給 2027。這年裡你把「先放著再說」與「蛋雕麻煩事」發揮成最高生存智慧。其實能少掉無謂的焦慮、安全穩當地帶著呼吸跨到年底，這本身就是年度最輕鬆勝利！"
    },
    {
      id: "night-poet",
      code: "NO. 02",
      name: "深夜內耗詩人",
      summary: "腦補畫質全年維持 4K",
      badgeText: "4K 小劇場獎",
      isSsr: false,
      theme: "taro-lavender",
      tagKey: "night_poet",
      ideal: { sloth: 8, anxiety: 28, delivery: 6, shyness: 18, energy: 8, romance: 8 },
      description:
        "白天的你安靜又體面，可只要夜深關燈，大腦就準時開啟藍光 4K 重播影院：三年前講錯的那句話、朋友一句已讀、明天會不會出包，通通反覆排演兩百次。你只是比別人多了一顆細膩過頭的心，2027 練習把螢幕關掉一格，留多點溫柔給自己。"
    },
    {
      id: "delivery-vip",
      code: "NO. 03",
      name: "外送平台 VIP",
      summary: "對抗世界的唯一武器是下午茶",
      badgeText: "續命茶飲貢獻王",
      isSsr: false,
      theme: "caramel-apricot",
      tagKey: "delivery_vip",
      ideal: { sloth: 12, anxiety: 8, delivery: 28, shyness: 10, energy: 12, romance: 2 },
      description:
        "回顧整年帳單，如果少了門外叮咚響起的手搖與下午茶外送，你大概撐不過禮拜三下午三點！不管是被工作氣到還是單純慶祝今天沒遲到，一杯微糖去冰加配料都能立刻治癒半條命。2026 外送員跟你絕對算是半個精神家人了。"
    },
    {
      id: "high-energy-master",
      code: "NO. 04",
      name: "高能量存活大師",
      summary: "雖然很累，但你真的撐過來了",
      badgeText: "電力穩定滿格",
      isSsr: false,
      theme: "matcha-sage",
      tagKey: "high_energy",
      ideal: { sloth: 4, anxiety: 8, delivery: 6, shyness: 4, energy: 30, romance: 6 },
      description:
        "別小看 2026 這一年走過來的所有考驗！你偶爾也會喊累想偷懶，可真要上場處理帳單、開會、人情或照顧生活時，你總能找回節奏一步一步把它撐完。在混亂日常裡依然替自己留出一點餘裕與正能量，明年一定會越來越順！"
    },
    {
      id: "beef-noodle-4am",
      code: "NO. 05",
      name: "凌晨 4 點牛肉麵候選人",
      summary: "情緒價值給太滿，明年記得留一半給自己",
      badgeText: "義氣滿點暖爐",
      isSsr: false,
      theme: "sunset-coral",
      tagKey: "beef_noodle",
      ideal: { sloth: 4, anxiety: 14, delivery: 10, shyness: 3, energy: 18, romance: 16 },
      description:
        "朋友半夜emo找你傾訴、同事急事缺救火，你永遠是那個隨傳隨到、甚至凌晨四點都願意陪對方坐下來吃碗牛肉麵的好人選。你的溫暖在 2026 接住了好多人，可是跨進 2027 之前記得先幫自己的碗裡也加一塊大牛腱！"
    },
    {
      id: "year-still-blur",
      code: "NO. 06",
      name: "2026 還沒喊順口就結束了",
      summary: "靈魂還停在去年，身體已經準備跨年",
      badgeText: "時差失控賞",
      isSsr: false,
      theme: "butter-mango",
      tagKey: "year_blur",
      ideal: { sloth: 18, anxiety: 11, delivery: 9, shyness: 13, energy: 14, romance: 2 },
      description:
        "寫西元年份都還會偶爾誤打成去年，感覺春天明明才剛過不久，怎麼街上已經開始掛跨年倒數招牌了！你這一年就在「忙一下／躺一下／發呆一下」之間光速飛逝，時間雖然沒等人，但還好靈魂還保留一點可愛迷糊感。"
    },
    {
      id: "nonsense-reply",
      code: "NO. 07",
      name: "已讀亂回特派員",
      summary: "只要我回得夠荒謬，別人就猜不透我",
      badgeText: "幹話防身大師",
      isSsr: false,
      theme: "strawberry-rose",
      tagKey: "nonsense_reply",
      ideal: { sloth: 12, anxiety: 4, delivery: 8, shyness: 10, energy: 18, romance: 2 },
      description:
        "這年面對各種尷尬長輩訊、突發派工或朋友廢話轟炸，你早就練就「用一張比他更莫名其妙的梗與話術反制全場」的超強護盾！別人永遠抓不到你的真面目，你也在一笑置之裡替自己省下大把內耗力氣，幽默力年度最強。"
    },
    {
      id: "vanish-pro",
      code: "NO. 08",
      name: "人間蒸發專業戶",
      summary: "社交電量長期維持 2%，勿擾模式已焊死",
      badgeText: "省電待機界傳奇",
      isSsr: false,
      theme: "misty-sky-oat",
      tagKey: "vanish_pro",
      ideal: { sloth: 16, anxiety: 8, delivery: 4, shyness: 28, energy: 6, romance: 2 },
      description:
        "紅點破百是日常風景，語音超過二十秒先倒抽一口氣，手機永遠停在勿擾或靜音模式。你不是討厭大家，只是 2026 的社交充電器實在經常接觸不良！只要躲進安靜小角落不接雜訊，你的靈魂就會瞬間回到平靜無敵狀態。"
    },
    {
      id: "pure-love-scarred",
      code: "NO. 09",
      name: "純愛戰士（傷痕累累版）",
      summary: "陪了、聊了、熬夜了，最後真心賠了",
      badgeText: "心碎還不認輸",
      isSsr: false,
      theme: "redbean-plum",
      tagKey: "pure_love",
      ideal: { sloth: 4, anxiety: 13, delivery: 6, shyness: 6, energy: 10, romance: 18 },
      description:
        "2026 你曾經為了某個名字反覆盯著螢幕、為了多聊十分鐘犠牲整夜睡眠、在心裡默默幫忙找過無數次理由。就算最後發現真心有點買單虧損，敢在滿是防備的年代裡還誠實心動的你其實超勇敢！2027 換對的人好好把你捧在手心。"
    },
    {
      id: "fermenting-bread",
      code: "NO. 10",
      name: "佛系發酵中麵包",
      summary: "別人都在內捲，你在床上穩定發酵",
      badgeText: "慢速養氣冠軍",
      isSsr: false,
      theme: "butter-mango",
      tagKey: "fermenting",
      ideal: { sloth: 24, anxiety: 6, delivery: 8, shyness: 16, energy: 8, romance: 2 },
      description:
        "別人整年都在追 KPI 與搶進度條，你在自己的小窩裡像塊剛拌好的麵團般安靜發酵膨脹。看起來好像沒特別拚什麼，其實慢慢養好了底氣、也沒被比較心逼瘋！照這個鬆弛溫度繼續烘焙，出爐一定比誰都香。"
    },
    {
      id: "revenge-night-champ",
      code: "NO. 11",
      name: "報復性熬夜冠軍",
      summary: "凌晨兩點才覺得今天真正屬於自己",
      badgeText: "深夜自由聯盟",
      isSsr: false,
      theme: "taro-lavender",
      tagKey: "night_champ",
      ideal: { sloth: 14, anxiety: 14, delivery: 12, shyness: 12, energy: 10, romance: 4 },
      description:
        "白天全部拿去應付工作與生活雜事了，只有等到深夜一兩點萬籟俱寂、沒人會再傳訊息找你時，你才捨得抱著手機滑個痛快。每天邊對著黑眼圈發誓明天早點睡、明天一點半照樣清醒——這是屬於忙碌大人的自由時間。"
    },
    {
      id: "shopping-victim",
      code: "NO. 12",
      name: "衝動網購受害者",
      summary: "沒在買東西，只是在繳療癒稅",
      badgeText: "免運湊單戰神",
      isSsr: false,
      theme: "sunset-coral",
      tagKey: "shopping_victim",
      ideal: { sloth: 12, anxiety: 14, delivery: 26, shyness: 8, energy: 10, romance: 2 },
      description:
        "這一年每當覺得生活有點苦、開會開到快厭世，你指尖就會自動滑進購物車按下結帳！看著玄關堆起的小包裹，其實你不是在花錢買多餘廢物，而是很努力替平淡的日子買來一點開箱的期待感。明年記得先檢查有沒有重複買同款喔！"
    },
    {
      id: "calm-facade",
      code: "NO. 13",
      name: "表面穩重系大人",
      summary: "看起來很靠譜，其實內心天天想尖叫",
      badgeText: "演技派滿分",
      isSsr: false,
      theme: "cocoa-roast",
      tagKey: "calm_facade",
      ideal: { sloth: 6, anxiety: 18, delivery: 8, shyness: 12, energy: 22, romance: 4 },
      description:
        "大家遇事總習慣回頭找你，因為你 2026 一整年都戴著從容冷靜、禮貌妥當的面具接住每件事；可只有睡前關上房門那刻，才敢把忍了一天的白眼翻好翻滿！能扛得住是真本事，明年偶爾也讓身邊的人聽見你想尖叫的聲音吧。"
    },
    {
      id: "sticker-master",
      code: "NO. 14",
      name: "貼圖敷衍宗師",
      summary: "一張貓咪貼圖就能終結所有尷尬對話",
      badgeText: "表情包外交家",
      isSsr: false,
      theme: "strawberry-rose",
      tagKey: "sticker_master",
      ideal: { sloth: 24, anxiety: 4, delivery: 6, shyness: 25, energy: 14, romance: 1 },
      description:
        "千言萬語比不上你手機裡收藏的那幾張圓滾滾貓咪或微笑點頭貼圖！無論面對主管交代、親戚群組還是不想續聊的邀請，你都能零秒發出一張禮貌又不失可愛的貼圖漂亮落地，用最少文字守住整年平和。"
    },
    {
      id: "quilt-guardian",
      code: "NO. 15",
      name: "週末被窩守護神",
      summary: "只要不出門，世界就傷害不到我",
      badgeText: "居家結界滿等",
      isSsr: false,
      theme: "oat-milk-minimal",
      tagKey: "quilt_guardian",
      ideal: { sloth: 22, anxiety: 6, delivery: 10, shyness: 24, energy: 8, romance: 2 },
      description:
        "2026 最可靠的精神堡壘就是你那張溫暖軟綿綿的床！只要假日把外出服脫掉、拉高被子、切換成睡衣待機模式，外面不管塞車下雨還是有人情緒勒索，全都進不了你的結界！你是全台灣最會用宅力保護心臟的小精靈。"
    },
    {
      id: "survivor-ssr",
      code: "SSR · 隱藏款",
      name: "2026 倖存者（SSR）",
      summary: "經歷一堆荒謬鳥事竟然還活著，你超棒！",
      badgeText: "★ SSR 稀有隱藏認證",
      isSsr: true,
      theme: "butter-mango",
      tagKey: "ssr_spark",
      ideal: { sloth: 10, anxiety: 14, delivery: 10, shyness: 10, energy: 26, romance: 6 },
      description:
        "恭喜解鎖本年度最稀有的隱藏金卡認證！這一年你照樣碰過無數莫名其妙的突發狀況、偶爾也偷懶與深夜懷疑人生，但你沒被這些瑣碎擊倒，反而在摔倒、大笑、吃飽、睡一覺之後又一路活跳跳撐到了今天。給你一枚 2026 最高級的倖存者星光印章！"
    }
  ];

  // 從 30 題大題庫依面向不重複隨機抽出 8 題（優先涵蓋 8 個不同生活面向）
  function drawBalanced8Questions() {
    const byCat = {};
    questionBank.forEach((q) => {
      if (!byCat[q.category]) byCat[q.category] = [];
      byCat[q.category].push(q);
    });
    const cats = Object.keys(byCat);
    for (let i = cats.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = cats[i];
      cats[i] = cats[j];
      cats[j] = tmp;
    }
    const picked = cats.slice(0, 8).map((cat) => {
      const list = byCat[cat];
      return list[Math.floor(Math.random() * list.length)];
    });
    // 洗牌 8 題登場順序
    for (let i = picked.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = picked[i];
      picked[i] = picked[j];
      picked[j] = tmp;
    }
    return picked;
  }

  function evaluateResult(answers) {
    const dims = { sloth: 0, anxiety: 0, delivery: 0, shyness: 0, energy: 0, romance: 0 };
    const tagCounts = {};
    answers.forEach((opt) => {
      if (!opt) return;
      if (opt.scores) {
        Object.keys(dims).forEach((k) => {
          dims[k] += opt.scores[k] || 0;
        });
      }
      if (Array.isArray(opt.tags)) {
        opt.tags.forEach((t) => {
          tagCounts[t] = (tagCounts[t] || 0) + 1;
        });
      }
    });

    // 隱藏 SSR 條件：選中至少 3 個 ssr_spark 荒謬中求生存選項，且兼具真實拉扯（sloth+anxiety>=10）與能量
    const ssrCount = tagCounts.ssr_spark || 0;
    if (ssrCount >= 3 && dims.energy >= 18 && dims.sloth + dims.anxiety >= 10) {
      return { item: results.find((r) => r.id === "survivor-ssr"), dims, tagCounts };
    }

    // 一般 15 種結果（不含自動被歐氏吸走的 SSR，除上述條件觸發外保持隱藏驚喜）
    const candidates = results.filter((r) => r.id !== "survivor-ssr");
    let best = candidates[0];
    let bestScore = Infinity;

    candidates.forEach((cand) => {
      let sumSq = 0;
      Object.keys(dims).forEach((d) => {
        const diff = dims[d] - (cand.ideal[d] || 0);
        sumSq += diff * diff;
      });
      const dist = Math.sqrt(sumSq);
      const bonus = (tagCounts[cand.tagKey] || 0) * 8.2;
      const eff = dist - bonus;
      if (eff < bestScore) {
        bestScore = eff;
        best = cand;
      }
    });

    return { item: best, dims, tagCounts };
  }

  // 生成三項趣味動態「ㄅ級分」（Taiwan Bopomofo Report Transcript）
  function computeBopomofoGrades(dims, item) {
    // 1. 財運／荷包指數
    let moneyG, moneyNote;
    if (dims.delivery >= 22) {
      moneyG = "ㄇ";
      moneyNote = "滿手包裹";
    } else if (dims.delivery >= 14) {
      moneyG = "ㄆ";
      moneyNote = "飄去手搖";
    } else if (dims.energy >= 24 && dims.delivery <= 10) {
      moneyG = "ㄅ";
      moneyNote = "保管極佳";
    } else if (dims.sloth >= 22) {
      moneyG = "ㄙ";
      moneyNote = "省錢宅流";
    } else {
      moneyG = "ㄉ";
      moneyNote = "打平過關";
    }

    // 2. 睡飽指數
    let sleepG, sleepNote;
    if (dims.sloth >= 24) {
      sleepG = "ㄊ";
      sleepNote = "躺好躺滿";
    } else if (dims.energy >= 26 && dims.anxiety <= 10) {
      sleepG = "ㄅ";
      sleepNote = "飽足回血";
    } else if (dims.anxiety >= 20) {
      sleepG = "ㄎ";
      sleepNote = "困但還在想";
    } else if ((item && item.id === "revenge-night-champ") || dims.sloth + dims.delivery >= 28) {
      sleepG = "ㄗ";
      sleepNote = "自由熬夜";
    } else {
      sleepG = "ㄇ";
      sleepNote = "勉強達標";
    }

    // 3. 情緒穩定度
    let moodG, moodNote;
    if (item && item.isSsr) {
      moodG = "ㄅ";
      moodNote = "爆強倖存";
    } else if (dims.anxiety >= 22) {
      moodG = "ㄐ";
      moodNote = "尖叫靜音";
    } else if (dims.romance >= 18) {
      moodG = "ㄋ";
      moodNote = "內心澎湃";
    } else if (dims.shyness >= 22) {
      moodG = "ㄉ";
      moodNote = "淡定已讀";
    } else if (dims.energy >= 22) {
      moodG = "ㄨ";
      moodNote = "穩住全場";
    } else {
      moodG = "ㄙ";
      moodNote = "鬆弛擺爛";
    }

    return [
      { label: "財運荷包", grade: moneyG, note: moneyNote },
      { label: "睡飽指數", grade: sleepG, note: sleepNote },
      { label: "情緒穩定", grade: moodG, note: moodNote }
    ];
  }

  // 2027 開運建議 / 避雷提醒
  function getAdviceFor2027(item) {
    const map = {
      "mvp-sloth": { lucky: "先訂一個「每週散步 15 分鐘」超迷你目標就能無痛升級", avoid: "年底一次性大清倉沒做的待辦，容易原地嚇暈" },
      "night-poet": { lucky: "睡前手機放離床一步遠，換點小夜燈聽輕柔 podcast", avoid: "半夜一點點開前任、前同事或舊聊天紀錄回顧" },
      "delivery-vip": { lucky: "每週選一天嘗試自己買兩樣菜加蛋煮熱湯省運費", avoid: "為了湊免運多加三個根本不會用到的熱賣小物" },
      "high-energy-master": { lucky: "替行事曆固定劃出半天「完全不安排任何人的空白日」", avoid: "什麼局與幫忙都一口答應，記得留點力氣給自己" },
      "beef-noodle-4am": { lucky: "收到別人訴苦前先確認今天自己精神還剩幾格再接單", avoid: "無條件當全宇宙的免費深夜情緒回收桶" },
      "year-still-blur": { lucky: "買一本可愛桌曆或手帳，每週五用三行寫下快樂小事", avoid: "一直跟朋友開玩笑說「今年又毀了」拖延出發" },
      "nonsense-reply": { lucky: "保留可愛幹話幽默感，碰到真在意的人記得多講半句真心話", avoid: "重要溝通也全都用迷因梗帶過，小心被誤會沒在聽" },
      "vanish-pro": { lucky: "偶爾主動敲一位久違想見的好友去吃頓安靜早午餐", avoid: "把所有想關心你的人一起關在勿擾門外失聯半年" },
      "pure-love-scarred": { lucky: "把這份體貼跟儀式感先投資給自己的生活與穿搭", avoid: "看到已讀不回或冷敷衍還幫對方編完一整季劇本" },
      "fermenting-bread": { lucky: "找一個不需要趕死線的小嗜好讓發酵生活多了金黃脆皮", avoid: "休假超過三天連太陽都沒曬到一點點，容易小低落" },
      "revenge-night-champ": { lucky: "下班後留 30 分鐘什麼都不做，就不會把自由全擠到半夜", avoid: "半夜一點半又開始覺得自己整天太廢開啟無止盡短影音" },
      "shopping-victim": { lucky: "購物車放滿後先睡一覺，醒來還超想買再快樂下單", avoid: "看到「限時倒數最後 3 小時」紅色字體就閉眼刷卡" },
      "calm-facade": { lucky: "允許自己在兩三位真正信任的朋友面前坦白「其實我好累」", avoid: "什麼苦水與委屈都靠一杯冰美式硬吞下去" },
      "sticker-master": { lucky: "挑幾張新年喜氣貼圖當破冰道具，順便聯絡久違朋友", avoid: "對最在乎你的對象也只回一顆按讚或貓貓貼圖" },
      "quilt-guardian": { lucky: "偶爾在晴天午後帶杯咖啡出門曬曬 20 分鐘太陽再回家躺", avoid: "假日外送連點三餐完全忘記窗外今天到底是什麼天氣" },
      "survivor-ssr": { lucky: "繼續帶著你這份打不倒的幽默與韌性迎接閃亮 2027！", avoid: "忘了替挺過一堆鳥事的自己買一塊蛋糕或喝杯珍奶慶祝" }
    };
    return map[item.id] || map["high-energy-master"];
  }

  return {
    svgs,
    questionBank,
    results,
    drawBalanced8Questions,
    evaluateResult,
    computeBopomofoGrades,
    getAdviceFor2027
  };
})();

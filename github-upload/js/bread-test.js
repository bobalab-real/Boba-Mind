/* Boba Mind - /bread-test 麵包心理測評設定（由共用 quiz-engine.js 驅動） */
(function () {
  "use strict";

  const { questionBank, breadTypes } = window.BreadQuizData;
  const { getSvg } = window.BreadQuizIllustrations;

  const config = {
    quizKey: "bread",
    quizTitle: "你今天是什麼麵包？",
    questionsPerRun: 15,
    dimensions: ["hard", "sweet", "social", "chaos", "chill"],
    statMeta: [
      { key: "hard", label: "固執硬度", color: "#9C7B65", min: 0, max: 195 },
      { key: "sweet", label: "感性甜度", color: "#D88C8E", min: 0, max: 185 },
      { key: "social", label: "社交酥脆", color: "#E6BA67", min: -20, max: 190 },
      { key: "chaos", label: "失控崩壞", color: "#DF9A6E", min: 0, max: 190 },
      { key: "chill", label: "發酵擺爛", color: "#8FA776", min: 0, max: 190 }
    ],
    questions: questionBank,
    results: breadTypes,
    getSvg: (id) => getSvg(id),
    issueLabel: "BOBA MIND · ISSUE 01",
    kickerText: "你今天出爐的身分是——",
    boxALabel: "💚 最佳拍檔",
    boxBLabel: "⚡ 天生天敵",
    boxAKey: "bestPartner",
    boxBKey: "nemesis",
    tipKey: "luckyItem",
    filePrefix: "bobamind-bread",
    canonicalUrl: "https://bobamind.com/bread-test",
    footerDomainLabel: "bobamind.com/bread-test · Boba Mind 療癒系人格誌",
    loadingSteps: [
      { title: "正在揉 15 份小麵團...", sub: "為你測量今日的甜度與發酵程度" },
      { title: "烤箱慢慢升溫中...", sub: "好像有一點點草莓醬準備溢出來了" },
      { title: "即將出爐！正在蓋上小印章", sub: "你的今日麵包身分證馬上完成" }
    ],
    getStageLabel: (num) => {
      if (num <= 3) return "麵團剛醒來，輕輕揉捏中";
      if (num <= 6) return "慢慢發酵，找出真實輪廓";
      if (num <= 10) return "進爐烘焙中・香氣漸濃";
      if (num <= 13) return "表面微微上色・快好了";
      return "最後一步・準備出爐揭曉";
    },
    buildSocialText: (bread, url) => {
      const kws = bread.keywords.map((k) => `#${k}`).join(" ");
      return [
        `🥐 我在 Boba Mind 測出今日麵包是【${bread.name}】！`,
        bread.resonanceQuote,
        kws,
        `💚 最佳拍檔：${bread.bestPartner}`,
        `⚡ 天生天敵：${bread.nemesis}`,
        `來測測你是哪一款麵包 👉 ${url}`,
        "#BobaMind #麵包心理測評"
      ].join("\n");
    },
    buildLinkCopyText: (bread) => `我在 Boba Mind 測出今天自己是「${bread.name}」`
  };

  window.BobaQuizEngine.initBobaQuiz(config);
})();

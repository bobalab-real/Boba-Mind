/* Boba Mind - ISSUE 04：大人等級認證測驗 完整題庫、Lv.0～Lv.9 等級與手繪證書插圖 */
window.BobaAdultLevelData = (function () {
  const INK = "#433229";

  function wrapSvg(inner) {
    return `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;
  }

  const svgs = {
    hero: wrapSvg(`
      <ellipse cx="80" cy="136" rx="52" ry="9" fill="#E8D8C8"/>
      <rect x="28" y="34" width="104" height="88" rx="14" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <rect x="35" y="41" width="90" height="74" rx="9" fill="#FAF4EC" stroke="#D5C5B5" stroke-width="1.5" stroke-dasharray="4 3"/>
      <rect x="44" y="54" width="32" height="36" rx="8" fill="#F6DFDD" stroke="${INK}" stroke-width="2"/>
      <circle cx="60" cy="68" r="7" fill="#FFFDF9" stroke="${INK}" stroke-width="1.8"/>
      <path d="M51 85 C52 78 68 78 69 85" fill="#D88C8E" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M84 58 H115 M84 69 H111 M84 80 H104" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="105" cy="96" r="15" fill="#F7E3E4" stroke="#B75D62" stroke-width="2" stroke-dasharray="3 2"/>
      <path d="M98 96 L103 101 L113 91" stroke="#B75D62" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M124 26 L126 32 L132 34 L126 36 L124 42 L122 36 L116 34 L122 32 Z" fill="#F2CB77" stroke="${INK}" stroke-width="1.5"/>
    `),
    loading: wrapSvg(`
      <ellipse cx="80" cy="136" rx="46" ry="8" fill="#E8D8C8"/>
      <rect x="64" y="28" width="32" height="24" rx="12" fill="#E7C7A5" stroke="${INK}" stroke-width="2.4"/>
      <path d="M71 52 L66 78 H94 L89 52 Z" fill="#D8B38E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="44" y="78" width="72" height="20" rx="6" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <rect x="52" y="98" width="56" height="8" rx="3" fill="#D88C8E" stroke="${INK}" stroke-width="2"/>
      <rect x="34" y="114" width="92" height="14" rx="6" fill="#F5EDE2" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="118" cy="48" r="11" fill="#F7E5E5" stroke="#B75D62" stroke-width="1.8" stroke-dasharray="3 2"/>
      <path d="M114 48 H122 M118 44 V52" stroke="#B75D62" stroke-width="2" stroke-linecap="round"/>
    `),
    "lv-0": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#F0DDE0"/>
      <circle cx="80" cy="80" r="40" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <path d="M68 42 C66 32 76 28 80 35 C84 28 94 32 90 42" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" fill="#F7E5E5"/>
      <ellipse cx="80" cy="90" rx="14" ry="11" fill="#F5BFC2" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="80" cy="90" r="5" fill="#D88C8E" stroke="${INK}" stroke-width="1.8"/>
      <path d="M56 72 Q62 67 68 72 M92 72 Q98 67 104 72" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <ellipse cx="54" cy="81" rx="5" ry="2.8" fill="#D88C8E" opacity="0.65"/>
      <ellipse cx="106" cy="81" rx="5" ry="2.8" fill="#D88C8E" opacity="0.65"/>
      <path d="M114 44 L126 56 M126 44 L114 56" stroke="#B75D62" stroke-width="2.2" stroke-linecap="round"/>
    `),
    "lv-1": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#F2E4CE"/>
      <circle cx="80" cy="88" r="34" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <path d="M46 72 C46 50 114 50 114 72 Z" fill="#F2CB77" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M44 72 H122" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="80" cy="53" r="4" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <circle cx="67" cy="90" r="2.6" fill="${INK}"/>
      <circle cx="93" cy="90" r="2.6" fill="${INK}"/>
      <path d="M74 99 Q80 104 86 99" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="58" cy="95" rx="4.5" ry="2.5" fill="#D88C8E" opacity="0.65"/>
      <ellipse cx="102" cy="95" rx="4.5" ry="2.5" fill="#D88C8E" opacity="0.65"/>
      <rect x="96" y="96" width="26" height="22" rx="6" fill="#D88C8E" stroke="${INK}" stroke-width="2"/>
      <path d="M104 107 H114" stroke="#FFFDF9" stroke-width="2" stroke-linecap="round"/>
    `),
    "lv-2": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="8" fill="#DCE6EC"/>
      <rect x="44" y="42" width="72" height="84" rx="12" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <path d="M56 58 H104 M56 70 H92 M56 82 H98" stroke="#B7A396" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M58 98 H88" stroke="#D88C8E" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="66" cy="50" r="1.5" fill="${INK}"/>
      <path d="M108 86 C113 94 113 101 108 101 C103 101 103 94 108 86 Z" fill="#9BB8D0" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="96" cy="108" r="15" fill="#F9E5E5" stroke="#B75D62" stroke-width="2"/>
      <path d="M90 112 Q96 105 102 112" stroke="#B75D62" stroke-width="2" stroke-linecap="round"/>
      <circle cx="91" cy="104" r="1.8" fill="#B75D62"/><circle cx="101" cy="104" r="1.8" fill="#B75D62"/>
    `),
    "lv-3": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#E8DFD2"/>
      <rect x="42" y="44" width="76" height="78" rx="16" fill="#F5EDE2" stroke="${INK}" stroke-width="2.5"/>
      <rect x="58" y="34" width="44" height="16" rx="7" fill="#D8C2AE" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="80" cy="42" r="2.5" fill="#FFFDF9"/>
      <path d="M62 74 H72 M88 74 H98" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M72 88 H88" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <rect x="56" y="100" width="48" height="14" rx="7" fill="#E4ECD9" stroke="#8FA776" stroke-width="1.8"/>
      <circle cx="80" cy="107" r="2.5" fill="#8FA776"/>
      <circle cx="122" cy="54" r="11" fill="#F2CB77" stroke="${INK}" stroke-width="2"/>
      <path d="M119 51 Q122 47 125 51 Q125 54 122 55 V57" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    `),
    "lv-4": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="8" fill="#E3EBD8"/>
      <path d="M36 92 H124 L118 118 C116 125 110 128 102 128 H58 C50 128 44 125 42 118 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="116" y="97" width="18" height="9" rx="4" fill="#D88C8E" stroke="${INK}" stroke-width="2"/>
      <path d="M46 92 C48 70 68 62 82 64 C98 62 112 72 114 92 Z" fill="#EAF1E2" stroke="${INK}" stroke-width="2.3"/>
      <circle cx="66" cy="78" r="7" fill="#F2CB77" stroke="${INK}" stroke-width="1.8"/>
      <rect x="86" y="72" width="13" height="13" rx="3" transform="rotate(10 86 72)" fill="#E7C29E" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="68" cy="108" r="2.4" fill="${INK}"/>
      <circle cx="92" cy="108" r="2.4" fill="${INK}"/>
      <path d="M76 113 Q80 117 84 113" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `),
    "lv-5": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#EBD7CE"/>
      <path d="M56 54 H104 L98 122 C97 127 93 130 87 130 H73 C67 130 63 127 62 122 Z" fill="#F5EDE2" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M60 80 C70 84 90 76 100 80 L98 122 C97 126 93 128 87 128 H73 C67 128 63 126 62 122 Z" fill="#E3C4A4"/>
      <path d="M52 54 H108" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M80 28 V92" stroke="#D88C8E" stroke-width="5" stroke-linecap="round"/>
      <path d="M80 28 V92" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="72" cy="117" r="4" fill="${INK}"/><circle cx="81" cy="120" r="4" fill="${INK}"/><circle cx="89" cy="116" r="4" fill="${INK}"/>
      <circle cx="70" cy="95" r="2.3" fill="${INK}"/><circle cx="90" cy="95" r="2.3" fill="${INK}"/>
      <path d="M76 101 Q80 105 84 101" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="116" cy="116" r="11" fill="#F2CB77" stroke="${INK}" stroke-width="2"/>
      <path d="M116 110 V122 M112 114 H120 M112 118 H120" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
    `),
    "lv-6": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#E2D5CA"/>
      <path d="M44 70 H110 L104 118 C102 124 96 128 88 128 H66 C58 128 52 124 50 118 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <path d="M110 78 H120 C126 78 128 96 118 98 H107" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="M48 76 H106 L102 92 H52 Z" fill="#C9A88D"/>
      <rect x="64" y="54" width="26" height="14" rx="5" fill="#433229"/>
      <circle cx="66" cy="96" r="2.5" fill="${INK}"/><circle cx="88" cy="96" r="2.5" fill="${INK}"/>
      <path d="M62 88 H71 M83 88 H92" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M73 104 H81" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M62 42 Q58 34 65 28 M84 42 Q80 34 87 28" stroke="#D88C8E" stroke-width="2" stroke-linecap="round"/>
    `),
    "lv-7": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="8" fill="#E6D5D4"/>
      <circle cx="80" cy="80" r="38" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <rect x="52" y="66" width="23" height="14" rx="5" fill="#433229"/>
      <rect x="85" y="66" width="23" height="14" rx="5" fill="#433229"/>
      <path d="M75 72 H85" stroke="${INK}" stroke-width="2.5"/>
      <path d="M57 70 H64" stroke="#FFFDF9" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M90 70 H97" stroke="#FFFDF9" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M70 94 Q80 101 90 94" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M36 52 C32 44 40 38 46 44 M124 106 C128 114 120 120 114 114" stroke="#8FA776" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M114 34 L116 40 L122 42 L116 44 L114 50 L112 44 L106 42 L112 40 Z" fill="#F2CB77" stroke="${INK}" stroke-width="1.5"/>
    `),
    "lv-8": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="8" fill="#DDE7D4"/>
      <circle cx="80" cy="80" r="38" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <path d="M80 42 A38 38 0 0 1 80 118 A19 19 0 0 1 80 80 A19 19 0 0 0 80 42 Z" fill="#E9DAC7" stroke="${INK}" stroke-width="2"/>
      <circle cx="80" cy="61" r="5" fill="${INK}"/>
      <circle cx="80" cy="99" r="5" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <rect x="98" y="34" width="32" height="22" rx="6" fill="#EAF1E2" stroke="${INK}" stroke-width="2"/>
      <path d="M106 45 H122" stroke="#8FA776" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M30 48 C26 42 32 36 38 40 M124 108 C128 114 122 120 116 116" stroke="#D88C8E" stroke-width="2.4" stroke-linecap="round"/>
    `),
    "lv-9": wrapSvg(`
      <ellipse cx="80" cy="136" rx="52" ry="9" fill="#F0DFC2"/>
      <!-- 金色皇冠與傳奇高麗菜湯鍋 -->
      <path d="M52 46 L60 28 L72 38 L80 24 L88 38 L100 28 L108 46 Z" fill="#F2CB77" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M38 82 H122 L116 120 C115 126 108 130 100 130 H60 C52 130 45 126 44 120 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <path d="M30 82 H38 M122 82 H130" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <path d="M46 82 C46 62 66 56 80 58 C94 56 114 62 114 82 Z" fill="#CBE0B6" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="64" cy="70" r="8" fill="#FFFDF9" stroke="${INK}" stroke-width="1.8"/><circle cx="64" cy="70" r="4" fill="#F2B863"/>
      <circle cx="96" cy="71" r="8" fill="#FFFDF9" stroke="${INK}" stroke-width="1.8"/><circle cx="96" cy="71" r="4" fill="#F2B863"/>
      <circle cx="68" cy="105" r="2.5" fill="${INK}"/><circle cx="92" cy="105" r="2.5" fill="${INK}"/>
      <path d="M74 111 Q80 116 86 111" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M126 30 L128 35 L133 37 L128 39 L126 44 L124 39 L119 37 L124 35 Z" fill="#F7E5E5" stroke="${INK}" stroke-width="1.4"/>
    `)
  };

  // 10 題台灣日常大人行為學：每題對應 4 個選項、分數權重（0 / 3 / 7 / 10，總分 0~100）與幽默吐槽回饋
  const questions = [
    {
      id: 1,
      question: "半夜突然重感冒發燒，隔天要自己掛號看診時，你通常怎麼做？",
      options: [
        {
          key: "A",
          text: "先傳 LINE 問媽要看哪科，希望她陪我去",
          score: 0,
          feedback: "靈魂還住在兒童健保卡年代，媽媽永遠是你的 119 🥹",
          scores: { survival: 4, taichi: 6, wallet: 10, calm: 5 }
        },
        {
          key: "B",
          text: "用 App 看醫生評價跟等待人數，線上掛好壓線進診間",
          score: 10,
          feedback: "連等號時間都能精算到分鐘，這就是時間管理大師！",
          scores: { survival: 20, taichi: 16, wallet: 15, calm: 18 }
        },
        {
          key: "C",
          text: "自己走進診所掛號，但跟櫃台講完話超想回家躲起來",
          score: 4,
          feedback: "已經跨出第一步了，雖然社交電量瞬間掉一半 🥲",
          scores: { survival: 12, taichi: 8, wallet: 14, calm: 10 }
        },
        {
          key: "D",
          text: "先去超商買退燒飲料硬撐，燒不退才認命找診所",
          score: 7,
          feedback: "標準社畜拖延術，身體快抗議了才肯面對現實。",
          scores: { survival: 16, taichi: 12, wallet: 12, calm: 14 }
        }
      ]
    },
    {
      id: 2,
      question: "冷氣不冷要找房東處理，或包裹寄錯要打給客服交涉，你的第一反應？",
      options: [
        {
          key: "A",
          text: "開文字客服或錄影傳給房東，客氣但條理分明要求處理期限",
          score: 10,
          feedback: "留對話紀錄又自帶底線，房東跟客服最怕遇到這種高手！",
          scores: { survival: 18, taichi: 20, wallet: 16, calm: 20 }
        },
        {
          key: "B",
          text: "看到「請撥打 0800」靈魂先登出，在心中演練講稿 20 分鐘",
          score: 0,
          feedback: "講電話真的超可怕！光聽嘟嘟聲心跳就飆到一百八 📵",
          scores: { survival: 4, taichi: 4, wallet: 8, calm: 4 }
        },
        {
          key: "C",
          text: "咬牙撥出去，語氣越講越像在跟對方道歉「不好意思麻煩了」",
          score: 4,
          feedback: "明明是受害者卻狂說不好意思，善良到讓人心疼啦 😂",
          scores: { survival: 10, taichi: 12, wallet: 10, calm: 9 }
        },
        {
          key: "D",
          text: "先找找有沒有朋友遇過類似狀況，確定自己站得住腳再聯絡",
          score: 7,
          feedback: "懂得先做功課再出招，穩重感有出來了喔。",
          scores: { survival: 15, taichi: 15, wallet: 14, calm: 15 }
        }
      ]
    },
    {
      id: 3,
      question: "過年或聚餐時，親戚突然笑咪咪問你「現在薪水多少？有年終嗎？」",
      options: [
        {
          key: "A",
          text: "笑笑說「剛好夠吃飽跟繳房租啦～阿姨那表哥最近高就哪裡？」",
          score: 10,
          feedback: "太極推手把球直接反彈給表哥！宗師級閃避請受我一拜 ☯️",
          scores: { survival: 16, taichi: 22, wallet: 15, calm: 18 }
        },
        {
          key: "B",
          text: "緊張到整個人當機，老實報出實領金額後才後悔莫及",
          score: 0,
          feedback: "全場親戚瞬間記住你的底薪了，下次記得先假裝喝飲料 😭",
          scores: { survival: 6, taichi: 4, wallet: 8, calm: 6 }
        },
        {
          key: "C",
          text: "含糊說「就一般般啦」，接著低頭狂夾高麗菜掩飾尷尬",
          score: 4,
          feedback: "高麗菜救場成功！嘴裡有食物就不用接話，聰明。",
          scores: { survival: 12, taichi: 12, wallet: 12, calm: 10 }
        },
        {
          key: "D",
          text: "反問「那阿姨覺得現在台北生活要多少才夠？」輕鬆轉移話題",
          score: 7,
          feedback: "已學會用反問掌控節奏，社畜防身術漸入佳境。",
          scores: { survival: 14, taichi: 18, wallet: 14, calm: 15 }
        }
      ]
    },
    {
      id: 4,
      question: "五月報稅季或收到水電費、卡費繳費通知時，你的處理節奏是？",
      options: [
        {
          key: "A",
          text: "研究哪張卡綁定繳稅回饋最高，五月初準時一鍵解決",
          score: 10,
          feedback: "連繳稅都能順便賺回饋，連銀行客服都要喊你一聲前輩 💰",
          scores: { survival: 20, taichi: 14, wallet: 22, calm: 18 }
        },
        {
          key: "B",
          text: "盯著稅額試算跟條碼完全看不懂，截圖傳給家人求救",
          score: 0,
          feedback: "自然人憑證與繳費代號簡直像外星文，需要家庭救援隊 🆘",
          scores: { survival: 5, taichi: 6, wallet: 5, calm: 6 }
        },
        {
          key: "C",
          text: "設定自動扣款省得動腦，偶爾壓線才發現差點沒繳到",
          score: 7,
          feedback: "靠科技與一點點幸運撐住大人尊嚴，過關！",
          scores: { survival: 15, taichi: 12, wallet: 15, calm: 14 }
        },
        {
          key: "D",
          text: "拖到截止前兩天才抱著手機猛按，繳完心率直接破百",
          score: 3,
          feedback: "壓線雖然沒滯納金，但每年五月都在上演極限心跳 💓",
          scores: { survival: 10, taichi: 9, wallet: 10, calm: 8 }
        }
      ]
    },
    {
      id: 5,
      question: "下班興沖沖想去全聯或市場買菜自煮省錢，站在生鮮區時的真實狀況？",
      options: [
        {
          key: "A",
          text: "拿了一盒即期打折便當跟青菜盒，最後結帳的都是微波熟食",
          score: 3,
          feedback: "想變賢慧的心是真的，但廚藝與體力終究向超商投降了 🍱",
          scores: { survival: 12, taichi: 10, wallet: 12, calm: 10 }
        },
        {
          key: "B",
          text: "拍大顆高麗菜傳群組問：「這怎麼挑？梗白一點好還是綠一點？」",
          score: 0,
          feedback: "買顆高麗菜像在考植物學期末考，沒關係外送平台很歡迎你 🥬",
          scores: { survival: 6, taichi: 8, wallet: 6, calm: 7 }
        },
        {
          key: "C",
          text: "熟練挑好特價高麗菜跟兩盒蛋，心裡盤算能煮三餐配湯麵",
          score: 10,
          feedback: "高麗菜煮蛋智慧王就是你！物價上漲也撼動不了你的廚房 🍳",
          scores: { survival: 22, taichi: 14, wallet: 20, calm: 18 }
        },
        {
          key: "D",
          text: "照食譜買齊特定幾樣蔬菜跟肉片，多餘材料先不亂拿",
          score: 7,
          feedback: "不買進用不完的食材放到腐爛，已經贏過 70% 租屋族了！",
          scores: { survival: 16, taichi: 12, wallet: 16, calm: 15 }
        }
      ]
    },
    {
      id: 6,
      question: "朋友聚會大家在群組卡關「等下要吃什麼？」，通常都怎麼推進？",
      options: [
        {
          key: "A",
          text: "跟大家一樣打「都可以呀～看你們」，等別人丟出連結",
          score: 3,
          feedback: "萬用「都可以」免責聲明啟動，把難題優雅推給別人 😂",
          scores: { survival: 9, taichi: 14, wallet: 10, calm: 11 }
        },
        {
          key: "B",
          text: "光看大家各說各話就覺得慌，默默祈禱不要點名我做決定",
          score: 0,
          feedback: "「吃什麼」簡直是當代人類最可怕的哲學問答題 😵‍💫",
          scores: { survival: 5, taichi: 6, wallet: 9, calm: 6 }
        },
        {
          key: "C",
          text: "直接丟三家評價好又有位子的店給大家投票，訂位順手處理完",
          score: 10,
          feedback: "每個朋友圈都要供奉一位這種活菩薩，請大家幫你付飲料錢 🙌",
          scores: { survival: 20, taichi: 20, wallet: 14, calm: 18 }
        },
        {
          key: "D",
          text: "根據上次吃過的清單快速篩掉地雷，提一兩個具體方向",
          score: 7,
          feedback: "有記憶點又體貼的提案幫手，聚會效率瞬間加倍。",
          scores: { survival: 16, taichi: 16, wallet: 14, calm: 15 }
        }
      ]
    },
    {
      id: 7,
      question: "月初打開信用卡帳單與網銀扣款明細那一刻，你內心的寫照是？",
      options: [
        {
          key: "A",
          text: "看清楚每一筆明細，把非必要訂閱退掉並調整下個月預算",
          score: 10,
          feedback: "情緒零波動還能順手斷捨離訂閱制，你是財務機器人嗎 🧾",
          scores: { survival: 18, taichi: 14, wallet: 22, calm: 20 }
        },
        {
          key: "B",
          text: "默默感嘆「怎麼上個月沒買什麼就變這樣」，邊喝珍奶邊認命還清",
          score: 7,
          feedback: "荷包痛歸痛，手上這杯手搖就是大人世界最後的溫柔 🧋",
          scores: { survival: 15, taichi: 14, wallet: 14, calm: 15 }
        },
        {
          key: "C",
          text: "「這筆 1890 元是哪個失憶的我刷的？！」看到總額差點哭出來",
          score: 3,
          feedback: "刷卡一時爽，帳單火葬場，上個月的自己真的太欠扁了 💸",
          scores: { survival: 10, taichi: 9, wallet: 7, calm: 8 }
        },
        {
          key: "D",
          text: "帳單通知跳出來那刻直接把螢幕蓋住，決定晚點有勇氣再打開",
          score: 0,
          feedback: "只要我不點開 App，這筆帳單就還只是個傳說（並沒有）🙈",
          scores: { survival: 4, taichi: 6, wallet: 3, calm: 4 }
        }
      ]
    },
    {
      id: 8,
      question: "不小心熬夜滑手機或追劇到凌晨三點，隔天早八要開工／開會的生存方式？",
      options: [
        {
          key: "A",
          text: "灌一杯大冰美＋開小窗放空五分鐘，外表依然看起來像早睡乖寶寶",
          score: 7,
          feedback: "只要遮瑕膏與咖啡夠濃，就沒有人看得出你昨天幾點睡 ☕",
          scores: { survival: 16, taichi: 16, wallet: 13, calm: 15 }
        },
        {
          key: "B",
          text: "根本起不來或頂著超級熊貓眼進公司，眼神寫滿「好想回家睡覺」",
          score: 0,
          feedback: "靈魂還留在被窩裡，坐著的只是一具想喝熱可可的軀殼 🛌",
          scores: { survival: 4, taichi: 5, wallet: 8, calm: 5 }
        },
        {
          key: "C",
          text: "一早按計畫做完重點交辦、午休補眠 20 分鐘，絕不讓熬夜毀掉進度",
          score: 10,
          feedback: "會熬夜也能自己收爛攤子，進退有度才是真・滿級大人 ✨",
          scores: { survival: 20, taichi: 18, wallet: 16, calm: 20 }
        },
        {
          key: "D",
          text: "早上記錄事項寫滿便條紙怕忘記，靠意志力跟Ｂ群撐到下午三點",
          score: 3,
          feedback: "靠便條紙保命的努力模樣很真實，記得今天早點關燈休息！",
          scores: { survival: 11, taichi: 10, wallet: 11, calm: 10 }
        }
      ]
    },
    {
      id: 9,
      question: "正要出門時遇到下雨公車誤點、鑰匙忘在屋裡或電腦檔案突然沒存到這種突發衰事：",
      options: [
        {
          key: "A",
          text: "內心罵一句髒話深呼吸十秒，已經在查備案路線或找鎖匠電話",
          score: 10,
          feedback: "水電師傅跟鎖匠看到你都要敬禮！遇到鳥事不慌最性感 🔧",
          scores: { survival: 22, taichi: 16, wallet: 15, calm: 22 }
        },
        {
          key: "B",
          text: "慌到差點急哭，第一步先打電話問熟人「我現在怎麼辦啊啊」",
          score: 0,
          feedback: "沒關係！急著找人求救也是人性本能，先把眼淚擦乾再深呼吸 🫂",
          scores: { survival: 4, taichi: 6, wallet: 8, calm: 3 }
        },
        {
          key: "C",
          text: "愣在原地三分鐘懷疑人生，發一篇限動抱怨完才乖乖善後",
          score: 3,
          feedback: "「拍完限動心情就好一半」——現代人的標準儀式感 📱",
          scores: { survival: 10, taichi: 10, wallet: 10, calm: 9 }
        },
        {
          key: "D",
          text: "小碎念但手腳沒停過，先通知可能受影響的人再一步步處理",
          score: 7,
          feedback: "懂得先同步溝通降低損害，已經是很靠譜的大人範本囉。",
          scores: { survival: 17, taichi: 17, wallet: 14, calm: 16 }
        }
      ]
    },
    {
      id: 10,
      question: "難得迎來一整天沒排局、誰也沒約你的週末獨處日，你通常怎麼安排？",
      options: [
        {
          key: "A",
          text: "滑手機睡到下午兩點突然好愧疚，最後什麼都沒做只覺得好累",
          score: 0,
          feedback: "把休假過出內疚感？放心，大家其實都曾這樣放空一整天 🫠",
          scores: { survival: 5, taichi: 7, wallet: 9, calm: 4 }
        },
        {
          key: "B",
          text: "早起去市場逛逛順便洗床單、煮碗喜歡吃的麵，安靜替自己充電",
          score: 10,
          feedback: "連獨處都能過出從容秩序與香氣，生活掌控力已突破天際 🌿",
          scores: { survival: 20, taichi: 15, wallet: 18, calm: 22 }
        },
        {
          key: "C",
          text: "點一杯喜歡的飲料配劇宅在家，順手把待洗衣服解決就算贏",
          score: 7,
          feedback: "放鬆跟日常維護剛好取得平衡，最真實療癒的大人日常 ♡",
          scores: { survival: 15, taichi: 13, wallet: 15, calm: 16 }
        },
        {
          key: "D",
          text: "滑外送清單滑半小時點好鹽酥雞配劇，什麼正經事都不想管",
          score: 4,
          feedback: "有時候真正的長大，就是允許自己理直氣壯地耍廢一天！",
          scores: { survival: 11, taichi: 10, wallet: 10, calm: 12 }
        }
      ]
    }
  ];

  // 10 個大人等級（總分 0~100 平均切分 10 個區間：0~10, 11~20, ..., 91~100）
  const results = [
    {
      id: "lv-0",
      levelNum: 0,
      levelTag: "Lv.0",
      certCode: "BM-ADULT-00",
      serial: "Lv.0 / Lv.9",
      rankName: "剛出廠的寶寶",
      name: "Lv.0｜剛出廠的寶寶",
      subtitle: "剛領到身分證但說明書還沒看懂",
      quote: "「遇到要講電話的局，靈魂會先登出」",
      keywords: ["打電話恐懼", "說明書遺失", "被保護系靈魂"],
      description:
        "雖然外表已經拿著提神飲料在社會上走動，但只要遇到掛號、客服語音或房東電話，你的靈魂就會一秒按右上角登出！每次遇到突發小狀況的第一個念頭還是找家人或閨蜜救火。這份純真其實超珍貴——只是下次打電話前先把草稿寫在備忘錄上，深吸一口氣按下去就會發現自己其實做得到！",
      strength: "外送與網購優惠券湊免運 100%",
      weakness: "聽到 0800 客服轉接就靈魂離線",
      tip: "今天先練習一件小事：把該打的一通電話換成先寫好三行重點再撥！",
      minScore: 0,
      maxScore: 10
    },
    {
      id: "lv-1",
      levelNum: 1,
      levelTag: "Lv.1",
      certCode: "BM-ADULT-01",
      serial: "Lv.1 / Lv.9",
      rankName: "偽裝大人的國小生",
      name: "Lv.1｜偽裝大人的國小生",
      subtitle: "外送平台鑽石會員・生活新手村",
      quote: "「只會自己點外送，出門還是想問媽」",
      keywords: ["外送點餐專精", "媽咪求救線", "超商熟面孔"],
      description:
        "點外送備註加辣去冰、領包裹報末三碼你已經駕輕就熟，但只要牽涉到買高麗菜怎麼挑、報稅自然人憑證怎麼讀，你就會瞬間想切換回小學生模式問「這個要問誰？」。別擔心，每個人都是從外送小天才開始長大的，你現在已經很擅長把有限精力拿來餵飽可愛的自己了。",
      strength: "外送點餐熟練度 99%",
      weakness: "客服電話與生鮮蔬果區辨識恐懼",
      tip: "下次去超市買菜，只需要記得高麗菜拿起來手感輕一點會比較脆甜喔。",
      minScore: 11,
      maxScore: 20
    },
    {
      id: "lv-2",
      levelNum: 2,
      levelTag: "Lv.2",
      certCode: "BM-ADULT-02",
      serial: "Lv.2 / Lv.9",
      rankName: "初級大人（試用期）",
      name: "Lv.2｜初級大人（試用期）",
      subtitle: "勇敢踏進診所・但帳單還沒看開",
      quote: "「掛號會自己去了，但看到帳單還是會哭」",
      keywords: ["獨自看診達成", "帳單痛哭流涕", "試用期撐住"],
      description:
        "恭喜你正式從保護傘下畢業！生病已經會乖乖戴口罩自己排診所掛號、遇到鳥事還會發限動吐槽完自己撿起來修。唯一的罩門是月初打開網銀與信用卡帳單那一刻——總會對上個月亂刷的自己大喊一句「你到底是誰！」。試用期難免心痛，但能撐住這幾關的你正在快速升級中。",
      strength: "獨自去診所掛號領藥零失誤",
      weakness: "看到上個月卡費總額會當場哭出聲",
      tip: "幫自己開一個「小確幸扣達」，把失憶消費的愧疚留給上個月就好。",
      minScore: 21,
      maxScore: 30
    },
    {
      id: "lv-3",
      levelNum: 3,
      levelTag: "Lv.3",
      certCode: "BM-ADULT-03",
      serial: "Lv.3 / Lv.9",
      rankName: "實習大人",
      name: "Lv.3｜實習大人",
      subtitle: "社交微笑滿分・做決定時原地當機",
      quote: "「表面會說『都可以』，內心在等別人決定」",
      keywords: ["都可以大師", "跟團好旅伴", "微社恐保命"],
      description:
        "在職場與朋友之間，你是那種超好配合、微笑點頭說「我都 OK 看大家！」的實習大人，誰都不會討厭你。但其實每次點餐選擇困難發作、或是群組投票遲遲沒結果時，你心裡正默默倒數求天降一位主揪救火！其實偶爾大聲說出「我想吃這家」，朋友反而會覺得你好帥。",
      strength: "群組「都可以」合群配合度 98%",
      weakness: "壓線繳費心律飆高與餐廳選擇障礙",
      tip: "今天試著幫朋友或自己果斷指定一樣晚餐，當一次 10 分鐘主導者吧。",
      minScore: 31,
      maxScore: 40
    },
    {
      id: "lv-4",
      levelNum: 4,
      levelTag: "Lv.4",
      certCode: "BM-ADULT-04",
      serial: "Lv.4 / Lv.9",
      rankName: "半熟大人",
      name: "Lv.4｜半熟大人",
      subtitle: "五分熟生活理想・十分熟超商熟客",
      quote: "「偶爾想買菜煮飯，最後還是走進超商」",
      keywords: ["友善時光獵人", "理想很豐滿", "微自律生活"],
      description:
        "你正處於最可愛的五分熟階段！月底存下小筆記說下個月要認真備餐省錢，但加班到晚上八點走進微光亮亮的超商，看著 65 折貼紙或關東煮熱氣時又默默原地投降。你有處理雜事的基本能力，也保留一點任性偷懶的彈性——比起繃緊緊的完美主義，這樣鬆弛的半熟反而剛剛好。",
      strength: "精準鎖定超商打折友善時光",
      weakness: "雄心壯志買的蔬菜偶爾會在冰箱冬眠",
      tip: "煮泡麵加一顆蛋跟兩片菜也算自煮成功，別對自己太嚴格囉！",
      minScore: 41,
      maxScore: 50
    },
    {
      id: "lv-5",
      levelNum: 5,
      levelTag: "Lv.5",
      certCode: "BM-ADULT-05",
      serial: "Lv.5 / Lv.9",
      rankName: "及格線上的大人",
      name: "Lv.5｜及格線上的大人",
      subtitle: "收支剛好平衡・珍奶就是精神支柱",
      quote: "「繳完房租水電，剛好夠買一杯手搖」",
      keywords: ["精算平衡學", "手搖續命派", "及格萬歲"],
      description:
        "拍手鼓勵！你已經穩穩踩在「真正獨立大人」的及格線上了：固定支出自己按時繳掉、基本人情往來也接得住，還懂得在繁瑣帳單縫隙裡，替自己留下一杯微糖去冰手搖飲的快樂配額。不追求成為遙不可及的精英，只要能把自己安頓乾淨又保有小確幸，這 60 分滿懷儀式感！",
      strength: "房租水電與飲料快樂配額神平衡",
      weakness: "月底遇上朋友連環炸喜帖或聚餐局",
      tip: "已經非常及格了！今天發完證書完全有資格犒賞自己一杯珍奶。",
      minScore: 51,
      maxScore: 60
    },
    {
      id: "lv-6",
      levelNum: 6,
      levelTag: "Lv.6",
      certCode: "BM-ADULT-06",
      serial: "Lv.6 / Lv.9",
      rankName: "表面穩重系大人",
      name: "Lv.6｜表面穩重系大人",
      subtitle: "看似情緒零波動・全靠演技與冰美式撐住",
      quote: "「看起來很靠譜，其實只是比較會忍」",
      keywords: ["情緒管理影后", "大冰美驅動", "偽裝滿分"],
      description:
        "恭喜拿到公認最像真大人的高階偽裝證書！在外人與同事眼裡，你講話得體、開會準時、遇上麻煩也不太失控；但只有回家關上門那刻才知道，你其實只是把想嘆的氣跟想翻的白眼全鎖進冷靜微笑裡。看似扛住全場、其實最常偷偷在心裡喊累——偶爾也讓身邊可靠的人分擔一點點吧。",
      strength: "表面氣定神閒與大場面遮瑕抗壓術",
      weakness: "關上家門就一秒沒電、什麼事都自己吞",
      tip: "不一定要每一件事都扛得這麼體面，在信任的朋友面前當個賴皮寶寶吧。",
      minScore: 61,
      maxScore: 70
    },
    {
      id: "lv-7",
      levelNum: 7,
      levelTag: "Lv.7",
      certCode: "BM-ADULT-07",
      serial: "Lv.7 / Lv.9",
      rankName: "進階大人",
      name: "Lv.7｜進階大人",
      subtitle: "房東客服過招穩・親戚問題接不住才怪",
      quote: "「被親戚問薪水，已經能面不改色打太極」",
      keywords: ["太極語氣上線", "溝通條理控", "進階獨立"],
      description:
        "你已經徹底掌握台灣成人世界的核心說話藝術！面對親戚靈魂拷問、客服推拖拉或租屋維修糾紛，你能笑著把對話導回對自己有利的位置，語氣溫柔但一點也不吃虧。平日生活作息、帳單設定與冰箱存貨都井然有序，朋友群裡只要有你出馬訂餐廳，大家莫名就會覺得今天好安心。",
      strength: "禮貌回擊親戚尷尬問候＋文字留下證據",
      weakness: "太靠譜害大家遇到鳥事第一個都來問你",
      tip: "能力越大雜事越多，偶爾記得裝作「哎呀這個我也不是很懂欸～」保身。",
      minScore: 71,
      maxScore: 80
    },
    {
      id: "lv-8",
      levelNum: 8,
      levelTag: "Lv.8",
      certCode: "BM-ADULT-08",
      serial: "Lv.8 / Lv.9",
      rankName: "社畜太極宗師",
      name: "Lv.8｜社畜太極宗師",
      subtitle: "大風大浪看淡・人生最高指導原則是準時關電腦",
      quote: "「什麼大風大浪都遇過，現在只想準時下班」",
      keywords: ["準時打卡宗師", "內耗免疫體", "突發備案王"],
      description:
        "經歷過無數次突發改件、水逆扣款與聚會放鳥之後，你的靈魂已經練就金剛不壞之身。現在很少有事能真正惹哭你，因為不管天塌下來多大塊，你腦袋三秒內就能跑出 Plan B 與止損時間表——同時絕對不跟自己下班後的休息時光過不去。在混亂現實裡護住內在平靜，你超強！",
      strength: "三秒切出 Plan B 與準時關電腦氣場",
      weakness: "太早看透職場套路，很容易內心自動靜音",
      tip: "準時下班散步買一份喜歡的小點心，你是最懂得好好照顧自己的人。",
      minScore: 81,
      maxScore: 90
    },
    {
      id: "lv-9",
      levelNum: 9,
      levelTag: "Lv.9",
      certCode: "BM-ADULT-09",
      serial: "Lv.9 / Lv.9",
      rankName: "傳奇大人（滿級）",
      name: "Lv.9｜傳奇大人（滿級）",
      subtitle: "菜市場懂挑、銀行回饋懂算、情緒比水泥牆穩",
      quote: "「高麗菜煮蛋智慧王，連水電師傅都喊你一聲哥/姊」",
      keywords: ["滿級生存傳說", "高麗菜智慧王", "師傅指定熟客"],
      description:
        "膜拜傳奇滿級大人！報稅回饋算得比專員精準、挑高麗菜一捏就懂甜不甜、冷氣漏水自己先排好時間通知房東、熬夜隔天還能優雅洗床單過完充實週末。朋友遇到人生難關都會直接傳訊息喊你一聲哥或姊求諮詢。在把柴米油鹽過成神級技能的同時，也別忘了這座傳奇寶座背後的無數次修煉 ♡",
      strength: "生活全自動穩控＋連師傅都服氣的溝通術",
      weakness: "難得想裝可憐撒嬌時竟然沒人相信你真的累了",
      tip: "滿級大人偶爾也能交出方向盤，找個讓你不用思考晚餐吃什麼的人靠一下！",
      minScore: 91,
      maxScore: 100
    }
  ];

  const config = {
    quizKey: "adult-level",
    quizTitle: "大人等級認證測驗",
    scoreMode: "range",
    resultVariant: "certificate",
    immediateFeedback: true,
    feedbackDelayMs: 0,
    transitionDurationMs: 1350,
    allowSkipTransition: true,
    questionsPerRun: 10,
    dimensions: ["survival", "taichi", "wallet", "calm"],
    statMeta: [
      { key: "survival", label: "生活生存力", color: "#8FA776", min: 35, max: 205 },
      { key: "taichi", label: "社交打太極", color: "#C6A4CB", min: 45, max: 185 },
      { key: "wallet", label: "荷包防禦值", color: "#E6BA67", min: 40, max: 180 },
      { key: "calm", label: "情緒穩重度", color: "#D88C8E", min: 35, max: 195 }
    ],
    questions: questions,
    results: results,
    getSvg: (id) => svgs[id] || svgs.hero,
    issueLabel: "BOBA MIND · 社會化認證局",
    kickerText: "經系統嚴格鑑定・頒發等級認證：",
    boxALabel: "💪 認證強項",
    boxBLabel: "⚠️ 弱項警示",
    boxAKey: "strength",
    boxBKey: "weakness",
    tipKey: "tip",
    filePrefix: "bobamind-adult-level",
    canonicalUrl: "https://bobamind.com/adult-level-test",
    footerDomainLabel: "bobamind.com/adult-level-test · 截圖分享或長按掃描測試",
    loadingSteps: [
      { title: "正在核對你的社會化程度...", sub: "檢驗掛號、客服恐懼症與報稅反應" },
      { title: "正在為認證證書蓋上官方印章...", sub: "計算出社會偽裝指數與強弱項標籤" },
      { title: "嗶！大人等級認證書核發完成", sub: "準備領取你的 Lv.0～Lv.9 專屬證書" }
    ],
    getStageLabel: (num) => {
      if (num <= 3) return "初階體檢・測試獨立生存直覺";
      if (num <= 6) return "社會進階・觀察荷包與廚藝真相";
      if (num <= 9) return "高壓考驗・測試突發狀況穩重度";
      return "最後核對・準備核發認證證書";
    },
    getHighlights: (item, scores) => {
      const totalPts = (scores && typeof scores.__totalScore === "number") ? scores.__totalScore : (item.levelNum * 10 + 5);
      return [
        { label: "🏅 認證等級", value: `${item.levelTag} / Lv.9` },
        { label: "🎭 大人偽裝指數", value: `${Math.min(99, Math.max(8, totalPts))}%` }
      ];
    },
    buildSocialText: (item, url) => {
      const kws = item.keywords.map((k) => `#${k}`).join(" ");
      return [
        `🪪 我在 Boba Mind 領到《大人等級認證》【${item.name}】！（${item.certCode}）`,
        item.quote,
        `💪 強項：${item.strength}`,
        `⚠️ 弱項：${item.weakness}`,
        kws,
        `你出社會到底幾分熟？來測測看 👉 https://bobamind.com/adult-level-test`,
        "#BobaMind #大人等級認證測驗"
      ].join("\n");
    },
    buildLinkCopyText: (item) =>
      `我在 Boba Mind《大人等級認證測驗》測出自己是【${item.name}】！${item.quote}`,
    buildFullCopyText: (item) =>
      `🪪 我在 Boba Mind《大人等級認證測驗》拿到【${item.name}】（${item.certCode}）！\n${item.quote}\n💪 強項：${item.strength}\n⚠️ 弱項：${item.weakness}\n你確定自己真的長大了嗎？來認證看看 👉 bobamind.com/adult-level-test`
  };

  return { config, svgs, questions, results };
})();

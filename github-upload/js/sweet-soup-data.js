/* Boba Mind - ISSUE 02：你的曖昧像哪一種甜湯？完整題庫、10 種結果與手繪 SVG 插圖 */
window.BobaSweetSoupData = (function () {
  const INK = "#433229";

  function wrapSvg(inner) {
    return `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;
  }

  const svgs = {
    hero: wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="9" fill="#E8D9C5"/>
      <path d="M32 76 H128 C126 112 108 128 80 128 C52 128 34 112 32 76 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M38 80 C56 85 104 75 122 80 C120 108 104 122 80 122 C56 122 40 108 38 80 Z" fill="#F2D7D5"/>
      <circle cx="56" cy="76" r="9" fill="#E4C185" stroke="${INK}" stroke-width="2"/>
      <circle cx="74" cy="74" r="9" fill="#D4B8D4" stroke="${INK}" stroke-width="2"/>
      <rect x="86" y="65" width="16" height="16" rx="4" transform="rotate(8 86 65)" fill="#6C5B53" stroke="${INK}" stroke-width="2"/>
      <circle cx="108" cy="77" r="7" fill="#D88C8E" stroke="${INK}" stroke-width="2"/>
      <circle cx="66" cy="99" r="2.3" fill="${INK}"/>
      <circle cx="94" cy="99" r="2.3" fill="${INK}"/>
      <path d="M76 105 Q80 109 84 105" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M58 46 Q55 36 62 30 M80 42 Q77 32 84 26 M102 46 Q99 36 106 30" stroke="#D88C8E" stroke-width="2.2" stroke-linecap="round"/>
    `),
    loading: wrapSvg(`
      <ellipse cx="80" cy="134" rx="48" ry="9" fill="#E8D9C5"/>
      <path d="M34 78 H126 C124 112 106 126 80 126 C54 126 36 112 34 78 Z" fill="#F5EDE2" stroke="${INK}" stroke-width="2.5"/>
      <path d="M40 82 H120 C118 106 102 120 80 120 C58 120 42 106 40 82 Z" fill="#F6D5D4"/>
      <path d="M98 44 L118 76" stroke="#C59F7E" stroke-width="5" stroke-linecap="round"/>
      <path d="M98 44 L118 76" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="68" cy="99" r="2.4" fill="${INK}"/>
      <circle cx="92" cy="99" r="2.4" fill="${INK}"/>
      <path d="M76 104 Q80 108 84 104" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `),
    "taro-grass-jelly": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="9" fill="#E7D8C5"/>
      <path d="M32 76 H128 C126 112 108 128 80 128 C52 128 34 112 32 76 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/>
      <path d="M38 80 H122 C120 108 104 122 80 122 C56 122 40 108 38 80 Z" fill="#EFE4D6"/>
      <!-- 仙草塊與芋圓地瓜圓 -->
      <rect x="46" y="68" width="18" height="16" rx="4" fill="#6B5A52" stroke="${INK}" stroke-width="2"/>
      <rect x="96" y="69" width="17" height="15" rx="4" fill="#6B5A52" stroke="${INK}" stroke-width="2"/>
      <circle cx="70" cy="74" r="9.5" fill="#D5BDD7" stroke="${INK}" stroke-width="2"/>
      <circle cx="88" cy="74" r="9" fill="#ECC98B" stroke="${INK}" stroke-width="2"/>
      <circle cx="66" cy="100" r="2.3" fill="${INK}"/>
      <circle cx="94" cy="100" r="2.3" fill="${INK}"/>
      <path d="M76 106 Q80 110 84 106" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M40 50 L44 44 L48 50 L54 52 L48 54 L44 60 L40 54 L34 52 Z" fill="#F7E5E5" stroke="${INK}" stroke-width="1.4"/>
    `),
    "hot-grass-jelly": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="9" fill="#E7D8C5"/>
      <path d="M32 76 H128 C126 112 108 128 80 128 C52 128 34 112 32 76 Z" fill="#E8D8C8" stroke="${INK}" stroke-width="2.4"/>
      <path d="M38 80 C56 76 104 76 122 80 C120 108 104 122 80 122 C56 122 40 108 38 80 Z" fill="#5B4A43"/>
      <!-- 花生與粉圓點綴 -->
      <ellipse cx="62" cy="76" rx="6.5" ry="4.5" fill="#EBC899" stroke="${INK}" stroke-width="1.8"/>
      <ellipse cx="98" cy="77" rx="6.5" ry="4.5" fill="#EBC899" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="80" cy="75" r="5" fill="#D88C8E" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="67" cy="100" r="2.4" fill="#FFFDF9"/>
      <circle cx="93" cy="100" r="2.4" fill="#FFFDF9"/>
      <path d="M75 106 L85 106" stroke="#FFFDF9" stroke-width="2" stroke-linecap="round"/>
      <path d="M64 46 Q60 36 68 28 M92 44 Q88 34 96 26" stroke="#D88C8E" stroke-width="2.2" stroke-linecap="round"/>
    `),
    "tofu-pudding-boba": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="9" fill="#E7D8C5"/>
      <path d="M32 76 H128 C126 112 108 128 80 128 C52 128 34 112 32 76 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/>
      <path d="M40 80 H120 C118 108 104 122 80 122 C56 122 42 108 40 80 Z" fill="#F6E8D5"/>
      <!-- 嫩白豆花層與黑糖粉圓 -->
      <path d="M44 77 C54 62 106 62 116 77 C106 86 54 86 44 77 Z" fill="#FFFBF4" stroke="${INK}" stroke-width="2"/>
      <circle cx="58" cy="82" r="4.5" fill="#685249" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="71" cy="84" r="4.5" fill="#685249" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="101" cy="82" r="4.5" fill="#685249" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="67" cy="101" r="2.3" fill="${INK}"/>
      <circle cx="93" cy="101" r="2.3" fill="${INK}"/>
      <path d="M76 107 Q80 110 84 107" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `),
    "red-bean-tangyuan": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="9" fill="#E7D8C5"/>
      <path d="M32 76 H128 C126 112 108 128 80 128 C52 128 34 112 32 76 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/>
      <path d="M38 80 H122 C120 108 104 122 80 122 C56 122 40 108 38 80 Z" fill="#B5656A"/>
      <!-- 粉白小湯圓 -->
      <circle cx="62" cy="74" r="11" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <circle cx="96" cy="74" r="11" fill="#F2B8BE" stroke="${INK}" stroke-width="2"/>
      <circle cx="79" cy="67" r="9.5" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <circle cx="67" cy="100" r="2.5" fill="#FFFDF9"/>
      <circle cx="93" cy="100" r="2.5" fill="#FFFDF9"/>
      <path d="M74 106 Q80 112 86 106" stroke="#FFFDF9" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M112 40 C112 35 119 35 119 40 C119 35 126 35 126 40 C126 47 119 50 119 52 C119 50 112 47 112 40 Z" fill="#D88C8E" stroke="${INK}" stroke-width="1.6"/>
    `),
    "peanut-soup": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="9" fill="#E7D8C5"/>
      <path d="M32 76 H128 C126 112 108 128 80 128 C52 128 34 112 32 76 Z" fill="#F5EDE2" stroke="${INK}" stroke-width="2.4"/>
      <path d="M38 80 H122 C120 108 104 122 80 122 C56 122 40 108 38 80 Z" fill="#EBD8BE"/>
      <!-- 綿密花生仁 -->
      <ellipse cx="58" cy="75" rx="7" ry="5" transform="rotate(-12 58 75)" fill="#F9E9CF" stroke="${INK}" stroke-width="1.8"/>
      <ellipse cx="78" cy="73" rx="7.5" ry="5" fill="#F9E9CF" stroke="${INK}" stroke-width="1.8"/>
      <ellipse cx="99" cy="75" rx="7" ry="5" transform="rotate(14 99 75)" fill="#F9E9CF" stroke="${INK}" stroke-width="1.8"/>
      <path d="M62 98 Q66 94 70 98 M90 98 Q94 94 98 98" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M76 106 Q80 110 84 106" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="56" cy="103" rx="4" ry="2.2" fill="#D88C8E" opacity="0.6"/>
      <ellipse cx="104" cy="103" rx="4" ry="2.2" fill="#D88C8E" opacity="0.6"/>
    `),
    "mango-pomelo-sago": wrapSvg(`
      <ellipse cx="80" cy="136" rx="46" ry="9" fill="#E7D8C5"/>
      <!-- 玻璃甜湯杯 -->
      <path d="M44 54 H116 L108 122 C107 127 102 130 96 130 H64 C58 130 53 127 52 122 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M48 76 H112 L106 120 C105 124 101 126 96 126 H64 C59 126 55 124 54 120 Z" fill="#F6D57A"/>
      <!-- 芒果丁、紅柚粒、西米露 -->
      <rect x="56" y="64" width="14" height="14" rx="4" fill="#EFA84E" stroke="${INK}" stroke-width="1.8"/>
      <rect x="78" y="62" width="15" height="15" rx="4" fill="#EFA84E" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="102" cy="70" r="6" fill="#E5989B" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="64" cy="116" r="3" fill="#FFFDF9" stroke="${INK}" stroke-width="1.2"/>
      <circle cx="76" cy="118" r="3" fill="#FFFDF9" stroke="${INK}" stroke-width="1.2"/>
      <circle cx="92" cy="116" r="3" fill="#FFFDF9" stroke="${INK}" stroke-width="1.2"/>
      <circle cx="68" cy="94" r="2.4" fill="${INK}"/>
      <path d="M88 94 Q92 90 96 94" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M75 102 Q81 107 87 101" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `),
    "mung-bean-suan": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="9" fill="#E7D8C5"/>
      <path d="M32 76 H128 C126 112 108 128 80 128 C52 128 34 112 32 76 Z" fill="#F5EDE2" stroke="${INK}" stroke-width="2.4"/>
      <path d="M38 80 H122 C120 108 104 122 80 122 C56 122 40 108 38 80 Z" fill="#D5B689"/>
      <!-- 剝殼綠豆仁與勾芡光澤 -->
      <circle cx="56" cy="75" r="4" fill="#EFE0A5" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="72" cy="73" r="4" fill="#EFE0A5" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="92" cy="74" r="4" fill="#EFE0A5" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="105" cy="76" r="3.5" fill="#EFE0A5" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="67" cy="100" r="2.3" fill="${INK}"/>
      <circle cx="93" cy="100" r="2.3" fill="${INK}"/>
      <path d="M76 106 L84 106" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M80 42 C76 34 84 26 80 18" stroke="#D88C8E" stroke-width="2" stroke-linecap="round"/>
    `),
    "ginger-sweet-potato": wrapSvg(`
      <ellipse cx="80" cy="136" rx="50" ry="9" fill="#E7D8C5"/>
      <path d="M32 76 H128 C126 112 108 128 80 128 C52 128 34 112 32 76 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/>
      <path d="M38 80 H122 C120 108 104 122 80 122 C56 122 40 108 38 80 Z" fill="#E7BF86"/>
      <!-- 黃金地瓜塊與薑片 -->
      <path d="M48 76 L58 62 L76 66 L72 80 Z" fill="#F2AE57" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M82 78 L90 62 L108 66 L104 80 Z" fill="#F2AE57" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="78" cy="76" rx="8" ry="4" fill="#F7E4BA" stroke="${INK}" stroke-width="1.6"/>
      <path d="M62 96 L70 99 M98 96 L90 99" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="67" cy="102" r="2.2" fill="${INK}"/>
      <circle cx="93" cy="102" r="2.2" fill="${INK}"/>
      <path d="M76 108 Q80 105 84 108" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `),
    "snow-fungus-lotus": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="9" fill="#E7D8C5"/>
      <path d="M34 76 H126 C124 112 106 128 80 128 C54 128 36 112 34 76 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/>
      <path d="M40 80 H120 C118 108 104 122 80 122 C56 122 42 108 40 80 Z" fill="#F4EFE6"/>
      <!-- 雲朵白木耳與紅棗蓮子 -->
      <path d="M52 76 C48 64 62 58 72 64 C80 56 96 58 100 66 C112 64 114 76 104 79 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="1.9"/>
      <ellipse cx="64" cy="74" rx="5.5" ry="4" fill="#DFC39F" stroke="${INK}" stroke-width="1.6"/>
      <ellipse cx="98" cy="74" rx="6" ry="4.5" fill="#C46B6D" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="68" cy="100" r="2.2" fill="${INK}"/>
      <circle cx="92" cy="100" r="2.2" fill="${INK}"/>
      <path d="M76 106 Q80 109 84 106" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M122 48 L124 54 L130 56 L124 58 L122 64 L120 58 L114 56 L120 54 Z" fill="#EAF1E2" stroke="#8FA776" stroke-width="1.5"/>
    `),
    "aiyu-lemon": wrapSvg(`
      <ellipse cx="80" cy="136" rx="48" ry="9" fill="#E7D8C5"/>
      <path d="M34 76 H126 C124 112 106 128 80 128 C54 128 36 112 34 76 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/>
      <path d="M40 80 H120 C118 108 104 122 80 122 C56 122 42 108 40 80 Z" fill="#F2E4AC"/>
      <!-- 晶瑩愛玉方塊與檸檬切片 -->
      <rect x="48" y="66" width="18" height="15" rx="4" transform="rotate(-8 48 66)" fill="#F9EEBE" stroke="${INK}" stroke-width="1.8"/>
      <rect x="70" y="64" width="18" height="15" rx="4" transform="rotate(6 70 64)" fill="#F9EEBE" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="106" cy="68" r="14" fill="#A9C182" stroke="${INK}" stroke-width="2"/>
      <circle cx="106" cy="68" r="10" fill="#F7EEB2" stroke="${INK}" stroke-width="1.4"/>
      <circle cx="67" cy="100" r="2.3" fill="${INK}"/>
      <circle cx="93" cy="100" r="2.3" fill="${INK}"/>
      <path d="M75 106 Q80 111 85 106" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `)
  };

  const questions = [
    {
      id: 1,
      question: "曖昧對象傳了一句「今天好累喔」，你會怎麼回？",
      options: [
        { key: "A", text: "「我在這，想聽你說說怎麼了」", scores: { sweet: 25, heat: 15 } },
        { key: "B", text: "「那要我帶杯熱飲去接你嗎？」", scores: { heat: 30, sweet: 15 } },
        { key: "C", text: "先回個可愛貼圖試探他回不回", scores: { pull: 25, guard: 10 } },
        { key: "D", text: "「辛苦了，早點休息明天再聊」", scores: { clarity: 25, guard: 15 } }
      ]
    },
    {
      id: 2,
      question: "你發了一則限動，其實只是想看那個人會不會來回：",
      options: [
        { key: "A", text: "每十分鐘檢查一次他看過沒", scores: { sweet: 25, pull: 15 } },
        { key: "B", text: "他沒回我也不講，裝作沒這回事", scores: { guard: 25, clarity: 10 } },
        { key: "C", text: "乾脆直接把限動轉發給他聊", scores: { heat: 25, pull: 10 } },
        { key: "D", text: "沒回就算了，反正我本來就隨緣", scores: { clarity: 30 } }
      ]
    },
    {
      id: 3,
      question: "對方突然消失五小時才回訊息，你的第一反應是？",
      options: [
        { key: "A", text: "故意晚三個小時才回，不能輸", scores: { pull: 30, guard: 15 } },
        { key: "B", text: "心裡小涼一下，默默收回期待", scores: { guard: 25, clarity: 15 } },
        { key: "C", text: "看到訊息秒開心，立刻正常接話", scores: { sweet: 30 } },
        { key: "D", text: "直接開玩笑問：「剛剛去拯救世界？」", scores: { heat: 25, pull: 15 } }
      ]
    },
    {
      id: 4,
      question: "兩人單獨出門散步，過馬路時他的手臂不小心碰到你：",
      options: [
        { key: "A", text: "心跳漏一拍，假裝沒事悄悄靠近", scores: { sweet: 25, guard: 10 } },
        { key: "B", text: "嘴上說「借過」，心裡在放煙火", scores: { guard: 25, heat: 15 } },
        { key: "C", text: "順勢牽起手腕：「車好多牽好」", scores: { heat: 30, sweet: 15 } },
        { key: "D", text: "自然拉開半步距離保持禮貌空間", scores: { clarity: 30, guard: 10 } }
      ]
    },
    {
      id: 5,
      question: "吃甜湯或喝飲料時，他問「這口很好吃要不要試一口？」：",
      options: [
        { key: "A", text: "直接湊過去吃，順便誇很好吃", scores: { heat: 25, sweet: 20 } },
        { key: "B", text: "有點害羞，拿自己的小湯匙挖", scores: { sweet: 20, guard: 20 } },
        { key: "C", text: "笑問：「這算間接接吻嗎？」鬧他", scores: { pull: 30, heat: 15 } },
        { key: "D", text: "「不用啦我自己點一碗比較快」", scores: { clarity: 25, guard: 15 } }
      ]
    },
    {
      id: 6,
      question: "曖昧兩週卻發現對方跟某位異性朋友互動很熱絡：",
      options: [
        { key: "A", text: "表面微笑不說破，心裡悄悄降溫", scores: { guard: 30, clarity: 15 } },
        { key: "B", text: "直接問清楚：「你們認識很久嗎？」", scores: { heat: 25, clarity: 20 } },
        { key: "C", text: "發一張跟自己朋友出去玩的限動", scores: { pull: 30 } },
        { key: "D", text: "有點悶悶不樂，想聽他主動解釋", scores: { sweet: 25, guard: 10 } }
      ]
    },
    {
      id: 7,
      question: "你其實很在乎對方，但朋友起鬨問「你們是不是快在一起了？」：",
      options: [
        { key: "A", text: "嘴硬秒否認：「想太多只是朋友啦」", scores: { guard: 30, pull: 10 } },
        { key: "B", text: "臉紅笑而不語，默默期待成真", scores: { sweet: 30 } },
        { key: "C", text: "大方回：「看他表現囉～」", scores: { pull: 25, heat: 20 } },
        { key: "D", text: "冷靜說：「還沒確定，不急著貼標籤」", scores: { clarity: 30 } }
      ]
    },
    {
      id: 8,
      question: "對方生日快到了，你在曖昧期會準備什麼禮物？",
      options: [
        { key: "A", text: "默默記下他提過的小物直接買好", scores: { sweet: 25, guard: 15 } },
        { key: "B", text: "約出來吃頓好料加手寫卡片告白", scores: { heat: 30, sweet: 20 } },
        { key: "C", text: "送一個有點曖昧又好笑的梗禮物", scores: { pull: 25, heat: 15 } },
        { key: "D", text: "簡單請喝杯飲料或傳祝福，沒壓力", scores: { clarity: 25, guard: 15 } }
      ]
    },
    {
      id: 9,
      question: "深夜十一點半他突然問：「睡了嗎？要不要出來吃宵夜」：",
      options: [
        { key: "A", text: "「等我十分鐘！立刻下樓找你」", scores: { heat: 30, sweet: 15 } },
        { key: "B", text: "「都幾點了還吃（但已經在換衣服）」", scores: { guard: 25, sweet: 20 } },
        { key: "C", text: "「你親自來接我再考慮看看」", scores: { pull: 30, heat: 10 } },
        { key: "D", text: "「太晚了改天約白天吃早午餐」", scores: { clarity: 30 } }
      ]
    },
    {
      id: 10,
      question: "如果對方突然對你忽冷忽熱一整週，你最終會怎麼做？",
      options: [
        { key: "A", text: "瞬間冷掉封心，沒溫度我就不要", scores: { guard: 25, clarity: 25 } },
        { key: "B", text: "受不了直接攤牌問他到底想怎樣", scores: { heat: 25, clarity: 25 } },
        { key: "C", text: "開始跟著他冷，看誰先忍不住找誰", scores: { pull: 30, guard: 15 } },
        { key: "D", text: "還是會胡思亂想，檢討哪裡做錯", scores: { sweet: 30 } }
      ]
    },
    {
      id: 11,
      question: "你心目中最理想、最心動的曖昧互動節奏是？",
      options: [
        { key: "A", text: "每天睡前聊日常，像溫熱陪伴", scores: { sweet: 30, clarity: 10 } },
        { key: "B", text: "一點眼神火花與嘴砲拉扯最迷人", scores: { pull: 30, heat: 15 } },
        { key: "C", text: "彼此有空間，見面時再好好心動", scores: { clarity: 25, guard: 15 } },
        { key: "D", text: "喜歡就快點直球確認，不想拖戲", scores: { heat: 30, clarity: 15 } }
      ]
    },
    {
      id: 12,
      question: "真的鼓起勇氣想讓關係往前一步時，你的風格最像：",
      options: [
        { key: "A", text: "把所有真心熬成一碗熱湯直接端上", scores: { heat: 30, sweet: 25 } },
        { key: "B", text: "丟個半開玩笑的球，等他接住", scores: { pull: 25, guard: 15 } },
        { key: "C", text: "默默對他更好，等他自己察覺", scores: { guard: 25, sweet: 20 } },
        { key: "D", text: "冷靜評估適不適合，對了就乾脆說", scores: { clarity: 30, heat: 15 } }
      ]
    }
  ];

  const results = [
    {
      id: "taro-grass-jelly",
      serial: "NO. 01",
      name: "芋圓仙草",
      subtitle: "慢熱卻越嚼越香的細節控",
      quote: "「慢熱但越嚼越香，曖昧期會默默記住對方每個細節。」",
      keywords: ["細節記憶王", "Q彈慢熱", "外淡內甜"],
      description:
        "你就像一碗料多紮實的芋圓仙草，一開始看起來安安靜靜、甜度不算高，不會一上來就對誰熱情猛衝。但只要進入你的曖昧雷達，你就會偷偷把對方不吃香菜、喜歡幾分糖、下班常搭哪班車全部記在心底！你的喜歡不是瞬間沸騰型，而是越相處越有嚼勁，讓人不知不覺就上癮。",
      bestPair: "豆花加粉圓（步調柔和又真誠，兩個人相處完全沒壓力）",
      pitfall: "楊枝甘露（對方節奏太快太愛推拉，會讓你心累）",
      tip: "偶爾可以把偷偷記住的小貼心直接表現出來，對方會超心動。",
      idealVector: { heat: 65, sweet: 155, pull: 60, guard: 125, clarity: 90 }
    },
    {
      id: "hot-grass-jelly",
      serial: "NO. 02",
      name: "燒仙草",
      subtitle: "給滿安全感但也極度怕冷場",
      quote: "「溫度剛剛好、很有安全感，但冷掉會瞬間結塊。」",
      keywords: ["溫度感控", "冷掉就結塊", "安全感系"],
      description:
        "你在曖昧裡就像剛盛起來的燒仙草，溫度剛好的時候濃郁又暖心，會讓對方覺得跟你聊天超有安全感。但你的心非常怕冷——只要對方開始敷衍、已讀太久或忽冷忽熱，你的防備心就會像冷掉的燒仙草一樣瞬間結成一塊硬凍，從此鎖緊心門頭也不回！",
      bestPair: "花生仁湯（穩定恆溫的溫柔，讓你永遠不用擔心冷掉）",
      pitfall: "綠豆蒜（兩個都很能憋情緒，最後會一起僵在原地）",
      tip: "在感覺快冷掉之前，先給對方一點點真誠的訊號確認看看。",
      idealVector: { heat: 115, sweet: 55, pull: 45, guard: 155, clarity: 125 }
    },
    {
      id: "tofu-pudding-boba",
      serial: "NO. 03",
      name: "豆花加粉圓",
      subtitle: "微糖好相處的柔順派代表",
      quote: "「甜度克制、好相處，最怕遇到忽冷忽熱的已讀亂回。」",
      keywords: ["剛剛好的甜", "好相處體質", "拒絕內耗"],
      description:
        "你的曖昧氣場就像一碗傳統豆花加粉圓，沒有過份濃烈的壓迫感，聊起天來自然又舒服，很快就能讓對方卸下心防。你對感情很真誠但不喜歡無理取鬧，唯一的罩門就是遇到沒有誠意、只會已讀亂回或把你當備胎的人——只要察覺不對等，你就會默默把這碗甜湯收走。",
      bestPair: "芋圓仙草（真誠慢熱的雙向奔赴，越聊越舒服）",
      pitfall: "紅豆湯圓（有時對方太濃烈直衝，會讓你一時不知道怎麼接）",
      tip: "不需要為了配合別人調淡自己的需求，想見面就直接約吧。",
      idealVector: { heat: 75, sweet: 125, pull: 35, guard: 65, clarity: 170 }
    },
    {
      id: "red-bean-tangyuan",
      serial: "NO. 04",
      name: "紅豆湯圓",
      subtitle: "把心意熬到最濃再端出的直球派",
      quote: "「濃烈直球派，喜歡把心意煮透再一次端出來。」",
      keywords: ["炙熱直球", "心意不藏私", "滿分浪漫"],
      description:
        "一旦心動了，你根本藏不住喜歡！你就像滾燙又飽滿的紅豆湯圓，曖昧期眼神都在發亮，想見面就會說想見面、想對對方好就會毫不保留地付出。你討厭猜來猜去的迂迴戰術，寧願把真心熬得又甜又濃一次端到對方面前，談一場乾脆又熱烈的戀愛。",
      bestPair: "薑汁地瓜湯（你的熱烈剛好融化他的傲嬌小防線）",
      pitfall: "銀耳蓮子湯（對方太冷靜慢熟，可能讓你覺得像踢到鐵板）",
      tip: "給滿熱度的同時，也留一點點呼吸空間讓對方消化這份甜。",
      idealVector: { heat: 185, sweet: 175, pull: 35, guard: 35, clarity: 60 }
    },
    {
      id: "peanut-soup",
      serial: "NO. 05",
      name: "花生仁湯",
      subtitle: "細水長流型的溫柔陪伴戀人",
      quote: "「細水長流、越聊越安心，屬於溫柔陪伴型戀人。」",
      keywords: ["溫柔陪伴", "細水長流", "治癒系依戀"],
      description:
        "你不會用刺激的套路讓人心跳亂跳，但你像熬得綿密細緻的花生仁湯，總是在對方最累、最需要的時候安靜出現。你的曖昧期幾乎等於熱戀期前傳，每天早安晚安、傾聽對方抱怨，在日復一日的溫柔裡把喜歡滲進生活。和你在一起，不用演戲也不用害怕被丟下。",
      bestPair: "燒仙草（你溫柔穩定的陪伴，剛好接住對方怕冷的心）",
      pitfall: "愛玉檸檬（太快決定去留的節奏會讓你覺得不夠踏實）",
      tip: "溫柔歸溫柔，也別忘了偶爾製造一點小小曖昧暗示喔。",
      idealVector: { heat: 70, sweet: 195, pull: 30, guard: 50, clarity: 115 }
    },
    {
      id: "mango-pomelo-sago",
      serial: "NO. 06",
      name: "楊枝甘露",
      subtitle: "自帶微酸微甜拉扯感的魅力玩家",
      quote: "「魅力強、節奏明快，曖昧期自帶微酸微甜的拉扯感。」",
      keywords: ["氛圍製造機", "推拉高手", "自帶光芒"],
      description:
        "你就是曖昧市場裡最讓人移不開視線的楊枝甘露！有芒果的甜、葡萄柚的微酸，還有西米露的跳動驚喜。你很懂得接梗、開玩笑與製造粉紅泡泡，幾句輕鬆的互動就能把對方撩得心癢癢。你享受曖昧期的微醺張力，但同時也有自己的節奏，絕不會為誰亂了陣腳。",
      bestPair: "愛玉檸檬（勢均力敵的爽朗過招，互動火花滿點）",
      pitfall: "芋圓仙草（對方太內斂，可能跟不上你的節奏）",
      tip: "拉扯很有趣，但遇到真正喜歡的人記得適時多丟一點定心丸。",
      idealVector: { heat: 145, sweet: 85, pull: 180, guard: 55, clarity: 70 }
    },
    {
      id: "mung-bean-suan",
      serial: "NO. 07",
      name: "綠豆蒜",
      subtitle: "外表低調卻內心滾燙的悶騷派",
      quote: "「外表低調、內心滾燙，喜歡藏起情緒等對方主動發現。」",
      keywords: ["深藏熱度", "極致悶騷", "被動等靠近"],
      description:
        "很多人剛認識你會以為你對感情超淡定，其實你就像那碗表面看起來不起眼、湯匙挖下去卻燙到嚇人的綠豆蒜！你對喜歡的人心裡早就小劇場演了八百集，卻因為拉不下臉或害怕受傷，故意裝作若無其事，甚至用一點小反話測試對方到底有沒有在乎你。",
      bestPair: "紅豆湯圓（需要一個夠主動的直球選手把你這鍋熱湯攪開）",
      pitfall: "燒仙草（兩個人都在等對方先跨出一步，容易錯過）",
      tip: "再不給一點暗示，對方真的會以為你對他沒興趣啦！",
      idealVector: { heat: 95, sweet: 65, pull: 145, guard: 165, clarity: 50 }
    },
    {
      id: "ginger-sweet-potato",
      serial: "NO. 08",
      name: "薑汁地瓜湯",
      subtitle: "嘴硬心軟、越熟越暖的小傲嬌",
      quote: "「嘴硬心軟、有點小傲嬌，越熟越能感受到你的體貼。」",
      keywords: ["嘴硬心軟", "傲嬌反差萌", "暖心護短"],
      description:
        "帶點微微薑辣味的你，面對喜歡的人總是忍不住嘴硬兩句：「誰管你啊」「隨便你啦」，其實下一秒早就替對方把事情悄悄安排妥當！你的地瓜內餡甜得很紮實，只是習慣先用一層小傲嬌保護自己。只要對方讀懂你那句吐槽背後的在乎，就會被你暖到離不開。",
      bestPair: "紅豆湯圓（不怕你的小刺，反而覺得你傲嬌起來超可愛）",
      pitfall: "銀耳蓮子湯（太講求客氣邊界的相處，會讓你更縮回去）",
      tip: "想撒嬌或吃醋的時候，試著把語氣放軟一成試試看！",
      idealVector: { heat: 120, sweet: 125, pull: 95, guard: 145, clarity: 40 }
    },
    {
      id: "snow-fungus-lotus",
      serial: "NO. 09",
      name: "銀耳蓮子湯",
      subtitle: "寧缺勿濫的清醒高標準派",
      quote: "「清醒優雅、邊界感清晰，寧缺勿濫的高標準派。」",
      keywords: ["清醒邊界", "寧缺勿濫", "優雅慢審"],
      description:
        "你就像一盅清透溫潤的銀耳蓮子湯，不管曖昧對象再怎麼會講甜言蜜語，你的腦袋裡永遠有一把清醒的尺。你非常注重相處的禮貌、情緒價值與三觀契合度，不會因為寂寞就隨便將就。看似高冷挑剔，其實只是把溫柔留給真正經得起時間檢驗的人。",
      bestPair: "豆花加粉圓（真誠透明、尊重彼此節奏的舒服關係）",
      pitfall: "楊枝甘露（過多試探與花俏話術會直接被你扣分）",
      tip: "心動偶爾是不講道理的，遇到很真誠的人不妨給一次破例的機會。",
      idealVector: { heat: 50, sweet: 65, pull: 45, guard: 145, clarity: 185 }
    },
    {
      id: "aiyu-lemon",
      serial: "NO. 10",
      name: "愛玉檸檬",
      subtitle: "喜歡就清爽靠近、不合立刻退場",
      quote: "「直覺敏銳、去留果斷，喜歡就清爽靠近、不適合立刻退場。」",
      keywords: ["清爽果斷", "直覺超準", "不拖泥帶水"],
      description:
        "在曖昧裡你最痛恨的就是拖戲與內耗！就像冰涼透亮的愛玉檸檬一樣，酸甜爽口不黏牙。喜歡一個人時你會大方釋出善意、乾脆約見面；但如果發現對方態度敷衍或價值觀不合，你的下船速度比高鐵還快。和你曖昧從不用猜謎，清清楚楚最迷人。",
      bestPair: "楊枝甘露（清爽又直接的雙向互動，談起戀愛超有活力）",
      pitfall: "綠豆蒜（太會憋著不說的類型會讓你很快就想放棄）",
      tip: "有時慢熱的人只是需要多一點時間暖機，可以稍微多等半拍。",
      idealVector: { heat: 145, sweet: 45, pull: 75, guard: 55, clarity: 175 }
    }
  ];

  const config = {
    quizKey: "sweet-soup",
    quizTitle: "你的曖昧像哪一種甜湯？",
    questionsPerRun: 12,
    dimensions: ["heat", "sweet", "pull", "guard", "clarity"],
    statMeta: [
      { key: "heat", label: "滾燙直球", color: "#D88C8E", min: 0, max: 210 },
      { key: "sweet", label: "甜膩依戀", color: "#E6BA67", min: 0, max: 210 },
      { key: "pull", label: "曖昧拉扯", color: "#C6A4CB", min: 0, max: 210 },
      { key: "guard", label: "防備結界", color: "#9C7B65", min: 0, max: 210 },
      { key: "clarity", label: "清醒邊界", color: "#8FA776", min: 0, max: 210 }
    ],
    questions: questions,
    results: results,
    getSvg: (id) => svgs[id] || svgs.hero,
    issueLabel: "BOBA MIND · ISSUE 02",
    kickerText: "你的曖昧就像這碗——",
    boxALabel: "🍯 最佳搭配",
    boxBLabel: "⚡ 容易踩雷",
    boxAKey: "bestPair",
    boxBKey: "pitfall",
    tipKey: "tip",
    filePrefix: "bobamind-soup",
    canonicalUrl: "https://bobamind.com/sweet-soup-test",
    footerDomainLabel: "bobamind.com/sweet-soup-test · Boba Mind 療癒系人格誌",
    loadingSteps: [
      { title: "正在細火慢熬這碗心意...", sub: "測量你的含糖量與試探濃度" },
      { title: "加入配料確認曖昧溫度...", sub: "看看會不會冷掉結塊還是滾燙出鍋" },
      { title: "甜湯上桌！正在盛進小瓷碗", sub: "你的專屬曖昧人設卡馬上揭曉" }
    ],
    getStageLabel: (num) => {
      if (num <= 3) return "準備小鍋・試探今天的溫度";
      if (num <= 6) return "加入配料・觀察曖昧節奏";
      if (num <= 9) return "文火慢煮・看看甜度與拉扯感";
      return "最後攪拌・準備盛碗上桌";
    },
    getHighlights: (item, scores, calcPct) => {
      const sweetPct = calcPct(scores.sweet || 0, { min: 0, max: 210 });
      const pullPct = calcPct(scores.pull || 0, { min: 0, max: 210 });
      return [
        { label: "🍯 甜度指數", value: `${sweetPct}%` },
        { label: "🫧 拉扯指數", value: `${pullPct}%` }
      ];
    },
    buildSocialText: (item, url, scores, calcPct) => {
      const sweetPct = calcPct((scores && scores.sweet) || 0, { min: 0, max: 210 });
      const pullPct = calcPct((scores && scores.pull) || 0, { min: 0, max: 210 });
      const kws = item.keywords.map((k) => `#${k}`).join(" ");
      return [
        `🥣 我在 Boba Mind 測出我的曖昧像【${item.name}】！`,
        item.quote,
        `甜度 ${sweetPct}%・拉扯度 ${pullPct}%｜${kws}`,
        `🍯 最佳搭配：${item.bestPair}`,
        `⚡ 踩雷對象：${item.pitfall}`,
        `來測測你的曖昧是哪碗甜湯 👉 ${url}`,
        "#BobaMind #甜湯曖昧測評"
      ].join("\n");
    },
    buildLinkCopyText: (item) => `我在 Boba Mind 測出我的曖昧像「${item.name}」`
  };

  return { config, svgs };
})();

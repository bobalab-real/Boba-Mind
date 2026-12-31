/* 手繪繪本感・扁平色塊 SVG 插圖庫（15 種麵包＋首頁與烤箱動畫） */
window.BreadQuizIllustrations = (function () {
  const INK = "#4A2E1B";

  function wrapSvg(inner) {
    return `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;
  }

  const svgs = {
    // 首頁主視覺：吐司與可頌探頭
    hero: wrapSvg(`
      <ellipse cx="90" cy="148" rx="64" ry="12" fill="#EBD8B7" />
      <!-- 紙袋 -->
      <path d="M40 78 L48 144 C48 149 52 152 58 152 L122 152 C128 152 132 149 132 144 L140 78 Z" fill="#E8B87D" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M40 78 L52 68 L64 78 L77 68 L90 78 L103 68 L116 78 L128 68 L140 78" fill="#E8B87D" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 探頭小吐司 -->
      <path d="M52 76 L52 46 C52 34 62 28 74 28 C86 28 96 34 96 46 L96 76 Z" fill="#FFFDF5" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M52 48 C52 34 62 28 74 28 C86 28 96 34 96 48" stroke="#D99B52" stroke-width="7" stroke-linecap="round"/>
      <path d="M52 48 C52 34 62 28 74 28 C86 28 96 34 96 48" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="66" cy="54" r="3" fill="${INK}"/>
      <circle cx="82" cy="54" r="3" fill="${INK}"/>
      <path d="M70 60 Q74 65 78 60" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="60" cy="58" rx="4" ry="2.5" fill="#E86F68" opacity="0.7"/>
      <ellipse cx="88" cy="58" rx="4" ry="2.5" fill="#E86F68" opacity="0.7"/>
      <!-- 旁邊奶油小可頌 -->
      <path d="M98 76 C96 56 112 42 128 48 C142 54 142 74 134 80 Z" fill="#F6C95E" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M110 50 C114 60 112 72 110 77" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <path d="M124 49 C125 60 124 72 122 78" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="117" cy="63" r="2.6" fill="${INK}"/>
      <circle cx="130" cy="64" r="2.6" fill="${INK}"/>
      <path d="M121 69 Q124 72 127 69" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <!-- 紙袋前貼紙 -->
      <rect x="65" y="96" width="50" height="32" rx="8" fill="#FFFBF2" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="90" cy="112" r="9" fill="#E86F68" stroke="${INK}" stroke-width="2.5"/>
      <path d="M86 112 L90 115 L95 109" stroke="#FFFBF2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    `),

    // 烘焙中烤箱動畫圖
    bakingOven: wrapSvg(`
      <ellipse cx="90" cy="154" rx="66" ry="10" fill="#E8D6B4"/>
      <rect x="26" y="34" width="128" height="114" rx="18" fill="#E86F68" stroke="${INK}" stroke-width="4.5"/>
      <rect x="38" y="54" width="104" height="66" rx="12" fill="#4A2E1B"/>
      <rect x="44" y="60" width="92" height="54" rx="8" fill="#FDE1A0"/>
      <!-- 發熱線與小麵團 -->
      <path d="M52 68 Q62 63 72 68 T92 68 T112 68 T128 68" stroke="#E86F68" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M62 114 C62 88 118 88 118 114 Z" fill="#F6C95E" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="80" cy="100" r="2.8" fill="${INK}"/>
      <circle cx="100" cy="100" r="2.8" fill="${INK}"/>
      <path d="M86 105 Q90 109 94 105" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <!-- 把手與旋鈕 -->
      <rect x="58" y="130" width="64" height="8" rx="4" fill="#FFFBF2" stroke="${INK}" stroke-width="3"/>
      <circle cx="52" cy="44" r="5" fill="#F6C95E" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="70" cy="44" r="5" fill="#8CB369" stroke="${INK}" stroke-width="2.5"/>
      <rect x="108" y="39" width="26" height="10" rx="5" fill="#FFFBF2" stroke="${INK}" stroke-width="2.5"/>
    `),

    // 1. 過期的菠蘿麵包
    "pineapple-expired": wrapSvg(`
      <ellipse cx="90" cy="144" rx="64" ry="12" fill="#E8D7B6"/>
      <!-- 麵包身體（微微塌扁舒服躺著） -->
      <path d="M30 124 C26 76 58 54 92 54 C128 54 156 76 150 124 C148 136 132 140 90 140 C48 140 32 136 30 124 Z" fill="#F7DF9C" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- 金黃菠蘿脆皮 -->
      <path d="M34 106 C38 66 64 52 92 52 C122 52 146 68 146 106 C132 113 116 104 92 108 C68 112 48 114 34 106 Z" fill="#F6C95E" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <!-- 菠蘿格紋 -->
      <path d="M56 64 L78 104 M82 54 L106 104 M110 56 L130 98" stroke="#C98834" stroke-width="3" stroke-linecap="round"/>
      <path d="M124 62 L92 104 M98 54 L62 104 M70 60 L46 92" stroke="#C98834" stroke-width="3" stroke-linecap="round"/>
      <!-- 擺爛半睜眼臉 -->
      <path d="M63 119 L77 119" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M103 119 L117 119" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M84 126 Q90 123 96 126" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <!-- 慵懶睡眠小泡泡（純向量無字） -->
      <circle cx="44" cy="46" r="6" fill="#FFFDF5" stroke="${INK}" stroke-width="3"/>
      <circle cx="32" cy="59" r="3.5" fill="#FFFDF5" stroke="${INK}" stroke-width="2.5"/>
    `),

    // 2. 剛出爐的法國長棍
    "baguette-fresh": wrapSvg(`
      <ellipse cx="90" cy="148" rx="58" ry="10" fill="#E8D7B6"/>
      <g transform="rotate(-26 90 92)">
        <rect x="22" y="64" width="136" height="54" rx="27" fill="#E9AE58" stroke="${INK}" stroke-width="4.5"/>
        <!-- 割線酥皮 -->
        <path d="M46 68 Q56 86 42 104" stroke="#FFF1C9" stroke-width="6" stroke-linecap="round"/>
        <path d="M46 68 Q56 86 42 104" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <path d="M82 68 Q92 86 78 104" stroke="#FFF1C9" stroke-width="6" stroke-linecap="round"/>
        <path d="M82 68 Q92 86 78 104" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <path d="M118 68 Q128 86 114 104" stroke="#FFF1C9" stroke-width="6" stroke-linecap="round"/>
        <path d="M118 68 Q128 86 114 104" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <!-- 硬派表情 -->
        <path d="M58 84 L70 89 M106 89 L118 84" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="66" cy="94" r="3" fill="${INK}"/>
        <circle cx="110" cy="94" r="3" fill="${INK}"/>
        <path d="M80 102 L96 102" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      </g>
      <!-- 剛出爐熱氣 -->
      <path d="M44 42 Q40 30 48 22" stroke="#E86F68" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M68 34 Q64 22 72 14" stroke="#E86F68" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M132 58 L142 50 M138 66 L150 64" stroke="#F6C95E" stroke-width="4" stroke-linecap="round"/>
    `),

    // 3. 被壓扁的草莓夾心土司
    "strawberry-squished": wrapSvg(`
      <ellipse cx="90" cy="146" rx="68" ry="11" fill="#E8D7B6"/>
      <!-- 爆出草莓果醬 -->
      <path d="M24 126 C18 118 28 106 42 112 C48 102 64 104 68 116 L142 122 C154 114 164 126 154 134 C144 140 128 136 116 134 L40 134 C30 136 22 132 24 126 Z" fill="#E86F68" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="28" cy="142" r="5" fill="#E86F68" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="152" cy="140" r="4" fill="#E86F68" stroke="${INK}" stroke-width="2.5"/>
      <!-- 被壓扁的白吐司片 -->
      <path d="M36 96 C32 82 48 74 90 74 C132 74 148 82 144 96 L148 122 C148 128 140 132 90 132 C40 132 32 128 32 122 Z" fill="#FFFDF5" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M38 118 L142 118" stroke="#E86F68" stroke-width="6" stroke-linecap="round"/>
      <!-- 壓力下壓箭頭 -->
      <path d="M90 26 L90 54 M80 44 L90 56 L100 44" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- >_< 快撐不住表情 -->
      <path d="M62 94 L72 99 L62 104" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M118 94 L108 99 L118 104" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M82 107 Q90 101 98 107" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    `),

    // 4. 雙倍起司貝果
    "bagel-double-cheese": wrapSvg(`
      <ellipse cx="90" cy="146" rx="60" ry="12" fill="#E8D7B6"/>
      <!-- 外圈貝果 -->
      <circle cx="90" cy="90" r="54" fill="#E3A354" stroke="${INK}" stroke-width="4.5"/>
      <!-- 雙倍融化濃郁起司 -->
      <path d="M40 78 C44 44 74 34 90 34 C112 34 138 48 140 78 C142 94 132 102 124 94 C116 86 112 108 102 102 C92 96 86 116 74 106 C64 98 58 106 48 96 C40 88 38 86 40 78 Z" fill="#F6C95E" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <!-- 貝果中間洞 -->
      <circle cx="90" cy="90" r="18" fill="#FDF6E7" stroke="${INK}" stroke-width="4.5"/>
      <!-- 固執又義氣的小臉（酷墨鏡） -->
      <rect x="55" y="64" width="26" height="14" rx="4" fill="${INK}"/>
      <rect x="99" y="64" width="26" height="14" rx="4" fill="${INK}"/>
      <path d="M81 69 L99 69" stroke="${INK}" stroke-width="4"/>
      <path d="M60 68 L68 68 M104 68 L112 68" stroke="#FFFBF2" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M78 122 Q90 130 102 122" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    `),

    // 5. 只剩邊邊的白吐司
    "toast-crust-only": wrapSvg(`
      <ellipse cx="90" cy="148" rx="54" ry="10" fill="#E8D7B6"/>
      <!-- 孤獨的一條吐司邊 -->
      <path d="M64 36 C64 28 74 26 90 26 C106 26 116 28 116 36 L114 136 C114 142 106 144 90 144 C74 144 66 142 66 136 Z" fill="#C98A4B" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="74" y="42" width="32" height="90" rx="8" fill="#FBE8C2" stroke="${INK}" stroke-width="3"/>
      <!-- 耳機隔絕世界 -->
      <path d="M56 76 C56 44 124 44 124 76" stroke="${INK}" stroke-width="4.5" fill="none"/>
      <rect x="48" y="68" width="14" height="26" rx="7" fill="#8CB369" stroke="${INK}" stroke-width="3.5"/>
      <rect x="118" y="68" width="14" height="26" rx="7" fill="#8CB369" stroke="${INK}" stroke-width="3.5"/>
      <!-- 平靜眼神 -->
      <circle cx="82" cy="82" r="2.8" fill="${INK}"/>
      <circle cx="98" cy="82" r="2.8" fill="${INK}"/>
      <path d="M85 90 Q90 93 95 90" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      <!-- 隔絕喧囂的輕柔音波弧線（純向量無字） -->
      <path d="M138 66 C145 74 145 86 138 94" stroke="#8CB369" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M145 60 C154 71 154 89 145 100" stroke="#8CB369" stroke-width="3" stroke-linecap="round"/>
      <path d="M42 66 C35 74 35 86 42 94" stroke="#8CB369" stroke-width="3.2" stroke-linecap="round"/>
    `),

    // 6. 掉在地板上的蒜香麵包
    "garlic-floor": wrapSvg(`
      <!-- 地板線 -->
      <line x1="18" y1="142" x2="162" y2="142" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="90" cy="142" rx="58" ry="8" fill="#D9C39E"/>
      <!-- 斜躺的蒜香厚片 -->
      <g transform="rotate(8 92 104)">
        <rect x="34" y="68" width="112" height="62" rx="18" fill="#E3A456" stroke="${INK}" stroke-width="4.5"/>
        <rect x="43" y="76" width="94" height="46" rx="12" fill="#F6C95E" stroke="${INK}" stroke-width="3"/>
        <!-- 巴西里綠點點 -->
        <circle cx="58" cy="88" r="3.5" fill="#8CB369"/>
        <circle cx="122" cy="86" r="4" fill="#8CB369"/>
        <circle cx="66" cy="112" r="3" fill="#8CB369"/>
        <circle cx="118" cy="110" r="3.5" fill="#8CB369"/>
        <!-- 依然自信歪嘴笑 -->
        <path d="M68 94 Q74 88 80 94" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="105" cy="93" r="3.2" fill="${INK}"/>
        <path d="M80 105 Q92 114 104 103" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      </g>
      <!-- 飄香熱氣與閃亮光芒（純向量無字） -->
      <path d="M36 48 L42 36 M48 54 L58 46" stroke="#F6C95E" stroke-width="4" stroke-linecap="round"/>
      <path d="M138 44 L146 34 M144 54 L156 50" stroke="#8CB369" stroke-width="4" stroke-linecap="round"/>
      <path d="M76 52 Q70 40 78 30 M102 50 Q108 38 100 28" stroke="#E86F68" stroke-width="3.2" stroke-linecap="round"/>
    `),

    // 7. 過度膨脹的可頌
    "croissant-puffed": wrapSvg(`
      <ellipse cx="90" cy="148" rx="64" ry="11" fill="#E8D7B6"/>
      <!-- 超大澎湃可頌 -->
      <path d="M22 108 C18 62 54 32 90 32 C126 32 162 62 158 108 C154 128 134 134 120 120 C110 128 70 128 60 120 C46 134 26 128 22 108 Z" fill="#F6C95E" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- 層次線 -->
      <path d="M62 38 C56 66 56 96 62 120" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M118 38 C124 66 124 96 118 120" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M40 58 C34 80 34 102 42 124" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M140 58 C146 80 146 102 138 124" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <!-- 心虛流汗可愛臉 -->
      <circle cx="77" cy="82" r="3.4" fill="${INK}"/>
      <circle cx="103" cy="82" r="3.4" fill="${INK}"/>
      <path d="M84 94 Q90 90 96 94" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M112 60 C117 68 117 74 112 74 C107 74 107 68 112 60 Z" fill="#8CD2F4" stroke="${INK}" stroke-width="2.5"/>
      <!-- 掉屑屑 -->
      <polygon points="48,140 55,136 58,143" fill="#E3A354" stroke="${INK}" stroke-width="2"/>
      <polygon points="122,138 129,142 123,146" fill="#E3A354" stroke="${INK}" stroke-width="2"/>
      <circle cx="90" cy="142" r="3" fill="#E3A354" stroke="${INK}" stroke-width="2"/>
      <!-- 閃亮亮表面功夫 -->
      <path d="M90 14 L93 22 L101 25 L93 28 L90 36 L87 28 L79 25 L87 22 Z" fill="#FFFDF5" stroke="${INK}" stroke-width="2"/>
    `),

    // 8. 內餡爆漿的克林姆麵包
    "cream-burst": wrapSvg(`
      <ellipse cx="90" cy="148" rx="62" ry="11" fill="#E8D7B6"/>
      <!-- 圓潤麵包底 -->
      <path d="M32 104 C32 54 58 40 90 40 C122 40 148 54 148 104 C148 134 128 140 90 140 C52 140 32 134 32 104 Z" fill="#EFA85C" stroke="${INK}" stroke-width="4.5"/>
      <!-- 爆漿卡士達瀑布 -->
      <path d="M54 54 C64 38 116 38 126 54 C142 74 156 106 142 122 C132 130 124 114 118 122 C110 134 98 124 92 136 C82 124 72 132 64 120 C56 110 42 128 36 114 C28 96 42 72 54 54 Z" fill="#FFF2B2" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <!-- 水汪汪大哭感性臉 -->
      <circle cx="72" cy="84" r="6" fill="${INK}"/>
      <circle cx="70" cy="82" r="2.2" fill="#FFFFFF"/>
      <circle cx="108" cy="84" r="6" fill="${INK}"/>
      <circle cx="106" cy="82" r="2.2" fill="#FFFFFF"/>
      <!-- 兩條淚痕瀑布 -->
      <path d="M68 91 L66 112 M76 91 L74 112" stroke="#7EC8F2" stroke-width="4" stroke-linecap="round"/>
      <path d="M104 91 L106 112 M112 91 L114 112" stroke="#7EC8F2" stroke-width="4" stroke-linecap="round"/>
      <path d="M84 102 Q90 94 96 102" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <!-- 小愛心 -->
      <path d="M138 36 C138 30 146 30 146 36 C146 30 154 30 154 36 C154 44 146 48 146 50 C146 48 138 44 138 36 Z" fill="#E86F68" stroke="${INK}" stroke-width="2.5"/>
    `),

    // 9. 焦掉的炭烤雜糧麵包
    "burnt-multigrain": wrapSvg(`
      <ellipse cx="90" cy="146" rx="60" ry="12" fill="#D9C5A3"/>
      <!-- 黑炭雜糧大麵包 -->
      <path d="M30 116 C28 60 56 38 90 38 C124 38 152 60 150 116 C148 134 130 138 90 138 C50 138 32 134 30 116 Z" fill="#5D4234" stroke="${INK}" stroke-width="4.5"/>
      <!-- 表面烤焦塊與雜糧穀粒 -->
      <path d="M46 66 Q66 56 82 68 M96 58 Q116 54 132 68" stroke="#2D1A10" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="52" cy="84" rx="4" ry="2.5" transform="rotate(-25 52 84)" fill="#F6C95E"/>
      <ellipse cx="128" cy="86" rx="4" ry="2.5" transform="rotate(20 128 86)" fill="#F6C95E"/>
      <ellipse cx="64" cy="54" rx="3.5" ry="2" fill="#8CB369"/>
      <ellipse cx="112" cy="52" rx="3.5" ry="2" fill="#8CB369"/>
      <circle cx="90" cy="48" r="2.5" fill="#FFFBF2"/>
      <!-- 養生高冷淡定臉 -->
      <path d="M64 94 L78 94" stroke="#FFFBF2" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M102 94 L116 94" stroke="#FFFBF2" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M84 108 L96 108" stroke="#FFFBF2" stroke-width="3.5" stroke-linecap="round"/>
      <!-- 養生小嫩芽 -->
      <path d="M90 38 L90 22" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M90 26 C80 14 68 18 72 28 C76 34 86 30 90 26 Z" fill="#8CB369" stroke="${INK}" stroke-width="3"/>
      <path d="M90 26 C100 14 112 18 108 28 C104 34 94 30 90 26 Z" fill="#8CB369" stroke="${INK}" stroke-width="3"/>
    `),

    // 10. 超商即期 65 折肉鬆麵包
    "pork-floss-65": wrapSvg(`
      <ellipse cx="90" cy="146" rx="64" ry="11" fill="#E8D7B6"/>
      <!-- 麵包本體 -->
      <path d="M28 110 C28 66 54 50 90 50 C126 50 152 66 152 110 C152 132 132 138 90 138 C48 138 28 132 28 110 Z" fill="#F5CB7A" stroke="${INK}" stroke-width="4.5"/>
      <!-- 蓬鬆肉鬆山丘 -->
      <path d="M38 78 C36 56 54 44 74 48 C82 36 104 36 112 48 C130 44 146 58 142 78 C130 86 112 78 90 84 C68 78 50 86 38 78 Z" fill="#D9783B" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <!-- 美乃滋白線 -->
      <path d="M48 62 Q68 52 90 64 T132 60" stroke="#FFFBF2" stroke-width="4" stroke-linecap="round" fill="none"/>
      <!-- 務實認真臉 -->
      <circle cx="70" cy="102" r="3.4" fill="${INK}"/>
      <circle cx="110" cy="102" r="3.4" fill="${INK}"/>
      <path d="M84 110 L96 110" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <!-- 小圓標貼紙（純向量星徽無字） -->
      <g transform="rotate(10 132 52)">
        <circle cx="134" cy="48" r="21" fill="#E86F68" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="134" cy="48" r="15" fill="#F6C95E" stroke="${INK}" stroke-width="2"/>
        <path d="M134 39 L136.5 45.5 L143 48 L136.5 50.5 L134 57 L131.5 50.5 L125 48 L131.5 45.5 Z" fill="#FFFDF5" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      </g>
    `),

    // 11. 沒有葡萄乾的葡萄乾吐司
    "raisinless-toast": wrapSvg(`
      <ellipse cx="90" cy="148" rx="56" ry="10" fill="#E8D7B6"/>
      <!-- 厚片吐司造型 -->
      <path d="M42 64 C34 42 52 28 90 28 C128 28 146 42 138 64 L136 134 C136 140 130 144 90 144 C50 144 44 140 44 134 Z" fill="#C98A4B" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M51 64 C45 48 60 38 90 38 C120 38 135 48 129 64 L127 132 C127 135 122 137 90 137 C58 137 53 135 53 132 Z" fill="#FFFDF5" stroke="${INK}" stroke-width="3.5"/>
      <!-- 空掉的葡萄乾虛線洞 -->
      <circle cx="66" cy="60" r="6" stroke="#C5B091" stroke-width="2.5" stroke-dasharray="3 3"/>
      <circle cx="114" cy="62" r="6" stroke="#C5B091" stroke-width="2.5" stroke-dasharray="3 3"/>
      <circle cx="110" cy="116" r="5" stroke="#C5B091" stroke-width="2.5" stroke-dasharray="3 3"/>
      <!-- 極簡空洞宇宙臉 -->
      <circle cx="74" cy="86" r="3.4" fill="${INK}"/>
      <circle cx="106" cy="86" r="3.4" fill="${INK}"/>
      <circle cx="90" cy="98" r="2.8" fill="${INK}"/>
    `),

    // 12. 灑滿糖霜的甜甜圈
    "sugar-donut": wrapSvg(`
      <ellipse cx="90" cy="146" rx="60" ry="11" fill="#E8D7B6"/>
      <!-- 甜甜圈本體 -->
      <circle cx="90" cy="88" r="55" fill="#EBB067" stroke="${INK}" stroke-width="4.5"/>
      <!-- 草莓糖霜 -->
      <path d="M36 86 C36 50 62 33 90 33 C118 33 144 50 144 86 C142 98 130 98 122 90 C114 82 106 102 96 96 C88 90 82 102 72 94 C62 88 52 100 44 94 C38 90 36 88 36 86 Z" fill="#E86F68" stroke="${INK}" stroke-width="4"/>
      <circle cx="90" cy="88" r="19" fill="#FDF6E7" stroke="${INK}" stroke-width="4.5"/>
      <!-- 彩色糖米 -->
      <rect x="52" y="54" width="10" height="4.5" rx="2" transform="rotate(-24 52 54)" fill="#F6C95E" stroke="${INK}" stroke-width="1.5"/>
      <rect x="86" y="44" width="10" height="4.5" rx="2" transform="rotate(18 86 44)" fill="#FFFDF5" stroke="${INK}" stroke-width="1.5"/>
      <rect x="118" y="52" width="10" height="4.5" rx="2" transform="rotate(-35 118 52)" fill="#8CB369" stroke="${INK}" stroke-width="1.5"/>
      <rect x="64" y="72" width="9" height="4.5" rx="2" transform="rotate(30 64 72)" fill="#8CB369" stroke="${INK}" stroke-width="1.5"/>
      <rect x="116" y="72" width="9" height="4.5" rx="2" transform="rotate(-15 116 72)" fill="#F6C95E" stroke="${INK}" stroke-width="1.5"/>
      <!-- 超嗨閃亮星星眼（純向量無字） -->
      <path d="M68 109 L70.4 115.6 L77 118 L70.4 120.4 L68 127 L65.6 120.4 L59 118 L65.6 115.6 Z" fill="${INK}"/>
      <path d="M112 109 L114.4 115.6 L121 118 L114.4 120.4 L112 127 L109.6 120.4 L103 118 L109.6 115.6 Z" fill="${INK}"/>
      <path d="M82 120 Q90 131 98 120 Z" fill="#E86F68" stroke="${INK}" stroke-width="2.5"/>
      <!-- 派對彩帶 -->
      <path d="M22 40 L32 48 M158 38 L148 46 M26 118 L34 114 M154 120 L146 114" stroke="#F6C95E" stroke-width="4" stroke-linecap="round"/>
    `),

    // 13. 硬到可以當武器的黑麥歐包
    "rye-weapon": wrapSvg(`
      <ellipse cx="90" cy="148" rx="64" ry="11" fill="#D5C2A2"/>
      <!-- 超硬沉重黑麥歐包 -->
      <path d="M26 118 C24 66 52 44 90 44 C128 44 156 66 154 118 C152 136 132 140 90 140 C48 140 28 136 26 118 Z" fill="#6F4C38" stroke="${INK}" stroke-width="5"/>
      <!-- 十字麵粉割紋 -->
      <path d="M68 54 L112 72 M112 54 L68 72" stroke="#EDE0C8" stroke-width="5" stroke-linecap="round"/>
      <!-- 堅硬閃光與稜角高光線（純向量無字） -->
      <path d="M18 58 L32 66 M22 44 L36 56" stroke="#F6C95E" stroke-width="4" stroke-linecap="round"/>
      <path d="M160 56 L146 66 M154 42 L142 54" stroke="#F6C95E" stroke-width="4" stroke-linecap="round"/>
      <path d="M90 22 L93 29 L100 32 L93 35 L90 42 L87 35 L80 32 L87 29 Z" fill="#FFFDF5" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <!-- 大哥大姊頭酷臉 -->
      <path d="M58 92 L76 96 M122 92 L104 96" stroke="#FFFBF2" stroke-width="4" stroke-linecap="round"/>
      <circle cx="68" cy="102" r="3" fill="#FFFBF2"/>
      <circle cx="112" cy="102" r="3" fill="#FFFBF2"/>
      <path d="M80 116 Q90 112 100 116" stroke="#FFFBF2" stroke-width="3.5" stroke-linecap="round"/>
    `),

    // 14. 被捏碎的紅豆麵包
    "redbean-squished": wrapSvg(`
      <ellipse cx="90" cy="148" rx="62" ry="11" fill="#E8D7B6"/>
      <!-- 歪七扭八被捏變形的圓麵包 -->
      <path d="M34 110 C24 88 38 56 64 52 C74 40 106 44 118 56 C146 58 156 88 144 114 C138 134 116 138 90 136 C62 138 40 132 34 110 Z" fill="#EAA55D" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- 擠出的一坨甜蜜紅豆泥 -->
      <path d="M114 78 C134 72 148 84 140 100 C134 110 118 106 112 96 Z" fill="#8C3B3E" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="128" cy="88" r="2.5" fill="#B5565A"/>
      <circle cx="134" cy="94" r="2.5" fill="#B5565A"/>
      <!-- 芝麻點綴 -->
      <ellipse cx="82" cy="54" rx="2.5" ry="4" transform="rotate(-15 82 54)" fill="${INK}"/>
      <ellipse cx="96" cy="52" rx="2.5" ry="4" transform="rotate(20 96 52)" fill="${INK}"/>
      <ellipse cx="90" cy="62" rx="2.5" ry="4" fill="${INK}"/>
      <!-- 委屈玻璃心表情 -->
      <circle cx="68" cy="90" r="4.5" fill="${INK}"/>
      <circle cx="66.5" cy="88.5" r="1.6" fill="#FFFFFF"/>
      <circle cx="98" cy="90" r="4.5" fill="${INK}"/>
      <circle cx="96.5" cy="88.5" r="1.6" fill="#FFFFFF"/>
      <path d="M78 104 Q83 98 88 104" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <!-- 捏痕 -->
      <path d="M38 74 Q48 82 42 94" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    `),

    // 15. 剛被微波爐炸過的奶油餐包
    "butter-roll-nuked": wrapSvg(`
      <ellipse cx="90" cy="148" rx="64" ry="11" fill="#E8D7B6"/>
      <!-- 炸裂餐包本體 -->
      <path d="M32 114 C30 74 52 58 70 56 L78 40 L92 52 L106 38 L114 58 C136 62 150 78 148 114 C146 134 126 138 90 138 C54 138 34 134 32 114 Z" fill="#F3B860" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- 火山噴發融化奶油 -->
      <path d="M70 58 L90 42 L110 58 C118 68 114 82 104 78 C96 74 92 92 84 82 C76 74 66 80 64 70 Z" fill="#F6C95E" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- 爆炸衝擊閃電與冒煙 -->
      <path d="M40 34 L50 48 L42 50 L54 64" stroke="#E86F68" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M140 34 L130 48 L138 50 L126 64" stroke="#E86F68" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 震驚爆氣眼 -->
      <circle cx="68" cy="100" r="7" fill="#FFFDF5" stroke="${INK}" stroke-width="3"/>
      <circle cx="68" cy="100" r="2.5" fill="${INK}"/>
      <circle cx="112" cy="100" r="7" fill="#FFFDF5" stroke="${INK}" stroke-width="3"/>
      <circle cx="112" cy="100" r="2.5" fill="${INK}"/>
      <path d="M80 116 L86 112 L92 118 L98 112 L102 116" stroke="${INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    `)
  };

  const ART_URLS = {
    hero: "/assets/bread/hero.png",
    loading: "/assets/bread/baking.png",
    bakingOven: "/assets/bread/baking.png",
    "pineapple-expired": "/assets/bread/pineapple-expired.png",
    "baguette-fresh": "/assets/bread/baguette-fresh.png",
    "strawberry-squished": "/assets/bread/strawberry-squished.png",
    "bagel-double-cheese": "/assets/bread/bagel-double-cheese.png",
    "toast-crust-only": "/assets/bread/toast-crust-only.png",
    "garlic-floor": "/assets/bread/garlic-floor.png",
    "croissant-puffed": "/assets/bread/croissant-puffed.png",
    "cream-burst": "/assets/bread/cream-burst.png",
    "burnt-multigrain": "/assets/bread/burnt-multigrain.png",
    "pork-floss-65": "/assets/bread/pork-floss-65.png",
    "raisinless-toast": "/assets/bread/raisinless-toast.png",
    "sugar-donut": "/assets/bread/sugar-donut.png",
    "rye-weapon": "/assets/bread/rye-weapon.png",
    "redbean-squished": "/assets/bread/redbean-squished.png",
    "butter-roll-nuked": "/assets/bread/butter-roll-nuked.png"
  };

  const ART_ALTS = {
    hero: "Boba Mind 烘焙坊暖心疊疊麵包車手繪插畫",
    loading: "復古草莓粉烘焙烤箱與發酵中的小麵包",
    bakingOven: "復古草莓粉烘焙烤箱與發酵中的小麵包",
    "pineapple-expired": "過期的菠蘿麵包插畫",
    "baguette-fresh": "剛出爐的法國長棍插畫",
    "strawberry-squished": "被壓扁的草莓夾心土司插畫",
    "bagel-double-cheese": "雙倍起司貝果插畫",
    "toast-crust-only": "只剩邊邊的白吐司插畫",
    "garlic-floor": "掉在地板上的蒜香麵包插畫",
    "croissant-puffed": "過度膨脹的可頌插畫",
    "cream-burst": "內餡爆漿的克林姆麵包插畫",
    "burnt-multigrain": "焦掉的炭烤雜糧麵包插畫",
    "pork-floss-65": "超商即期 65 折肉鬆麵包插畫",
    "raisinless-toast": "沒有葡萄乾的葡萄乾吐司插畫",
    "sugar-donut": "灑滿糖霜的甜甜圈插畫",
    "rye-weapon": "硬到可以當武器的黑麥歐包插畫",
    "redbean-squished": "被捏碎的紅豆麵包插畫",
    "butter-roll-nuked": "剛被微波爐炸過的奶油餐包插畫"
  };

  function getArtSrc(id) {
    return ART_URLS[id] || ART_URLS.hero;
  }

  function getSvg(id) {
    const key = ART_URLS[id] ? id : "hero";
    const src = ART_URLS[key];
    const alt = ART_ALTS[key] || "Boba Mind 麵包角色插畫";
    return `<img class="bread-art-img" src="${src}" alt="${alt}" decoding="async" />`;
  }

  return { getSvg, getArtSrc };
})();

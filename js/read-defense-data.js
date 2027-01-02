/* Boba Mind - 《已讀亂回防禦戰》36 則高共鳴訊息攻擊題庫（含訊息屬性＆隱藏策略克制，選項零劇透） */
(function () {
  "use strict";

  const ATTR_LABELS = {
    work: "💼 職場突襲",
    elder: "🌺 長輩關切",
    love: "💌 曖昧拉扯",
    spam: "🔔 推銷轟炸",
    social: "🫶 社交拷問"
  };

  // 每種訊息屬性對應最佳防禦策略（僅用於結果回饋加分與水彩潑墨特效，絕不在按鈕預先劇透）
  const STRATEGY_COUNTER = {
    work: "boundary",
    elder: "humor",
    love: "humor",
    spam: "ghost",
    social: "boundary"
  };

  const RANK_TIERS = [
    {
      minWaves: 15,
      id: "vanish-legend",
      title: "人間蒸發傳說",
      badgeEmoji: "👻",
      comment: "所有奪命連環訊都在你面前自動消音！無論是半夜急件或長輩催婚，你都能全身而退，簡直是社交界隱形守護神。"
    },
    {
      minWaves: 9,
      id: "taichi-master",
      title: "太極防禦大師",
      badgeEmoji: "☯️",
      comment: "修煉出爐火純青的社交太極拳！主管抓不住你、二姑姑問不倒你，電量條還能靠一句神回瞬間回血。"
    },
    {
      minWaves: 4,
      id: "dead-pro",
      title: "專業裝死戶",
      badgeEmoji: "🛋️",
      comment: "深諳已讀不回與敷衍貼圖的生存美學！日常小風暴輕鬆閃過，只是遇到連環急件時電量還是會有點抖。"
    },
    {
      minWaves: 0,
      id: "instant-off",
      title: "秒關機小白",
      badgeEmoji: "🪫",
      comment: "你的社交電池也太容易跳電了吧！聽到訊息提示音就想把手機塞進枕頭底下，快去躺平充電再戰一局！"
    }
  ];

  function getRankForWaves(waves) {
    return RANK_TIERS.find((r) => waves >= r.minWaves) || RANK_TIERS[RANK_TIERS.length - 1];
  }

  const QUESTIONS = [
    {
      id: 1,
      sender: "大學同學",
      avatar: "💬",
      tag: "突襲",
      attr: "social",
      message: "「在嗎？急事問一下 😊」",
      options: [
        { text: "等三小時再回剛洗澡", hpDelta: -8, strategy: "ghost", roast: "撐過一關，但罪惡感微扣電" },
        { text: "「等下開會！你先留重點」", hpDelta: 5, isBest: true, strategy: "boundary", roast: "完美拿回主導權！補血！" },
        { text: "回傳：我是自動回覆機器人", hpDelta: -16, strategy: "dodge", roast: "對方直接語音打來問被盜嗎！" }
      ]
    },
    {
      id: 2,
      sender: "小主管",
      avatar: "💻",
      tag: "下班偷襲",
      attr: "work",
      message: "週五 17:58：「簡報微調一下急 🙏」",
      options: [
        { text: "開飛航模式假裝在捷運", hpDelta: -14, strategy: "ghost", roast: "五分鐘後他私訊問看到沒！" },
        { text: "「收到！週一早九立刻處理」", hpDelta: 4, isBest: true, strategy: "boundary", roast: "優雅救回整個週末！" },
        { text: "傳一張蓮花圖：週末愉快", hpDelta: -20, strategy: "dodge", roast: "氣氛冷凍，週一等著被盯！" }
      ]
    },
    {
      id: 3,
      sender: "二姑姑",
      avatar: "🌺",
      tag: "親戚問候",
      attr: "elder",
      message: "「年終領多少？有對象沒？」",
      options: [
        { text: "只回一個乾笑貼圖", hpDelta: -14, strategy: "ghost", roast: "姑姑連傳三條語音繼續問！" },
        { text: "「夠請姑姑喝珍奶～你好瘦」", hpDelta: 4, isBest: true, strategy: "humor", roast: "反誇姑姑一秒轉移焦點！" },
        { text: "「這題要儲值 VIP 才能看」", hpDelta: -10, strategy: "dodge", roast: "姑姑跑去問你媽什麼是VIP！" }
      ]
    },
    {
      id: 4,
      sender: "曖昧對象",
      avatar: "🫧",
      tag: "深夜試探",
      attr: "love",
      message: "23:40 傳：「睡了嗎？」",
      options: [
        { text: "不點開卻盯螢幕到失眠", hpDelta: -16, strategy: "ghost", roast: "小劇場演整晚，電量狂瀉！" },
        { text: "「剛準備睡，給你五分鐘說」", hpDelta: -4, strategy: "boundary", roast: "進退有據，保持微小防線" },
        { text: "「夢遊已讀中，明早領號碼牌」", hpDelta: 6, isBest: true, strategy: "humor", roast: "俏皮推拉反讓對方秒心動！" }
      ]
    },
    {
      id: 5,
      sender: "公司大群",
      avatar: "📢",
      tag: "群組轟炸",
      attr: "work",
      message: "「@所有人 新規定看到請 +1！」",
      options: [
        { text: "閉著眼複製貼上 +1", hpDelta: 4, isBest: true, strategy: "boundary", roast: "零腦力完美隱身人群！" },
        { text: "認真問了裡面的細節問題", hpDelta: -18, strategy: "dodge", roast: "主管立刻喊現在開線上討論！" },
        { text: "手殘打成「收到 -1」", hpDelta: -22, strategy: "humor", roast: "全公司瞬間安靜看著你！" }
      ]
    },
    {
      id: 6,
      sender: "失聯同學",
      avatar: "🛍️",
      tag: "推銷警戒",
      attr: "spam",
      message: "「最近好嗎～我代理超神酵素 ✨」",
      options: [
        { text: "一秒靜音兼封鎖通知", hpDelta: 5, isBest: true, strategy: "ghost", roast: "精準止損，不浪費一毫瓦電！" },
        { text: "「謝關心我腸胃很健康喔」", hpDelta: -10, strategy: "boundary", roast: "他回：不只腸胃還能創業喔！" },
        { text: "「我在賣水肥車要互惠嗎」", hpDelta: -6, strategy: "humor", roast: "嚇跑他了但打字有點累" }
      ]
    },
    {
      id: 7,
      sender: "家庭群組",
      avatar: "🌞",
      tag: "早安連擊",
      attr: "elder",
      message: "媽連發 5 張閃爍蓮花早安圖",
      options: [
        { text: "點一顆愛心表情立刻滑走", hpDelta: 5, isBest: true, strategy: "humor", roast: "安全孝順儀式！一秒下莊！" },
        { text: "傳事實查核長篇大論糾正她", hpDelta: -20, strategy: "boundary", roast: "媽回：書讀那麼多還頂嘴！" },
        { text: "自製早安梗圖回敬媽媽", hpDelta: -4, strategy: "dodge", roast: "媽媽還誇你乖並轉發姐妹群" }
      ]
    },
    {
      id: 8,
      sender: "同事小安",
      avatar: "🧋",
      tag: "揪團危機",
      attr: "work",
      message: "「幫訂無糖微冰微珠換鮮奶！」",
      options: [
        { text: "「啊剛剛已經結帳了拍謝！」", hpDelta: -6, strategy: "dodge", roast: "閃掉麻煩，但被他小瞄一眼" },
        { text: "「丟連結給你～兩點前自填喔」", hpDelta: 5, isBest: true, strategy: "boundary", roast: "教會他點連結，從此清靜！" },
        { text: "故意幫他訂成全糖純冰水", hpDelta: -18, strategy: "humor", roast: "下午全辦公室都聽他哀嚎！" }
      ]
    },
    {
      id: 9,
      sender: "前曖昧者",
      avatar: "🦊",
      tag: "臨時邀約",
      attr: "love",
      message: "「剛好在附近！等下出來見面？」",
      options: [
        { text: "兩小時後回「手機剛沒電」", hpDelta: -8, strategy: "ghost", roast: "安穩回家吃鹽酥雞配追劇" },
        { text: "「今天滿檔～下次提前約喔」", hpDelta: 5, isBest: true, strategy: "humor", roast: "優雅拒絕臨時召喚！滿分！" },
        { text: "「好啊順便幫買兩份肉圓」", hpDelta: -15, strategy: "dodge", roast: "素顏戴眼鏡驚慌下樓取餐！" }
      ]
    },
    {
      id: 10,
      sender: "聚餐主揪",
      avatar: "🍲",
      tag: "選擇地獄",
      attr: "social",
      message: "「晚上吃啥？隨便快投票～」",
      options: [
        { text: "「+1 都可」繼續潛水", hpDelta: -8, strategy: "ghost", roast: "最後拖到九點餓到前胸貼背" },
        { text: "丟出常吃又順路的口袋名單", hpDelta: -4, strategy: "dodge", roast: "微耗神但火速結束拉鋸戰" },
        { text: "「我投大薯買一送一誰反對」", hpDelta: 5, isBest: true, strategy: "boundary", roast: "歪樓逗笑大家立刻定好店！" }
      ]
    },
    {
      id: 11,
      sender: "遠房表姊",
      avatar: "🧧",
      tag: "紅色炸彈",
      attr: "elder",
      message: "「下月我結婚！填表來喝喜酒～」",
      options: [
        { text: "已讀後假裝忘了拖三天", hpDelta: -14, strategy: "ghost", roast: "表姊直接叫你媽來催填表！" },
        { text: "「恭喜！那天出差禮金先託媽帶」", hpDelta: 5, isBest: true, strategy: "humor", roast: "祝福禮數與邊界一次拿捏！" },
        { text: "「能帶掃地機器人當寵物去嗎」", hpDelta: -16, strategy: "dodge", roast: "表姊無語問你媽你怎麼了！" }
      ]
    },
    {
      id: 12,
      sender: "隔壁同事",
      avatar: "📂",
      tag: "伸手求救",
      attr: "work",
      message: "「表格教我怎麼弄嗎我不會 😅」",
      options: [
        { text: "「哈哈我也都只會基本的耶」", hpDelta: -10, strategy: "dodge", roast: "他直接搬筆電坐到你旁邊！" },
        { text: "「這支3分鐘教學超清楚看這」", hpDelta: 6, isBest: true, strategy: "boundary", roast: "用外掛解決不燒自己腦細胞！" },
        { text: "「按 Alt+F4 有隱藏快捷鍵喔」", hpDelta: -19, strategy: "humor", roast: "他檔案沒存就關掉了好尖叫！" }
      ]
    },
    {
      id: 13,
      sender: "拼單群友",
      avatar: "📦",
      tag: "砍價連結",
      attr: "spam",
      message: "「剩 3 分鐘免運！幫點砍一刀 🙏」",
      options: [
        { text: "四分鐘後回「超時了嗎現點」", hpDelta: 4, isBest: true, strategy: "ghost", roast: "極致時間差，免裝廣告App！" },
        { text: "下載 App 幫他砍了 0.5 元", hpDelta: -16, strategy: "dodge", roast: "被推播煩死還要再砍五人！" },
        { text: "「這把刀太大我螢幕握不住」", hpDelta: -6, strategy: "humor", roast: "對方竟語音教學害你多聊兩分" }
      ]
    },
    {
      id: 14,
      sender: "客戶窗口",
      avatar: "💼",
      tag: "魔鬼改稿",
      attr: "work",
      message: "「再大一點但別太顯眼，高級黑」",
      options: [
        { text: "忍住眼淚默默改第三十版", hpDelta: -20, strategy: "ghost", roast: "理智線與社交電雙雙斷裂！" },
        { text: "「提供 AB 兩版供擇一定案喔」", hpDelta: 5, isBest: true, strategy: "boundary", roast: "專業限縮範圍止血成功！" },
        { text: "原檔直接改名 final_v99 寄回", hpDelta: -8, strategy: "humor", roast: "他竟說這版最棒但嚇出冷汗" }
      ]
    },
    {
      id: 15,
      sender: "遲到閨蜜",
      avatar: "💄",
      tag: "日常放鳥",
      attr: "social",
      message: "13:05 傳：「出門了快到！（吹頭）」",
      options: [
        { text: "乖乖在店門口乾站曬太陽", hpDelta: -12, strategy: "ghost", roast: "等四十分鐘怒火偷偷升起" },
        { text: "「我也在搭車～改約 13:40 見」", hpDelta: 5, isBest: true, strategy: "boundary", roast: "其實你也才剛起床穿好襪子！" },
        { text: "「先幫你吃掉這份甜點囉」", hpDelta: -4, strategy: "humor", roast: "她十秒畫完眼線狂奔出門！" }
      ]
    },
    {
      id: 16,
      sender: "鄰居阿姨",
      avatar: "🍍",
      tag: "八卦突襲",
      attr: "elder",
      message: "「在台北房租很貴吧有存錢嗎？」",
      options: [
        { text: "乾笑點頭「還可以啦謝關心」", hpDelta: -10, strategy: "dodge", roast: "她馬上開始誇她兒子的年薪！" },
        { text: "「還可以～阿姨這包好好看！」", hpDelta: 5, isBest: true, strategy: "humor", roast: "誇長輩品味永遠是最強防禦！" },
        { text: "「超貴！阿姨要一起合租嗎」", hpDelta: -6, strategy: "boundary", roast: "阿姨笑拍你肩膀聊了五分鐘" }
      ]
    },
    {
      id: 17,
      sender: "有好感的人",
      avatar: "🎧",
      tag: "曖昧發球",
      attr: "love",
      message: "看你發悲傷情歌：「誰欺負你？」",
      options: [
        { text: "「沒事隨便發的不用擔心」", hpDelta: -12, strategy: "boundary", roast: "親手把現成台階拆光光！" },
        { text: "「被禮拜一欺負 🥹 歌超好聽」", hpDelta: 5, isBest: true, strategy: "humor", roast: "可愛接球順勢開啟聊天！" },
        { text: "「被便當裡的三色豆氣死！」", hpDelta: -3, strategy: "dodge", roast: "對方大笑回接，氣氛超輕鬆" }
      ]
    },
    {
      id: 18,
      sender: "前任",
      avatar: "🕯️",
      tag: "午夜詐屍",
      attr: "spam",
      message: "02:14 傳兩個字：「還好嗎」",
      options: [
        { text: "不回直接滑掉繼續看劇", hpDelta: 6, isBest: true, strategy: "ghost", roast: "守護睡眠與和平！完美防禦！" },
        { text: "禮貌回覆卻聊回昔日話題", hpDelta: -18, strategy: "dodge", roast: "聊半小時越想越氣超傷神！" },
        { text: "「中發票兩百！你要還錢嗎」", hpDelta: -5, strategy: "humor", roast: "霸氣滿分但少睡了五分鐘" }
      ]
    },
    {
      id: 19,
      sender: "室友",
      avatar: "🧼",
      tag: "生活瑣事",
      attr: "social",
      message: "「浴室排水孔又堵了誰去清 🥺」",
      options: [
        { text: "已讀當作沒看見繼續躺", hpDelta: -14, strategy: "ghost", roast: "晚上水淹腳踝最後還是自己清！" },
        { text: "「我買疏通劑，下次輪你買」", hpDelta: 4, isBest: true, strategy: "boundary", roast: "花小錢免彎腰還排好輪值表！" },
        { text: "「幫那團毛取個名字當寵物吧」", hpDelta: -10, strategy: "humor", roast: "室友貼驚恐表情叫你去面對！" }
      ]
    },
    {
      id: 20,
      sender: "飆股帳號",
      avatar: "📈",
      tag: "垃圾轟炸",
      attr: "spam",
      message: "「領取老師明牌飆股請點這裡 ✨」",
      options: [
        { text: "一秒檢舉兼封鎖刪除", hpDelta: 5, isBest: true, strategy: "ghost", roast: "毫不沾黏，身心一秒舒暢！" },
        { text: "禮貌回「不好意思不用了謝謝」", hpDelta: -12, strategy: "boundary", roast: "被標記活躍號，又湧來三封！" },
        { text: "反問機器人今晚要吃什麼", hpDelta: -9, strategy: "humor", roast: "笑是好笑但白白花掉十分鐘" }
      ]
    },
    {
      id: 21,
      sender: "新朋友",
      avatar: "☕",
      tag: "社恐危機",
      attr: "social",
      message: "「你好外向！這週跟團露營吧」",
      options: [
        { text: "「哈哈哈看情況再看看～」", hpDelta: -10, strategy: "dodge", roast: "他把你拉進 30 人行前群組！" },
        { text: "「週末電量留給床！下次約茶」", hpDelta: 5, isBest: true, strategy: "boundary", roast: "溫柔守住珍貴的 I 人週末！" },
        { text: "「其實我明天起會變吐司邊」", hpDelta: -4, strategy: "humor", roast: "他笑說超有共鳴，過關一半" }
      ]
    },
    {
      id: 22,
      sender: "主管",
      avatar: "📅",
      tag: "加班試探",
      attr: "work",
      message: "「週一的會提早 8:30 上線好嗎」",
      options: [
        { text: "不敢反對最後全組照做", hpDelta: -16, strategy: "ghost", roast: "週一鬧鐘提早響，痛不欲生！" },
        { text: "「大綱先傳我先看，九點開即可」", hpDelta: 4, isBest: true, strategy: "boundary", roast: "看似積極實則救回半小時睡眠！" },
        { text: "「我的靈魂8:30還沒開機耶」", hpDelta: -18, strategy: "humor", roast: "主管五秒後打字問你還好嗎！" }
      ]
    },
    {
      id: 23,
      sender: "團購同事",
      avatar: "🍪",
      tag: "強迫湊單",
      attr: "work",
      message: "「手工餅乾 $680 只差你一人囉」",
      options: [
        { text: "怕尷尬咬牙刷卡不吃的東西", hpDelta: -15, strategy: "dodge", roast: "荷包跟社交電池雙雙見底！" },
        { text: "「正減糖中這輪先Pass下次跟！」", hpDelta: 5, isBest: true, strategy: "boundary", roast: "健康理由無懈可擊又不傷和氣！" },
        { text: "「可以只買鐵盒裝橡皮筋嗎」", hpDelta: -4, strategy: "humor", roast: "被當怪人但成功不用花 $680！" }
      ]
    },
    {
      id: 24,
      sender: "攝影好友",
      avatar: "📸",
      tag: "醜照威脅",
      attr: "love",
      message: "傳你雙下巴咬雞排照：「街拍！」",
      options: [
        { text: "默默祈禱他不要發公開限動", hpDelta: -14, strategy: "ghost", roast: "三分鐘後他真的發出去並 tag 你！" },
        { text: "「張力太強私藏就好！下張請喝」", hpDelta: 4, isBest: true, strategy: "humor", roast: "幽默攔截醜照免於社死！" },
        { text: "「好藝術！直接設為群組頭貼」", hpDelta: 5, isBest: true, strategy: "humor", roast: "自黑到極致就無人能傷你！" }
      ]
    },
    {
      id: 25,
      sender: "外送客服",
      avatar: "🛵",
      tag: "門鈴危機",
      attr: "social",
      message: "備註寫別按鈴，門外狂響對講機",
      options: [
        { text: "躲貓眼後祈禱他自己放門口", hpDelta: -15, strategy: "ghost", roast: "門鈴不停還直接打手機給你！" },
        { text: "訊回：「已開門把掛上就好已給星」", hpDelta: 5, isBest: true, strategy: "boundary", roast: "光速交接，守住睡衣尊嚴！" },
        { text: "隔門喊：請放珍奶在門檻上", hpDelta: -8, strategy: "dodge", roast: "外送員憋笑喊好就閃人" }
      ]
    },
    {
      id: 26,
      sender: "已讀慢回者",
      avatar: "🌙",
      tag: "敷衍大王",
      attr: "love",
      message: "隔兩天才回：「哈哈哈好好笑」",
      options: [
        { text: "盯螢幕翻白眼十分鐘回對呀", hpDelta: -18, strategy: "dodge", roast: "最浪費生命與電力的內耗！" },
        { text: "點個讚就關掉專心去追劇", hpDelta: 6, isBest: true, strategy: "humor", roast: "拿回主導權不為難自己！回血！" },
        { text: "「收到延遲兩天的信鴿囉」", hpDelta: -4, strategy: "boundary", roast: "小刺一下害他緊張追問生氣沒" }
      ]
    },
    {
      id: 27,
      sender: "親戚群組",
      avatar: "🏮",
      tag: "演講危機",
      attr: "elder",
      message: "「家聚每人上台講年度目標喔！」",
      options: [
        { text: "靜音拖到聚餐前一晚才焦慮", hpDelta: -14, strategy: "ghost", roast: "壓力一路堆到聚會當天！" },
        { text: "「目標多喝水～先帶點心給大家」", hpDelta: 5, isBest: true, strategy: "humor", roast: "交出無害滿分答案直接過關！" },
        { text: "「目標是成為安靜透明人類」", hpDelta: -12, strategy: "dodge", roast: "舅舅認真約你聚餐後長談！" }
      ]
    },
    {
      id: 28,
      sender: "相親新友",
      avatar: "💐",
      tag: "尬聊來襲",
      attr: "social",
      message: "發十行自介問：「平常去哪爬山？」",
      options: [
        { text: "只回「看劇」三個字句點他", hpDelta: -8, strategy: "ghost", roast: "對話僵住但成功省下假日" },
        { text: "「常散步喝茶，爬山對我太硬核」", hpDelta: 5, isBest: true, strategy: "boundary", roast: "真實做自己不硬撐陽光人設！" },
        { text: "「我都在家爬十二小時枕頭山」", hpDelta: -2, strategy: "humor", roast: "對到頻率就是天選好笑！" }
      ]
    },
    {
      id: 29,
      sender: "週日晚間",
      avatar: "🛌",
      tag: "開工恐懼",
      attr: "work",
      message: "提醒：「再十小時就是禮拜一囉！」",
      options: [
        { text: "滑手機到兩點報復性熬夜", hpDelta: -22, strategy: "ghost", roast: "週一電量直接腰斬見底！" },
        { text: "放手機喝熱茶：「明天慢慢開機」", hpDelta: 6, isBest: true, strategy: "boundary", roast: "溫柔安撫靈魂，電量滿格回充！" },
        { text: "對鬧鐘嗆聲明天誰吵誰天敵", hpDelta: -8, strategy: "humor", roast: "很有氣勢但還是乖乖蓋被吧" }
      ]
    },
    {
      id: 30,
      sender: "手搖群組",
      avatar: "🧋",
      tag: "突發誘惑",
      attr: "social",
      message: "「買一送一倒數中！喝不喝！」",
      options: [
        { text: "咬牙撐過這波不加點糖分", hpDelta: -8, strategy: "ghost", roast: "保住錢包但內心小委屈" },
        { text: "「點微糖少冰！這杯算防禦補給」", hpDelta: 6, isBest: true, strategy: "boundary", roast: "珍珠奶香一秒讓靈魂充滿電！" },
        { text: "幫全組搶單結果自己那杯沒了", hpDelta: -18, strategy: "dodge", roast: "最慘悲劇莫過於幫別人喝不到！" }
      ]
    },
    {
      id: 31,
      sender: "外包窗口",
      avatar: "🧾",
      tag: "急單壓榨",
      attr: "work",
      message: "「預算少一半但下週交可以嗎 🥺」",
      options: [
        { text: "不好意思拒硬吞熬夜爆肝", hpDelta: -20, strategy: "ghost", roast: "熬到黑眼圈出來才恨自己心軟！" },
        { text: "「看預算我可精簡交付核心版」", hpDelta: 6, isBest: true, strategy: "boundary", roast: "穩守專業身價又不失風度！" },
        { text: "「預算砍半那檔期直接切雙倍」", hpDelta: -5, strategy: "humor", roast: "他沉默十秒才說我再問老闆" }
      ]
    },
    {
      id: 32,
      sender: "三叔公",
      avatar: "🍵",
      tag: "靈魂拷問",
      attr: "elder",
      message: "「買房了沒？現在利率剛好喔！」",
      options: [
        { text: "苦笑「我還差頭期款兩百萬」", hpDelta: -14, strategy: "dodge", roast: "三叔公馬上開始上房產投資課！" },
        { text: "「先把三叔公茶喝滿再賺大錢！」", hpDelta: 5, isBest: true, strategy: "humor", roast: "長輩瞬間笑逐顏開忘掉題目！" },
        { text: "已讀當成網路斷線裝死兩天", hpDelta: -12, strategy: "ghost", roast: "轉頭他打到家裡電話找人！" }
      ]
    },
    {
      id: 33,
      sender: "健身推銷",
      avatar: "🏋️",
      tag: "續課勸敗",
      attr: "spam",
      message: "「兩個月沒來囉！這週體驗課～」",
      options: [
        { text: "一鍵免打擾封存對話串", hpDelta: 5, isBest: true, strategy: "ghost", roast: "守護尊嚴跟下個月的荷包！" },
        { text: "誠實回最近加班太累抱歉捏", hpDelta: -12, strategy: "dodge", roast: "教練立刻開導你更有體力！" },
        { text: "「我把槓片扛進睡夢中練完啦」", hpDelta: -6, strategy: "humor", roast: "教練回哈哈那明天五點見喔！" }
      ]
    },
    {
      id: 34,
      sender: "曖昧對象",
      avatar: "🌙",
      tag: "吃醋試探",
      attr: "love",
      message: "「剛限動那個男／女生誰啊～」",
      options: [
        { text: "冷冰冰回「關你什麼事呀」", hpDelta: -16, strategy: "boundary", roast: "瞬間把好感溫度降到冰點！" },
        { text: "「我堂哥啦～吃醋的話要請喝茶」", hpDelta: 6, isBest: true, strategy: "humor", roast: "一箭雙鵰順便約出下次手搖局！" },
        { text: "寫了八百字親戚族譜解釋清楚", hpDelta: -8, strategy: "dodge", roast: "解釋太用力氣氛變微尷尬" }
      ]
    },
    {
      id: 35,
      sender: "租屋群組",
      avatar: "🔑",
      tag: "雜費推託",
      attr: "social",
      message: "「上月清潔費公費誰還沒轉呀？」",
      options: [
        { text: "秒貼轉帳截圖：「已火速匯出✨」", hpDelta: 5, isBest: true, strategy: "boundary", roast: "乾脆清流代表，室友超愛你！" },
        { text: "想拖到明天領錢忘了卻一直愧疚", hpDelta: -14, strategy: "ghost", roast: "室友在門口貼大字報提醒囉！" },
        { text: "問「能拿三張貼圖抵清潔費嗎」", hpDelta: -10, strategy: "humor", roast: "全員沉默三秒發出催款貼圖！" }
      ]
    },
    {
      id: 36,
      sender: "半夜鬧鐘",
      avatar: "⏰",
      tag: "明早警告",
      attr: "work",
      message: "系統彈窗：「5 小時後鬧鐘即將響」",
      options: [
        { text: "裝沒看到再刷二十部短影音", hpDelta: -20, strategy: "dodge", roast: "明天早九靈魂直接碎在桌上！" },
        { text: "順手設好明早出門鬧鐘就關機", hpDelta: 6, isBest: true, strategy: "boundary", roast: "及時止血保護了最後五小時！" },
        { text: "發限動公告：「今日已睡失蹤」", hpDelta: -5, strategy: "humor", roast: "發完還花了十分鐘看誰按讚！" }
      ]
    }
  ];

  window.BobaReadDefenseData = {
    STORAGE_KEY: "bobamind_read_defense_best_v1",
    ATTR_LABELS,
    STRATEGY_COUNTER,
    RANK_TIERS,
    QUESTIONS,
    getRankForWaves
  };
})();

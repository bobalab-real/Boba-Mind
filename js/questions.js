/* 100 題爆笑心理測驗題庫（每題 4 選項皆嚴格控制在 18 字以內，閱讀俐落好笑） */
window.BreadQuizData = window.BreadQuizData || {};

window.BreadQuizData.questionBank = [
  {
    id: 1,
    question: "早上鬧鐘響了第三次，你的靈魂在哪裡？",
    options: [
      { key: "A", text: "已經醒了但身體拒絕開機", scores: { chill: 25 } },
      { key: "B", text: "彈起來大罵一句髒話並衝去刷牙", scores: { chaos: 20, hard: 15 } },
      { key: "C", text: "優雅按掉鬧鐘，決定遲到五分鐘", scores: { social: 15, chill: 10 } },
      { key: "D", text: "根本沒設鬧鐘，靠生理時鐘醒來", scores: { hard: 20 } }
    ]
  },
  {
    id: 2,
    question: "走進便利商店，你發現最想吃的麵包只剩最後一個，而且被壓扁了：",
    options: [
      { key: "A", text: "沒差啊，進到肚子都一樣", scores: { chill: 25 } },
      { key: "B", text: "默默幫它找新家，轉頭買茶葉蛋", scores: { sweet: 15, hard: 10 } },
      { key: "C", text: "拍發限動問「誰對它做了什麼」", scores: { social: 25, chaos: 10 } },
      { key: "D", text: "買回家，覺得它跟現在的我一樣慘", scores: { chaos: 20, sweet: 15 } }
    ]
  },
  {
    id: 3,
    question: "朋友傳了一句「在嗎？」但沒講後面要幹嘛，你的反應是：",
    options: [
      { key: "A", text: "直接裝死，過三小時再回", scores: { chill: 20, social: -10 } },
      { key: "B", text: "內心爆發小劇場：要借錢或絕交？", scores: { chaos: 25 } },
      { key: "C", text: "秒回「在喔！怎麼了？」", scores: { social: 20, sweet: 15 } },
      { key: "D", text: "冷靜已讀，等他講完再決定回不回", scores: { hard: 20 } }
    ]
  },
  {
    id: 4,
    question: "如果可以擁有一項超能力，但代價很蠢，你選哪個？",
    options: [
      { key: "A", text: "隨時秒睡，但打呼像微波爐嗡嗡響", scores: { chill: 25 } },
      { key: "B", text: "絕不遲到，但走路必須像長棍一樣直", scores: { hard: 25 } },
      { key: "C", text: "講笑話必中，但笑完立刻失憶", scores: { social: 25, chaos: 10 } },
      { key: "D", text: "想什麼都會變成糖霜從頭頂掉下來", scores: { sweet: 25 } }
    ]
  },
  {
    id: 5,
    question: "在群組聊天時，大家吵成一團，你的角色是：",
    options: [
      { key: "A", text: "默默看熱鬧，連貼圖都不按", scores: { social: -15, chill: 20 } },
      { key: "B", text: "突然丟無關的迷因圖轉移話題", scores: { social: 20, chaos: 15 } },
      { key: "C", text: "認真整理重點，結果沒人理我", scores: { sweet: 20, hard: 10 } },
      { key: "D", text: "直接加入戰局，火力全開", scores: { chaos: 25, hard: 15 } }
    ]
  },
  {
    id: 6,
    question: "買了一件超貴的衣服回家，結果發現穿起來很像睡衣：",
    options: [
      { key: "A", text: "告訴自己這是「慵懶高級感」", scores: { social: 20, chill: 15 } },
      { key: "B", text: "真的當睡衣穿，雖然心在滴血", scores: { chill: 25 } },
      { key: "C", text: "對著鏡子發誓再也不網購", scores: { chaos: 25 } },
      { key: "D", text: "研究怎麼搭配穿出街，絕不認輸", scores: { hard: 25 } }
    ]
  },
  {
    id: 7,
    question: "如果你掉進一鍋熱騰騰的濃湯裡，你會？",
    options: [
      { key: "A", text: "趕快吸飽湯汁，讓自己更好吃", scores: { sweet: 20, chill: 15 } },
      { key: "B", text: "死撐著保持酥脆，絕不軟爛", scores: { hard: 25 } },
      { key: "C", text: "大喊救命，把旁邊麵包也拉下水", scores: { chaos: 20, social: 15 } },
      { key: "D", text: "算了沉下去休息吧，泡澡滿舒服", scores: { chill: 25, sweet: 10 } }
    ]
  },
  {
    id: 8,
    question: "假日朋友臨時約出門，但你已經脫下外出服躺平了：",
    options: [
      { key: "A", text: "「抱歉我今天要陪我的床」", scores: { chill: 25, social: -10 } },
      { key: "B", text: "嘴上喊累，身體卻默默換起衣服", scores: { social: 20, sweet: 15 } },
      { key: "C", text: "無視訊息，明天再說我睡著了", scores: { chill: 20, chaos: 10 } },
      { key: "D", text: "「可以，但你們要來我家樓下等」", scores: { hard: 20, social: 15 } }
    ]
  },
  {
    id: 9,
    question: "你覺得自己的人際關係最像哪一種狀態？",
    options: [
      { key: "A", text: "表面熱絡，回家其實要充電三天", scores: { social: 10, chill: 20 } },
      { key: "B", text: "只有少數鐵粉，但他們超愛我", scores: { hard: 20, sweet: 15 } },
      { key: "C", text: "走到哪都能跟路人聊起來", scores: { social: 30 } },
      { key: "D", text: "容易講錯話，但大家還是會原諒我", scores: { chaos: 20, sweet: 15 } }
    ]
  },
  {
    id: 10,
    question: "你覺得自己今天「烤得怎麼樣」？",
    options: [
      { key: "A", text: "剛剛好，香噴噴的", scores: { sweet: 20, social: 15 } },
      { key: "B", text: "外面焦了，裡面好像還沒熟", scores: { chaos: 25 } },
      { key: "C", text: "根本還沒進烤箱，還是坨麵團", scores: { chill: 30 } },
      { key: "D", text: "烤太久了，現在硬得像石頭", scores: { hard: 25 } }
    ]
  },
  {
    id: 11,
    question: "外送員把餐點放在管理室，但你正在打遊戲／忙到不想下樓：",
    options: [
      { key: "A", text: "再撐十分鐘，看會不會有人幫拿", scores: { chill: 25 } },
      { key: "B", text: "立刻暫停，光腳衝下樓拿再衝回", scores: { chaos: 20, hard: 15 } },
      { key: "C", text: "問室友誰剛好下去順便幫我拿", scores: { social: 25 } },
      { key: "D", text: "默默吞下冷掉的美食，當作修行", scores: { hard: 20, sweet: 10 } }
    ]
  },
  {
    id: 12,
    question: "看到別人在社群上發「今天又學到新東西了！」你的第一反應是：",
    options: [
      { key: "A", text: "好強喔……我只學會用腳關燈", scores: { chill: 25, sweet: 10 } },
      { key: "B", text: "默默按讚，繼續滑搞笑影片", scores: { social: 15, chill: 15 } },
      { key: "C", text: "立刻發一篇「今天學會放空」反擊", scores: { social: 25, chaos: 15 } },
      { key: "D", text: "檢討自己太廢，決定看五分鐘書", scores: { hard: 20, chaos: 15 } }
    ]
  },
  {
    id: 13,
    question: "吃鍋貼或水餃時，醬油膏跟蒜泥你怎麼配？",
    options: [
      { key: "A", text: "全部混在一起，越重口味越爽", scores: { chaos: 20, social: 15 } },
      { key: "B", text: "沾一點就好，怕搶走原本味道", scores: { hard: 20, sweet: 10 } },
      { key: "C", text: "根本不沾醬，原味才是真理", scores: { chill: 20, hard: 15 } },
      { key: "D", text: "蒜泥加爆！管他等下跟誰講話", scores: { chaos: 25, social: 10 } }
    ]
  },
  {
    id: 14,
    question: "突然被點名要上台自我介紹，你會：",
    options: [
      { key: "A", text: "腦袋空白，只講出「我叫…呃…」", scores: { chaos: 25 } },
      { key: "B", text: "笑笑帶過，用玩笑話化解尷尬", scores: { social: 25, sweet: 15 } },
      { key: "C", text: "眼神死，希望地板裂開一個洞", scores: { chill: 20, social: -15 } },
      { key: "D", text: "早已打好草稿，穩穩講完下台", scores: { hard: 25 } }
    ]
  },
  {
    id: 15,
    question: "手機電量只剩 5%，而且身邊沒有行動電源：",
    options: [
      { key: "A", text: "進入省電模式，連呼吸都放慢", scores: { chill: 20, hard: 15 } },
      { key: "B", text: "開始焦慮倒數，每掉 1% 心跳加速", scores: { chaos: 25 } },
      { key: "C", text: "到處問「你有帶行動電源嗎？」", scores: { social: 25 } },
      { key: "D", text: "關機吧，剛好跟世界斷聯一下", scores: { chill: 25, social: -10 } }
    ]
  },
  {
    id: 16,
    question: "如果有一台時光機只能去一個時間點，你選：",
    options: [
      { key: "A", text: "昨晚，阻止熬夜滑手機的自己", scores: { chaos: 20, sweet: 15 } },
      { key: "B", text: "童年時期，回去狂吃當時的零食", scores: { sweet: 25, chill: 15 } },
      { key: "C", text: "未來某天，看看自己會不會變有錢", scores: { hard: 20, social: 10 } },
      { key: "D", text: "哪都不去，待在現在比較省事", scores: { chill: 25 } }
    ]
  },
  {
    id: 17,
    question: "店員問你「請問需要塑膠袋嗎？」但你手上已經拿了一堆東西：",
    options: [
      { key: "A", text: "說不用，結果走到一半差點全掉", scores: { chaos: 20, hard: 15 } },
      { key: "B", text: "「要，謝謝！」立刻獲得解放", scores: { chill: 20, sweet: 10 } },
      { key: "C", text: "說不用，然後掏出皺巴巴環保袋", scores: { hard: 20, social: 10 } },
      { key: "D", text: "笑著說「看來我需要外掛幫裝一下」", scores: { social: 25, sweet: 15 } }
    ]
  },
  {
    id: 18,
    question: "下雨天出門卻忘記帶傘，你會：",
    options: [
      { key: "A", text: "衝進超商買最便宜的透明傘", scores: { hard: 15, chill: 10 } },
      { key: "B", text: "淋雨奔跑，假裝自己在拍 MV", scores: { chaos: 25, social: 15 } },
      { key: "C", text: "坐在騎樓等雨停，一等兩小時", scores: { chill: 25 } },
      { key: "D", text: "傳訊息求救，看誰好心來接我", scores: { social: 20, sweet: 20 } }
    ]
  },
  {
    id: 19,
    question: "朋友問你「你覺得這張照片我好看嗎？」但其實拍得有點糊：",
    options: [
      { key: "A", text: "「超好看！氛圍感拉滿！」", scores: { sweet: 25, social: 15 } },
      { key: "B", text: "「有點糊欸，要不要重拍一張？」", scores: { hard: 20 } },
      { key: "C", text: "「哈哈哈你怎麼變模糊了笑死」", scores: { chaos: 20, social: 20 } },
      { key: "D", text: "「還行啦，反正重點是開心」", scores: { chill: 20, sweet: 10 } }
    ]
  },
  {
    id: 20,
    question: "看到冰箱裡有一盒過期兩天的牛奶，你會：",
    options: [
      { key: "A", text: "聞一下沒怪味就喝下去", scores: { chill: 25, chaos: 15 } },
      { key: "B", text: "立刻倒掉，絕不拿腸胃開玩笑", scores: { hard: 25 } },
      { key: "C", text: "拍照發群組問「這還能喝嗎？」", scores: { social: 20, chaos: 15 } },
      { key: "D", text: "猶豫十分鐘決定做鬆餅或丟掉", scores: { sweet: 15, hard: 10 } }
    ]
  },
  {
    id: 21,
    question: "聽到有人在背後誇獎你，但你剛好聽到了：",
    options: [
      { key: "A", text: "嘴角忍不住上揚，假裝沒聽見", scores: { sweet: 20, chill: 15 } },
      { key: "B", text: "立刻轉頭笑回「謝啦我也很讚！」", scores: { social: 25, chaos: 10 } },
      { key: "C", text: "懷疑是不是在反串或講錯人", scores: { chaos: 25 } },
      { key: "D", text: "點點頭，心想「算有眼光」", scores: { hard: 20, social: -5 } }
    ]
  },
  {
    id: 22,
    question: "週末下午沒有任何行程，你最容易進入哪種狀態？",
    options: [
      { key: "A", text: "沙發馬鈴薯模式，完全不想動", scores: { chill: 30 } },
      { key: "B", text: "突然心血來潮大掃除排房間", scores: { hard: 25, chaos: 10 } },
      { key: "C", text: "滑手機滑到天黑，突然好空虛", scores: { chaos: 25, sweet: 10 } },
      { key: "D", text: "約朋友出門喝杯飲料或逛逛", scores: { social: 25, sweet: 15 } }
    ]
  },
  {
    id: 23,
    question: "遇到一台車在路邊慢慢嚕、擋住去路，你會：",
    options: [
      { key: "A", text: "深呼吸，在心裡幫他加油快點", scores: { sweet: 15, chill: 20 } },
      { key: "B", text: "碎碎念不停，恨不得長翅膀飛走", scores: { chaos: 25, hard: 15 } },
      { key: "C", text: "找安全時機超車，冷靜通過", scores: { hard: 25 } },
      { key: "D", text: "順便放慢速度，當作兜風", scores: { chill: 25 } }
    ]
  },
  {
    id: 24,
    question: "如果把你的生活拍成一部影集，片名最可能是：",
    options: [
      { key: "A", text: "《今天也只想躺平》", scores: { chill: 30 } },
      { key: "B", text: "《突發狀況連環爆》", scores: { chaos: 30 } },
      { key: "C", text: "《朋友很多的熱鬧日常》", scores: { social: 30 } },
      { key: "D", text: "《默默撐住的每一天》", scores: { hard: 25, sweet: 15 } }
    ]
  },
  {
    id: 25,
    question: "答完這 15 題，你現在最想對自己說什麼？",
    options: [
      { key: "A", text: "「我到底在幹嘛，但我好開心」", scores: { chaos: 20, social: 15 } },
      { key: "B", text: "「算準了，我就是這種麵包」", scores: { hard: 20, chill: 10 } },
      { key: "C", text: "「肚子餓了，想吃真的麵包」", scores: { sweet: 20, chill: 15 } },
      { key: "D", text: "「終於結束了，可以繼續躺了」", scores: { chill: 25 } }
    ]
  },
  {
    id: 26,
    question: "走進電梯發現裡面只有你跟一個不太熟的人，空氣瞬間凝結：",
    options: [
      { key: "A", text: "猛盯樓層數字，當成股票大盤", scores: { chill: 15, social: -10 } },
      { key: "B", text: "硬擠「吃飽沒？」就算才早上九點", scores: { social: 20, chaos: 15 } },
      { key: "C", text: "微笑點頭，立刻掏手機裝忙看公事", scores: { hard: 20, social: 10 } },
      { key: "D", text: "默默幫按開門鍵，覺得自己超善良", scores: { sweet: 25 } }
    ]
  },
  {
    id: 27,
    question: "半夜十二點半肚子突然叫超大聲，打開美食外送 App 會怎麼做？",
    options: [
      { key: "A", text: "把鹹酥雞加進購物車再看圖止餓", scores: { hard: 20, chaos: 15 } },
      { key: "B", text: "不管了直接下單，減肥明天再說", scores: { chill: 25, sweet: 10 } },
      { key: "C", text: "截圖問朋友要不要一起點拖人下水", scores: { social: 25, chaos: 10 } },
      { key: "D", text: "默默泡杯熱牛奶配兩片餅乾睡覺", scores: { hard: 15, sweet: 20 } }
    ]
  },
  {
    id: 28,
    question: "買飲料店員問「甜度冰塊怎麼調？」你的靈魂選法是：",
    options: [
      { key: "A", text: "微糖去冰，這是我最後的理性", scores: { hard: 20, sweet: 10 } },
      { key: "B", text: "全糖加爆！生活這麼苦還不喝甜？", scores: { sweet: 30, chaos: 10 } },
      { key: "C", text: "無糖少冰，喝起來像養生健康茶", scores: { hard: 25, chill: 10 } },
      { key: "D", text: "「都可以，幫我做正常就好！」", scores: { chill: 25, social: 10 } }
    ]
  },
  {
    id: 29,
    question: "走在路上不小心跟對面路人撞出「左右互讓同步舞」，你會：",
    options: [
      { key: "A", text: "笑說「抱歉我們也太有默契了吧」", scores: { social: 25, sweet: 15 } },
      { key: "B", text: "尷尬到靈魂出竅，低頭光速逃跑", scores: { chaos: 20, social: -10 } },
      { key: "C", text: "乾脆停在原地不動等對方先繞過", scores: { hard: 20, chill: 15 } },
      { key: "D", text: "順勢比個「請」的手勢演門童", scores: { social: 20, chaos: 15 } }
    ]
  },
  {
    id: 30,
    question: "跟朋友約好出門，結果對方臨時說「可能會晚 20 分鐘」：",
    options: [
      { key: "A", text: "太好了！我也還沒出門剛好賴床", scores: { chill: 30 } },
      { key: "B", text: "嘴上說沒事，心裡盤算叫他請客", scores: { sweet: 15, hard: 15 } },
      { key: "C", text: "在附近超商逛街順便連拍轟炸他", scores: { social: 25, sweet: 10 } },
      { key: "D", text: "焦慮地在原地踱步思考人生意義", scores: { chaos: 25 } }
    ]
  },
  {
    id: 31,
    question: "洗完衣服打開洗衣機，發現裡面有一張碎成雪花的衛生紙：",
    options: [
      { key: "A", text: "原地跪地哀嚎三分鐘懷疑人生", scores: { chaos: 30 } },
      { key: "B", text: "拍給大家看「免費獲得初雪穿搭」", scores: { social: 25, chill: 10 } },
      { key: "C", text: "拿膠帶跟滾輪像動手術般清乾淨", scores: { hard: 25, sweet: 10 } },
      { key: "D", text: "隨便甩兩下就晾，乾了拍一拍穿", scores: { chill: 25 } }
    ]
  },
  {
    id: 32,
    question: "聚餐結帳時大家開始推託「我請啦不用算」，你的真實想法：",
    options: [
      { key: "A", text: "掏手機算到個位數，誰都不虧欠", scores: { hard: 25 } },
      { key: "B", text: "搶著刷卡：「這次我出下次換你」", scores: { social: 25, sweet: 15 } },
      { key: "C", text: "在旁拿出剛好的零錢配合大家", scores: { sweet: 20, chill: 10 } },
      { key: "D", text: "放空等大家算完多少錢再轉帳", scores: { chill: 25 } }
    ]
  },
  {
    id: 33,
    question: "你買的麵包掉到剛拖過兩小時的客廳地板上（3 秒定律生效中）：",
    options: [
      { key: "A", text: "吹兩口氣塞嘴裡，沒看到就是沒掉", scores: { chill: 25, chaos: 15 } },
      { key: "B", text: "猶豫超過三秒只好含淚丟垃圾桶", scores: { hard: 20, sweet: 10 } },
      { key: "C", text: "撕掉貼地那面，剩下的照吃不誤", scores: { hard: 20, chill: 15 } },
      { key: "D", text: "對地板上的麵包演悲情戲並拍照", scores: { chaos: 20, social: 20 } }
    ]
  },
  {
    id: 34,
    question: "搭車時突然發現耳機沒插好，音樂直接外放了五秒鐘：",
    options: [
      { key: "A", text: "鎮定拔掉，眼神假裝是隔壁放的", scores: { chaos: 20, hard: 15 } },
      { key: "B", text: "瞬間耳根爆紅，下一站立刻下車逃", scores: { chaos: 25, social: -10 } },
      { key: "C", text: "笑著跟旁邊人說「抱歉滿好聽吧」", scores: { social: 25, sweet: 10 } },
      { key: "D", text: "淡定關音量發呆，三分鐘後誰記得", scores: { chill: 25 } }
    ]
  },
  {
    id: 35,
    question: "如果用一種烘焙失敗的狀況形容你的星期一早上：",
    options: [
      { key: "A", text: "發酵失敗，整個人扁塌在椅子上", scores: { chill: 25, sweet: 10 } },
      { key: "B", text: "忘設鬧鐘直接烤到冒煙現場尖叫", scores: { chaos: 30 } },
      { key: "C", text: "表面硬到敲破桌，但還是準時開工", scores: { hard: 30 } },
      { key: "D", text: "一早先找同事抱怨閒聊才開機", scores: { social: 25, chill: 10 } }
    ]
  },
  {
    id: 36,
    question: "看到路邊有一隻超可愛的胖橘貓正在大太陽底下翻肚：",
    options: [
      { key: "A", text: "蹲下用娃娃音聊天，忘記正事", scores: { sweet: 25, chill: 15 } },
      { key: "B", text: "狂拍三十張發限動「貓貓稅已繳」", scores: { social: 25, sweet: 15 } },
      { key: "C", text: "心裡尖叫可愛，遠遠默默微笑", scores: { sweet: 20, social: -5 } },
      { key: "D", text: "羨慕牠不用上班，對視五秒離開", scores: { chill: 25, hard: 10 } }
    ]
  },
  {
    id: 37,
    question: "網路上出現一個你完全沒興趣的熱門迷因或話題，你會：",
    options: [
      { key: "A", text: "管它紅什麼，繼續看我的小眾內容", scores: { hard: 25, social: -5 } },
      { key: "B", text: "快查懶人包，不然明天沒話聊", scores: { social: 25 } },
      { key: "C", text: "看個大概就跟著亂玩梗，其實不懂", scores: { chaos: 20, social: 15 } },
      { key: "D", text: "過三個月才突然說「這好好笑」", scores: { chill: 25 } }
    ]
  },
  {
    id: 38,
    question: "收到快遞寄來的巨大紙箱，拆開之後的紙箱命運是：",
    options: [
      { key: "A", text: "立刻壓扁拿去回收，家裡不留雜物", scores: { hard: 25 } },
      { key: "B", text: "放角落說改天會用到，一放半年", scores: { chill: 25, chaos: 10 } },
      { key: "C", text: "剪幾個洞給貓玩或當置物籃利用", scores: { sweet: 20, hard: 10 } },
      { key: "D", text: "戴到頭上拍照傳給朋友炫耀新豪宅", scores: { chaos: 25, social: 20 } }
    ]
  },
  {
    id: 39,
    question: "正在看電影最催淚的一幕，旁邊朋友突然吃起超響洋芋片：",
    options: [
      { key: "A", text: "內心爆發，用殺氣眼神斜睨他三秒", scores: { hard: 20, chaos: 15 } },
      { key: "B", text: "自己也伸手抓兩片，邊哭邊嚼", scores: { chill: 20, sweet: 15 } },
      { key: "C", text: "小聲說這段很感人並遞衛生紙給他", scores: { sweet: 20, social: 15 } },
      { key: "D", text: "瞬間出戲笑出來，眼淚直接吸回去", scores: { chaos: 25, social: 10 } }
    ]
  },
  {
    id: 40,
    question: "發票對獎日到了，皮夾裡塞了一疊皺巴巴的紙本發票：",
    options: [
      { key: "A", text: "早就綁載具自動對獎了，懶得摸紙", scores: { hard: 25 } },
      { key: "B", text: "邊對邊幻想中兩百萬要辭職飛哪國", scores: { sweet: 20, chaos: 15 } },
      { key: "C", text: "對到第十張沒中就煩了，改天再說", scores: { chill: 25 } },
      { key: "D", text: "中兩百立刻發群組：「宵夜我請！」", scores: { social: 25, sweet: 10 } }
    ]
  },
  {
    id: 41,
    question: "出門後才發現自己穿了兩隻不一樣花色的襪子：",
    options: [
      { key: "A", text: "「這叫撞色穿搭藝術，你不懂」", scores: { social: 20, chill: 15 } },
      { key: "B", text: "整天走路覺得腳涼，怕被別人發現", scores: { chaos: 25 } },
      { key: "C", text: "沒差，鞋子套上誰知道裡面長怎樣", scores: { chill: 25 } },
      { key: "D", text: "衝回家換對稱，遲到五分鐘也堅持", scores: { hard: 25 } }
    ]
  },
  {
    id: 42,
    question: "朋友失戀了半夜打電話來哭訴兩小時，你的應對方式是：",
    options: [
      { key: "A", text: "陪他罵爛人再幫點外送溫暖安慰", scores: { sweet: 30, social: 15 } },
      { key: "B", text: "理性幫做利弊分析，勸他快清醒", scores: { hard: 25, sweet: 10 } },
      { key: "C", text: "聽一聽自己也哭起來，兩人一起嚎", scores: { sweet: 25, chaos: 20 } },
      { key: "D", text: "勸他睡一覺去吃好的，默默打呵欠", scores: { chill: 25, sweet: 10 } }
    ]
  },
  {
    id: 43,
    question: "去吃吃到飽火鍋時，你通常負責什麼角色？",
    options: [
      { key: "A", text: "專心狂吃回本，從頭到尾不廢話", scores: { hard: 25, social: -5 } },
      { key: "B", text: "幫大家撈肉兼搞笑的桌邊主持人", scores: { social: 30, sweet: 10 } },
      { key: "C", text: "吃兩盤就飽了，狂挖冰淇淋甜點", scores: { sweet: 25, chill: 10 } },
      { key: "D", text: "把所有奇怪醬料混成黑暗料理", scores: { chaos: 25, social: 10 } }
    ]
  },
  {
    id: 44,
    question: "老闆或老師在週五下午五點半突然說「有件事很快講一下」：",
    options: [
      { key: "A", text: "靈魂當場離線，臉上掛著營業微笑", scores: { chill: 20, social: 10 } },
      { key: "B", text: "手心冒汗心跳飆升，怕週末泡湯", scores: { chaos: 25 } },
      { key: "C", text: "默默拉好背包拉鍊準備準時閃人", scores: { hard: 25 } },
      { key: "D", text: "偷傳訊息給夥伴：「賭他講半小時」", scores: { social: 20, chaos: 15 } }
    ]
  },
  {
    id: 45,
    question: "你房間書桌或床邊現在最真實的模樣是：",
    options: [
      { key: "A", text: "看起來很亂，但每樣位置我都清楚", scores: { chaos: 20, chill: 15 } },
      { key: "B", text: "東西不多且超整齊，像樣品屋", scores: { hard: 25 } },
      { key: "C", text: "擺滿可愛玩偶、貼紙和紀念品", scores: { sweet: 25, social: 10 } },
      { key: "D", text: "一半昨天零食袋，一半充電線大戰", scores: { chill: 25, chaos: 10 } }
    ]
  },
  {
    id: 46,
    question: "跟陌生人同桌吃飯，氣氛突然變得有點乾：",
    options: [
      { key: "A", text: "五分鐘內就聊出人家養什麼寵物", scores: { social: 30 } },
      { key: "B", text: "低頭專心吃飯滑手機，不Cue不講", scores: { social: -15, chill: 20 } },
      { key: "C", text: "禮貌幫忙倒茶遞紙巾當溫柔天使", scores: { sweet: 25 } },
      { key: "D", text: "講冷笑話結果更乾，想鑽進桌底", scores: { chaos: 25, social: 10 } }
    ]
  },
  {
    id: 47,
    question: "在通訊軟體發了訊息，才發現打錯一個超級尷尬的字：",
    options: [
      { key: "A", text: "兩秒內光速收回，當作宇宙沒發生", scores: { chaos: 20, hard: 15 } },
      { key: "B", text: "不收回！補一句「抱歉我手指太肥」", scores: { social: 25, chill: 10 } },
      { key: "C", text: "狂發下跪貼圖，怕對方覺得我超怪", scores: { chaos: 25, sweet: 10 } },
      { key: "D", text: "補打正確字加個「*」號冷靜結束", scores: { hard: 25 } }
    ]
  },
  {
    id: 48,
    question: "在超商等待微波「叮」的那 90 秒，你通常在幹嘛？",
    options: [
      { key: "A", text: "盯著微波爐裡旋轉的食物一起放空", scores: { chill: 30 } },
      { key: "B", text: "盯緊最後三秒，想在 0 秒前拆彈", scores: { chaos: 20, hard: 15 } },
      { key: "C", text: "逛架上零食，通常會多買一包回家", scores: { sweet: 20, chill: 10 } },
      { key: "D", text: "微笑幫後面排隊的人讓位點個頭", scores: { social: 20, sweet: 15 } }
    ]
  },
  {
    id: 49,
    question: "有人稱讚「你今天氣色好好喔！」但你其實只睡了三小時：",
    options: [
      { key: "A", text: "「謝謝～其實全靠咖啡因吊命」", scores: { social: 20, sweet: 15 } },
      { key: "B", text: "「這叫迴光返照，我快往生了」", scores: { chaos: 25, social: 15 } },
      { key: "C", text: "「還好吧天生麗質」默默挺直腰桿", scores: { hard: 20, chill: 10 } },
      { key: "D", text: "懷疑自己是不是水腫被看成飽滿", scores: { chaos: 20, sweet: 10 } }
    ]
  },
  {
    id: 50,
    question: "如果把人生比喻成做麵包，你最害怕遇到哪一關？",
    options: [
      { key: "A", text: "揉麵團揉到手痠，卻還是沒彈性", scores: { hard: 20, chaos: 15 } },
      { key: "B", text: "太緊張還沒進烤箱就發酵過頭塌掉", scores: { chaos: 25, sweet: 10 } },
      { key: "C", text: "烤出來跟大家長一樣，毫無特色", scores: { social: 20, hard: 15 } },
      { key: "D", text: "烤完放袋子被大家忘記放到過期", scores: { chill: 20, social: -10 } }
    ]
  },
  {
    id: 51,
    question: "朋友傳來一張梗圖，但你其實完全看不懂笑點在哪：",
    options: [
      { key: "A", text: "回一個「哈哈哈笑死」先混過去", scores: { social: 20, chill: 15 } },
      { key: "B", text: "老實問「這個梗是什麼我老了嗎」", scores: { hard: 15, social: 15 } },
      { key: "C", text: "截圖去問另一個比較潮的朋友翻譯", scores: { chaos: 20, social: 10 } },
      { key: "D", text: "只按一個微笑表情符號代表已閱", scores: { chill: 25, social: -5 } }
    ]
  },
  {
    id: 52,
    question: "終於放連假了！連假第一天早上十點你通常在做什麼？",
    options: [
      { key: "A", text: "還在跟枕頭熱戀，鬧鐘是什麼鬼", scores: { chill: 30 } },
      { key: "B", text: "八點起床去爬山，健康到像假人", scores: { hard: 25, social: 10 } },
      { key: "C", text: "坐馬桶上把三天份廢片一次補完", scores: { chill: 20, chaos: 15 } },
      { key: "D", text: "已經搭車出遊，準備大吃大喝打卡", scores: { social: 25, sweet: 15 } }
    ]
  },
  {
    id: 53,
    question: "喝珍珠奶茶喝到最後，發現杯底還剩十幾顆珍珠：",
    options: [
      { key: "A", text: "使出吸塵器肺活量，再吵也要吸光", scores: { hard: 20, chaos: 15 } },
      { key: "B", text: "算了，讓它們安靜留杯底當遺珠", scores: { chill: 25 } },
      { key: "C", text: "拆封膜用湯匙挖光，一顆不准浪費", scores: { hard: 25, sweet: 10 } },
      { key: "D", text: "晃杯子發呆，覺得珍珠跟我一樣邊緣", scores: { sweet: 20, chaos: 15 } }
    ]
  },
  {
    id: 54,
    question: "開視訊會議忘記關麥克風，而你剛好在喀滋喀滋啃餅乾：",
    options: [
      { key: "A", text: "立刻靜音並裝成剛剛訊號卡頓", scores: { chaos: 20, chill: 15 } },
      { key: "B", text: "舉起零食：「不好意思補充腦力」", scores: { social: 25, sweet: 10 } },
      { key: "C", text: "嚇到麥克風跟鏡頭一起關掉三分鐘", scores: { chaos: 25, social: -10 } },
      { key: "D", text: "快速吞下去淡定筆記，死不承認", scores: { hard: 25 } }
    ]
  },
  {
    id: 55,
    question: "朋友邀你加入「每天早睡早起喝水打卡群組」：",
    options: [
      { key: "A", text: "前三天認真打，第四天開始潛水", scores: { chill: 25, chaos: 10 } },
      { key: "B", text: "變成魔鬼糾察隊，天天催大家喝水", scores: { hard: 30, social: 10 } },
      { key: "C", text: "婉拒：「怕拉低你們的平均壽命」", scores: { chill: 20, social: 10 } },
      { key: "D", text: "天天在群組發美食照把大家帶偏", scores: { social: 25, sweet: 20 } }
    ]
  },
  {
    id: 56,
    question: "在夜市拿到一盤超燙剛炸好的雞排，你會怎麼面對？",
    options: [
      { key: "A", text: "等不及直接咬，上顎燙脫皮繼續吃", scores: { chaos: 25, chill: 10 } },
      { key: "B", text: "拿去旁邊吹涼，堅持最佳溫度享用", scores: { hard: 25 } },
      { key: "C", text: "先分身邊每人一口：「超香快吃！」", scores: { sweet: 25, social: 20 } },
      { key: "D", text: "先對焦拍三張照片，差點拍到涼掉", scores: { social: 25, chaos: 10 } }
    ]
  },
  {
    id: 57,
    question: "買了號稱超好用的收納神器，寄來之後實際整齊了多久？",
    options: [
      { key: "A", text: "三天後連收納神器都被雜物淹沒", scores: { chaos: 25, chill: 15 } },
      { key: "B", text: "徹底改變人生，連橡皮筋都有家", scores: { hard: 30 } },
      { key: "C", text: "還沒拆箱，靜靜躺在門邊等我有空", scores: { chill: 30 } },
      { key: "D", text: "立刻傳連結推坑三個朋友買起來", scores: { social: 25, sweet: 15 } }
    ]
  },
  {
    id: 58,
    question: "你的行事曆或待辦清單（To-Do List）通常怎麼寫？",
    options: [
      { key: "A", text: "寫得超精細，每完成一項用力劃掉", scores: { hard: 30 } },
      { key: "B", text: "寫「起床刷牙」並打勾就覺得好棒", scores: { chill: 25, sweet: 15 } },
      { key: "C", text: "寫在三個地方，最後忘記哪個是真", scores: { chaos: 30 } },
      { key: "D", text: "只記聚餐跟出去玩的日子，其他隨緣", scores: { social: 25, chill: 15 } }
    ]
  },
  {
    id: 59,
    question: "吃吐司的時候，你會把「吐司邊」吃掉嗎？",
    options: [
      { key: "A", text: "當然吃！吐司邊才是靈魂筋骨", scores: { hard: 25 } },
      { key: "B", text: "咬成方塊慢慢吃，享受邊緣的孤獨", scores: { chill: 20, social: -10 } },
      { key: "C", text: "烤脆塗滿草莓果醬或煉乳就超好吃", scores: { sweet: 25, social: 10 } },
      { key: "D", text: "吃光中間，邊邊隨便啃兩口或給人", scores: { chill: 20, chaos: 10 } }
    ]
  },
  {
    id: 60,
    question: "手機跳出「儲存空間已滿」叫你刪照片，你會怎麼選？",
    options: [
      { key: "A", text: "五千張模糊貓照與截圖一張都捨不得", scores: { sweet: 20, chaos: 20 } },
      { key: "B", text: "花半小時刪光重複照，重整超清爽", scores: { hard: 25 } },
      { key: "C", text: "先隨便刪兩個不常用 App 撐過去", scores: { chill: 25 } },
      { key: "D", text: "直接花錢買雲端空間，不用二選一", scores: { chill: 15, sweet: 15 } }
    ]
  },
  {
    id: 61,
    question: "遇到路邊推銷員攔住你：「耽誤一分鐘做個問卷好嗎？」",
    options: [
      { key: "A", text: "戴耳機目視前方，開啟隱身模式", scores: { hard: 20, social: -15 } },
      { key: "B", text: "不敢拒絕只好傻笑聽完還買兩支筆", scores: { sweet: 25, chaos: 15 } },
      { key: "C", text: "微笑說「抱歉趕時間祝順利」脫身", scores: { social: 25, hard: 10 } },
      { key: "D", text: "假裝接電話邊走邊講「喂？什麼？」", scores: { chaos: 25, chill: 10 } }
    ]
  },
  {
    id: 62,
    question: "KTV 唱歌時，輪到那首大家不熟但前奏超長的新歌：",
    options: [
      { key: "A", text: "拿麥克風認真唱完，管你們聽不聽", scores: { hard: 20, social: 15 } },
      { key: "B", text: "塞麥給別人：「點錯了」自己搶麵吃", scores: { chill: 25, social: 10 } },
      { key: "C", text: "拿鈴鼓在包廂瘋狂伴舞帶氣氛", scores: { social: 30, chaos: 15 } },
      { key: "D", text: "坐角落默默點老歌，還是經典對味", scores: { sweet: 20, social: -5 } }
    ]
  },
  {
    id: 63,
    question: "你煮泡麵的標準流程最接近哪一種？",
    options: [
      { key: "A", text: "精準三分鐘打蛋加起司，儀式感滿", scores: { hard: 25, sweet: 15 } },
      { key: "B", text: "碗裝加熱水蓋手機，連洗碗都懶", scores: { chill: 30 } },
      { key: "C", text: "直接捏碎乾吃或加大蒜辣椒重口味", scores: { chaos: 25, hard: 10 } },
      { key: "D", text: "多煮一份問家人室友要不要順便吃", scores: { sweet: 25, social: 20 } }
    ]
  },
  {
    id: 64,
    question: "出門旅遊前一天晚上，你的行李整理進度是：",
    options: [
      { key: "A", text: "三天前就照清單分類好，OK繃都帶", scores: { hard: 30, sweet: 10 } },
      { key: "B", text: "出發前兩小時亂塞，靠屁股壓拉鍊", scores: { chaos: 25, chill: 15 } },
      { key: "C", text: "只帶手機錢包充電線，缺啥當地買", scores: { chill: 25, social: 10 } },
      { key: "D", text: "幫所有朋友可能忘帶的也多塞一份", scores: { sweet: 25, social: 15 } }
    ]
  },
  {
    id: 65,
    question: "看到社群一篇超長感性文，滑到最後居然是在業配保健品：",
    options: [
      { key: "A", text: "氣笑：「還我剛剛三分鐘的眼淚！」", scores: { chaos: 25, sweet: 15 } },
      { key: "B", text: "我第二段就看出業配了，不愧是我", scores: { hard: 25 } },
      { key: "C", text: "轉給朋友吐槽：「這轉折太猛了吧」", scores: { social: 25, chaos: 10 } },
      { key: "D", text: "默默滑走，連情緒都懶得起伏", scores: { chill: 25, social: -5 } }
    ]
  },
  {
    id: 66,
    question: "冷氣遙控器突然找不到了，室溫正默默上升到 30 度：",
    options: [
      { key: "A", text: "翻遍沙發棉被，懷疑被自己冰冰箱", scores: { chaos: 25 } },
      { key: "B", text: "站上椅子按主機強制開關先吹再說", scores: { hard: 25, chaos: 10 } },
      { key: "C", text: "開電風扇算了，等遙控器自己出現", scores: { chill: 30 } },
      { key: "D", text: "大喊：「誰把遙控器綁架了快交出」", scores: { social: 20, chaos: 15 } }
    ]
  },
  {
    id: 67,
    question: "去剪頭髮時，設計師問「今天想怎麼剪？」你最常說：",
    options: [
      { key: "A", text: "「修一點就好」被剪超短也不敢講", scores: { sweet: 20, chaos: 15 } },
      { key: "B", text: "拿出三張參考圖，精準指定瀏海", scores: { hard: 25 } },
      { key: "C", text: "跟設計師聊到巷口滷味，剪怎樣都可", scores: { social: 30 } },
      { key: "D", text: "「適合我就好，好整理最重要」", scores: { chill: 25 } }
    ]
  },
  {
    id: 68,
    question: "遇到分組報告或團康遊戲，現場剛好落單一個人：",
    options: [
      { key: "A", text: "自己一組最快！不用配合別人超爽", scores: { hard: 25, social: -15 } },
      { key: "B", text: "笑問旁邊：「還缺一位吉祥物嗎？」", scores: { social: 30 } },
      { key: "C", text: "內心慌張，低頭裝忙等老師分配", scores: { chaos: 25 } },
      { key: "D", text: "隨便被分去哪組都好，負責買飲料", scores: { sweet: 20, chill: 15 } }
    ]
  },
  {
    id: 69,
    question: "在賣場試吃區拿到一塊超好吃但有點貴的歐式麵包：",
    options: [
      { key: "A", text: "店員阿姨誇兩句就腦波弱買了一條", scores: { sweet: 25, social: 15 } },
      { key: "B", text: "認真看成分表確認沒亂加才買", scores: { hard: 25 } },
      { key: "C", text: "點頭說好吃，然後一臉真誠推車走", scores: { chill: 20, social: 10 } },
      { key: "D", text: "嚼太乾差點噎到，在試吃攤狂找水", scores: { chaos: 25 } }
    ]
  },
  {
    id: 70,
    question: "突然多出「完全屬於自己的 3 小時」，沒有任何工作雜事：",
    options: [
      { key: "A", text: "在床上滾來滾去睡覺，什麼都不做", scores: { chill: 30 } },
      { key: "B", text: "立刻約麻吉出來喝下午茶大聊特聊", scores: { social: 25, sweet: 15 } },
      { key: "C", text: "一口氣搞定拖延兩週的任務超有成就", scores: { hard: 30 } },
      { key: "D", text: "挑電影挑了兩小時半還沒按播放", scores: { chaos: 25, chill: 10 } }
    ]
  },
  {
    id: 71,
    question: "在咖啡廳讀書工作時，隔壁桌情侶突然小聲吵架：",
    options: [
      { key: "A", text: "關掉耳機音樂，假裝打字全程吃瓜", scores: { chaos: 20, social: 15 } },
      { key: "B", text: "開降噪耳機隔絕塵世，別吵我進度", scores: { hard: 25, social: -10 } },
      { key: "C", text: "替他們捏把冷汗，好想遞面紙勸和", scores: { sweet: 25 } },
      { key: "D", text: "氣場太強待不下，默默收東西回家", scores: { chill: 20, chaos: 10 } }
    ]
  },
  {
    id: 72,
    question: "網購包裹顯示「已配達」，但管理室架上完全找不到：",
    options: [
      { key: "A", text: "一秒化身偵探核對單號與監視器", scores: { hard: 20, chaos: 20 } },
      { key: "B", text: "可能明天才更新吧，晚點再下來看", scores: { chill: 25 } },
      { key: "C", text: "立刻問管理員伯伯或群組誰拿錯", scores: { social: 25 } },
      { key: "D", text: "開始內耗：「被偷了嗎好貴嗚嗚」", scores: { chaos: 25, sweet: 10 } }
    ]
  },
  {
    id: 73,
    question: "聚會時親戚突然問「最近薪水多少／交男女朋友沒？」：",
    options: [
      { key: "A", text: "夾排骨塞進他碗裡：「阿姨這超好吃」", scores: { social: 25, sweet: 15 } },
      { key: "B", text: "淡回「夠花啦吃飯」直接終結話題", scores: { hard: 25, social: -5 } },
      { key: "C", text: "笑問回去：「發紅包我就告訴你」", scores: { social: 20, chaos: 20 } },
      { key: "D", text: "假裝口渴去倒水，在廚房躲十五分", scores: { chill: 20, social: -10 } }
    ]
  },
  {
    id: 74,
    question: "晚上關燈睡覺突然想起「大門好像沒鎖／爐火沒關」：",
    options: [
      { key: "A", text: "再懶也要爬起來檢查三次才睡得著", scores: { hard: 20, chaos: 20 } },
      { key: "B", text: "猜自己記錯了，翻個身繼續睡", scores: { chill: 30 } },
      { key: "C", text: "越想越怕，腦補小偷在客廳開趴", scores: { chaos: 30 } },
      { key: "D", text: "開手機手電筒像特務走過去確認", scores: { hard: 20, sweet: 10 } }
    ]
  },
  {
    id: 75,
    question: "早餐店點餐時，老闆娘喊你「帥哥／美女今天吃什麼？」：",
    options: [
      { key: "A", text: "嘴角失守心情超好，多點大冰奶", scores: { sweet: 25, social: 15 } },
      { key: "B", text: "回喊：「阿姨早！今天一樣老樣子」", scores: { social: 30 } },
      { key: "C", text: "冷靜點餐：「大冰紅去冰不加美乃滋」", scores: { hard: 25 } },
      { key: "D", text: "左顧右盼懷疑她是在叫後面那位", scores: { chaos: 20, social: -5 } }
    ]
  },
  {
    id: 76,
    question: "買了一盆號稱「超好養、隨便活」的多肉植物，一個月後它：",
    options: [
      { key: "A", text: "長得胖嘟嘟還生小芽，被我養超好", scores: { hard: 20, sweet: 20 } },
      { key: "B", text: "深夜無聲變成乾扁果凍，我超自責", scores: { chaos: 20, sweet: 20 } },
      { key: "C", text: "忘記澆水兩週它居然比我還堅強", scores: { chill: 25, hard: 10 } },
      { key: "D", text: "幫它取名字每天早安，歪掉也愛", scores: { sweet: 25, social: 10 } }
    ]
  },
  {
    id: 77,
    question: "群組討論下個月出去玩，大家熱烈投票卻一直沒結論：",
    options: [
      { key: "A", text: "直接跳出來做表格定預算，一錘定音", scores: { hard: 30, social: 10 } },
      { key: "B", text: "每個選項都投讚成，補一句「我都可」", scores: { chill: 25, sweet: 15 } },
      { key: "C", text: "一直丟超偏僻或超貴選項亂大家", scores: { chaos: 25, social: 20 } },
      { key: "D", text: "靜等大家吵出結果再按愛心確認", scores: { chill: 20, social: -10 } }
    ]
  },
  {
    id: 78,
    question: "吃湯麵不小心滴一滴醬汁在白衣服上，你的反應是：",
    options: [
      { key: "A", text: "崩潰衝去廁所拿洗手乳搓到快破", scores: { chaos: 25, hard: 15 } },
      { key: "B", text: "用外套或手遮住那個地方走完今天", scores: { chill: 20, hard: 10 } },
      { key: "C", text: "拿筆在旁邊畫圈自嘲「限定印花」", scores: { social: 20, chaos: 15 } },
      { key: "D", text: "早就料到了，所以我絕不穿白衣吃麵", scores: { hard: 25, chill: 10 } }
    ]
  },
  {
    id: 79,
    question: "學生時代常聽的老歌突然在便利商店播出來：",
    options: [
      { key: "A", text: "站在貨架前陷入回憶殺眼眶微熱", scores: { sweet: 30 } },
      { key: "B", text: "在零食區小聲跟著哼唱加空氣打鼓", scores: { social: 20, chaos: 15 } },
      { key: "C", text: "感嘆時間好快，繼續找特價即期品", scores: { chill: 20, hard: 15 } },
      { key: "D", text: "馬上錄十秒傳給老朋友回憶青春", scores: { social: 25, sweet: 20 } }
    ]
  },
  {
    id: 80,
    question: "在健身房或公園跑步機上跑了十分鐘已經快喘死：",
    options: [
      { key: "A", text: "看今天穿這麼好看，改用散步滑手機", scores: { chill: 25, social: 10 } },
      { key: "B", text: "就算臉扭曲成核桃也要跑完三十分", scores: { hard: 30 } },
      { key: "C", text: "跑完立刻去買鹽酥雞犒賞辛苦的自己", scores: { chaos: 20, sweet: 20 } },
      { key: "D", text: "沒人看就假裝接電話瀟灑離場", scores: { chill: 20, chaos: 15 } }
    ]
  },
  {
    id: 81,
    question: "收到包裝超美、拆開卻完全看不懂用途的交換禮物：",
    options: [
      { key: "A", text: "浮誇大喊「這太有質感了吧謝謝！」", scores: { social: 25, sweet: 15 } },
      { key: "B", text: "當場戴起來擺姿勢拍照當全場笑點", scores: { chaos: 20, social: 25 } },
      { key: "C", text: "面無表情盯著三秒：「這是鎮紙嗎」", scores: { hard: 20, chaos: 10 } },
      { key: "D", text: "收進櫃子深處，期待明年轉送出去", scores: { chill: 25 } }
    ]
  },
  {
    id: 82,
    question: "出門遇到連續五個紅燈，每次都在快到路口時變紅：",
    options: [
      { key: "A", text: "懷疑有個神秘組織正在監控整我", scores: { chaos: 25 } },
      { key: "B", text: "利用等紅燈看看天空放空伸懶腰", scores: { chill: 25, sweet: 10 } },
      { key: "C", text: "精算下一條路秒數搶回主導權", scores: { hard: 25 } },
      { key: "D", text: "發限動抱怨「今天水逆針對我啊」", scores: { social: 25, chaos: 10 } }
    ]
  },
  {
    id: 83,
    question: "看到超商「友善時光 65 折」貼紙貼在你最愛的麵包上：",
    options: [
      { key: "A", text: "眼睛發亮！省錢即賺錢立刻掃兩顆", scores: { hard: 20, chill: 15 } },
      { key: "B", text: "先看期限跟外觀，沒被壓扁才買", scores: { hard: 20, sweet: 10 } },
      { key: "C", text: "怕它沒人帶走會孤單，順手解救它", scores: { sweet: 25, chaos: 10 } },
      { key: "D", text: "跟旁邊也在搶折價的路人交換眼神", scores: { social: 25 } }
    ]
  },
  {
    id: 84,
    question: "你覺得自己生氣時最常出現哪種反應？",
    options: [
      { key: "A", text: "當場靜音冷臉，說話突然超像冰塊", scores: { hard: 30, social: -10 } },
      { key: "B", text: "表面忍住笑，回家三分鐘後大爆哭", scores: { chaos: 25, sweet: 15 } },
      { key: "C", text: "一秒爆衝罵兩句，吃個甜食就氣消", scores: { chaos: 25, sweet: 15 } },
      { key: "D", text: "「算了懶得吵，生氣好累」轉頭睡", scores: { chill: 30 } }
    ]
  },
  {
    id: 85,
    question: "如果要在你的個人簡介（Bio）寫一句誠實的自我警告：",
    options: [
      { key: "A", text: "「外表還好，內裡隨時可能爆漿」", scores: { sweet: 25, chaos: 15 } },
      { key: "B", text: "「回慢是在發呆，不是針對你」", scores: { chill: 25, social: -5 } },
      { key: "C", text: "「講話很直沒惡意，請戴安全帽」", scores: { hard: 30 } },
      { key: "D", text: "「有電很吵，沒電會直接關機」", scores: { social: 25, chill: 15 } }
    ]
  },
  {
    id: 86,
    question: "半夜三點突然失眠睡不著，你的大腦正在播放什麼？",
    options: [
      { key: "A", text: "五年前講錯的那句蠢話無限重播", scores: { chaos: 30 } },
      { key: "B", text: "幻想中樂透頭獎要買哪幾間房子", scores: { sweet: 25, chill: 10 } },
      { key: "C", text: "起來看冷門知識片看能不能想睡", scores: { hard: 20, chill: 15 } },
      { key: "D", text: "看通訊軟體誰還亮綠燈找人亂聊", scores: { social: 25, chaos: 10 } }
    ]
  },
  {
    id: 87,
    question: "有人把重要任務交給你，還說「我相信你可以的！」：",
    options: [
      { key: "A", text: "嘴上說包在我身上，內心狂尖叫", scores: { chaos: 25, sweet: 10 } },
      { key: "B", text: "燃起莫名鬥志，熬夜做到無懈可擊", scores: { hard: 30 } },
      { key: "C", text: "感動到泛淚，決心不辜負這份信任", scores: { sweet: 30 } },
      { key: "D", text: "先去問資深朋友有沒有範本參考", scores: { social: 20, chill: 15 } }
    ]
  },
  {
    id: 88,
    question: "吃火鍋時有人把整顆芋頭丟進湯裡煮到化開，你的立場是：",
    options: [
      { key: "A", text: "邪教！立刻撈起來審判，湯都濁了", scores: { hard: 25, chaos: 15 } },
      { key: "B", text: "超讚！湯變濃才好喝我自己再吃兩塊", scores: { sweet: 20, chill: 15 } },
      { key: "C", text: "只要別人請客或開心，煮皮蛋都吃", scores: { chill: 25, social: 10 } },
      { key: "D", text: "趁大家不注意默默把芋頭全吃掉", scores: { sweet: 20, social: 15 } }
    ]
  },
  {
    id: 89,
    question: "在路上撿到一張一百元鈔票，四周完全沒有人：",
    options: [
      { key: "A", text: "先站原地等一分鐘看有沒有失主", scores: { sweet: 25, hard: 10 } },
      { key: "B", text: "偷偷樂歪，進麵包店買貴的可頌", scores: { chill: 20, sweet: 15 } },
      { key: "C", text: "怕麻煩直接投進超商愛心捐款箱", scores: { hard: 20, sweet: 20 } },
      { key: "D", text: "拍照問朋友「我是幸運之神嗎！」", scores: { social: 25, chaos: 10 } }
    ]
  },
  {
    id: 90,
    question: "買了號稱「無糖無油純養生」雜糧麵包，咬第一口覺得像木頭：",
    options: [
      { key: "A", text: "「越嚼越香真健康」配水硬啃完", scores: { hard: 30 } },
      { key: "B", text: "抹厚兩層果醬奶油毀掉它養生意義", scores: { sweet: 25, chaos: 15 } },
      { key: "C", text: "吃兩口不吃，改買雞排慰勞牙齒", scores: { chill: 25, chaos: 10 } },
      { key: "D", text: "切分給同事大家一起試毒苦行僧味", scores: { social: 25, chaos: 10 } }
    ]
  },
  {
    id: 91,
    question: "你最常在什麼時候突然覺得「我好像該整理人生了」？",
    options: [
      { key: "A", text: "半夜看房間太亂，明早起床就忘了", scores: { chaos: 20, chill: 20 } },
      { key: "B", text: "月底開網銀看到餘額只剩三位數", scores: { chaos: 25, hard: 15 } },
      { key: "C", text: "看朋友結婚升職動態，感性又慌張", scores: { sweet: 20, chaos: 20 } },
      { key: "D", text: "我每季定期盤點目標，不太會崩潰", scores: { hard: 30 } }
    ]
  },
  {
    id: 92,
    question: "進到一家完全沒人講話、安靜到像圖書館的咖啡廳：",
    options: [
      { key: "A", text: "超讚！終於沒人吵，可以安靜放空", scores: { chill: 20, social: -15 } },
      { key: "B", text: "不敢點太脆麵包，怕咔滋全場回頭", scores: { chaos: 25, sweet: 10 } },
      { key: "C", text: "待五分鐘坐不住，想拉人去熱鬧店", scores: { social: 25, chaos: 10 } },
      { key: "D", text: "點拿鐵和甜點認真擺拍今日美照", scores: { social: 20, sweet: 15 } }
    ]
  },
  {
    id: 93,
    question: "你對「早午餐 380 元但只有兩片吐司跟一顆蛋」的看法：",
    options: [
      { key: "A", text: "搶錢啊！這錢我去早餐店點爆整桌", scores: { hard: 25, chaos: 10 } },
      { key: "B", text: "盤子好可愛氣氛好好，偶爾當貴婦", scores: { sweet: 20, social: 15 } },
      { key: "C", text: "跟想見的朋友坐三小時當場地費值", scores: { social: 25, sweet: 10 } },
      { key: "D", text: "吃完還是好餓，回家默默再泡碗麵", scores: { chill: 25, chaos: 10 } }
    ]
  },
  {
    id: 94,
    question: "有人突然送你一盒保存期限只剩今晚的高級奶油泡芙：",
    options: [
      { key: "A", text: "立刻分給現場每人一顆，一起變肥", scores: { social: 25, sweet: 20 } },
      { key: "B", text: "為了不浪費，一小時內硬全吃光", scores: { chaos: 20, hard: 15 } },
      { key: "C", text: "先冰冷凍變冰淇淋泡芙延長壽命", scores: { hard: 25, chill: 10 } },
      { key: "D", text: "開心到快飛起來，邊吃邊寫感謝狀", scores: { sweet: 30 } }
    ]
  },
  {
    id: 95,
    question: "在電影院裡手機忘記關靜音，突然響了一聲「登登」：",
    options: [
      { key: "A", text: "心臟停跳，光速盲按關機停止呼吸", scores: { chaos: 30 } },
      { key: "B", text: "小聲跟周圍說「不好意思我的錯！」", scores: { social: 20, hard: 15 } },
      { key: "C", text: "從此看電影前檢查靜音五次變創傷", scores: { hard: 25, chaos: 10 } },
      { key: "D", text: "趁黑淡定滑掉，裝成別人手機震動", scores: { chill: 20, social: -5 } }
    ]
  },
  {
    id: 96,
    question: "朋友問你「這週六要不要去爬一座聽說很硬的山看日出？」：",
    options: [
      { key: "A", text: "「日出每天有，我假日只想睡到飽」", scores: { chill: 30, social: -5 } },
      { key: "B", text: "衝啊！我負責準備零食和大合照", scores: { social: 30, sweet: 10 } },
      { key: "C", text: "先查海拔坡度天氣並備齊裝備再去", scores: { hard: 30 } },
      { key: "D", text: "答應了但每天怕半路抽筋被抬下山", scores: { chaos: 25, sweet: 10 } }
    ]
  },
  {
    id: 97,
    question: "努力了很久的事情結果卻不如預期、白忙一場：",
    options: [
      { key: "A", text: "躲棉被大哭吃垃圾食物，明天再站", scores: { sweet: 25, chaos: 15 } },
      { key: "B", text: "冷靜檢討哪出錯，記教訓下次討回", scores: { hard: 30 } },
      { key: "C", text: "找信任的朋友把這件事講成笑話", scores: { social: 25, sweet: 15 } },
      { key: "D", text: "「宇宙有別的安排」其實想快放空", scores: { chill: 30 } }
    ]
  },
  {
    id: 98,
    question: "逛大賣場時，推車裡通常會出現哪種神奇組合？",
    options: [
      { key: "A", text: "只拿清單三樣東西，十分鐘秒結帳", scores: { hard: 30 } },
      { key: "B", text: "只買衛生紙卻多出洋芋片跟拖鞋", scores: { chaos: 20, sweet: 20 } },
      { key: "C", text: "買一堆打折生鮮想煮，最後全冰壞", scores: { chill: 25, chaos: 10 } },
      { key: "D", text: "塞滿大包裝零食準備帶去分大家吃", scores: { social: 25, sweet: 20 } }
    ]
  },
  {
    id: 99,
    question: "一陣魔法閃過，你真的變成擺在櫥窗裡的麵包：",
    options: [
      { key: "A", text: "終於不用繳帳單！讓我多發酵兩小時", scores: { chill: 30 } },
      { key: "B", text: "散發超濃香氣吸引每個路人看我", scores: { social: 30, sweet: 10 } },
      { key: "C", text: "當架上最堅挺、最難咬的那顆硬漢", scores: { hard: 30 } },
      { key: "D", text: "好怕被小孩拿夾子夾歪掉到地上喔", scores: { chaos: 25, sweet: 15 } }
    ]
  },
  {
    id: 100,
    question: "最後一關！如果今天就是你的「麵包出爐時刻」，想搭配什麼？",
    options: [
      { key: "A", text: "一顆懶洋洋荷包蛋與一杯冰美式", scores: { chill: 25, hard: 10 } },
      { key: "B", text: "雙倍草莓醬加鮮奶油甜到世界和平", scores: { sweet: 30, social: 15 } },
      { key: "C", text: "滾燙濃郁的大蒜辣椒濃湯夠刺激！", scores: { chaos: 25, social: 15 } },
      { key: "D", text: "一張寫著「你很棒」的小紙條繼續", scores: { sweet: 20, hard: 20 } }
    ]
  }
];

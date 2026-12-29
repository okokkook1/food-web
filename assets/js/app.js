/* 覓食 MISHI — 推薦、店家與地圖互動 */
(function () {
  'use strict';

  /* ---------- 真實店家資料（北北基） ---------- */
  const stores = [
    {
      id: 'din', name: '鼎泰豐 信義店', city: '台北', district: '大安區',
      address: '台北市大安區信義路二段194號', dish: '招牌小籠包', desc: '皮薄湯多、18 摺手工小籠包，另有排骨蛋炒飯與紅油抄手。',
      price: 450, priceLabel: '人均約 $450', rating: 4.4, badge: '米其林必比登',
      hours: '週一至五 10:00–21:00；週六日 09:00–21:00',
      flavor: ['清爽', '濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-xiaolongbao.jpg', lat: 25.0335186, lng: 121.5301015
    },
    {
      id: 'yongkang', name: '永康牛肉麵', city: '台北', district: '大安區',
      address: '台北市大安區金山南路二段31巷17號', dish: '紅燒半筋半肉牛肉麵', desc: '豆瓣醬熬煮的濃郁紅燒湯頭，牛肉軟嫩、牛筋 Q 彈。',
      price: 370, priceLabel: '$370 / 大碗', rating: 4.3, badge: '米其林必比登',
      hours: '11:00–15:30、16:30–21:00',
      flavor: ['濃郁', '香辣'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-beefnoodle.jpg', lat: 25.0329201, lng: 121.5280834
    },
    {
      id: 'fuhang', name: '阜杭豆漿', city: '台北', district: '中正區',
      address: '台北市中正區忠孝東路一段108號2樓（華山市場）', dish: '厚餅夾油條', desc: '炭烤厚焼餅夾現炸油條，配鹹豆漿是經典台北早餐。',
      price: 70, priceLabel: '$70 / 份', rating: 4.1, badge: '米其林必比登',
      hours: '05:30–12:30（週一公休）',
      flavor: ['清爽'], meal: ['早餐'], veg: true, beef: false,
      image: 'assets/images/dish-shaobing.jpg', lat: 25.0442057, lng: 121.5247742
    },
    {
      id: 'lindongfang', name: '林東芳牛肉麵', city: '台北', district: '中山區',
      address: '台北市中山區八德路二段322號', dish: '半筋半肉牛肉麵', desc: '溫潤中藥香湯頭，牛肉與牛筋都燉得軟透，深夜也吃得到。',
      price: 330, priceLabel: '$330 / 大碗', rating: 4.4, badge: '台北名店',
      hours: '以店家公告為準',
      flavor: ['濃郁'], meal: ['午餐', '晚餐', '宵夜'], veg: false, beef: true,
      image: 'assets/images/dish-beefnoodle.jpg', lat: 25.0472211, lng: 121.5430479
    },
    {
      id: 'azong', name: '阿宗麵線', city: '台北', district: '萬華區',
      address: '台北市萬華區峨眉街8-1號', dish: '大腸麵線', desc: '西門町經典小吃，麵線滑順、大腸軟 Q，適合快速解饞。',
      price: 85, priceLabel: '$85 / 大碗', rating: 4.2, badge: '西門町人氣',
      hours: '以店家公告為準',
      flavor: ['濃郁'], meal: ['午餐', '晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-vermicelli.jpg', lat: 25.0434446, lng: 121.5073002
    },
    {
      id: 'hangzhou', name: '杭州小籠湯包', city: '台北', district: '大安區',
      address: '台北市松山區民生東路三段118號', dish: '小籠湯包', desc: '從路邊攤做到餐廳的老字號，皮薄餡多、湯汁鮮甜。',
      price: 180, priceLabel: '$180 / 8 入', rating: null, badge: '米其林必比登',
      hours: '11:00–21:00',
      flavor: ['清爽'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-xiaolongbao2.jpg', lat: 25.0340787, lng: 121.5237494
    },
    {
      id: 'dianxiaoer', name: '店小二 大同北路', city: '新北', district: '三重區',
      address: '新北市三重區大同北路27號', dish: '滷肉飯', desc: '三重滷肉飯名店，肥肉為主的滷汁油亮帶膠質，配蝦仁羹更對味。',
      price: 40, priceLabel: '$40 / 大碗', rating: null, badge: '米其林必比登',
      hours: '11:00–21:30（週三休）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-lurou.jpg', lat: 25.0641867, lng: 121.4931307
    },
    {
      id: 'dawangong', name: '大碗公當歸羊肉', city: '新北', district: '板橋區',
      address: '新北市板橋區四維路112巷2號', dish: '帶皮羊肉湯', desc: '熬煮一整天的當歸湯底，清甜藥膳香，另有黑金滷肉飯。',
      price: 170, priceLabel: '$170 / 碗', rating: 4.4, badge: '米其林必比登',
      hours: '16:00–22:00（週日休）',
      flavor: ['清爽', '濃郁'], meal: ['晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-lambsoup.jpg', lat: 25.0256641, lng: 121.465438
    },
    {
      id: 'caijia', name: '蔡家牛肉麵', city: '新北', district: '中和區',
      address: '新北市中和區秀朗路三段153巷16弄12號', dish: '清燉牛肉麵', desc: '牛骨熬一天的金黃清燉湯頭，另有醬香濃厚的紅燒口味。',
      price: 250, priceLabel: '$250 / 碗', rating: null, badge: '米其林必比登',
      hours: '11:30–14:00（週五至一休）',
      flavor: ['清爽', '濃郁'], meal: ['午餐'], veg: false, beef: true,
      image: 'assets/images/dish-beefnoodle.jpg', lat: 24.9906908, lng: 121.5242817
    },
    {
      id: 'aba', name: '阿爸の芋圓', city: '新北', district: '永和區',
      address: '新北市永和區保平路18巷1號', dish: '芋見泥蔗片冰', desc: '手工芋圓加上綿密芋泥與蔗片冰，樂華夜市人氣甜點。',
      price: 150, priceLabel: '$150 / 碗', rating: null, badge: '米其林必比登',
      hours: '15:30–23:00',
      flavor: ['甜味', '清爽'], meal: ['晚餐', '宵夜'], veg: true, beef: false,
      image: 'assets/images/dish-taroballs.jpg', lat: 25.0049663, lng: 121.5087206
    },
    {
      id: 'tianyixiang', name: '天一香肉羹順', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁三路27-1號（廟口第31攤）', dish: '滷肉飯', desc: '廟口百年老攤，滷肉飯醬香下飯，肉羹湯頭清爽帶甜。',
      price: 25, priceLabel: '$25 / 碗', rating: 4.3, badge: '廟口百年老店',
      hours: '11:00–22:30（週一休）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-lurou.jpg', lat: 25.1290, lng: 121.7422
    },
    {
      id: 'lihu', name: '李鵠餅店', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁三路90號', dish: '蛋黃酥 / 鳳梨酥', desc: '創於清光緒年間的百年餅店，蛋黃酥、鳳梨酥與綠豆沙餅是人氣伴手禮。',
      price: 55, priceLabel: '$55 / 蛋黃酥', rating: 4.0, badge: '基隆百年老店',
      hours: '08:30–20:45',
      flavor: ['甜味'], meal: ['早餐', '晚餐'], veg: true, beef: false,
      image: 'assets/images/dish-eggyolk.jpg', lat: 25.1290791, lng: 121.7419248
    },
    {
      id: 'lianzhen', name: '連珍糕餅店', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區愛二路42號', dish: '芋泥球', desc: '以大甲芋頭製作的芋泥球是招牌，另有芋泥蛋糕與芋頭西米露。',
      price: 60, priceLabel: '$60 / 4 入', rating: 4.3, badge: '芋頭控必訪',
      hours: '以店家公告為準',
      flavor: ['甜味'], meal: ['早餐', '晚餐'], veg: true, beef: false,
      image: 'assets/images/dish-taropuree.jpg', lat: 25.1281198, lng: 121.7459214
    },
    {
      id: 'ahu', name: '阿華炒麵', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區愛四路1-3號', dish: '什錦咖哩炒麵', desc: '咖哩醬汁鹹香微辣，配料有肉片、蝦子、蛤蜊與豬肝，是廟口宵夜選擇。',
      price: 110, priceLabel: '$110 / 份', rating: 4.0, badge: '廟口宵夜人氣',
      hours: '10:00–隔日 06:00（週一休）',
      flavor: ['濃郁', '香辣'], meal: ['晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-currynoodle.jpg', lat: 25.1291297, lng: 121.7441143
    },
    {
      id: 'yuandong', name: '遠東泡泡冰', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁三路5號', dish: '泡泡冰', desc: '1955 年創立的老字號，花生與雞蛋牛奶口味最受歡迎。',
      price: 60, priceLabel: '$60 / 杯', rating: 4.3, badge: '廟口老字號',
      hours: '10:00–23:00',
      flavor: ['甜味', '清爽'], meal: ['宵夜'], veg: true, beef: false,
      image: 'assets/images/dish-shavedice.jpg', lat: 25.1289, lng: 121.7420
    },
    {
      id: 'liushandong', name: '劉山東牛肉麵', city: '台北', district: '中正區',
      address: '台北市中正區開封街一段14巷2號', dish: '清燉牛肉麵', desc: '米其林必比登，牛骨清湯搭配厚切牛胸肉與牛筋麵，湯頭清爽。',
      price: 220, priceLabel: '$220 / 碗', rating: null, badge: '米其林必比登',
      hours: '08:00–20:00（週日休）',
      flavor: ['清爽'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-beefnoodle.jpg', lat: 25.0445, lng: 121.5140
    },
    {
      id: 'mingyue', name: '明月湯包', city: '台北', district: '大安區',
      address: '台北市大安區通化街171巷40號1樓', dish: '小籠湯包', desc: '通化街人氣湯包，皮薄餡多，Google 評分約 4.5。',
      price: 180, priceLabel: '$180 / 8 粒', rating: 4.5, badge: '通化街人氣',
      hours: '11:00–14:00、17:00–21:00',
      flavor: ['清爽'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-xiaolongbao2.jpg', lat: 25.0335, lng: 121.5560
    },
    {
      id: 'yangji', name: '楊記大餛飩', city: '台北', district: '萬華區',
      address: '台北市萬華區漢口街二段32號', dish: '紅油抄手', desc: '大餛飩皮薄肉鮮，紅油香辣夠味，是西門町老字號小吃。',
      price: 80, priceLabel: '約 $80', rating: 4.3, badge: '西門町小吃',
      hours: '以店家公告為準',
      flavor: ['香辣'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-wonton.jpg', lat: 25.0425, lng: 121.5065
    },
    {
      id: 'fubawang', name: '富霸王豬腳', city: '台北', district: '中山區',
      address: '台北市中山區南京東路二段115巷20號', dish: '腿節豬腳', desc: '滷得軟 Q 的豬腳，醬香濃郁，配飯很下飯。',
      price: 110, priceLabel: '$110 / 腿節', rating: 4.4, badge: '中山區名店',
      hours: '以店家公告為準',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-porkknuckle.jpg', lat: 25.0510, lng: 121.5460
    },
    {
      id: 'jiaxiang', name: '永和佳香豆漿', city: '新北', district: '永和區',
      address: '新北市永和區民治街57號', dish: '胡椒蔥餅', desc: '老闆手工製作的胡椒蔥餅，鬆軟帶嚼勁，只開早上。',
      price: 35, priceLabel: '$35 / 個', rating: null, badge: '米其林必比登',
      hours: '06:00–11:15（週三休）',
      flavor: ['清爽'], meal: ['早餐'], veg: true, beef: false,
      image: 'assets/images/dish-scallion.jpg', lat: 25.0065, lng: 121.5080
    },
    {
      id: 'shanghao', name: '上好雞肉', city: '新北', district: '中和區',
      address: '新北市中和區民治街8巷1號', dish: '雞扒蛋飯', desc: '帶皮無骨雞腿排配半熟蛋與炸蒜，只設六個座位的小店。',
      price: 75, priceLabel: '$75 / 雞扒蛋飯', rating: null, badge: '米其林必比登',
      hours: '11:00–14:00、16:30–18:30（週日休）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-lurou.jpg', lat: 25.0010, lng: 121.5100
    },
    {
      id: 'guangxing', name: '光興腿庫', city: '新北', district: '三重區',
      address: '新北市三重區仁愛街124號1樓', dish: '腿庫飯', desc: '滷豬腳與腿庫膠質滿滿，配自製小魚辣椒醬更過癮。',
      price: 150, priceLabel: '$150 / 腿庫便當', rating: null, badge: '米其林必比登',
      hours: '11:00–13:30、16:30–19:30（週六日休）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-porkknuckle.jpg', lat: 25.0747745, lng: 121.4949729
    },
    {
      id: 'yejia', name: '葉家藥燉排骨', city: '新北', district: '板橋區',
      address: '新北市板橋區中山路二段441號', dish: '藥燉肋排湯', desc: '陶鍋熬煮當歸、川芎等藥材，湯頭清爽回甘，可免費續湯。',
      price: 100, priceLabel: '$100 / 碗', rating: null, badge: '米其林必比登',
      hours: '16:30–01:00（週二四日休）',
      flavor: ['清爽'], meal: ['晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-lambsoup.jpg', lat: 25.0180, lng: 121.4700
    },
    {
      id: 'songchao', name: '宋朝', city: '新北', district: '永和區',
      address: '新北市永和區復興街72號', dish: '口水雞 / 麻辣滷肉飯', desc: '四川風味小店，口水雞嫩滑鮮香，麻辣滷肉飯香辣下飯。',
      price: 105, priceLabel: '$105 / 口水雞', rating: null, badge: '米其林必比登',
      hours: '17:00–00:30',
      flavor: ['香辣'], meal: ['晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-lurou.jpg', lat: 25.0060, lng: 121.5150
    },
    {
      id: 'laigangshan', name: '賴岡山羊肉', city: '新北', district: '新店區',
      address: '新北市新店區中正路244-4號', dish: '帶皮羊肉湯', desc: '當歸燉煮的羊肉湯溫潤回甘，另有滷肉飯，適合晚餐或宵夜。',
      price: 160, priceLabel: '$160 / 碗', rating: null, badge: '米其林必比登',
      hours: '16:00–00:00（週四休）',
      flavor: ['清爽'], meal: ['晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-lambsoup.jpg', lat: 25.0170, lng: 121.5400
    },
    {
      id: 'yuwanbo', name: '魚丸伯仔', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區愛二路56號', dish: '魚丸湯 / 豆干包', desc: '超過 70 年的基隆老字號，豆干包塞入豬肉餡再以魚漿封口。',
      price: 60, priceLabel: '套餐約 $60', rating: 3.9, badge: '基隆老字號',
      hours: '以店家公告為準',
      flavor: ['清爽'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-fishball.jpg', lat: 25.1285, lng: 121.7445
    },
    {
      id: 'liangji', name: '梁記嘉義雞肉飯', city: '台北', district: '中山區',
      address: '台北市中山區松江路90巷19號', dish: '雞肉飯套餐', desc: '開業近 50 年的雞肉飯名店，雞肉絲鋪在淋了雞油醬汁的米飯上，內用套餐可選半熟荷包蛋與三樣小菜。',
      price: 130, priceLabel: '套餐約 $130', rating: 3.9, badge: '50 年雞肉飯名店',
      hours: '週一至五 10:00–14:30、16:30–20:00（週六日休）',
      flavor: ['清爽'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-chickenrice.jpg', lat: 25.05061, lng: 121.53045
    },
    {
      id: 'yanzai', name: '賣麵炎仔', city: '台北', district: '大同區',
      address: '台北市大同區安西街106號', dish: '切仔麵 / 紅燒肉', desc: '大稻埕超過 80 年的排隊老麵攤，切仔麵只要銅板價，現炸紅燒肉與各式黑白切是必點。',
      price: 80, priceLabel: '切仔麵＋燒肉（小）約 $80', rating: null, badge: '米其林必比登',
      hours: '07:00–14:30',
      flavor: ['清爽', '濃郁'], meal: ['早餐', '午餐'], veg: false, beef: false,
      image: 'assets/images/dish-noodlesoup.jpg', lat: 25.0581, lng: 121.5122
    },
    {
      id: 'lanjia', name: '藍家割包', city: '台北', district: '中正區',
      address: '台北市中正區羅斯福路三段316巷8弄3號', dish: '割包 / 四神湯', desc: '公館商圈 30 多年的老字號，割包可選肥、瘦或綜合，夾入花生粉、酸菜與香菜，再配一碗四神湯。',
      price: 70, priceLabel: '割包約 $70', rating: null, badge: '米其林必比登',
      hours: '11:00–22:00（週一休）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-guabao.jpg', lat: 25.0176, lng: 121.5352
    },
    {
      id: 'choulaoban', name: '臭老闆現蒸臭豆腐', city: '台北', district: '中正區',
      address: '台北市中正區中華路二段313巷6號（南機場夜市）', dish: '現蒸臭豆腐', desc: '南機場夜市的素食名店，臭豆腐以中藥材醬汁現蒸，鋪上毛豆、香菇、薑絲與九層塔，辣度有六種可選。',
      price: 100, priceLabel: '$100 / 份', rating: 4.0, badge: '米其林必比登',
      hours: '11:30–22:30（週三休）',
      flavor: ['清爽', '香辣'], meal: ['午餐', '晚餐'], veg: true, beef: false,
      image: 'assets/images/dish-steamedtofu.jpg', lat: 25.0294, lng: 121.5052
    },
    {
      id: 'shizu', name: '福州世祖胡椒餅', city: '台北', district: '松山區',
      address: '台北市松山區饒河街249號前（饒河夜市入口）', dish: '胡椒餅', desc: '饒河夜市入口的排隊名攤，手工麵皮包入滿滿青蔥與胡椒肉餡，貼在窯壁炭烤到外皮酥香。',
      price: 65, priceLabel: '$65 / 顆', rating: null, badge: '米其林必比登',
      hours: '15:30–23:30',
      flavor: ['濃郁'], meal: ['晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-pepperbun.jpg', lat: 25.0506, lng: 121.5778
    },
    {
      id: 'agan', name: '阿柑姨芋圓', city: '新北', district: '瑞芳區',
      address: '新北市瑞芳區豎崎路5號（九份老街）', dish: '綜合芋圓冰', desc: '九份國小旁的 60 年芋圓創始店，手工芋圓與地瓜圓 Q 彈，店內可邊吃冰邊看山海景。',
      price: 60, priceLabel: '$60 / 碗', rating: null, badge: '九份芋圓創始店',
      hours: '週一至五 09:00–20:30；週六日 09:00–21:00',
      flavor: ['甜味', '清爽'], meal: ['晚餐'], veg: true, beef: false,
      image: 'assets/images/dish-taroballs.jpg', lat: 25.1095, lng: 121.8455
    },
    {
      id: 'laopaiagei', name: '老牌阿給', city: '新北', district: '淡水區',
      address: '新北市淡水區真理街6-1號', dish: '阿給', desc: '1965 年發明阿給的創始店，油豆腐包入冬粉再以魚漿封口，淋上獨門甜辣醬，是在地人的早午餐。',
      price: 50, priceLabel: '$50 / 顆', rating: null, badge: '阿給創始店',
      hours: '05:00–14:30（週一休）',
      flavor: ['濃郁', '香辣'], meal: ['早餐', '午餐'], veg: false, beef: false,
      image: 'assets/images/dish-agei.jpg', lat: 25.1730, lng: 121.4410
    },
    {
      id: 'youkukou', name: '油庫口蚵仔麵線', city: '新北', district: '板橋區',
      address: '新北市板橋區文化路一段188巷44號', dish: '蚵仔麵線 / 炭烤香腸', desc: '板橋 40 年老店，麵線配炭烤香腸是經典吃法；蚵仔裹粉燙熟、大腸滷得入味，湯頭帶柴魚香。',
      price: 70, priceLabel: '$70 / 蚵仔麵線', rating: null, badge: '板橋 40 年老店',
      hours: '09:30–19:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-vermicelli.jpg', lat: 25.0235, lng: 121.4698
    },
    {
      id: 'jinshanduck', name: '金山鴨肉', city: '新北', district: '金山區',
      address: '新北市金山區金包里街104號（金山老街廟口）', dish: '鴨肉', desc: '金山老街廟口的排隊名店，鴨肉切盤鮮嫩多汁，炒麵與熱炒一盤盤擺在廟口，想吃什麼自己端。',
      price: 400, priceLabel: '合菜人均約 $400', rating: null, badge: '金山老街廟口名店',
      hours: '平日 10:00–18:00；週末 09:00–18:00',
      flavor: ['清爽', '濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-duck.jpg', lat: 25.2218, lng: 121.6362
    },
    {
      id: 'wangshuicheng', name: '王水成老店', city: '新北', district: '深坑區',
      address: '新北市深坑區深坑街118號', dish: '麻辣臭豆腐', desc: '1956 年創立的深坑豆腐老店，麻辣臭豆腐吸附濃郁湯汁，肥腸鴨血也是招牌，適合多人合菜。',
      price: 90, priceLabel: '$90 / 2 塊', rating: null, badge: '深坑 60 年豆腐老店',
      hours: '平日 10:30–20:00；週末 10:30–20:30（週三休）',
      flavor: ['香辣', '濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-spicytofu.jpg', lat: 25.0010, lng: 121.6156
    },
    {
      id: 'xiaosan', name: '基隆孝三大腸圈', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區孝三路99巷3號', dish: '大腸圈 / 豬血湯', desc: '巷仔內飄香超過 50 年的老店，真豬腸灌入糯米的大腸圈軟 Q 帶清香，再切一盤黑白切配豬血湯。',
      price: 60, priceLabel: '$60 / 份', rating: 4.2, badge: '基隆巷仔內老店',
      hours: '10:00–18:00（週一休）',
      flavor: ['清爽', '濃郁'], meal: ['午餐'], veg: false, beef: false,
      image: 'assets/images/dish-riceroll.jpg', lat: 25.1306, lng: 121.7425
    },
    {
      id: 'wangji', name: '王記天婦羅', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁三路60號左前（廟口第16號攤）', dish: '天婦羅', desc: '廟口營業超過 70 年的老攤，手工魚漿現炸成片，外層微酥、裡頭軟 Q，淋上甜辣醬配小黃瓜最對味。',
      price: 40, priceLabel: '$40 / 份', rating: null, badge: '廟口 70 年老攤',
      hours: '11:00–20:50',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-tempura.jpg', lat: 25.1285, lng: 121.7428
    },
    {
      id: 'tianshengpu', name: '天盛舖營養三明治', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁三路（廟口第58號攤）', dish: '營養三明治', desc: '廟口 58 號攤的排隊銅板小吃，現炸麵包夾入滷蛋、火腿、番茄、小黃瓜與美乃滋，鹹甜又飽足。',
      price: 65, priceLabel: '$65 / 份', rating: null, badge: '廟口 58 號排隊名攤',
      hours: '11:30–00:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-sandwich.jpg', lat: 25.1286, lng: 121.7418
    },
    {
      id: 'xingji-dingbianso', name: '邢記鼎邊趖', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁三路25-1號', dish: '鼎邊趖', desc: '廟口百年老攤，米漿沿鍋邊燙成米片，配金針、香菇與肉羹煮成清湯。',
      price: 60, priceLabel: '$60 / 碗', rating: null, badge: '廟口百年老店',
      hours: '11:00–23:30',
      flavor: ['清爽', '濃郁'], meal: ['午餐', '晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-dingbianso.jpg', lat: 25.12846, lng: 121.74444
    },
    {
      id: 'keelung-36-oyster', name: '基隆廟口炭燒蚵仔煎', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁三路36號攤', dish: '炭燒蚵仔煎', desc: '廟口 36 號攤用炭火煎蚵仔煎，外皮帶炭香，蚵仔與青菜份量實在。',
      price: 70, priceLabel: '$70 / 份', rating: null, badge: '廟口老攤',
      hours: '11:30–00:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-oysteromelette.jpg', lat: 25.12811, lng: 121.74382
    },
    {
      id: 'keelung-22-shrimp', name: '基隆廟口22號蝦仁羹豬腳', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁三路22號攤', dish: '滷豬腳 / 蝦仁羹', desc: '廟口 22 號攤，蝦仁羹配滷肉飯，再切一盤滷豬腳，是基隆人的經典組合。',
      price: 65, priceLabel: '$65 / 蝦仁羹', rating: null, badge: '廟口老攤',
      hours: '11:00–21:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-porkknuckle.jpg', lat: 25.12812, lng: 121.74440
    },
    {
      id: 'zhuji-curry', name: '珠記咖哩飯 鮮魚湯', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁三路46號攤', dish: '咖哩飯', desc: '廟口 46 號攤，咖哩飯與焢肉飯都是銅板價，再配一碗鮮魚湯。',
      price: 60, priceLabel: '$60 / 咖哩飯', rating: null, badge: '廟口老攤',
      hours: '10:00–00:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-curryrice.jpg', lat: 25.12716, lng: 121.74503
    },
    {
      id: 'shenji-baobing', name: '沈記泡泡冰', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁三路37號攤', dish: '泡泡冰', desc: '現點現打的綿密泡泡冰，花生與綠豆沙牛乳是廟口飯後最經典的收尾。',
      price: 50, priceLabel: '$50 / 杯', rating: null, badge: '廟口老攤',
      hours: '10:00–01:00',
      flavor: ['甜味'], meal: ['晚餐', '宵夜'], veg: true, beef: false,
      image: 'assets/images/dish-shavedice.jpg', lat: 25.12780, lng: 121.74420
    },
    {
      id: 'keelung-2-rice-roll', name: '廟口自製大腸圈', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁三路2號攤', dish: '大腸圈 / 吉古拉', desc: '用真豬腸衣包糯米與油蔥，切盤配基隆特有的吉古拉。',
      price: 40, priceLabel: '$40 / 份', rating: null, badge: '廟口老攤',
      hours: '10:00–21:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-riceroll.jpg', lat: 25.12820, lng: 121.74450
    },
    {
      id: 'xiaowang-zhuagua', name: '小王煮瓜', city: '台北', district: '萬華區',
      address: '台北市萬華區華西街17之4號攤位153號', dish: '滷肉飯', desc: '華西街 40 多年老攤，黑金滷肉飯配白菜滷與清湯瓜仔肉。',
      price: 40, priceLabel: '$40 / 滷肉飯（小）', rating: null, badge: '米其林必比登',
      hours: '09:00–20:00（週二休）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-lurou.jpg', lat: 25.039289, lng: 121.498598
    },
    {
      id: 'yuanfang-guabao', name: '源芳刈包', city: '台北', district: '萬華區',
      address: '台北市萬華區華西街17-2號', dish: '刈包', desc: '開業六十多年的刈包攤，自製刈包皮夾滷五花肉、花生粉與酸菜。',
      price: 70, priceLabel: '$70 / 刈包', rating: null, badge: '米其林必比登',
      hours: '11:30–20:00（週一休）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-guabao.jpg', lat: 25.039192, lng: 121.498560
    },
    {
      id: 'huangji-lurou', name: '黃記魯肉飯', city: '台北', district: '中山區',
      address: '台北市中山區中山北路二段183巷28號', dish: '焢肉飯', desc: '晴光市場旁的排隊滷肉飯，肥瘦相間的肉燥配滷白菜與赤肉羹。',
      price: 65, priceLabel: '$65 / 焢肉飯', rating: null, badge: '米其林必比登',
      hours: '11:30–20:00（週一、四休）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-lurou2.jpg', lat: 25.063617, lng: 121.524161
    },
    {
      id: 'daqiaotou-migao', name: '大橋頭老牌筒仔米糕', city: '台北', district: '大同區',
      address: '台北市大同區延平北路三段41號', dish: '筒仔米糕', desc: '延平北路三段的老字號，筒仔米糕米心軟糯，配一碗鮮蚵湯。',
      price: 40, priceLabel: '$40 / 筒仔米糕', rating: null, badge: '米其林必比登',
      hours: '07:00–16:00（週二休）',
      flavor: ['濃郁'], meal: ['早餐', '午餐'], veg: false, beef: false,
      image: 'assets/images/dish-riceroll.jpg', lat: 25.064901, lng: 121.511189
    },
    {
      id: 'ruanshili', name: '軟食力 行天宮店', city: '台北', district: '中山區',
      address: '台北市中山區民權東路二段135巷30弄21號', dish: '粉漿蛋餅', desc: '南部粉漿蛋餅外酥內嫩，另有黑糖饅頭夾料，只開早午餐時段。',
      price: 50, priceLabel: '$50 / 蛋餅', rating: null, badge: '行天宮早餐',
      hours: '07:00–14:00',
      flavor: ['清爽'], meal: ['早餐', '午餐'], veg: false, beef: false,
      image: 'assets/images/dish-eggpancake.jpg', lat: 25.0638, lng: 121.5350
    },
    {
      id: 'kaixi-lurou', name: '開囍滷肉專賣店', city: '台北', district: '信義區',
      address: '台北市信義區莊敬路441號', dish: '滷肉飯', desc: '手切松阪豬滷肉慢熬入味，紅燒控肉飯附半熟蛋，只收現金。',
      price: 40, priceLabel: '$40 / 滷肉飯（小）', rating: null, badge: '米其林必比登',
      hours: '11:30–14:30、17:30–20:30',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-lurou2.jpg', lat: 25.027155, lng: 121.567115
    },
    {
      id: 'youyou-1969', name: '有有1969', city: '台北', district: '中山區',
      address: '台北市中山區遼寧街48號', dish: '滷肉飯 / 百花油條', desc: '1969 年開業的遼寧街老店，第三代接手後以台式熱炒與家傳滷肉飯入選必比登。',
      price: 30, priceLabel: '$30 / 滷肉飯', rating: null, badge: '米其林必比登',
      hours: '11:00–14:00、17:00–21:30（週日休）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-lurou.jpg', lat: 25.049018, lng: 121.542077
    },
    {
      id: 'jinfeng-lurou', name: '金峰魯肉飯', city: '台北', district: '中正區',
      address: '台北市中正區羅斯福路一段10號', dish: '滷肉飯', desc: '南門市場旁的排隊名店，滷肉飯配肉羹與滷蛋，宵夜也吃得到。',
      price: 100, priceLabel: '人均約 $100', rating: null, badge: '南門市場名店',
      hours: '08:00–01:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-lurou2.jpg', lat: 25.031999, lng: 121.518527
    },
    {
      id: 'chaoren-luyu', name: '超人鱸魚', city: '新北', district: '新店區',
      address: '新北市新店區北新路一段349號', dish: '鱸魚湯', desc: '新店人氣的現煮鱸魚湯，魚肉鮮嫩、湯頭清甜，也可配滷肉飯。',
      price: 150, priceLabel: '人均約 $150', rating: null, badge: '米其林必比登',
      hours: '11:00–14:00、17:00–20:00（以店家公告為準）',
      flavor: ['清爽'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-fishsoup.jpg', lat: 24.969236, lng: 121.541820
    },
    {
      id: 'beiya-duck', name: '北鴨鴨肉羹', city: '新北', district: '新店區',
      address: '新北市新店區光明街169號', dish: '鴨肉羹', desc: '在地 20 多年的鴨肉羹，土番鴨肉薄切，湯頭帶洋蔥與筍絲甜味。',
      price: 100, priceLabel: '人均約 $100', rating: null, badge: '米其林必比登',
      hours: '11:00–20:00（以店家公告為準）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-duck2.jpg', lat: 24.962568, lng: 121.539687
    },
    {
      id: 'bitan-goose', name: '碧潭橋頭鵝肉', city: '新北', district: '新店區',
      address: '新北市新店區北新路一段127號', dish: '煙燻鵝肉', desc: '碧潭旁的小館，招牌煙燻鵝肉可依人數切盤，另有鵝湯與麵食。',
      price: 150, priceLabel: '人均約 $150', rating: null, badge: '米其林必比登',
      hours: '11:00–20:00（以店家公告為準）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-duck2.jpg', lat: 24.962725, lng: 121.539351
    },
    {
      id: 'zhenpin', name: '珍品餐飲坊', city: '新北', district: '新莊區',
      address: '新北市新莊區復興路一段97號', dish: '鴨滷飯', desc: '新莊老店，鴨滷飯鹹香下飯，也賣鴨肉切盤與麵食。',
      price: 120, priceLabel: '人均約 $120', rating: null, badge: '米其林必比登',
      hours: '10:30–14:00、16:30–19:30（以店家公告為準）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-duck2.jpg', lat: 25.043010, lng: 121.448849
    },
    {
      id: 'jinda-lurou', name: '今大魯肉飯', city: '新北', district: '三重區',
      address: '新北市三重區大仁街40號', dish: '滷肉飯', desc: '三重在地排隊滷肉飯，滷汁油亮鹹香，配一碗金針排骨湯。',
      price: 80, priceLabel: '人均約 $80', rating: null, badge: '三重人氣老店',
      hours: '08:00–21:00（以店家公告為準）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-lurou.jpg', lat: 25.064394, lng: 121.491614
    },
    {
      id: 'shijie-soymilk', name: '世界豆漿大王', city: '新北', district: '永和區',
      address: '新北市永和區永和路二段284號', dish: '燒餅油條', desc: '永和豆漿老字號，碳烤燒餅夾油條配熱豆漿，24 小時營業。',
      price: 70, priceLabel: '人均約 $70', rating: null, badge: '永和豆漿老店',
      hours: '24 小時營業',
      flavor: ['清爽'], meal: ['早餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-shaobing.jpg', lat: 25.015480, lng: 121.516124
    },
    {
      id: 'shierguo-keelung', name: '石二鍋 基隆仁二店', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁二路236號', dish: '雪花牛套餐', desc: '王品旗下個人石頭火鍋，套餐含菜盤、肉盤，白飯與飲料可續。',
      price: 299, priceLabel: '$299 / 雪花牛套餐', rating: null, badge: '連鎖火鍋',
      hours: '11:30–22:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-hotpot.jpg', lat: 25.130365, lng: 121.743368
    },
    {
      id: 'chiandu-keelung', name: '錢都日式涮涮鍋 基隆愛一店', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區愛一路42號', dish: '上選豬肉鍋', desc: '1997 年創立的台式涮涮鍋，昆布湯底配豬油拌飯，飲料與冰淇淋自取。',
      price: 259, priceLabel: '$259 / 上選豬肉鍋', rating: null, badge: '連鎖火鍋',
      hours: '11:00–02:00',
      flavor: ['清爽'], meal: ['午餐', '晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-hotpot2.jpg', lat: 25.129882, lng: 121.741922
    },
    {
      id: 'otoko-ramen-keelung', name: '男子漢拉麵食堂 基隆廟口店', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區仁二路217號2樓', dish: '元祖叉燒拉麵', desc: '濃厚豚骨湯頭配炙燒叉燒，內用點麵附飲料與冰淇淋。',
      price: 279, priceLabel: '$279 / 元祖叉燒拉麵套餐', rating: null, badge: '排隊拉麵',
      hours: '11:00–14:00、16:30–20:30（週二休）',
      flavor: ['濃郁', '香辣'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-ramen.jpg', lat: 25.128937, lng: 121.744198
    },
    {
      id: 'pufferfish-many', name: '河豚很多', city: '基隆', district: '中正區',
      address: '基隆市中正區正濱路88號', dish: '白酒蛤蜊手工寬麵', desc: '正濱漁港旁的岩壁小店，主打漁港海鮮義大利麵與燉飯。',
      price: 290, priceLabel: '$290 / 白酒蛤蜊寬麵', rating: null, badge: '海景小店',
      hours: '11:30–15:30、17:00–21:00（週二休）',
      flavor: ['清爽'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-pasta.jpg', lat: 25.153159, lng: 121.769616
    },
    {
      id: 'laoshandong', name: '老山東牛肉家常麵店', city: '台北', district: '萬華區',
      address: '台北市萬華區西寧南路70號B1之15室', dish: '牛肉麵', desc: '1949 年開業，西門町萬年大樓地下街的手工刀切寬麵，湯頭用牛骨與十種中藥熬。',
      price: 230, priceLabel: '$230 / 牛肉麵', rating: null, badge: '米其林必比登',
      hours: '10:30–21:30',
      flavor: ['清爽', '濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-beefnoodle.jpg', lat: 25.043453, lng: 121.505748
    },
    {
      id: 'shuangyue', name: '雙月食品社 青島店', city: '台北', district: '中正區',
      address: '台北市中正區青島東路6-2號', dish: '雞湯', desc: '藥膳雞湯熬得清爽入味，雞肉嫩，配油飯與椒芝麵。',
      price: 230, priceLabel: '$230 / 雞湯', rating: null, badge: '米其林必比登',
      hours: '11:00–14:00、17:00–20:00',
      flavor: ['清爽'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-chickensoup.jpg', lat: 25.043681, lng: 121.522027
    },
    {
      id: 'qingjiao', name: '青嬌膠原麵館', city: '台北', district: '中正區',
      address: '台北市中正區濟南路二段9號1樓', dish: '黃金雞燉湯', desc: '以母玉米雞、金華火腿與扁尖筍燉煮的黃金雞湯，湯濃帶膠質。',
      price: 260, priceLabel: '$260 / 黃金雞燉湯', rating: null, badge: '米其林必比登',
      hours: '11:00–21:00',
      flavor: ['清爽'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-chickensoup.jpg', lat: 25.041463, lng: 121.527109
    },
    {
      id: 'tianxia-sanjue', name: '天下三絕', city: '台北', district: '大安區',
      address: '台北市大安區仁愛路四段27巷3號', dish: '牛肉麵', desc: '水晶燈下吃牛肉麵，湯頭用牛骨、牛肋排與四種番茄熬八小時，可續湯。',
      price: 290, priceLabel: '$290 / 牛肉麵', rating: null, badge: '米其林必比登',
      hours: '11:30–14:30、17:30–21:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-beefnoodle.jpg', lat: 25.039827, lng: 121.545206
    },
    {
      id: 'ramen-koshi', name: '拉麵公子', city: '台北', district: '中山區',
      address: '台北市中山區八德路二段279號', dish: '濃厚雞白湯拉麵', desc: '以雞白湯為主，每週推出創意限定口味，座位僅八席。',
      price: 320, priceLabel: '$320 / 濃厚雞白湯拉麵', rating: null, badge: '排隊拉麵',
      hours: '17:00–22:00（不定期公休）',
      flavor: ['濃郁'], meal: ['晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-ramen2.jpg', lat: 25.047157, lng: 121.541713
    },
    {
      id: 'chikumo', name: '麺屋千雲 本店', city: '台北', district: '中山區',
      address: '台北市中山區林森北路105-1號', dish: '雞白湯拉麵', desc: '以整隻雞與雞腳慢熬的白湯，營業到凌晨，是中山區的宵夜名店。',
      price: 300, priceLabel: '$300 / 雞白湯拉麵', rating: null, badge: '宵夜拉麵',
      hours: '12:00–04:00',
      flavor: ['濃郁'], meal: ['晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-ramen.jpg', lat: 25.050258, lng: 121.525153
    },
    {
      id: 'ichiraku', name: '一樂拉麵 台北站前店', city: '台北', district: '中正區',
      address: '台北市中正區開封街一段8號', dish: '豚骨拉麵', desc: '火影忍者主題拉麵店，九州豚骨湯頭配現切叉燒與印有族徽的溏心蛋。',
      price: 270, priceLabel: '$270 / 招牌豚骨拉麵', rating: null, badge: '動漫主題',
      hours: '11:00–21:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-ramen2.jpg', lat: 25.045906, lng: 121.513947
    },
    {
      id: 'tonchin', name: '屯京拉麵 中山店', city: '台北', district: '中山區',
      address: '台北市中山區中山北路一段141號', dish: '豚骨拉麵', desc: '來自東京的拉麵品牌，濃厚豚骨湯頭配自家製麵，平均一人約 325 元。',
      price: 325, priceLabel: '人均約 $325', rating: null, badge: '東京拉麵',
      hours: '11:00–21:30',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-ramen.jpg', lat: 25.0518513, lng: 121.5227394
    },
    {
      id: 'menya-saburo', name: '麵屋三郎', city: '新北', district: '新莊區',
      address: '新北市新莊區建國一路92號', dish: '濃湯豚骨特盛拉麵', desc: '輔大旁的小拉麵店，豚骨湯濃，特盛有九片肉與糖心蛋，可免費續麵。',
      price: 300, priceLabel: '$300 / 特盛拉麵', rating: null, badge: '輔大排隊拉麵',
      hours: '11:00–14:00、17:00–21:00（週四休）',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-ramen2.jpg', lat: 25.030031, lng: 121.434456
    },
    {
      id: 'chiandu-banqiao', name: '錢都日式涮涮鍋 板橋店', city: '新北', district: '板橋區',
      address: '新北市板橋區雙十路二段130巷', dish: '上選豬肉鍋', desc: '台式個人涮涮鍋，菜盤、副食與自助飲料吧，營業到深夜。',
      price: 269, priceLabel: '$269 / 上選豬肉鍋', rating: null, badge: '連鎖火鍋',
      hours: '11:00–02:00',
      flavor: ['清爽'], meal: ['午餐', '晚餐', '宵夜'], veg: false, beef: false,
      image: 'assets/images/dish-hotpot2.jpg', lat: 25.028990, lng: 121.473898
    },
    {
      id: 'teishoku8-banqiao', name: '定食8 板橋店', city: '新北', district: '板橋區',
      address: '新北市板橋區重慶路8號', dish: '明太子豬排定食', desc: '爭鮮旗下定食品牌，白飯與味噌湯可續，不收服務費。',
      price: 280, priceLabel: '$280 / 明太子豬排定食', rating: null, badge: '連鎖定食',
      hours: '11:00–20:30',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-tonkatsu.jpg', lat: 25.007949, lng: 121.460646
    },
    {
      id: 'teishoku8-banqiao-2', name: '定食8 板橋雙十店', city: '新北', district: '板橋區',
      address: '新北市板橋區雙十路二段', dish: '明太子豬排定食', desc: '定食8 的另一間板橋門市，主食可選豬排、雞腿與魚，附飯湯。',
      price: 280, priceLabel: '$280 / 明太子豬排定食', rating: null, badge: '連鎖定食',
      hours: '11:00–20:30',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-tonkatsu2.jpg', lat: 25.029891, lng: 121.472600
    },
    {
      id: 'fushingting-banqiao', name: '福勝亭 板橋店', city: '新北', district: '板橋區',
      address: '新北市板橋區莒光路2巷', dish: '開運豬排定食', desc: '三商旗下豬排專賣，定食附高麗菜絲、味噌湯與蒟蒻飲。',
      price: 275, priceLabel: '$275 / 開運豬排定食', rating: null, badge: '連鎖豬排',
      hours: '11:00–21:30',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-tonkatsu2.jpg', lat: 25.023645, lng: 121.468807
    },
    {
      id: 'rododo-banqiao', name: '肉多多火鍋 板橋店', city: '新北', district: '板橋區',
      address: '新北市板橋區實踐路', dish: '個人火鍋套餐', desc: '自助蔬菜吧與飲料無限，個人套餐含肉盤與副食，共鍋另計。',
      price: 349, priceLabel: '$349 起 / 個人套餐', rating: null, badge: '連鎖火鍋',
      hours: '11:00–02:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐', '宵夜'], veg: false, beef: true,
      image: 'assets/images/dish-hotpot.jpg', lat: 25.004270, lng: 121.464359
    },
    {
      id: 'shierguo-banqiao', name: '石二鍋 板橋捷運新埔店', city: '新北', district: '板橋區',
      address: '新北市板橋區文化路一段360號', dish: '雪花牛套餐', desc: '板橋新埔站旁的個人石頭火鍋，套餐肉盤與菜盤份量足。',
      price: 299, priceLabel: '$299 / 雪花牛套餐', rating: null, badge: '連鎖火鍋',
      hours: '11:30–22:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-hotpot2.jpg', lat: 25.023489, lng: 121.468941
    },
    {
      id: 'shierguo-zhonghe', name: '石二鍋 中和德光店', city: '新北', district: '中和區',
      address: '新北市中和區德光路32號', dish: '雪花牛套餐', desc: '中和的個人石頭火鍋門市，白飯、飲料可續，適合一個人吃鍋。',
      price: 299, priceLabel: '$299 / 雪花牛套餐', rating: null, badge: '連鎖火鍋',
      hours: '11:30–22:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-hotpot.jpg', lat: 25.004366, lng: 121.470588
    },
    {
      id: 'kagawa-teppanyaki', name: '香川精緻鐵板燒', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區愛二路23號2樓', dish: '無菜單鐵板燒', desc: '二樓的鐵板燒老店，以崁仔頂海鮮入菜，套餐有煎魚、干貝與蝦。',
      price: 1000, priceLabel: '套餐 $1000（另加 10%）', rating: null, badge: '鐵板燒',
      hours: '11:00–14:30、17:00–22:00',
      flavor: ['清爽', '濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-teppanyaki.jpg', lat: 25.128642, lng: 121.741675
    },
    {
      id: 'sen-bistro', name: 'SEN 餐酒館', city: '基隆', district: '仁愛區',
      address: '基隆市仁愛區忠二路68號2樓', dish: '一人餐酒館', desc: '火車站前公寓二樓，全店僅 10 席，菜單每三個月更換的預約制餐酒館。',
      price: 1200, priceLabel: '人均約 $1200', rating: null, badge: '預約制',
      hours: '17:00–19:00、19:30–21:30（預約制）',
      flavor: ['清爽', '濃郁'], meal: ['晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-finedining.jpg', lat: 25.129558, lng: 121.740171
    },
    {
      id: 'changdiling', name: '昶帝嶺餐廳', city: '基隆', district: '安樂區',
      address: '基隆市安樂區基金三路117號', dish: '海鮮合菜', desc: '大武崙的海產餐廳，生菜蝦鬆、螃蟹與生魚片是合菜招牌。',
      price: 800, priceLabel: '人均約 $800', rating: null, badge: '海鮮合菜',
      hours: '11:00–14:00、17:00–21:00',
      flavor: ['清爽', '濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-seafood.jpg', lat: 25.155748, lng: 121.696157
    },
    {
      id: 'evergreen-keelung', name: '長榮桂冠酒店 海景咖啡廳', city: '基隆', district: '中正區',
      address: '基隆市中正區中正路62-1號18樓', dish: '海景自助餐', desc: '飯店 18 樓全景窗自助餐，可俯瞰基隆港，午晚餐供應百匯。',
      price: 990, priceLabel: '平日午晚餐 $990（另加 10%）', rating: null, badge: '海景 Buffet',
      hours: '11:30–14:00、17:30–21:00',
      flavor: ['濃郁', '甜味'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-buffet.jpg', lat: 25.135068, lng: 121.746254
    },
    {
      id: 'eatogether-xinyi', name: '饗食天堂 台北信義店', city: '台北', district: '信義區',
      address: '台北市信義區松壽路12號', dish: '自助百匯', desc: '饗賓集團的人氣 Buffet，爐烤牛排、生魚片與現煎海鮮，餐期三小時。',
      price: 958, priceLabel: '$958 +10% / 平日午餐', rating: null, badge: 'Buffet',
      hours: '11:30–14:00、14:30–16:30、17:30–21:00',
      flavor: ['濃郁', '甜味'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-buffet.jpg', lat: 25.035351, lng: 121.566219
    },
    {
      id: 'hilai-tianmu', name: '漢來海港 天母店', city: '台北', district: '士林區',
      address: '台北市士林區中山北路六段77號7樓', dish: '海鮮自助餐', desc: '以海鮮為主的自助餐，九大餐區、近 200 道菜，台北僅天母 SOGO 店。',
      price: 990, priceLabel: '$990 +10% / 平日午餐', rating: null, badge: 'Buffet',
      hours: '11:30–14:00、14:30–16:30、17:30–21:00',
      flavor: ['濃郁', '甜味'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-buffet.jpg', lat: 25.105139, lng: 121.524149
    },
    {
      id: 'mala-nanjing', name: '馬辣 南京西路店', city: '台北', district: '大同區',
      address: '台北市大同區南京西路18巷', dish: '麻辣鍋吃到飽', desc: '麻辣鴛鴦鍋吃到飽，肉片、海鮮與冰淇淋無限，價位依餐期不同。',
      price: 698, priceLabel: '$698 起 / 吃到飽（另加 10%）', rating: null, badge: '吃到飽麻辣鍋',
      hours: '11:30–02:00',
      flavor: ['香辣', '濃郁'], meal: ['午餐', '晚餐', '宵夜'], veg: false, beef: true,
      image: 'assets/images/dish-hotpot2.jpg', lat: 25.052505, lng: 121.520124
    },
    {
      id: 'wagyushabu-zhongshan', name: '和牛涮 中山店', city: '台北', district: '中山區',
      address: '台北市中山區中山北路二段45巷', dish: '和牛吃到飽', desc: '王品旗下和牛火鍋吃到飽，湯底與蔬菜吧自取，和牛壽司是招牌。',
      price: 458, priceLabel: '$458 起 / 吃到飽', rating: null, badge: '火鍋吃到飽',
      hours: '11:30–22:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-hotpot.jpg', lat: 25.054460, lng: 121.525263
    },
    {
      id: 'shabuyo-xinyi', name: '涮乃葉 市府店', city: '台北', district: '信義區',
      address: '台北市信義區忠孝東路五段6號', dish: '涮涮鍋吃到飽', desc: '日式涮涮鍋吃到飽，蔬菜與肉盤可續，甜點有霜淇淋。',
      price: 500, priceLabel: '$500 起 / 平日午餐吃到飽（另加 10%）', rating: null, badge: '火鍋吃到飽',
      hours: '11:00–22:00',
      flavor: ['清爽'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-hotpot2.jpg', lat: 25.040640, lng: 121.565338
    },
    {
      id: 'jinshangxuan', name: '金賞軒', city: '台北', district: '松山區',
      address: '台北市松山區敦化北路155巷111號', dish: '台菜海鮮', desc: '主廚做台菜二十多年，白切雞、櫻花蝦米糕與香根牛肉是招牌，大菜需預訂。',
      price: 1200, priceLabel: '人均約 $1200', rating: null, badge: '米其林必比登',
      hours: '12:00–14:00、17:30–21:00（週一、二休）',
      flavor: ['清爽', '濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-taiwanese.jpg', lat: 25.054260, lng: 121.551058
    },
    {
      id: 'timhowan-taipei', name: '添好運 站前店', city: '台北', district: '中正區',
      address: '台北市中正區忠孝西路一段36號', dish: '酥皮焗叉燒包', desc: '源自香港的港點品牌，酥皮焗叉燒包與鮮蝦餃是人氣招牌。',
      price: 500, priceLabel: '人均約 $500', rating: null, badge: '港式飲茶',
      hours: '11:00–21:30',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-dimsum.jpg', lat: 25.046073, lng: 121.516863
    },
    {
      id: 'jiaofu-steak', name: '教父牛排', city: '台北', district: '中山區',
      address: '台北市中山區樂群三路58號', dish: '肋眼牛排', desc: '鄧有癸創立的牛排館，乾式熟成牛排與鐵板香氣是招牌，套餐制。',
      price: 2200, priceLabel: '人均約 $2200', rating: null, badge: '牛排館',
      hours: '11:30–15:00、17:30–22:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-steak.jpg', lat: 25.082569, lng: 121.552945
    },
    {
      id: 'timhowan-banqiao', name: '添好運 板橋店', city: '新北', district: '板橋區',
      address: '新北市板橋區新站路28號', dish: '酥皮焗叉燒包', desc: '板橋大遠百內的港點，叉燒包、燒賣與腸粉現點現蒸。',
      price: 500, priceLabel: '人均約 $500', rating: null, badge: '港式飲茶',
      hours: '11:00–21:30',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-dimsum.jpg', lat: 25.013716, lng: 121.466468
    },
    {
      id: 'thaitown-banqiao', name: '瓦城泰國料理 板橋店', city: '新北', district: '板橋區',
      address: '新北市板橋區文化路一段65號', dish: '泰式打拋豬', desc: '連鎖泰式料理，月亮蝦餅、綠咖哩與檸檬魚是聚餐常點，白飯可續。',
      price: 650, priceLabel: '人均約 $650', rating: null, badge: '泰式餐廳',
      hours: '11:30–15:00、17:30–22:00',
      flavor: ['香辣', '濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-thai.jpg', lat: 25.010136, lng: 121.456821
    },
    {
      id: 'kurasushi-banqiao', name: '藏壽司 板橋遠東店', city: '新北', district: '板橋區',
      address: '新北市板橋區遠東路62之3號', dish: '迴轉壽司', desc: '日本迴轉壽司品牌，一盤 40 元起，吃完可抽扭蛋，附抹茶。',
      price: 450, priceLabel: '人均約 $450', rating: null, badge: '迴轉壽司',
      hours: '11:00–22:00',
      flavor: ['清爽', '濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-sushi.jpg', lat: 25.000417, lng: 121.455378
    },
    {
      id: 'tasti-banqiao', name: '西堤牛排 板橋店', city: '新北', district: '板橋區',
      address: '新北市板橋區中山路一段6號', dish: '牛排套餐', desc: '王品旗下牛排套餐，含前菜、沙拉、湯、主餐與甜點，份量完整。',
      price: 699, priceLabel: '$699 +10% / 套餐', rating: null, badge: '牛排套餐',
      hours: '11:30–15:00、17:30–22:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-steak2.jpg', lat: 25.007686, lng: 121.459978
    },
    {
      id: 'toban-banqiao', name: '陶板屋 板橋店', city: '新北', district: '板橋區',
      address: '新北市板橋區文化路一段362號', dish: '和風創作料理', desc: '和風套餐含沙拉、前菜、湯、主餐與甜點，烤半雞與牛肉是常點。',
      price: 699, priceLabel: '$699 +10% / 套餐', rating: null, badge: '和風套餐',
      hours: '11:30–15:00、17:30–22:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: true,
      image: 'assets/images/dish-steak2.jpg', lat: 25.023557, lng: 121.468784
    },
    {
      id: 'fullon-tamsui', name: '福容大飯店 淡水 阿基師觀海茶樓', city: '新北', district: '淡水區',
      address: '新北市淡水區觀海路83號', dish: '粵菜飲茶', desc: '淡水漁人碼頭的飯店粵菜廳，港點與海鮮合菜，可看淡水河與觀音山。',
      price: 800, priceLabel: '人均約 $800', rating: null, badge: '景觀餐廳',
      hours: '11:30–14:30、17:30–21:00',
      flavor: ['濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-dimsum.jpg', lat: 25.182307, lng: 121.415333
    },
    {
      id: 'din-banqiao', name: '鼎泰豐 板橋店', city: '新北', district: '板橋區',
      address: '新北市板橋區新站路28號', dish: '小籠包', desc: '板橋大遠百內的鼎泰豐，小籠包、排骨蛋炒飯與紅油抄手是招牌。',
      price: 450, priceLabel: '人均約 $450', rating: null, badge: '米其林必比登',
      hours: '11:00–21:30',
      flavor: ['清爽', '濃郁'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-xiaolongbao2.jpg', lat: 25.013635, lng: 121.466599
    },
    {
      id: 'ame-teahouse', name: '阿妹茶樓', city: '新北', district: '瑞芳區',
      address: '新北市瑞芳區豎崎路（九份老街）', dish: '茶點與台菜', desc: '九份階梯上的茶樓，可點壺茶配茶點，也供應台菜合菜，夜景知名。',
      price: 450, priceLabel: '人均約 $450', rating: null, badge: '九份茶樓',
      hours: '10:00–22:00',
      flavor: ['清爽', '甜味'], meal: ['午餐', '晚餐'], veg: false, beef: false,
      image: 'assets/images/dish-teaset.jpg', lat: 25.108535, lng: 121.843663
    },
  ];

  // Official branch listings, standard-menu prices and OSM coordinates are linked in README.
  const stoneMenu = [
    ['低脂豬里肌',249], ['上選豬梅花',269], ['滑嫩雞柳',299],
    ['鮮嫩魚片',299], ['雪花牛',299]
  ].map(([meat,price])=>({
    dish:meat+'火鍋套餐', price, priceLabel:'$'+price+' / 一般門市套餐',
    beef:meat.includes('牛'), kind:'個人火鍋', flavor:['清爽','濃郁'],
    desc:'石二鍋一般門市菜單的'+meat+'套餐。選基本湯底，其他加購另計。請向分店確認售價、湯底及醬料成分。'
  }));
  for (const [id,branch,district,address,lat,lng,hours] of [
    ['houshanpi','後山埤','信義區','忠孝東路五段789號',25.0440167,121.5816206,
      '週一至四 11:30–22:30、週五 11:30–00:00、週六 11:00–00:00、週日 11:00–23:00'],
    ['anju','安居','大安區','安居街50號',25.0202978,121.5540064,
      '週一至四 11:30–22:30、週五 11:30–00:00、週六 11:00–00:00、週日 11:00–22:30'],
    ['xinyi','信義','大安區','信義路二段72號',25.034118,121.526528,
      '週一至四 11:30–21:30、週五 11:30–00:00、週六 11:00–00:00、週日 11:00–22:00']
  ]) {
    stores.push({id:'shierguo-'+id,name:'石二鍋 台北'+branch+'店',district,city:'台北',
      address:'台北市'+district+address,lat,lng,hours,rating:null,badge:'個人石頭火鍋',
      image:'assets/images/dish-hotpot.jpg',veg:false,...stoneMenu[0]});
  }
  // Keep each priced meal available for rotation.
  const menus = new Map();
  for (const store of stores) {
    if (store.id.startsWith('shierguo-')) {
      menus.set(store.id,stoneMenu.map(meal=>({...store,...meal})));
    }
  }
  const thaiMenus = [
    ['huang-yongji','皇泰泰泰式船麵 永吉店','永吉路30巷158弄4號',25.0422162,121.5686939,
      '11:30–15:00、17:00–22:00（週日休）','https://whitneyblog.com/huangtaitai-boat-noodles-yongji/',[
        ['泰式船湯麵（豬肉）',140,['濃郁','鹹香'],'泰式船麵搭配豬肉。']
      ]],
    ['aoxiang-yongji','傲翔中泰料理 永吉店','永吉路30巷157弄10號',25.0422305,121.5691345,
      '11:30–14:00、17:30–21:00（週日請先確認）','https://wunweistories.com/food-au-siang-20241130/',[
        ['泰式咖哩雞肉',280,['濃郁','香辣'],'單點咖哩雞肉，白飯另計。'],
        ['檸檬鯛魚',320,['酸味','鮮味'],'檸檬風味魚料理，適合分食。'],
        ['泰式椰漿火鍋',320,['濃郁'],'椰漿湯底鍋物，配料及份量請向店家確認。']
      ]],
    ['bheart-uni','大心新泰式麵食 台北統一時代店','忠孝東路五段8號 B2',25.0403738,121.56578,
      '依統一時代百貨及門市公告','https://baliman.tw/blog/post/bheartnoodles-menu',[
        ['酸辣番茄豬肉麵',220,['酸甜','酸辣'],'番茄湯底搭配豬肉片。'],
        ['泰式打拋豬肉飯',270,['香辣','鹹香'],'泰式打拋豬肉搭配白飯。'],
        ['酸辣海陸麵',280,['酸辣','鮮味'],'酸辣湯底搭配海鮮與豬肉片。'],
        ['酸辣海鮮麵',285,['酸辣','鮮味'],'以海鮮為主的酸辣湯麵。']
      ]]
  ];
  for (const [id,name,street,lat,lng,hours,menuSource,items] of thaiMenus) {
    const dishes = items.map(([dish,price,flavor,description])=>({
      id,name,city:'台北',district:'信義區',address:'台北市信義區'+street,lat,lng,hours,
      dish,price,flavor,menuSource,kind:'泰式料理',veg:false,beef:false,rating:null,badge:'泰式料理',
      image:'assets/images/dish-thai.jpg',
      priceLabel:'$'+price+(id === 'bheart-uni' ? '（另加 10%）' : ' / 單點參考價'),
      desc:description+' 價格依公開食記或菜單整理，請以門市現場為準。'
    }));
    stores.push(dishes[0]);
    menus.set(id,dishes);
  }
  // Individual menu items, including serving size; a single plate is not a per-person estimate.
  const extraMenus = [
    ['sushiro-yongchun','壽司郎 台北永春店','信義區','忠孝東路五段297-1號',25.0411418,121.5730401,
      '週一至四 11:00–22:00，週五至日 11:00–22:30','sushi','壽司','https://www.sushiro.com.tw/Menu?name=握壽司',[
        ['鮪魚握壽司',40,'盤',['鮮味','清爽']],['鮭魚握壽司',50,'盤',['鮮味','濃郁']],['黑鮪魚中腹握壽司',70,'盤',['鮮味','濃郁']]
      ]],
    ['seventeen-pasta','17工坊義大利麵','松山區','吉祥路17號',25.0493117,121.5627436,
      '週一至五 11:45–14:00、17:00–19:30，週末休息','pasta','義大利麵','https://www.fonfood.com/store/3740799',[
        ['香蒜海鮮義大利麵',150,'份',['蒜香','鮮味']],['蒜味白醬蛤蠣麵',160,'份',['蒜香','濃郁']],['紅醬海鮮義大利麵',170,'份',['鮮味','酸甜']]
      ]],
    ['douhuasen','豆花森','信義區','吳興街156巷2弄6號',25.0291917,121.5613853,
      '週二至六 12:00–21:00，週日、一休息','taroballs','甜點','https://goodeat.tw/food/douhuasen-xinyi-taipei/',[
        ['手作豆花（三種配料）',60,'碗起',['甜味','清爽']]
      ]],
    ['chen-yongchun','小陳牛肉麵','信義區','虎林街135號',25.0395066,121.5766428,
      '週二至六 11:00–14:00、17:00–20:00，週日、一休息','beefnoodle','牛肉麵','https://nash.tw/yogogolittechen202606k/',[
        ['紅燒牛肉麵',200,'碗',['鹹香','濃郁']]
      ]],
    ['zhenghao-tonghua','正好鮮肉小籠湯包','大安區','通化街57巷6-1號',25.0304184,121.5546835,
      '晚間營業，請先確認','xiaolongbao','小籠包','https://www.popdaily.com.tw/forum/food/1634341',[
        ['鮮肉小籠湯包',130,'8 顆',['鮮味','鹹香']]
      ]]
  ];
  for (const [id,name,district,street,lat,lng,hours,image,kind,menuSource,items] of extraMenus) {
    const dishes = items.map(([dish,price,unit,flavor])=>({
      id,name,city:'台北',district,address:'台北市'+district+street,lat,lng,hours,
      dish,price,flavor,menuSource,kind,veg:false,beef:kind==='牛肉麵',rating:null,badge:kind,
      image:'assets/images/dish-'+image+'.jpg',priceLabel:'$'+price+' / '+unit,
      desc:dish+'的單點參考價，按'+unit.replace('起','')+'計算。請以店家現場菜單為準。'
    }));
    stores.push(dishes[0]);
    menus.set(id,dishes);
  }
  const storeById = Object.fromEntries(stores.map(s => [s.id, s]));
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function loadStore(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function saveStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* 忽略 */ }
  }

  let favorites = new Set(loadStore('mishi_favs', []).filter(id => storeById[id]));
  const state = {
    prefs: null,
    city: '全部', query: '', sort: 'default', locMode: 'auto',
    currentId: null, cursor: -1, ranked: [], activeId: null, userPos: null
  };

  /* ---------- 位置距離 ---------- */
  function distanceKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(a));
  }
  function distTo(s) {
    return state.userPos ? distanceKm(state.userPos.lat, state.userPos.lng, s.lat, s.lng) : null;
  }
  function distText(s) {
    const d = distTo(s);
    if (d === null) return '';
    if (d < 0.01) return '不到 10 公尺';
    return d < 1 ? `約 ${Math.round(d * 1000)} 公尺` : `約 ${d.toFixed(1)} 公里`;
  }
  function searchDistText(s) {
    const d = distText(s);
    if (!d) return '';
    return state.userPos?.address ? `${state.userPos.address} 距離 ${d}` : `距離 ${d}`;
  }
  const addressCache = new Map();
  function joinAddressParts(parts) {
    const out = [];
    for (const raw of parts) {
      const part = (raw || '').trim();
      if (!part || out.some(prev => prev === part || prev.includes(part))) continue;
      out.push(part);
    }
    return out.join('');
  }
  async function reverseGeocode(lat, lng) {
    const key = `${lat.toFixed(4)},${lng.toFixed(4)}`;
    if (addressCache.has(key)) return addressCache.get(key);
    const providers = [
      {
        url: `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=zh-TW&zoom=18`,
        parse: d => {
          const a = d?.address;
          if (!a) return d?.display_name || '';
          const joined = joinAddressParts([
            a.city || a.county || a.state,
            a.suburb || a.city_district || a.town || a.village || a.borough,
            a.road || a.pedestrian || a.footway,
            a.house_number
          ]);
          return joined || d.display_name || '';
        }
      },
      {
        url: `https://photon.komoot.io/reverse?lat=${lat}&lon=${lng}`,
        parse: d => {
          const p = d?.features?.[0]?.properties;
          if (!p) return '';
          return joinAddressParts([p.city || p.state, p.district, p.street, p.housenumber]);
        }
      },
      {
        url: `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=zh-Hant`,
        parse: d => joinAddressParts([d?.city || d?.principalSubdivision, d?.locality])
      }
    ];
    for (const provider of providers) {
      const abort = new AbortController();
      const timer = setTimeout(() => abort.abort(), 4500);
      try {
        const res = await fetch(provider.url, { signal: abort.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
        if (!res.ok) continue;
        const addr = provider.parse(await res.json());
        if (addr) {
          addressCache.set(key, addr);
          return addr;
        }
      } catch { /* 改試下一個反查服務 */ }
      finally { clearTimeout(timer); }
    }
    return '';
  }
  async function attachAddress(pos) {
    if (!pos || pos.address) return pos;
    const addr = await reverseGeocode(pos.lat, pos.lng);
    pos.address = addr || pos.city || `${pos.lat.toFixed(4)}, ${pos.lng.toFixed(4)}`;
    return pos;
  }
  async function forwardGeocode(query) {
    const q = encodeURIComponent(query.trim());
    const providers = [
      {
        url: `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${q}&accept-language=zh-TW&limit=1&addressdetails=1`,
        parse: list => {
          const item = Array.isArray(list) ? list[0] : null;
          if (!item) return null;
          const lat = Number(item.lat), lng = Number(item.lon);
          if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
          const a = item.address || {};
          const addr = joinAddressParts([
            a.city || a.county || a.state,
            a.suburb || a.city_district || a.town || a.village || a.borough,
            a.road || a.pedestrian || a.footway,
            a.house_number
          ]) || item.name || query.trim();
          return { lat, lng, address: addr };
        }
      },
      {
        url: `https://photon.komoot.io/api?q=${q}&limit=1`,
        parse: data => {
          const feat = data?.features?.[0];
          const coords = feat?.geometry?.coordinates;
          if (!coords || coords.length < 2) return null;
          const lng = Number(coords[0]), lat = Number(coords[1]);
          if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
          const p = feat.properties || {};
          const addr = joinAddressParts([p.city || p.state, p.district, p.street, p.housenumber]) || p.name || query.trim();
          return { lat, lng, address: addr };
        }
      }
    ];
    for (const provider of providers) {
      const abort = new AbortController();
      const timer = setTimeout(() => abort.abort(), 5000);
      try {
        const res = await fetch(provider.url, { signal: abort.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
        if (!res.ok) continue;
        const parsed = provider.parse(await res.json());
        if (parsed) {
          return {
            lat: parsed.lat,
            lng: parsed.lng,
            address: parsed.address,
            source: 'manual',
            label: '手動指定位置'
          };
        }
      } catch { /* 改試下一個地理編碼服務 */ }
      finally { clearTimeout(timer); }
    }
    return null;
  }
  function formatPosLabel(pos) {
    if (!pos) return '';
    if ((pos.source === 'gps' || pos.source === 'browser-network') && Number.isFinite(pos.accuracy)) {
      const acc = pos.accuracy >= 1000
        ? `約 ${(pos.accuracy / 1000).toFixed(1)} 公里`
        : `約 ${Math.round(pos.accuracy)} 公尺`;
      return `${pos.label}（誤差${acc}）`;
    }
    return pos.label || '目前位置';
  }
  function getBrowserPosition(options) {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) { reject(new Error('unsupported')); return; }
      navigator.geolocation.getCurrentPosition(
        pos => resolve({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
          source: options.enableHighAccuracy ? 'gps' : 'browser-network',
          label: options.enableHighAccuracy ? 'GPS 定位' : '瀏覽器網路定位'
        }),
        err => reject(err),
        options
      );
    });
  }
  async function getNetworkPosition() {
    const endpoints = [
      {
        url: 'https://get.geojs.io/v1/ip/geo.json',
        parse: d => ({ lat: Number(d.latitude), lng: Number(d.longitude), city: d.city || d.region || '' })
      },
      {
        url: 'https://ipwho.is/',
        parse: d => d.success === false ? null : ({ lat: Number(d.latitude), lng: Number(d.longitude), city: d.city || d.region || '' })
      }
    ];
    for (const ep of endpoints) {
      const abort = new AbortController();
      const timer = setTimeout(() => abort.abort(), 5000);
      try {
        const res = await fetch(ep.url, { signal: abort.signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' });
        if (!res.ok) continue;
        const parsed = ep.parse(await res.json());
        if (parsed && Number.isFinite(parsed.lat) && Number.isFinite(parsed.lng) && !(parsed.lat === 0 && parsed.lng === 0)) {
          return {
            lat: parsed.lat,
            lng: parsed.lng,
            source: 'ip',
            city: parsed.city,
            label: parsed.city ? `網路 IP 定位（${parsed.city}）` : '網路 IP 定位'
          };
        }
      } catch { /* 改試下一個來源 */ }
      finally { clearTimeout(timer); }
    }
    return null;
  }
  async function getPosition({ mode = state.locMode, manualAddress = '', onStatus } = {}) {
    if (mode === 'manual') {
      if (onStatus) onStatus('正在解析輸入的地址位置…');
      const manualPos = await forwardGeocode(manualAddress);
      if (manualPos) return manualPos;
      const err = new Error('manual_not_found');
      err.code = 'manual_not_found';
      throw err;
    }
    if (mode === 'ip') {
      if (onStatus) onStatus('正在取得目前網路 IP 位置…');
      const netPos = await getNetworkPosition();
      if (netPos) return netPos;
      const err = new Error('ip_unavailable');
      err.code = 2;
      throw err;
    }
    let denied = false;
    if (navigator.geolocation) {
      try {
        return await getBrowserPosition({
          enableHighAccuracy: true,
          timeout: 8000,
          maximumAge: 0
        });
      } catch (err) {
        if (err && err.code === 1) {
          denied = true;
        } else {
          try {
            return await getBrowserPosition({
              enableHighAccuracy: false,
              timeout: 6000,
              maximumAge: 0
            });
          } catch (err2) {
            if (err2 && err2.code === 1) denied = true;
          }
        }
      }
    }
    if (onStatus) onStatus('GPS 定位未取得，改用目前網路 IP 位置…');
    const netPos = await getNetworkPosition();
    if (netPos) return { ...netPos, gpsDenied: denied };
    const error = new Error(denied ? 'denied' : 'unavailable');
    error.code = denied ? 1 : 2;
    throw error;
  }

  /* ---------- 提示 ---------- */
  const toastStack = $('#toastStack');
  function toast(message) {
    const el = document.createElement('div');
    el.className = 'toast'; el.textContent = message;
    toastStack.appendChild(el);
    setTimeout(() => { el.classList.add('is-out'); setTimeout(() => el.remove(), 320); }, 2400);
  }

  const form = $('#preferenceForm');
  const radiusKm = 5;
  Nearby.prepare(stores.flatMap(s=>menus.get(s.id) || [s]));
  function category(value, groups) {
    if (/^(不限|都可以|皆可|隨便)$/.test(value)) return '不限';
    return Object.keys(groups).find(key => key === value || groups[key].includes(value));
  }
  function parseBudget(value) {
    if (!value || value === '不限') return { min: 0, max: Infinity, label: '不限' };
    const amount = value.replace(/^(?:NT\$|新台幣|\$)\s*/i, '')
      .replace(/(?<![\d,])([1-9]\d?),(\d{3})(?![\d,])/g, '$1$2');
    const range = /^([1-9]\d{0,4})元?[-~–—至到]([1-9]\d{0,4})元?$/.exec(amount);
    if (range) {
      const min = Number(range[1]), max = Number(range[2]);
      if (min <= max) return { min, max, label: min + '～' + max + ' 元' };
      return null;
    }
    const single = /^(未滿|超過|至少|最多|不超過)?([1-9]\d{0,4})元?(以內|以下|以上)?$/.exec(amount);
    if (!single || (single[1] && single[3])) return null;
    const n = Number(single[2]);
    const op = single[1] || single[3];
    if (op === '至少' || op === '以上' || op === '超過') {
      const min = op === '超過' ? n + 1 : n;
      return { min, max: Infinity, label: min + ' 元以上' };
    }
    const max = op === '未滿' ? n - 1 : n;
    return max > 0 ? { min: 0, max, label: max + ' 元以內' } : null;
  }
  const rules = {
    flavor: [value => category(value || '不限', {
      清爽:['清淡','清香','清爽口味','清淡口味','清淡一點','淡'],
      濃郁:['濃厚','重口味','濃郁口味','濃'], 鹹香:['重鹹','偏鹹','鹹','鹹味'],
      香辣:['辣','辣味','辛辣','想吃辣','辣的','微辣','小辣','中辣','大辣'],
      麻辣:['麻辣味'], 酸辣:[], 酸甜:['甜酸'], 酸味:['酸','偏酸'],
      甜味:['甜','甜點','甜食','甜的','偏甜','甜品'], 鮮味:['鮮','鮮甜','鮮美'],
      蒜香:['蒜味'], 椒麻:['麻香'], 煙燻:['炭香','炭烤']
    }), '請填口味，例如清淡、鹹香或酸辣。想吃的餐點請填在料理種類。'],
    cuisine: [value => !value || value === '不限' ? '不限' : Nearby.foods.has(value) && value,
      '請選擇常見料理，例如滷肉飯、拉麵、火鍋或日式，也可以留空。'],
    budget: [parseBudget, '請填 1～99,999 元的整數、由小到大的區間（如 150～350）或不限。']
  };
  const choices = {
    flavor:['不限',...Object.keys(Nearby.tastes)],
    cuisine:['不限','拉麵','火鍋','日式','台式','牛肉麵','壽司','義大利麵','小籠包','滷肉飯','泰式','甜點','早餐'],
  };
  function refreshOptions(key) {
    const input = form.elements[key];
    const normalized = rules[key][0](input.value.trim());
    const values = (normalized || '').split('、');
    for (const button of $$('#'+key+'Options button')) {
      button.setAttribute('aria-pressed', String(values.includes(button.textContent)));
    }
  }
  for (const [key, items] of Object.entries(choices)) {
    const input = form.elements[key];
    for (const item of items) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = item;
      button.addEventListener('click', () => {
        if (input.readOnly) return;
        input.value = item;
        input.dispatchEvent(new Event('input',{bubbles:true}));
      });
      $('#'+key+'Options').append(button);
    }
    refreshOptions(key);
  }

  const locModeButtons = $$('#locModeOptions button');
  const manualAddressWrap = $('#manualAddressWrap');
  const manualAddressInput = $('#manualAddress');
  function setLocMode(mode) {
    state.locMode = mode;
    locModeButtons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.locMode === mode)));
    manualAddressWrap.hidden = mode !== 'manual';
    if (mode !== 'manual') {
      manualAddressInput.removeAttribute('aria-invalid');
      $('#manualAddressError').textContent = '';
    }
    sourceNote(''); clearLivePin();
    if (state.ranked.length) {
      state.ranked = [];
      state.cursor = -1;
      state.currentId = null;
      renderStores();
    }
    showEmpty('定位方式已切換', '按「推薦今天吃什麼」以新的定位方式重新搜尋。');
  }
  $('#locModeOptions').addEventListener('click', (event) => {
    const btn = event.target.closest('[data-loc-mode]');
    if (!btn || $('#recommendBtn').disabled) return;
    setLocMode(btn.dataset.locMode);
    if (btn.dataset.locMode === 'manual') manualAddressInput.focus();
  });

  function readPreferences() {
    const prefs = {};
    let firstError;
    for (const [key, [parse, hint]] of Object.entries(rules)) {
      const input = form.elements[key];
      const value = input.value.normalize('NFKC').trim().replace(/ *([元~–—至到:-]) */g, '$1');
      prefs[key] = value.length <= 32 && parse(value);
      input.setAttribute('aria-invalid', String(!prefs[key]));
      $('#' + key + 'Error').textContent = prefs[key] ? '' : hint;
      if (!prefs[key] && !firstError) firstError = input;
    }
    prefs.locMode = state.locMode;
    prefs.manualAddress = state.locMode === 'manual' ? manualAddressInput.value.trim() : '';
    if (state.locMode === 'manual') {
      const ok = prefs.manualAddress.length >= 2 && prefs.manualAddress.length <= 80;
      manualAddressInput.setAttribute('aria-invalid', String(!ok));
      $('#manualAddressError').textContent = ok ? '' : '請輸入要搜尋的地址、地標或捷運站名稱。';
      if (!ok && !firstError) firstError = manualAddressInput;
    }
    prefs.allowReference = $('#allowReference').checked;
    if (firstError) { firstError.focus(); return null; }
    return prefs;
  }
  function rankStores(checkTaste = true, prefs = state.prefs) {
    return stores.filter(s=>!state.userPos || distTo(s)<=radiusKm)
      .flatMap(store=>(menus.get(store.id) || [store]).filter(dish=>
        Nearby.eligible(dish,prefs) && Nearby.accepts(dish,prefs,checkTaste)))
      .sort((a,b) => state.userPos ? distTo(a) - distTo(b) : (b.rating || 0) - (a.rating || 0));
  }
  function displayedStore(id) {
    const selected = state.ranked[state.cursor];
    if (selected && !selected.live && selected.id === id) return selected;
    return state.ranked.find(s=>!s.live && s.id === id) || storeById[id];
  }
  // Round-robin by dish, retaining distance order within each dish.
  function orderMeals(items) {
    const groups = new Map();
    for (const item of items) {
      if (!groups.has(item.dish)) groups.set(item.dish, []);
      groups.get(item.dish).push(item);
    }
    const result = [];
    while (groups.size && result.length < 30) {
      for (const [dish, group] of groups) {
        const previous = result[result.length - 1];
        const index = group.findIndex(s=>s.id !== previous?.id);
        result.push(group.splice(Math.max(index,0),1)[0]);
        if (!group.length) groups.delete(dish);
        if (result.length === 30) break;
      }
    }
    return result;
  }
  function nextRecommendation() {
    if (!state.ranked.length) return;
    if (state.ranked.length === 1 && state.cursor === 0) {
      toast('目前只有這一筆推薦，可調整條件再搜尋。');
      return;
    }
    renderResult((state.cursor + 1) % state.ranked.length);
  }
  function reasonFor(s) {
    const p = state.prefs;
    const location = state.userPos
      ? (state.userPos.address ? `${state.userPos.address} 距離${distText(s)}` : `直線距離${distText(s)}`)
      : '未取得定位，顯示北北基全區結果';
    const note = (s.menuSource ? '價格依公開食記或菜單整理，請以門市現場為準。' : menus.has(s.id) ? '金額依一般門市菜單，請確認分店售價。' : '') + (s.tasteMissing ? '未標示所選口味，請先確認。' : '');
    return `${location}。搜尋條件為 ${p.flavor}口味${p.cuisine === '不限' ? '' : '、'+p.cuisine}，預算${p.budget.label}。${note}`;
  }

  const resultEmpty = $('#resultEmpty'), resultLoading = $('#resultLoading'), resultContent = $('#resultContent');
  let livePin;
  function clearLivePin() {
    if (livePin) livePin.remove();
    livePin = null;
  }
  function sourceNote(message) {
    $('#sourceNote').hidden = !message;
    $('#sourceNote').textContent = message;
  }
  function renderResult(idx) {
    const s = state.ranked[idx];
    if (!s) return;
    clearLivePin();
    const previous = state.ranked[state.cursor];
    state.cursor = idx;
    state.currentId = s.id;
    if (menus.has(s.id) || menus.has(previous?.id)) renderStores();
    resultEmpty.hidden = true; resultLoading.hidden = true; resultContent.hidden = false;
    const live = Boolean(s.live);
    $('#resultCard').classList.toggle('is-live', live);
    $('#resultDetail').hidden = live;
    $('#resultImage').src = s.image || s.reference?.image || 'assets/images/hero-food.jpg';
    $('#resultImage').alt = (live && !s.reference ? '餐桌' : s.dish) + '示意圖';
    $('#googlePlace').hidden = $('#osmCredit').hidden = !live;
    $('#resultMap').hidden = live && !map;
    $('#resultName').textContent = s.name;
    $('#resultRating').previousElementSibling.textContent = live || s.rating ? '網路評價' : '店家特色';
    $('#resultAddress').textContent = s.address;
    $('#resultHours').textContent = s.hours;
    const p = state.prefs;
    if (live) {
      $('#googlePlace').href = 'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(s.name + ' ' + (s.address.startsWith('地址未提供') ? s.lat + ',' + s.lng : s.address));
      $('#osmPlace').href = 'https://www.openstreetmap.org/' + s.id;
      $('#resultBadge').textContent = s.tier ? '附近備選 · 待確認' : 'OpenStreetMap · 附近店家';
      $('#resultDish').textContent = '料理類型 · ' + s.dish;
      const ref = s.reference;
      $('#resultPrice').textContent = ref
        ? '同類參考 $' + ref.lo + (ref.lo === ref.hi ? '' : '～' + ref.hi)
        : '請查店家菜單';
      const basis = ref ? '參考價來自本站同類餐點，實際售價請洽店家。' : '目前沒有同類餐點可供比價。';
      const check = s.unknown.filter(k=>k !== '價格');

      $('#resultReason').textContent = (check.length ? check.join('、')+'待確認。' : '') + basis;
      $('#resultRating').textContent = '請至 Google 地圖查看';
    } else {
      const pricedDish = s.priceLabel.split(' / ')[1];
      $('#resultDish').textContent = '推薦餐點 · ' +
        (pricedDish && s.dish.split(' / ').includes(pricedDish) ? pricedDish : s.dish);
      const total = Nearby.listedTotal(s);
      $('#resultPrice').textContent = total > s.price ? '含服務費約 $' + total : s.priceLabel;
      $('#resultReason').textContent = reasonFor(s);
      $('#resultRating').textContent = s.rating ? 'Google ' + s.rating.toFixed(1) : s.badge;
      $('#resultBadge').textContent = s.tasteMissing ? '精選備選 · 口味待確認' : '北北基精選';
    }
    const tags = live ? [p.flavor, '預算 ' + p.budget.label].filter(v=>v !== '不限') : [s.city,s.district,...s.flavor,$('#resultPrice').textContent].filter(v=>v !== '不限');
    $('#resultTags').replaceChildren(...tags.map(value => {
      const tag = document.createElement('span');
      tag.className = 'tag'; tag.textContent = value; return tag;
    }));
    const distanceRow = $('#resultDistanceRow');
    distanceRow.hidden = !state.userPos;
    if (state.userPos) $('#resultDistance').textContent = searchDistText(s);
    // 依序取目前這家之後的店家，讓「也可以試試」和再按一次會看到的選擇一致。
    const total = state.ranked.length;
    const alts = [];
    for (let step = 1; step < total && alts.length < 2; step++) {
      alts.push((idx + step) % total);
    }
    const alternatives = $('#resultAlts');
    alternatives.replaceChildren();
    if (alts.length) {
      const label = document.createElement('span');
      label.textContent = '也可以試試';
      const list = document.createElement('div');
      list.className = 'alt-list';
      for (const index of alts) {
        const item = state.ranked[index];
        const button = document.createElement('button');
        button.className = 'alt-chip'; button.type = 'button';
        button.dataset.alt = String(index);
        button.textContent = item.name + ' · ' + item.dish;
        list.append(button);
      }
      alternatives.append(label, list);
    }
    $('#resultSwap').hidden = false;
    if (total > 1) {
      $('#resultSwapText').textContent = `第 ${idx+1} / ${total} 筆 · 再按「推薦今天吃什麼」就換下一筆。`;
      $('#resultSwapBtn').hidden = false;
    } else {
      $('#resultSwapText').textContent = '目前只有這一筆推薦，可調整條件再搜尋。';
      $('#resultSwapBtn').hidden = true;
    }
  }

  function showEmpty(title, message) {
    resultContent.hidden = resultLoading.hidden = true;
    resultEmpty.hidden = false;
    $('#searchHelp').hidden = true;
    $('h3', resultEmpty).textContent = title;
    $('p', resultEmpty).textContent = message;
  }
  form.addEventListener('input', ({target}) => {
    sourceNote(''); clearLivePin();
    if (state.ranked.length) {
      state.ranked = [];
      state.cursor = -1;
      state.currentId = null;
      renderStores();
    }
    if (target.id === 'allowReference') {
      showEmpty('搜尋設定已更新', '按「推薦今天吃什麼」套用新設定。');
      return;
    }
    if (choices[target.name]) refreshOptions(target.name);
    target.removeAttribute('aria-invalid');
    $('#' + target.name + 'Error').textContent = '';
    showEmpty('你的推薦會在這裡', '填好偏好後，按「推薦今天吃什麼」搜尋附近店家。');
  });
  $('#retrySearch').addEventListener('click',()=>form.requestSubmit());
  $('#broadenSearch').addEventListener('click',()=>{
    for (const key of ['flavor','cuisine']) {
      form.elements[key].value = '不限';
      form.elements[key].dispatchEvent(new Event('input',{bubbles:true}));
    }
    form.requestSubmit();
  });
  $('#refreshNearby').addEventListener('click', () => {
    state.ranked = [];
    state.cursor = -1;
    state.currentId = null;
    form.requestSubmit();
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = $('#recommendBtn');
    if (button.disabled) return;
    const prefs = readPreferences();
    if (!prefs) return;
    if (state.ranked.length && JSON.stringify(prefs) === JSON.stringify(state.prefs)) {
      nextRecommendation();
      if (window.matchMedia('(max-width: 960px)').matches) $('#resultCard').scrollIntoView({block:'start'});
      return;
    }
    state.prefs = prefs;
    button.disabled = true;
    const fields = $$('input[type=text]', form);
    $('#allowReference').disabled = true;
    locModeButtons.forEach(b => b.disabled = true);
    fields.forEach(input => input.readOnly = true);
    resultContent.hidden = resultEmpty.hidden = true;
    resultLoading.hidden = false;
    sourceNote('');
    clearLivePin();
    $('#resultLoadingText').textContent =
      prefs.locMode === 'manual' ? '正在解析輸入的地址位置…'
      : prefs.locMode === 'ip' ? '正在取得目前網路 IP 位置…'
      : '正在即時取得裝置 GPS / 網路位置…';
    let note = '', title = '', hint = '';
    let ranked = [];
    try {
      let denied = false, manualNotFound = false;
      const pos = await getPosition({
        mode: prefs.locMode,
        manualAddress: prefs.manualAddress,
        onStatus: msg => { $('#resultLoadingText').textContent = msg; }
      }).catch(error => {
        if (error.code === 1) denied = true;
        if (error.code === 'manual_not_found') manualNotFound = true;
        return null;
      });
      state.userPos = pos;
      if (pos) showUserMarker(pos, false);
      const pricedOnly = prefs.budget.label !== '不限' && !prefs.allowReference;
      const addrTask = pos ? attachAddress(pos) : Promise.resolve(null);
      const [remote] = await Promise.all([
        pos && !pricedOnly ? Nearby.search(pos, prefs,
          s => distanceKm(pos.lat,pos.lng,s.lat,s.lng),
          km => { $('#resultLoadingText').textContent = '正在搜尋附近 ' + km + ' 公里的餐廳…'; }) : Promise.resolve(null),
        addrTask
      ]);
      if (pos) showUserMarker(pos, false);
      const local = manualNotFound ? [] : rankStores();
      const nearby = remote ? remote.results.filter(item =>
        !stores.some(store=>{
          const a = store.name.replace(/\s/g,'');
          const b = (item.baseName || item.name).replace(/\s/g,'');
          return (a === b || (b.length >= 2 && a.startsWith(b))) &&
            distanceKm(store.lat,store.lng,item.lat,item.lng) < 0.1;
        })) : [];
      const exact = [...local,...nearby.filter(s=>!s.tier)];
      const cost = s => (pos ? distTo(s) : 0) + (s.live ? 1.2 + s.penalty * 0.6 : 0);
      if (exact.length) {
        ranked = exact;
      } else if (!manualNotFound) {
        // Keep cuisine, known prices and distance in force.
        const alternatives = rankStores(false).map(s=>({...s,tier:1,tasteMissing:true}));
        const pool = [...alternatives,...nearby];
        const best = pool.reduce((n,s)=>Math.min(n,s.tier),Infinity);
        ranked = pool.filter(s=>s.tier === best);
      }
      ranked = orderMeals(ranked.sort((a,b)=>cost(a)-cost(b)));
      if (manualNotFound) {
        note = '找不到輸入的地址或地標。';
        title = '無法解析這個地址';
        hint = '請確認輸入內容，或加上縣市與行政區（例如「新北市板橋車站」）再搜尋。';
      } else if (!pos) {
        note = (denied ? '定位權限遭拒' : '未取得定位') + '，只查北北基精選。';
        title = '精選店家沒有相符結果';
        hint = '請允許瀏覽器使用位置、改用「網路 IP 定位」或「手動輸入地址」再搜尋。';
      } else if (pricedOnly) {
        note = '只查 5 公里內有收錄價格的北北基精選店家。';
        title = '沒有符合預算與用餐條件的精選餐點';
        hint = '已保留「' + prefs.budget.label + '」。沒有符合的收錄價格。若想查看未標價的地圖店家，可清空預算再搜尋。';
        if (!ranked.length) {
          const prices = rankStores(true, {...prefs, budget:{label:'不限'}}).map(Nearby.listedTotal);
          if (prices.length && Math.min(...prices) > prefs.budget.max) {
            hint = '已保留「' + prefs.budget.label + '」。5 公里內符合其他條件的精選餐點，收錄價格最低為 ' + Math.min(...prices) + ' 元。';
          }
        }
      } else if (remote.failed) {
        note = '即時查詢未完成，已比對可用資料及附近精選。';
        title = '未能完成附近搜尋';
        hint = '請檢查網路，稍後再試。若服務忙碌，請等 30 秒再搜尋。';
      } else if (!remote.found) {
        note = 'OpenStreetMap 未回傳附近餐廳，已比對附近精選。';
        title = '附近 5 公里缺少餐廳資料';
        hint = '請確認定位是否正確，或切換定位方式再重新搜尋。';
      } else {
        title = '附近 5 公里沒有符合這組條件的店家';
        hint = '可調整料理或預算後再搜尋。';
      }
      if (ranked.length) {
        const first = ranked[0];
        const locPrefix = pos ? `定位來源：${formatPosLabel(pos)} · ` : '';
        note += first.tier
          ? locPrefix + '以下 ' + ranked.length + ' 筆備選的口味待確認。'
          : locPrefix + (pos ? '附近 ' : '') + ranked.length + ' 筆推薦 · 優先顯示有餐點價格的店家';
      } else if (pos) {
        note = `定位來源：${formatPosLabel(pos)}。` + note;
      }
    } catch (error) {
      console.error('推薦搜尋失敗', error);
      title = '推薦搜尋發生錯誤';
      hint = '請重新整理頁面再試。';
    } finally {
      button.disabled = false;
      $('#allowReference').disabled = false;
      locModeButtons.forEach(b => b.disabled = false);
      fields.forEach(input => input.readOnly = false);
    }
    state.ranked = ranked;
    state.cursor = -1;
    state.currentId = null;
    sourceNote(note);
    renderStores();
    if (ranked.length) nextRecommendation();
    else {
      showEmpty(title,hint);
      $('#searchHelp').hidden = false;
      $('#broadenSearch').hidden = prefs.flavor === '不限' && prefs.cuisine === '不限';
    }
    if ($('#resultCard').getBoundingClientRect().top < 70 || window.matchMedia('(max-width: 960px)').matches) {
      $('#resultCard').scrollIntoView({block: 'start'});
    }
  });
  $('#resultAlts').addEventListener('click', (event) => {
    const chip = event.target.closest('[data-alt]');
    if (chip) renderResult(Number(chip.dataset.alt));
  });
  $('#resultSwapBtn').addEventListener('click', nextRecommendation);
  $('#resultDetail').addEventListener('click', () => { if (state.currentId) openDetail(state.currentId); });
  $('#resultMap').addEventListener('click', () => {
    if (!state.currentId) return;
    $('#map').scrollIntoView({ behavior: 'smooth' });
    const item = state.ranked[state.cursor];
    if (item?.live && map) {
      clearLivePin();
      const label = document.createElement('strong');
      label.textContent = item.name + ' · ' + distText(item);
      map.invalidateSize();
      map.setView([item.lat,item.lng],16);
      livePin = L.circleMarker([item.lat,item.lng], {radius:10,color:'#B04726',fillOpacity:0.9})
        .addTo(map).bindPopup(label).openPopup();
    } else focusStore(state.currentId);
  });

  /* ---------- 店家列表 ---------- */
  const storeGrid = $('#storeGrid'), storeEmpty = $('#storeEmpty');
  function filteredStores() {
    const q = state.query.trim().toLowerCase();
    let list = stores.map(s=>displayedStore(s.id)).filter(s => {
      const cityOk = state.city === '全部' || (state.city === '收藏' ? favorites.has(s.id) : s.city === state.city);
      const qOk = !q || [s.name, s.dish, s.desc, s.address, s.district].join(' ').toLowerCase().includes(q);
      return cityOk && qOk;
    });
    if (state.sort === 'rating') list = list.slice().sort((a, b) => (b.rating || 0) - (a.rating || 0));
    if (state.sort === 'priceLow') list = list.slice().sort((a, b) => a.price - b.price);
    if (state.sort === 'priceHigh') list = list.slice().sort((a, b) => b.price - a.price);
    if (state.sort === 'distance') {
      if (!state.userPos) {
        state.sort = 'default';
        $('#storeSort').value = 'default';
        toast('請先按推薦取得位置，才能用距離排序');
      } else list = list.slice().sort((a, b) => distTo(a) - distTo(b));
    }
    return list;
  }
  function cardHTML(s, index) {
    const fav = favorites.has(s.id);
    return `<article class="store-card">
      <div class="store-card__media">
        <img src="${s.image}" alt="${s.dish}" loading="lazy">
        <span class="store-card__city">${s.city} · ${s.district}</span>
        <button class="fav-btn${fav ? ' is-fav' : ''}" type="button" data-fav="${s.id}" aria-label="${fav ? '取消收藏' : '收藏'}${s.name}" aria-pressed="${fav}">
          <svg viewBox="0 0 24 24" fill="${fav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20s-7-4.6-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.4 12 20 12 20Z" stroke-linejoin="round"/></svg>
        </button>
      </div>
      <div class="store-card__body">
        <span class="store-card__dish">${s.dish}</span>
        <h3>${s.name}</h3>
        <p class="store-card__desc">${s.desc}</p>
        <div class="store-card__info">
          <span class="store-card__price">${s.priceLabel}</span>
          <span class="store-card__rating">${s.rating ? '★ ' + s.rating.toFixed(1) : s.badge}</span>
          ${state.userPos ? `<span class="store-card__dist">距離 ${distText(s)}</span>` : ''}
        </div>
        <p class="store-card__addr">${s.address}</p>
        <div class="store-card__actions">
          <button class="btn btn--primary" type="button" data-detail="${s.id}">看店家資訊</button>
          <button class="btn btn--outline" type="button" data-map="${s.id}">看地圖</button>
        </div>
      </div>
    </article>`;
  }
  function renderStores() {
    const list = filteredStores();
    storeGrid.innerHTML = list.map(cardHTML).join('');
    storeEmpty.hidden = list.length > 0;
    renderMapList(list);
    syncMarkers(list);
  }
  $('#cityTabs').addEventListener('click', (event) => {
    const tab = event.target.closest('.filter-tab');
    if (!tab) return;
    state.city = tab.dataset.filter;
    $$('.filter-tab').forEach(btn => {
      const active = btn === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    renderStores();
  });
  $('#storeSearch').addEventListener('input', (event) => { state.query = event.target.value; renderStores(); });
  $('#storeSort').addEventListener('change', async (event) => {
    state.sort = event.target.value;
    if (state.sort === 'distance' && !state.userPos) {
      toast('正在取得目前位置…');
      const mode = state.locMode === 'manual' && !manualAddressInput.value.trim() ? 'auto' : state.locMode;
      const pos = await getPosition({ mode, manualAddress: manualAddressInput.value.trim() }).catch(() => null);
      if (pos) {
        await attachAddress(pos);
        state.userPos = pos;
        showUserMarker(pos, false);
        toast(`已取得位置（${formatPosLabel(pos)}）`);
      }
    }
    renderStores();
  });
  storeGrid.addEventListener('click', (event) => {
    const fav = event.target.closest('[data-fav]');
    if (fav) {
      const id = fav.dataset.fav;
      if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
      saveStore('mishi_favs', Array.from(favorites));
      toast(favorites.has(id) ? '已加入收藏' : '已取消收藏');
      renderStores();
      return;
    }
    const detail = event.target.closest('[data-detail]');
    if (detail) { openDetail(detail.dataset.detail); return; }
    const mapBtn = event.target.closest('[data-map]');
    if (mapBtn) {
      $('#map').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => focusStore(mapBtn.dataset.map), 350);
    }
  });

  /* ---------- 地圖 ---------- */
  let map = null;
  let userMarker = null;
  const markers = new Map();
  const mapList = $('#mapList');
  function showUserMarker(pos, fly = false) {
    if (!map || !pos) return;
    if (userMarker) userMarker.remove();
    const popupEl = document.createElement('div');
    const titleEl = document.createElement('strong');
    titleEl.textContent = `你的位置（${formatPosLabel(pos)}）`;
    popupEl.append(titleEl);
    if (pos.address) {
      popupEl.append(document.createElement('br'), document.createTextNode(pos.address));
    }
    userMarker = L.circleMarker([pos.lat, pos.lng], {
      radius: 8, color: '#fff', weight: 3, fillColor: '#B04726', fillOpacity: 1
    }).addTo(map).bindPopup(popupEl);
    if (fly) {
      userMarker.openPopup();
      map.flyTo([pos.lat, pos.lng], pos.source === 'ip' ? 13 : 15);
    }
  }
  function mapsUrl(s) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.name + ' ' + s.address);
  }
  function popupHTML(s, index) {
    return `<div class="popup-name">${index + 1}. ${s.name}</div>
      <div class="popup-dish">${s.dish} · ${s.priceLabel}</div>
      <div class="popup-meta">${s.address}<br>${s.rating ? 'Google ' + s.rating.toFixed(1) + ' · ' : ''}${s.badge}${state.userPos ? '<br>距離你 ' + distText(s) : ''}</div>
      <a class="popup-link" href="${mapsUrl(s)}" target="_blank" rel="noopener">開啟 Google 地圖 ↗</a>`;
  }
  function renderMapList(list) {
    if (!list.length) { mapList.innerHTML = '<p class="map-list__empty">沒有符合的店家。</p>'; return; }
    mapList.innerHTML = list.map((s, i) => `<button class="map-list__item${state.activeId === s.id ? ' is-active' : ''}" type="button" data-focus="${s.id}">
      <span class="map-list__num">${i + 1}</span>
      <span class="map-list__info"><strong>${s.name}</strong><span>${s.city} · ${s.dish} · ${s.priceLabel}${state.userPos ? ' · ' + distText(s) : ''}</span></span>
    </button>`).join('');
  }
  function initMap() {
    if (typeof L === 'undefined') {
      $('#leafletMap').hidden = true;
      $('#mapFallback').hidden = false;
      return;
    }
    map = L.map('leafletMap', { zoomControl: false }).setView([25.02, 121.53], 11);
    // OSM 官方圖磚伺服器對一般網站會回 "Access blocked"，CARTO 免費圖磚
    // 現在也需要 API Key，因此改用 Esri 公開圖磚（含中文地名，無需金鑰）。
    const tiles = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      attribution: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a> &mdash; Sources: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), TomTom'
    }).addTo(map);
    let tileErrors = 0;
    tiles.on('tileerror', () => {
      tileErrors += 1;
      if (tileErrors === 3) {
        const note = document.createElement('p');
        note.className = 'map-fallback';
        note.style.cssText = 'position:absolute;left:16px;top:16px;z-index:500;margin:0;padding:8px 12px;border-radius:8px;background:#fff;color:#61564E;font-size:12px;box-shadow:0 4px 16px rgba(0,0,0,.15)';
        note.textContent = '地圖圖磚載入失敗，請檢查網路連線。';
        $('#leafletMap').parentElement.appendChild(note);
      }
    });
    map.attributionControl.addAttribution('<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap 貢獻者</a>');
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    stores.forEach((s, i) => {
      const icon = L.divIcon({
        className: '', html: `<div class="marker-pin" data-pin="${s.id}"><span>${i + 1}</span></div>`,
        iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26]
      });
      const marker = L.marker([s.lat, s.lng], { icon, title: s.name })
        .bindPopup(popupHTML(s, i))
        .on('click', () => setActive(s.id, false));
      markers.set(s.id, marker);
    });
    syncMarkers(filteredStores());
    fitAll();
  }
  function syncMarkers(list) {
    if (!map) return;
    const ids = new Set(list.map(s => s.id));
    stores.forEach(s => {
      const marker = markers.get(s.id);
      if (!marker) return;
      if (ids.has(s.id)) {
        if (!map.hasLayer(marker)) marker.addTo(map);
        marker.setPopupContent(popupHTML(displayedStore(s.id), stores.indexOf(s)));
      }
      else if (map.hasLayer(marker)) map.removeLayer(marker);
    });
  }
  function fitAll() {
    clearLivePin();
    if (!map) return;
    map.fitBounds(stores.map(s => [s.lat, s.lng]), { padding: [40, 40] });
  }
  function setActive(id, openPopup) {
    state.activeId = id;
    const s = displayedStore(id);
    $$('.map-list__item').forEach(el => el.classList.toggle('is-active', el.dataset.focus === id));
    $$('.marker-pin').forEach(el => el.classList.toggle('is-active', el.dataset.pin === id));
    if (map && s) {
      const marker = markers.get(id);
      if (marker && !map.hasLayer(marker)) marker.addTo(map);
      map.flyTo([s.lat, s.lng], 16, { duration: .8 });
      if (openPopup !== false && marker) marker.openPopup();
    }
  }
  function focusStore(id) {
    if (!storeById[id]) return;
    if (state.city !== '全部' && state.city !== storeById[id].city && state.city !== '收藏') {
      state.city = '全部';
      $$('.filter-tab').forEach(btn => {
        const active = btn.dataset.filter === '全部';
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      renderStores();
    }
    setActive(id, true);
  }
  mapList.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-focus]');
    if (btn) setActive(btn.dataset.focus, true);
  });
  $('#resetMapBtn').addEventListener('click', () => {
    state.city = '全部'; state.query = ''; state.sort = 'default';
    $('#storeSearch').value = ''; $('#storeSort').value = 'default';
    $$('.filter-tab').forEach(btn => {
      const active = btn.dataset.filter === '全部';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    renderStores(); fitAll();
  });
  $('#locateBtn').addEventListener('click', async () => {
    const btn = $('#locateBtn');
    if (btn.disabled) return;
    btn.disabled = true;
    const origText = btn.textContent;
    btn.textContent = '定位中…';
    try {
      const mode = state.locMode === 'manual' && !manualAddressInput.value.trim() ? 'auto' : state.locMode;
      const pos = await getPosition({ mode, manualAddress: manualAddressInput.value.trim() });
      await attachAddress(pos);
      state.userPos = pos;
      showUserMarker(pos, true);
      renderStores();
      toast(`已定位到：${pos.address || formatPosLabel(pos)}`);
    } catch {
      toast('無法取得位置，請檢查權限、網路或切換定位方式');
    } finally {
      btn.disabled = false;
      btn.textContent = origText;
    }
  });

  /* ---------- 店家詳情 ---------- */
  const overlay = $('#overlay') || $('#detailOverlay');
  const detailModal = $('#detailModal');
  let hideDetailTimer;
  function openDetail(id) {
    clearTimeout(hideDetailTimer);
    const s = displayedStore(id);
    if (!s) return;
    const fav = favorites.has(id);
    $('#detailTitle').textContent = s.name;
    $('#detailBody').innerHTML = `
      <img src="${s.image}" alt="${s.dish}">
      <p class="detail-dish">餐點：${s.dish} · ${s.priceLabel}</p>
      <p>${s.desc}</p>
      <dl class="detail-meta">
        <dt>城市</dt><dd>${s.city} · ${s.district}</dd>
        <dt>地址</dt><dd>${s.address}</dd>
        <dt>營業時間</dt><dd>${s.hours}</dd>
        <dt>${s.rating ? '評價' : '店家特色'}</dt><dd>${s.rating ? 'Google ' + s.rating.toFixed(1) : s.badge}</dd>
        ${state.userPos ? `<dt>距離</dt><dd>${distText(s)}</dd>` : ''}
      </dl>
      <div class="detail-actions">
        <button class="btn btn--primary" type="button" data-detail-map="${id}">在地圖上查看</button>
        <a class="btn btn--outline" href="${mapsUrl(s)}" target="_blank" rel="noopener">開啟 Google 地圖</a>
        <button class="btn btn--outline" type="button" data-detail-fav="${id}">${fav ? '取消收藏' : '收藏這家'}</button>
      </div>`;
    if (s.menuSource) {
      const source = document.createElement('a');
      source.href = s.menuSource;
      source.className = 'popup-link';
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      source.textContent = '查看餐點價格來源 ↗';
      $('#detailBody .detail-dish').after(source);
    }
    detailModal.hidden = false; overlay.hidden = false;
    requestAnimationFrame(() => { detailModal.classList.add('is-open'); overlay.classList.add('is-open'); });
    document.body.classList.add('is-locked');
    $('#closeDetail').focus();
  }
  function closeDetail() {
    detailModal.classList.remove('is-open'); overlay.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    hideDetailTimer = setTimeout(() => { detailModal.hidden = true; overlay.hidden = true; }, 340);
  }
  $('#closeDetail').addEventListener('click', closeDetail);
  overlay.addEventListener('click', closeDetail);
  detailModal.addEventListener('click', (event) => {
    const favBtn = event.target.closest('[data-detail-fav]');
    if (favBtn) {
      const id = favBtn.dataset.detailFav;
      if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
      saveStore('mishi_favs', Array.from(favorites));
      toast(favorites.has(id) ? '已加入收藏' : '已取消收藏');
      openDetail(id);
      renderStores();
      return;
    }
    const mapBtn = event.target.closest('[data-detail-map]');
    if (mapBtn) {
      closeDetail();
      $('#map').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => focusStore(mapBtn.dataset.detailMap), 350);
    }
  });

  /* ---------- 頁首與選單 ---------- */
  const header = $('#siteHeader'), menuToggle = $('#menuToggle'), nav = $('#mainNav');
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 30);
    let current = '';
    $$('main section[id]').forEach(sec => {
      if (sec.getBoundingClientRect().top <= 120) current = sec.id;
    });
    $$('.nav a').forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === '#' + current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  menuToggle.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
  });
  nav.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '開啟選單');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (detailModal.classList.contains('is-open')) closeDetail();
    else if (nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- 初始 ---------- */
  renderStores();
  initMap();
  onScroll();
})();

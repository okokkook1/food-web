// OpenStreetMap nearby search. Only rounded coordinates and fixed filters leave the page.
const Nearby = (() => {
  const hotPot = /火鍋|涮|鍋物|小火鍋|麻辣鍋|石頭鍋|錢都|石二鍋|臭臭鍋|小鍋|肉鍋|海鮮鍋|豆腐鍋|鴛鴦鍋|湯鍋|個人鍋|hot[ _-]?pot|shabu/i;
  const thai = /泰式|泰國|泰北料理|中泰料理|泰菜|泰料理|皇泰泰|瓦城|大心新泰|泰過熱|泰廚世家|初泰|泰東泱|泰特色料理|打[拋抛]|冬[蔭陰]功|泰緬|雲泰|thai|bheart noodles|(?:^|\s)大心(?:\s|$)/i;
  const taiwanese = /[臺台]式|[臺台]菜|[臺台]灣料理|小吃|[滷魯焢爌]肉飯|肉燥飯|雞肉飯|肉羹|刈包|割包|蚵仔煎|蚵仔麵線|排骨飯|筒仔米糕|鹽酥雞|鹹酥雞|taiwanese/i;
  const pasta = /義大利麵|意大利麵|義式麵|手工寬麵|青醬麵|白醬麵|紅醬麵|pasta|spaghetti|linguine|fettuccine/i;
  const sweets = /甜點|甜品|甜食|冰品|冰淇淋|剉冰|刨冰|豆花|芋圓|芋泥球|蛋黃酥|鳳梨酥|蛋糕|泡泡冰|芒果冰|雪花冰|布丁|甜湯|dessert|ice_cream|gelato|\bcake\b/i;
  const japanese = /日式|日本料理|日本拉麵|拉麵|壽司|丼飯|豬排定食|烏龍麵|居酒屋|japanese|ramen|sushi|tonkatsu|izakaya|udon/i;
  const soupBun = /小籠包|小籠湯包|小籠鮮肉包|鼎泰豐|xiaolongbao|xiao_long_bao/i;
  const foods = new Map([
    ['拉麵|日式拉麵', /拉麵|ramen/i], ['麻辣火鍋|麻辣鍋', /麻辣.*鍋|麻辣燙|spicy_hot_pot/i],
    ['火鍋|涮涮鍋|小火鍋|個人鍋|鍋物', hotPot],
    ['牛肉麵', /牛肉麵|beef_noodle/i], ['麵食|麵', /麵|noodle|ramen/i],
    ['日式料理|日本料理|日式', japanese],
    ['壽司', /壽司|sushi/i], ['韓式|韓式料理', /韓式|韓國|korean/i],
    ['泰式|泰式料理|泰國菜|泰國料理|泰菜|泰國', thai], ['義大利麵|意大利麵', pasta], ['義式|義式料理', /義大利|義式|pasta|italian/i],
    ['披薩|比薩', /披薩|比薩|pizza/i], ['漢堡', /漢堡|burger/i],
    ['咖啡|咖啡廳', /咖啡|coffee|cafe/i], ['咖哩', /咖哩|curry/i],
    ['牛排', /牛排|steak/i], ['燒烤|燒肉', /燒肉|燒烤|烤肉|barbecue|bbq/i],
    ['海鮮', /海鮮|海產|seafood/i], ['小籠包|小籠湯包', soupBun],
    ['便當', /便當|飯包|bento/i], ['早午餐', /早午餐|brunch/i],
    ['台式|臺式|台菜|臺菜|台灣小吃|小吃', taiwanese],
    ['滷肉飯|魯肉飯', /滷肉飯|魯肉飯|肉燥飯/], ['雞肉飯', /雞肉飯|chicken_rice/i],
    ['早餐', /早餐|蛋餅|燒餅|豆漿|breakfast/i], ['甜點|甜品|甜食', sweets], ['冰品', /冰品|冰淇淋|雪花冰|剉冰|ice_cream|gelato/i],
    ['港式|飲茶', /港式|飲茶|叉燒包|dim_sum|cantonese/i], ['臭豆腐', /臭豆腐/],
    ['豬排', /豬排|tonkatsu/i], ['蔬食|素食', /蔬食|素食|vegetarian|vegan/i]
  ].flatMap(([names, pattern]) => names.split('|').map(name => [name, pattern])));

  // 每個料理分類的示意圖與常見參考價區間（僅作參考，實際售價以店家為準）
  const profiles = [
    ['拉麵', /拉麵|ramen/i, 'ramen', '濃郁', 180, 350],
    ['牛肉麵', /牛肉麵|beef_noodle/i, 'beefnoodle', '鹹香', 150, 320],
    ['麻辣鍋', /麻辣.*鍋|麻辣燙|spicy_hot_pot/i, 'hotpot2', '麻辣 香辣 濃郁', 250, 700],
    ['火鍋', hotPot, 'hotpot', '', 200, 550],
    ['壽司', /壽司|sushi/i, 'sushi', '清爽 鮮味', 160, 500],
    ['小籠包', soupBun, 'xiaolongbao', '鮮味', 120, 380],
    ['豬排', /豬排|tonkatsu/i, 'tonkatsu', '鹹香', 200, 420],
    ['滷肉飯', /[滷魯爌焢]肉飯|肉燥飯/, 'lurou', '鹹香 濃郁', 45, 120],
    ['雞肉飯', /雞肉飯|chicken_rice/i, 'chickenrice', '鹹香', 50, 120],
    ['雞湯', /雞湯|燉雞/, 'chickensoup', '清爽 鮮味', 140, 260],
    ['咖哩', /咖[哩喱]|curry/i, 'curryrice', '濃郁', 140, 320],
    ['牛排', /牛排|steak/i, 'steak', '鹹香', 220, 680],
    ['義大利麵', pasta, 'pasta', '', 160, 380],
    ['泰式料理', thai, 'thai', '', 180, 450],
    ['海鮮', /海鮮|海產|seafood/i, 'seafood', '鮮味', 250, 700],
    ['臭豆腐', /臭豆腐/, 'steamedtofu', '', 65, 120],
    ['港式點心', /港式|飲茶|點心樓|dim_sum|cantonese/i, 'dimsum', '', 180, 480],
    ['自助百匯', /百匯|吃到飽|buffet/i, 'buffet', '', 600, 1400],
    ['麵線', /麵線/, 'vermicelli', '鮮味', 55, 95],
    ['麵食', /麵館|麵店|湯麵|noodle/i, 'noodlesoup', '', 70, 180],
    ['豆漿燒餅', /豆漿|燒餅/, 'shaobing', '', 45, 100],
    ['早餐', /早餐|早午餐|蛋餅|brunch|breakfast/i, 'eggpancake', '', 60, 220],
    ['冰品', /冰品|剉冰|冰店|冰淇淋|冰果|芋圓|ice_cream/i, 'shavedice', '甜味', 60, 180],
    ['甜點', sweets, 'eggyolk', '甜味', 70, 220],
    ['日式料理', japanese, 'ramen', '', 180, 480],
    ['蔬食', /素食|蔬食|vegan|vegetarian/i, '', '清爽', 100, 280],
    ['台式小吃', taiwanese, 'guabao', '', 60, 180]
  ].map(([name, pattern, img, notes, lo, hi]) => ({
    name,
    pattern,
    notes: notes ? notes.split(' ') : [],
    reference: {
      image: img ? `assets/images/dish-${img}.jpg` : 'assets/images/hero-food.jpg',
      lo,
      hi
    }
  }));

  const tastes = {
    清爽: /清淡|清爽|清燉|清湯|沙拉|輕食|salad|poke/i,
    濃郁: /濃郁|濃厚|濃湯|豚骨|奶油|重口味/,
    香辣: /香辣|麻辣|辣椒|辣味|川菜|川味|紅油|sichuan|spicy/i,
    麻辣: /麻辣|花椒|川味|sichuan/i,
    酸辣: /酸辣|冬蔭|酸菜魚|tom.yum/i,
    酸甜: /酸甜|糖醋|梅子|檸檬|百香果/,
    酸味: /酸|醋|檸檬|梅子/,
    甜味: /甜|糖水|蜂蜜|布丁|dessert/i,
    鹹香: /鹹香|鹽酥|鹹酥|鹽烤|鹹味|鹹水|滷味|紅燒|醬燒/,
    鮮味: /鮮|魚湯|蛤蜊|蝦仁|生魚片/,
    蒜香: /蒜|garlic/i,
    椒麻: /椒麻|花椒|藤椒/,
    煙燻: /煙燻|炭烤|炭燒|smoked/i
  };

  function accepts(s, p, checkTaste = true) {
    const text = s.text || '';
    const query = foods.get(p.cuisine);
    if (p.cuisine !== '不限') {
      if (!query?.test(text)) return false;
      if (query === taiwanese && /burger|breakfast|brunch|咖啡|早餐|早午餐|甜點|豆花|蛋糕|冰淇淋|cafe|dessert/i.test(text)) return false;
      if (query === pasta && /蛋糕|洋菓子|甜點|pancake|dessert/i.test(text) && !pasta.test(s.name)) return false;
    }
    if (!checkTaste || p.flavor === '不限') return true;
    return tastes[p.flavor]?.test(text) || s.notes?.includes(p.flavor);
  }

  function potReference(s) {
    const buffet = /吃到飽|自助百匯|buffet|涮乃葉|和牛涮/i.test(s.text);
    return buffet
      ? { lo: 500, hi: 1100, image: 'assets/images/dish-hotpot2.jpg' }
      : { lo: 180, hi: 480, image: 'assets/images/dish-hotpot.jpg' };
  }

  const cache = new Map();
  let cooldown = 0;

  async function fetchArea(point, km) {
    const lat = point.lat.toFixed(3), lng = point.lng.toFixed(3);
    const key = [lat, lng, km].join('/');
    const hit = cache.get(key);
    if (hit && hit.until > Date.now()) return hit.rows;
    if (Date.now() < cooldown) throw new Error('cooldown');
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 12000);
    try {
      const data = '[out:json][timeout:10];nwr(around:' + (km * 1000 + 90) + ',' + lat + ',' + lng +
        ')["amenity"~"^(restaurant|fast_food|cafe|ice_cream|food_court)$"]["name"];out center tags;';
      const response = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        body: new URLSearchParams({ data }),
        signal: abort.signal,
        credentials: 'omit',
        referrerPolicy: 'no-referrer'
      });
      if (!response.ok) throw new Error(String(response.status));
      const json = await response.json();
      if (json.remark || !Array.isArray(json.elements)) throw new Error('Incomplete data');
      const rows = json.elements.map(normalize).filter(Boolean);
      if (cache.size >= 6) cache.delete(cache.keys().next().value);
      cache.set(key, { rows, until: Date.now() + 600000 });
      return rows;
    } catch (error) {
      cooldown = Date.now() + (error.message === '429' ? 30000 : 3000);
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }

  function normalize(row) {
    const t = row?.tags, pos = row?.center || row;
    if (!t?.name || !Number.isFinite(pos.lat) || !Number.isFinite(pos.lon) ||
        !['node', 'way', 'relation'].includes(row.type) || !Number.isSafeInteger(row.id)) return null;
    const id = row.type + '/' + row.id;
    const baseName = t['name:zh-Hant'] || t['name:zh'] || t.name;
    const name = t.branch && !baseName.includes(t.branch) ? baseName + ' ' + t.branch : baseName;
    const address = t['addr:full'] || (t['addr:street'] && ['city', 'district', 'street', 'housenumber'].map(k => t['addr:' + k]).filter(Boolean).join(''));
    const types = { restaurant: '餐廳', fast_food: '速食', cafe: '咖啡店', ice_cream: '冰品', food_court: '美食街' };
    return {
      id,
      live: true,
      name,
      lat: pos.lat,
      lng: pos.lon,
      address: address || '地址未提供，請查看地圖',
      dish: types[t.amenity] || '餐飲店',
      hours: t.opening_hours || '未提供，請向店家確認',
      baseName,
      text: [baseName, t.name, t['name:en'], t.alt_name, t.brand, t['brand:en'], t.cuisine, t.amenity].filter(Boolean).join(' ')
    };
  }

  function withinBudget(s, p) {
    const { min, max, label } = p.budget;
    if (label === '不限') return true;
    if (!s.reference) return false;
    return s.reference.lo <= max && s.reference.hi >= min;
  }

  function match(s, p) {
    const query = foods.get(p.cuisine);
    const thaiQuery = query === thai && thai.test(s.text);
    const specific = ['拉麵', '壽司', '牛肉麵', '義大利麵', '小籠包', '滷肉飯', '早餐'].includes(p.cuisine)
      ? profiles.find(group => group.name === p.cuisine && query.test(s.text)) : null;
    // 複合式餐廳以使用者明確指定的甜點分類配圖、標示參考價。
    const dessert = query === sweets && sweets.test(s.text)
      ? profiles.find(group => ['冰品', '甜點'].includes(group.name) && group.pattern.test(s.text)) : null;
    const profile = dessert || specific || (thaiQuery ? profiles.find(group => group.name === '泰式料理') : hotPot.test(s.text)
      ? profiles.find(group => group.name === (/麻辣/.test(s.text) ? '麻辣鍋' : '火鍋'))
      : profiles.find(group => group.pattern.test(s.text)));
    const other = !profile && [...foods].find(([, pattern]) => pattern.test(s.text));
    const kind = profile?.name || other?.[0].split('|')[0] ||
      (/沙拉|輕食|salad|poke/i.test(s.text) ? '輕食' : null) ||
      s.dish;
    if (!kind || /美食街|food_court|已歇業|永久停業/i.test(s.text)) return null;
    const reference = hotPot.test(s.text)
      ? potReference(s)
      : kind === '泰式料理' && /船麵|麵食|打[拋抛]|大心|bheart|noodle/i.test(s.text)
        ? { lo: 150, hi: 280, image: 'assets/images/dish-thai.jpg' }
        : profile?.reference || null;
    const item = { ...s, kind, dish: kind, notes: profile?.notes || [], reference };
    if (!withinBudget(item, p) || !accepts(item, p, false)) return null;
    const tasteMissing = !accepts(item, p, true);
    const unknown = [];
    if (tasteMissing) unknown.push(p.flavor + '口味');
    if (!reference) unknown.push('價格');
    return {
      ...item,
      unknown,
      tier: tasteMissing ? 1 : 0,
      tasteMissing,
      penalty: (reference ? 0 : 1) + unknown.length
    };
  }

  async function search(pos, prefs, distance, progress) {
    let results = [], failed = false, radius = 0, found = 0;
    const unique = new Map();
    for (const km of [1, 3, 5]) {
      progress(km);
      try {
        const rows = await fetchArea(pos, km);
        found = Math.max(found, rows.length);
        for (const row of rows) {
          const d = distance(row);
          if (d > km) continue;
          const item = match(row, prefs);
          if (!item) continue;
          const key = [item.name, item.lat.toFixed(4), item.lng.toFixed(4)].join();
          unique.set(key, { ...item, d });
        }
        results = [...unique.values()].sort((a, b) => a.tier - b.tier || a.d - b.d || a.penalty - b.penalty);
        radius = km;
        if (results.filter(item => !item.tier).length >= 3) break;
      } catch {
        failed = true;
        break;
      }
    }
    return { results, failed, radius, found };
  }

  return { foods, tastes, accepts, search };
})();

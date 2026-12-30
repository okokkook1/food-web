(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function loadStore(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }
  function saveStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* 忽略 */ }
  }
  function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  // 收藏以 Map<id, storeObj> 保存，重整頁面仍可查看
  const savedFavs = loadStore('mishi_fav_places', []);
  const favorites = new Map(
    (Array.isArray(savedFavs) ? savedFavs : [])
      .filter(s => s && typeof s.id === 'string' && Number.isFinite(s.lat) && Number.isFinite(s.lng))
      .map(s => [s.id, s])
  );
  function persistFavorites() {
    saveStore('mishi_fav_places', Array.from(favorites.values()));
  }

  const state = {
    prefs: null,
    tab: '全部',
    query: '',
    sort: 'distance',
    locMode: 'auto',
    currentId: null,
    cursor: -1,
    ranked: [],
    activeId: null,
    userPos: null
  };

  /* ---------- 位置距離與地理編碼 ---------- */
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
    el.className = 'toast';
    el.textContent = message;
    toastStack.appendChild(el);
    setTimeout(() => { el.classList.add('is-out'); setTimeout(() => el.remove(), 320); }, 2400);
  }

  /* ---------- 偏好表單與定位方式 ---------- */
  const form = $('#preferenceForm');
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
      清爽: ['清淡', '清香', '清爽口味', '清淡口味', '清淡一點', '淡'],
      濃郁: ['濃厚', '重口味', '濃郁口味', '濃'],
      鹹香: ['重鹹', '偏鹹', '鹹', '鹹味'],
      香辣: ['辣', '辣味', '辛辣', '想吃辣', '辣的', '微辣', '小辣', '中辣', '大辣'],
      麻辣: ['麻辣味'],
      酸辣: [],
      酸甜: ['甜酸'],
      酸味: ['酸', '偏酸'],
      甜味: ['甜', '甜點', '甜食', '甜的', '偏甜', '甜品'],
      鮮味: ['鮮', '鮮甜', '鮮美'],
      蒜香: ['蒜味'],
      椒麻: ['麻香'],
      煙燻: ['炭香', '炭烤']
    }), '請填口味，例如清淡、鹹香或酸辣。想吃的餐點請填在料理種類。'],
    cuisine: [value => !value || value === '不限' ? '不限' : Nearby.foods.has(value) && value,
      '請選擇常見料理，例如滷肉飯、拉麵、火鍋或日式，也可以留空。'],
    budget: [parseBudget, '請填 1～99,999 元的整數、由小到大的區間（如 150～350）或不限。']
  };
  const choices = {
    flavor: ['不限', ...Object.keys(Nearby.tastes)],
    cuisine: ['不限', '拉麵', '火鍋', '日式', '台式', '牛肉麵', '壽司', '義大利麵', '小籠包', '滷肉飯', '泰式', '甜點', '早餐']
  };
  function refreshOptions(key) {
    const input = form.elements[key];
    const normalized = rules[key][0](input.value.trim());
    const values = (normalized || '').split('、');
    for (const button of $$('#' + key + 'Options button')) {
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
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
      $('#' + key + 'Options').append(button);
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
    sourceNote('');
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
    if (firstError) { firstError.focus(); return null; }
    return prefs;
  }

  // 依餐點類型輪替排序，同時維持每類內由近到遠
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
        const index = group.findIndex(s => s.id !== previous?.id);
        result.push(group.splice(Math.max(index, 0), 1)[0]);
        if (!group.length) groups.delete(dish);
        if (result.length === 30) break;
      }
    }
    return result;
  }
  function priceText(s) {
    const ref = s.reference;
    return ref
      ? '同類參考 $' + ref.lo + (ref.lo === ref.hi ? '' : '～' + ref.hi)
      : '請查店家菜單';
  }
  function googleMapsUrl(s) {
    return 'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(s.name + ' ' + (s.address.startsWith('地址未提供') ? `${s.lat},${s.lng}` : s.address));
  }
  function findPlaceById(id) {
    return state.ranked.find(s => s.id === id) || favorites.get(id) || null;
  }

  /* ---------- 推薦結果 ---------- */
  const resultEmpty = $('#resultEmpty'), resultLoading = $('#resultLoading'), resultContent = $('#resultContent');
  function sourceNote(message) {
    $('#sourceNote').hidden = !message;
    $('#sourceNote').textContent = message;
  }
  function nextRecommendation() {
    if (!state.ranked.length) return;
    if (state.ranked.length === 1 && state.cursor === 0) {
      toast('目前只有這一筆推薦，可調整條件再搜尋。');
      return;
    }
    renderResult((state.cursor + 1) % state.ranked.length);
  }
  // 數字對應 photos.html 的 meal 圖片，文字對應原有的 dish 圖片。
  const photoPools = {
    拉麵: '44 ramen 57 ramen2 58', 牛肉麵: '66 beefnoodle 52 2',
    火鍋: 'hotpot 47 26 hotpot2 69 83 73 50', 麻辣鍋: '73 hotpot2 83',
    壽司: '51 65 sushi 88', 小籠包: '62 xiaolongbao 85 xiaolongbao2',
    豬排: 'tonkatsu tonkatsu2', 滷肉飯: 'lurou 89 lurou2 90 91', 雞肉飯: '86 chickenrice',
    咖哩: 'curryrice 30', 牛排: 'steak steak2', 義大利麵: 'pasta 9 48',
    泰式料理: '36 56 41 thai 22 55 23 32', 臭豆腐: '87 steamedtofu spicytofu',
    麵食: 'noodlesoup ricenoodle wonton', 豆漿燒餅: 'shaobing 81 eggpancake',
    早餐: 'eggpancake sandwich 5 45 18 shaobing 76', 早午餐: '5 18 37 45 61',
    冰品: 'shavedice 21 72 27 78', 甜點: '11 54 7 61 15 taroballs 37 78 pineapple eggyolk 21 72',
    日式料理: '29 46 14 59 51 tonkatsu 64 30', 蔬食: '60',
    台式小吃: '53 guabao 68 82 lurou 86 oysteromelette vermicelli pepperbun',
    韓式: '4 33', 義式: '48 pasta 35 9', 披薩: '35 43', 漢堡: '25 10',
    咖啡: '34 8 17 28', 咖啡店: '8 34 28 17', 燒烤: '63 1 64',
    便當: '3 68', 速食: '25 10 sandwich', 輕食: '45 sandwich 60'
  };
  const details = [
    [/打[拋抛]|kaphrao/i,'41'], [/冬[蔭陰]功|tom.?yum/i,'56'], [/綠咖[哩喱]/,'22'],
    [/泰式炒|pad.?thai/i,'36'], [/泰.*(?:船麵|河粉|麵食)|大心新泰/i,'32 36'],
    [/臭臭鍋/,'83 hotpot 26'], [/麻辣.*鍋|麻辣燙/,'73 hotpot2'], [/壽喜燒|sukiyaki/i,'50'],
    [/涮涮|shabu/i,'47 69 hotpot'], [/豚骨|tonkotsu/i,'57 ramen'], [/醬油拉麵/,'44 ramen2'],
    [/沾麵|tsukemen/i,'58'], [/握壽司/,'88 65 51'], [/壽司|sushi/i,photoPools.壽司],
    [/烏龍麵|udon/i,'59 75'], [/生魚片|sashimi/i,'46'], [/丼飯|牛丼|gyudon|donburi/i,'14 24'],
    [/居酒屋|串燒|yakitori|izakaya/i,'64 63 46'], [/燒肉|yakiniku/i,'63 1'],
    [/排骨飯/,'68'], [/雞肉飯/,'86 chickenrice'], [/[魯滷]肉飯|肉燥飯/,'lurou 89 lurou2 90 91'],
    [/麵線/,'vermicelli'], [/刈包|割包/,'guabao'], [/蚵仔煎/,'oysteromelette'],
    [/鍋貼/,'79'], [/水餃|餃子|dumpling/i,'31 79'], [/炒飯/,'20'],
    [/越南.*麵包|bánh mì/i,'0'], [/越南|河粉|vietnamese|\bpho\b/i,'42 0'],
    [/豆花/,'15 67'], [/芋圓/,'78 taroballs'], [/刨冰|剉冰|芒果冰|雪花冰/,'72 shavedice'],
    [/冰淇淋|ice.?cream|gelato/i,'21 27'], [/蛋糕|cake/i,'7 11 54'],
    [/鬆餅|waffle|pancake/i,'61 37'], [/鳳梨酥/,'pineapple'], [/蛋黃酥/,'eggyolk'],
    [/蛋餅/,'eggpancake'], [/飯糰/,'76 riceroll'], [/可頌|croissant/i,'13'],
    [/三明治|吐司|sandwich/i,'45 sandwich 18'], [/早午餐|brunch/i,photoPools.早午餐],
    [/手搖|奶茶|bubble.?tea/i,'80 6'], [/披薩|比薩|pizza/i,'35 43'],
    [/漢堡|burger|麥當勞/i,'25 10'], [/咖啡|coffee|cafe/i,photoPools.咖啡]
  ];
  function photoOptions(s) {
    const text = s.text || s.name;
    const pool = photoPools[s.dish];
    // 明確料理優先於同店其他標籤，避免「拉麵、壽司」互相蓋過。
    const fixed = /^(牛肉麵|小籠包|滷肉飯|義大利麵|豬排|牛排|雞肉飯|臭豆腐)$/;
    const restrict = /^(火鍋|麻辣鍋|拉麵|壽司|泰式料理|甜點|冰品)$/;
    const category = pool?.split(' ') || [];
    const detail = fixed.test(s.dish) ? null : details.find(([pattern, keys]) =>
      (!restrict.test(s.dish) || category.includes(keys.split(' ')[0])) && pattern.test(text));
    const keys = detail?.[1] || pool;
    if (!keys) return s.reference?.image ? [s.reference.image] :
      ['assets/images/hero-food.jpg','assets/images/dish-buffet.jpg','assets/images/dish-taiwanese.jpg'];
    return keys.split(' ').map(photoPath);
  }
  function photoPath(k) {
    return 'assets/images/' + (/^\d+$/.test(k) ? 'meal-' : 'dish-') + k + '.jpg';
  }
  function photoFor(s) {
    return s.photo || photoOptions(s)[0];
  }
  function assignPhotos(list) {
    const used = new Map();
    const options = list.map(photoOptions);
    list.forEach((item, i) => {
      const previous = list[i-1]?.photo;
      const next = options[(i+1) % list.length];
      const avoid = i === list.length-1 ? list[0].photo : next.length === 1 ? next[0] : null;
      const score = url => (url === previous ? 4 : 0) + (url === avoid ? 2 : 0);
      const choices = options[i];
      choices.sort((a,b) => score(a)-score(b) || (used.get(a) || 0)-(used.get(b) || 0));
      item.photo = choices[0];
      used.set(item.photo, i+1);
    });
  }


  function renderResult(idx) {
    const s = state.ranked[idx];
    if (!s) return;
    state.cursor = idx;
    state.currentId = s.id;
    resultEmpty.hidden = true;
    resultLoading.hidden = true;
    resultContent.hidden = false;
    $('#resultCard').classList.add('is-live');
    $('#resultImage').src = photoFor(s);
    $('#resultImage').alt = s.dish + '示意圖';
    $('#resultMap').hidden = !map;
    $('#resultName').textContent = s.name;
    $('#resultAddress').textContent = s.address;
    $('#resultHours').textContent = s.hours;
    $('#googlePlace').href = googleMapsUrl(s);
    $('#osmPlace').href = 'https://www.openstreetmap.org/' + s.id;
    $('#resultBadge').textContent = s.tier ? '附近備選 · 口味待確認' : 'OpenStreetMap · 附近店家';
    $('#resultDish').textContent = '料理類型 · ' + s.dish;
    $('#resultPrice').textContent = priceText(s);

    const p = state.prefs;
    const locStr = searchDistText(s);
    const check = (s.unknown || []).filter(k => k !== '價格');
    const basis = s.reference ? '參考價為同類料理估計區間，實際售價請洽店家。' : '目前沒有同類參考價，請向店家確認。';
    $('#resultReason').textContent =
      `${locStr ? locStr + '。' : ''}${check.length ? check.join('、') + '待確認。' : ''}${basis}`;
    $('#resultRating').textContent = '請至 Google 地圖查看';

    const tags = [s.dish, p.flavor !== '不限' ? p.flavor + '口味' : '', p.budget.label !== '不限' ? '預算 ' + p.budget.label : ''].filter(Boolean);
    $('#resultTags').replaceChildren(...tags.map(value => {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = value;
      return tag;
    }));

    const distanceRow = $('#resultDistanceRow');
    distanceRow.hidden = !state.userPos;
    if (state.userPos) $('#resultDistance').textContent = searchDistText(s);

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
        button.className = 'alt-chip';
        button.type = 'button';
        button.dataset.alt = String(index);
        button.textContent = item.name + ' · ' + item.dish;
        list.append(button);
      }
      alternatives.append(label, list);
    }
    $('#resultSwap').hidden = false;
    if (total > 1) {
      $('#resultSwapText').textContent = `第 ${idx + 1} / ${total} 筆 · 再按「推薦今天吃什麼」就換下一筆。`;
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

  form.addEventListener('input', ({ target }) => {
    sourceNote('');
    if (state.ranked.length) {
      state.ranked = [];
      state.cursor = -1;
      state.currentId = null;
      renderStores();
    }
    if (choices[target.name]) refreshOptions(target.name);
    target.removeAttribute('aria-invalid');
    const errEl = $('#' + target.name + 'Error');
    if (errEl) errEl.textContent = '';
    showEmpty('你的推薦會在這裡', '填好偏好後，按「推薦今天吃什麼」搜尋附近店家。');
  });
  $('#retrySearch').addEventListener('click', () => form.requestSubmit());
  $('#broadenSearch').addEventListener('click', () => {
    for (const key of ['flavor', 'cuisine']) {
      form.elements[key].value = '不限';
      form.elements[key].dispatchEvent(new Event('input', { bubbles: true }));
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
      if (window.matchMedia('(max-width: 960px)').matches) $('#resultCard').scrollIntoView({ block: 'start' });
      return;
    }
    state.prefs = prefs;
    button.disabled = true;
    const fields = $$('input[type=text]', form);
    locModeButtons.forEach(b => b.disabled = true);
    fields.forEach(input => input.readOnly = true);
    resultContent.hidden = resultEmpty.hidden = true;
    resultLoading.hidden = false;
    sourceNote('');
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

      const addrTask = pos ? attachAddress(pos) : Promise.resolve(null);
      const [remote] = await Promise.all([
        pos ? Nearby.search(pos, prefs,
          s => distanceKm(pos.lat, pos.lng, s.lat, s.lng),
          km => { $('#resultLoadingText').textContent = '正在搜尋附近 ' + km + ' 公里的餐廳…'; }) : Promise.resolve(null),
        addrTask
      ]);
      if (pos) showUserMarker(pos, false);

      if (remote && remote.results.length) {
        const exact = remote.results.filter(s => !s.tier);
        const pool = exact.length ? exact : remote.results;
        ranked = orderMeals(pool.slice().sort((a, b) => a.d - b.d));
      }

      if (manualNotFound) {
        note = '找不到輸入的地址或地標。';
        title = '無法解析這個地址';
        hint = '請確認輸入內容，或加上縣市與行政區（例如「新北市板橋車站」）再搜尋。';
      } else if (!pos) {
        note = denied ? '定位權限遭拒，且無法取得網路定位。' : '無法取得目前位置。';
        title = '尚未取得定位';
        hint = '請允許瀏覽器使用位置、切換「網路 IP 定位」或改用「手動輸入地址」。';
      } else if (remote.failed) {
        note = '即時查詢未完成。';
        title = '未能完成附近搜尋';
        hint = '請檢查網路連線，稍後再試；若 Overpass 服務忙碌，請等 30 秒再搜尋。';
      } else if (!remote.found) {
        note = 'OpenStreetMap 附近 5 公里未回傳餐廳資料。';
        title = '附近 5 公里缺少餐廳資料';
        hint = '請確認定位是否正確，或改用手動輸入地址再搜尋。';
      } else if (!ranked.length) {
        title = '附近 5 公里沒有符合這組條件的店家';
        hint = '可放寬口味、料理種類或預算範圍後再搜尋。';
      }

      if (ranked.length) {
        const first = ranked[0];
        const locPrefix = `定位來源：${formatPosLabel(pos)} · `;
        note = first.tier
          ? locPrefix + `附近 ${ranked.length} 筆備選（口味待確認）`
          : locPrefix + `附近 ${ranked.length} 筆即時餐廳（範圍 ${remote.radius} 公里內）`;
      } else if (pos) {
        note = `定位來源：${formatPosLabel(pos)}。` + note;
      }
    } catch (error) {
      console.error('推薦搜尋失敗', error);
      title = '推薦搜尋發生錯誤';
      hint = '請重新整理頁面再試。';
    } finally {
      button.disabled = false;
      locModeButtons.forEach(b => b.disabled = false);
      fields.forEach(input => input.readOnly = false);
    }

    assignPhotos(ranked);
    state.ranked = ranked;
    state.cursor = -1;
    state.currentId = null;
    sourceNote(note);
    renderStores();
    if (ranked.length) {
      nextRecommendation();
      fitAll();
    } else {
      showEmpty(title, hint);
      $('#searchHelp').hidden = false;
      $('#broadenSearch').hidden = prefs.flavor === '不限' && prefs.cuisine === '不限';
    }
    if ($('#resultCard').getBoundingClientRect().top < 70 || window.matchMedia('(max-width: 960px)').matches) {
      $('#resultCard').scrollIntoView({ block: 'start' });
    }
  });

  $('#resultAlts').addEventListener('click', (event) => {
    const chip = event.target.closest('[data-alt]');
    if (chip) renderResult(Number(chip.dataset.alt));
  });
  $('#resultSwapBtn').addEventListener('click', nextRecommendation);
  $('#resultMap').addEventListener('click', () => {
    if (!state.currentId) return;
    $('#map').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => focusStore(state.currentId), 300);
  });

  /* ---------- 附近餐廳列表 ---------- */
  const storeGrid = $('#storeGrid'), storeEmpty = $('#storeEmpty');
  function filteredStores() {
    const source = state.tab === '收藏' ? Array.from(favorites.values()) : state.ranked;
    const q = state.query.trim().toLowerCase();
    let list = source.filter(s => {
      if (!q) return true;
      return [s.name, s.dish, s.address].join(' ').toLowerCase().includes(q);
    });
    if (state.sort === 'name') {
      list = list.slice().sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant'));
    } else if (state.userPos) {
      list = list.slice().sort((a, b) => (distTo(a) ?? Infinity) - (distTo(b) ?? Infinity));
    }
    return list;
  }
  function cardHTML(s) {
    const fav = favorites.has(s.id);
    const img = photoFor(s);
    const dist = state.userPos ? `<span class="store-card__dist">${escapeHtml(distText(s))}</span>` : '';
    return `<article class="store-card">
      <div class="store-card__media">
        <img src="${escapeHtml(img)}" alt="${escapeHtml(s.dish)}示意圖" loading="lazy">
        <span class="store-card__city">${escapeHtml(s.dish)}</span>
        <button class="fav-btn${fav ? ' is-fav' : ''}" type="button" data-fav="${escapeHtml(s.id)}" aria-label="${fav ? '取消收藏' : '收藏'}${escapeHtml(s.name)}" aria-pressed="${fav}">
          <svg viewBox="0 0 24 24" fill="${fav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20s-7-4.6-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.4 12 20 12 20Z" stroke-linejoin="round"/></svg>
        </button>
      </div>
      <div class="store-card__body">
        <span class="store-card__dish">料理類型 · ${escapeHtml(s.dish)}</span>
        <h3>${escapeHtml(s.name)}</h3>
        <div class="store-card__info">
          <span class="store-card__price">${escapeHtml(priceText(s))}</span>
          ${dist}
        </div>
        <p class="store-card__addr">${escapeHtml(s.address)}</p>
        <div class="store-card__actions">
          <button class="btn btn--primary" type="button" data-detail="${escapeHtml(s.id)}">看店家資訊</button>
          <button class="btn btn--outline" type="button" data-map="${escapeHtml(s.id)}">看地圖</button>
        </div>
      </div>
    </article>`;
  }
  function renderStores() {
    const list = filteredStores();
    storeGrid.innerHTML = list.map(cardHTML).join('');
    storeEmpty.hidden = list.length > 0;
    if (!list.length) {
      storeEmpty.textContent = state.tab === '收藏'
        ? '目前還沒有收藏任何店家，搜尋後點卡片右上角愛心即可收藏。'
        : state.ranked.length
          ? '找不到符合關鍵字的店家，換個字詞試試。'
          : '請先在上方選擇定位方式並按「推薦今天吃什麼」，就會列出你附近搜尋到的真實餐廳。';
    }
    renderMapList(list);
    syncMarkers(list);
  }
  $('#cityTabs').addEventListener('click', (event) => {
    const tab = event.target.closest('.filter-tab');
    if (!tab) return;
    state.tab = tab.dataset.filter;
    $$('.filter-tab').forEach(btn => {
      const active = btn === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    renderStores();
  });
  $('#storeSearch').addEventListener('input', (event) => {
    state.query = event.target.value;
    renderStores();
  });
  $('#storeSort').addEventListener('change', (event) => {
    state.sort = event.target.value;
    renderStores();
  });
  storeGrid.addEventListener('click', (event) => {
    const fav = event.target.closest('[data-fav]');
    if (fav) {
      const id = fav.dataset.fav;
      if (favorites.has(id)) {
        favorites.delete(id);
        toast('已取消收藏');
      } else {
        const place = findPlaceById(id);
        if (place) {
          favorites.set(id, {
            id: place.id, name: place.name, dish: place.dish, address: place.address,
            hours: place.hours, lat: place.lat, lng: place.lng, reference: place.reference, photo: place.photo
          });
          toast('已加入收藏');
        }
      }
      persistFavorites();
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
  function popupHTML(s, index) {
    return `<div class="popup-name">${index + 1}. ${escapeHtml(s.name)}</div>
      <div class="popup-dish">${escapeHtml(s.dish)} · ${escapeHtml(priceText(s))}</div>
      <div class="popup-meta">${escapeHtml(s.address)}${state.userPos ? '<br>' + escapeHtml(searchDistText(s)) : ''}</div>
      <a class="popup-link" href="${googleMapsUrl(s)}" target="_blank" rel="noopener noreferrer">開啟 Google 地圖 ↗</a>`;
  }
  function renderMapList(list) {
    if (!list.length) {
      mapList.innerHTML = '<p class="map-list__empty">尚未搜尋附近店家，或目前清單為空。</p>';
      return;
    }
    mapList.innerHTML = list.map((s, i) => `<button class="map-list__item${state.activeId === s.id ? ' is-active' : ''}" type="button" data-focus="${escapeHtml(s.id)}">
      <span class="map-list__num">${i + 1}</span>
      <span class="map-list__info"><strong>${escapeHtml(s.name)}</strong><span>${escapeHtml(s.dish)} · ${escapeHtml(priceText(s))}${state.userPos ? ' · ' + escapeHtml(distText(s)) : ''}</span></span>
    </button>`).join('');
  }
  function initMap() {
    if (typeof L === 'undefined') {
      $('#leafletMap').hidden = true;
      $('#mapFallback').hidden = false;
      return;
    }
    map = L.map('leafletMap', { zoomControl: false }).setView([23.9, 121.0], 7);
    const tiles = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      attribution: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a>'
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
    syncMarkers(filteredStores());
  }
  function syncMarkers(list) {
    if (!map) return;
    for (const marker of markers.values()) {
      marker.remove();
    }
    markers.clear();
    list.forEach((s, i) => {
      const icon = L.divIcon({
        className: '',
        html: `<div class="marker-pin${state.activeId === s.id ? ' is-active' : ''}" data-pin="${escapeHtml(s.id)}"><span>${i + 1}</span></div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 28],
        popupAnchor: [0, -26]
      });
      const marker = L.marker([s.lat, s.lng], { icon, title: s.name })
        .bindPopup(popupHTML(s, i))
        .on('click', () => setActive(s.id, false))
        .addTo(map);
      markers.set(s.id, marker);
    });
  }
  function fitAll() {
    if (!map) return;
    const points = filteredStores().map(s => [s.lat, s.lng]);
    if (state.userPos) points.push([state.userPos.lat, state.userPos.lng]);
    if (points.length >= 2) {
      map.fitBounds(points, { padding: [40, 40], maxZoom: 16 });
    } else if (points.length === 1) {
      map.setView(points[0], 15);
    } else {
      map.setView([23.9, 121.0], 7);
    }
  }
  function setActive(id, openPopup) {
    state.activeId = id;
    const s = findPlaceById(id);
    $$('.map-list__item').forEach(el => el.classList.toggle('is-active', el.dataset.focus === id));
    $$('.marker-pin').forEach(el => el.classList.toggle('is-active', el.dataset.pin === id));
    if (map && s) {
      const marker = markers.get(id);
      map.invalidateSize();
      map.flyTo([s.lat, s.lng], 16, { duration: .8 });
      if (openPopup !== false && marker) marker.openPopup();
    }
  }
  function focusStore(id) {
    if (!findPlaceById(id)) return;
    if (!markers.has(id) && state.tab !== '全部') {
      state.tab = '全部';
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
    state.query = '';
    $('#storeSearch').value = '';
    renderStores();
    fitAll();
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
  const overlay = $('#detailOverlay');
  const detailModal = $('#detailModal');
  let hideDetailTimer;
  function openDetail(id) {
    clearTimeout(hideDetailTimer);
    const s = findPlaceById(id);
    if (!s) return;
    const fav = favorites.has(id);
    const img = photoFor(s);
    $('#detailTitle').textContent = s.name;
    $('#detailBody').innerHTML = `
      <img src="${escapeHtml(img)}" alt="${escapeHtml(s.dish)}示意圖">
      <p class="detail-dish">料理類型：${escapeHtml(s.dish)} · ${escapeHtml(priceText(s))}</p>
      <dl class="detail-meta">
        <dt>地址</dt><dd>${escapeHtml(s.address)}</dd>
        <dt>營業時間</dt><dd>${escapeHtml(s.hours)}</dd>
        ${state.userPos ? `<dt>距離</dt><dd>${escapeHtml(searchDistText(s))}</dd>` : ''}
      </dl>
      <div class="detail-actions">
        <button class="btn btn--primary" type="button" data-detail-map="${escapeHtml(id)}">在地圖上查看</button>
        <a class="btn btn--outline" href="${googleMapsUrl(s)}" target="_blank" rel="noopener noreferrer">開啟 Google 地圖</a>
        <button class="btn btn--outline" type="button" data-detail-fav="${escapeHtml(id)}">${fav ? '取消收藏' : '收藏這家'}</button>
      </div>`;
    detailModal.hidden = false;
    overlay.hidden = false;
    requestAnimationFrame(() => { detailModal.classList.add('is-open'); overlay.classList.add('is-open'); });
    document.body.classList.add('is-locked');
    $('#closeDetail').focus();
  }
  function closeDetail() {
    detailModal.classList.remove('is-open');
    overlay.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    hideDetailTimer = setTimeout(() => { detailModal.hidden = true; overlay.hidden = true; }, 340);
  }
  $('#closeDetail').addEventListener('click', closeDetail);
  overlay.addEventListener('click', closeDetail);
  detailModal.addEventListener('click', (event) => {
    const favBtn = event.target.closest('[data-detail-fav]');
    if (favBtn) {
      const id = favBtn.dataset.detailFav;
      if (favorites.has(id)) {
        favorites.delete(id);
        toast('已取消收藏');
      } else {
        const place = findPlaceById(id);
        if (place) {
          favorites.set(id, {
            id: place.id, name: place.name, dish: place.dish, address: place.address,
            hours: place.hours, lat: place.lat, lng: place.lng, reference: place.reference, photo: place.photo
          });
          toast('已加入收藏');
        }
      }
      persistFavorites();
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

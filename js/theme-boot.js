// 主題開機（放在 <head>，畫面出來前就把存的主題寫到 <html>，不會先畫預設主題再換、閃一下）。
// 主題鈕、色票、換主題後的重畫在 js/theme.js；這裡只管「主題名 → <html> 的屬性與變數」。
// <html data-lh-theme> 是主題名、<html data-theme> 是明暗（light／dark，韻腳地圖與既有規則用）
const THEME_KEY = 'hoyun_theme_mode';
const LH_THEMES = ['plain', 'moon', 'city', 'midnight', 'custom'];
const LH_THEME_DARK = { plain: true, moon: false, city: true, midnight: true };   // 自訂的明暗看實際底色
// 自訂色：存的鍵 → CSS 變數
const LH_COLOR_VARS = {
    bgColor1: ['--bg-gradient-1', '--bg-gradient-2'],
    containerBg: ['--container-bg'],
    textColor: ['--text-primary'],
    highlightColor: ['--highlight-border'],
};
// 舊版的預設色：存下來的值剛好是這些，就當成「沒自訂」，改看新的預設（舊存檔才換得到新外觀）
const LH_OLD_DEFAULTS = { bgColor1: '#0c4564', containerBg: '#eee3ce', textColor: '#2d3748', highlightColor: '#ed8936' };

// 有沒有存過自訂顏色（舊版的預設色不算）
function lhHasCustomColors() {
    for (const k of Object.keys(LH_OLD_DEFAULTS)) {
        const v = lhGet(k);
        if (v && v.toLowerCase() !== LH_OLD_DEFAULTS[k]) return true;
    }
    return false;
}
// 存的值 → 主題名。舊版只存 light／dark（或沒存）：有自訂顏色→自訂；暗→Plain；其餘（含第一次開啟）→Moon。
// 舊值不改寫儲存（備份檔、舊版程式照樣讀得懂），使用者按一次主題鈕才存新名字
function lhResolveTheme(saved) {
    if (LH_THEMES.includes(saved)) return saved;
    if (lhHasCustomColors()) return 'custom';
    if (saved === 'dark') return 'plain';
    if (saved === 'light') return 'moon';
    return 'moon';   // 第一次開啟一律 Moon（不看系統深淺色）
}
// 主題的明暗。自訂看使用者存的容器底色（沒存＝紙墨底，亮）；不能量算出來的變數：上一個主題的 data-theme 還掛著，會量到它的底
function lhThemeDark(name) {
    if (name !== 'custom') return !!LH_THEME_DARK[name];
    const raw = lhGet('containerBg');
    if (!raw || !/^#[0-9a-f]{6}$/i.test(raw) || raw.toLowerCase() === LH_OLD_DEFAULTS.containerBg) return false;
    const c = [1, 3, 5].map(i => parseInt(raw.slice(i, i + 2), 16));
    return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) < 128;
}
// 把主題寫到 <html>：主題名、自訂色（只在「自訂」主題；沒自訂的交給 base.css 的預設）、明暗。回傳有沒有自訂文字色
function lhThemeRoot(name) {
    const el = document.documentElement, root = el.style;
    let customText = false;
    el.setAttribute('data-lh-theme', name);
    for (const [key, vars] of Object.entries(LH_COLOR_VARS)) {
        let raw = name === 'custom' ? lhGet(key) : null;
        if (raw && (raw.toLowerCase() === LH_OLD_DEFAULTS[key] || !/^#[0-9a-f]{6}$/i.test(raw))) raw = null;
        if (raw) vars.forEach(v => root.setProperty(v, raw)); else vars.forEach(v => root.removeProperty(v));
        if (key === 'textColor') {
            customText = !!raw;
            if (raw) root.setProperty('--custom-text-color', raw); else root.removeProperty('--custom-text-color');
        }
    }
    el.setAttribute('data-theme', lhThemeDark(name) ? 'dark' : 'light');
    return customText;
}
function lhThemeSave(name) { lhSet(THEME_KEY, name); }
// 開機時的主題（記憶 > Moon；舊版的 light／dark 照 lhResolveTheme 遷移）：js/theme.js 接著用它
const LH_THEME_BOOT = lhResolveTheme(lhGet(THEME_KEY));
lhThemeRoot(LH_THEME_BOOT);

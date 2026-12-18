        // 主題切換（R2）：Plain 素墨 → Moon 月光 → City 城市 → Midnight 午夜 → 自訂 → 回到 Plain
        // 主題名、存的鍵、自訂色、明暗寫到 <html>：js/theme-boot.js（<head> 裡先套，開機不閃）
        const themeToggle = document.getElementById('themeToggle');
        const LH_THEME_NAMES = { plain: 'Plain', moon: 'Moon', city: 'City', midnight: 'Midnight', custom: 'Custom' };
        let lhTheme = 'moon';
        let isDark = false;

        // 顏色反轉工具函數（舊版深色模式用；保留給既有測試與外部呼叫）
        function invertColor(hex) {
            hex = hex.replace('#', '');
            const r = 255 - parseInt(hex.substring(0, 2), 16);
            const g = 255 - parseInt(hex.substring(2, 4), 16);
            const b = 255 - parseInt(hex.substring(4, 6), 16);
            return '#' + [r, g, b].map(c => c.toString(16).padStart(2, '0')).join('');
        }

        // 主題鈕：一致的線條圖示（調色盤）；手機只留圖示，名稱放在 aria-label
        const LH_ICON_PALETTE = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.9-.7-1.3-.7-2.2 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-4.2-4-7.6-9-7.6z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/><circle cx="17" cy="11" r="1"/></svg>';

        function applyTheme(name, save = true) {
            if (typeof name === 'boolean') name = name ? 'plain' : 'moon';   // 舊呼叫法 applyTheme(dark)
            lhTheme = LH_THEMES.includes(name) ? name : 'moon';
            if (save) lhThemeSave(lhTheme);
            loadColors();
            const label = '主題：' + LH_THEME_NAMES[lhTheme];
            themeToggle.innerHTML = LH_ICON_PALETTE + (lhIsPhone() ? '' : '<span>' + LH_THEME_NAMES[lhTheme] + '</span>');
            themeToggle.setAttribute('aria-label', label + '（點一下換下一個）');
            themeToggle.title = label + '（點一下換下一個）';
            document.querySelectorAll('#prefsThemeRow button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.theme === lhTheme)));
            // 韻腳色組依新的 --card-bg 亮度重選、偏好設定的色票與對比提醒跟著新主題（明暗沒變時 rhyme-map.js 的 data-theme 監聽不會觸發）
            if (typeof lhMapApplyPalette === 'function') lhMapApplyPalette();
            if (typeof lhMapMenuSync === 'function') lhMapMenuSync();
            if (typeof lhBgFxRefresh === 'function') lhBgFxRefresh();
        }
        function lhNextTheme() {
            applyTheme(LH_THEMES[(LH_THEMES.indexOf(lhTheme) + 1) % LH_THEMES.length], true);
        }
        // 轉向／調整視窗跨過 440 時，圖示與文字跟著換（不存檔）
        LH_MQ_PHONE.addEventListener('change', () => applyTheme(lhTheme, false));

        // 0.98.41：偏好設定 → 外觀的主題按鈕（手機用；點了跟標題列主題鈕一樣重畫結果）
        {
            const row = document.getElementById('prefsThemeRow');
            if (row) for (const t of LH_THEMES) {
                const b = document.createElement('button');
                b.type = 'button'; b.dataset.theme = t; b.textContent = LH_THEME_NAMES[t]; b.setAttribute('aria-pressed', String(t === lhTheme));
                b.addEventListener('click', () => {
                    applyTheme(t, true);
                    const v = document.getElementById('searchInput').value;
                    if (v) displayResults(searchRhyme(v));
                });
                row.append(b);
            }
        }
        themeToggle.addEventListener('click', () => {
            lhNextTheme();
            // 重新渲染結果以套用顏色
            const currentInput = document.getElementById('searchInput').value;
            if (currentInput) {
                const results = searchRhyme(currentInput);
                displayResults(results);
            }
        });

        // 顏色自定義：只在「自訂」主題生效。沒自訂的顏色交給 CSS 的預設（base.css 的 :root），有自訂的才寫進 inline 變數。
        // R2 起不再反相：自訂就是使用者選的顏色本身
        const LH_COLOR_INPUTS = {
            bgColor1: ['bgColor1', 'sBgColor1'],
            containerBg: ['containerBg', 'sContainerBg'],
            textColor: ['textColor', 'sTextColor'],
            highlightColor: ['highlightColor', 'sHighlightColor'],
        };
        // 色票只接受 #rrggbb；計算後的變數值可能有空白或大小寫
        function lhHex(v) {
            v = String(v || '').trim().toLowerCase();
            if (/^#[0-9a-f]{6}$/.test(v)) return v;
            if (/^#[0-9a-f]{3}$/.test(v)) return '#' + [...v.slice(1)].map(c => c + c).join('');
            return '#000000';
        }
        function loadColors() {
            hasCustomTextColor = lhThemeRoot(lhTheme);
            isDark = lhThemeDark(lhTheme);
            // 色票顯示畫面上真正在用的顏色（設定與手機設定兩組）
            const cs = getComputedStyle(document.documentElement);
            for (const [key, ids] of Object.entries(LH_COLOR_INPUTS)) {
                const val = lhHex(cs.getPropertyValue(LH_COLOR_VARS[key][0]));
                ids.forEach(id => { const el = document.getElementById(id); if (el) el.value = val; });
            }
        }

        function resetColors() {
            lhRemove('bgColor1');
            lhRemove('containerBg');
            lhRemove('textColor');
            lhRemove('highlightColor');
            hasCustomTextColor = false;
            loadColors();
            const currentInput = document.getElementById('searchInput').value;
            if (currentInput) {
                const results = searchRhyme(currentInput);
                displayResults(results);
            }
        }

        // 在命名主題裡改顏色＝切到「自訂」主題（記住）再套用這個顏色
        function handleColorChange(key, value, rerender) {
            lhSet(key, value);
            if (lhTheme !== 'custom') applyTheme('custom', true);
            else loadColors();
            if (rerender) {
                const currentInput = document.getElementById('searchInput').value;
                if (currentInput) {
                    const results = searchRhyme(currentInput);
                    displayResults(results);
                }
            }
        }


        // 桌面版色票事件
        document.getElementById('bgColor1').addEventListener('input', (e) => handleColorChange('bgColor1', e.target.value));
        document.getElementById('containerBg').addEventListener('input', (e) => handleColorChange('containerBg', e.target.value));
        document.getElementById('textColor').addEventListener('input', (e) => handleColorChange('textColor', e.target.value, true));
        document.getElementById('highlightColor').addEventListener('input', (e) => handleColorChange('highlightColor', e.target.value));

        // 手機設定面板色票事件（使用 input 事件以支援即時預覽）
        document.getElementById('sBgColor1').addEventListener('input', (e) => handleColorChange('bgColor1', e.target.value));
        document.getElementById('sContainerBg').addEventListener('input', (e) => handleColorChange('containerBg', e.target.value));
        document.getElementById('sTextColor').addEventListener('input', (e) => handleColorChange('textColor', e.target.value, true));
        document.getElementById('sHighlightColor').addEventListener('input', (e) => handleColorChange('highlightColor', e.target.value));

        // 初始：開機檔（js/theme-boot.js）已經套好的主題，這裡補主題鈕與色票
        applyTheme(LH_THEME_BOOT, false);

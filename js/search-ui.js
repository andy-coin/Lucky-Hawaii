        // 事件監聽器
        const searchInputEl = document.getElementById('searchInput');

        // 提示字（index.html）手機和電腦一樣：例如：ㄞ/ai/唉/唉呀

        // 說明與回饋「詞庫從哪裡來？」：「完整來源與授權」連到目前詞庫包的 NOTICE.txt（只准 data/ 底下的簡單路徑，跟載入詞庫一樣）
        async function renderAboutPackNotice() {
            const links = document.querySelectorAll('.about-notice-link');
            if (!links.length) return;
            let desc = activeLexiconPack;
            if (!desc) { try { desc = await resolveLexiconPack(); } catch (e) { lhWarn('詞庫來源說明讀取失敗', e); } }
            const path = desc && desc.notice;
            const ok = typeof path === 'string' && LH_PACK_PATH_RE.test(path) && !path.includes('..');
            for (const a of links) { if (ok) a.href = path; else a.removeAttribute('href'); a.hidden = !ok; }
        }

        // 偏好設定面板
        function toggleSettings() {
            const overlay = document.getElementById('settingsOverlay');
            overlay.classList.toggle('show');
            // 每次打開都重畫詞庫包清單：勾選永遠對得上目前真正在用的包
            if (overlay.classList.contains('show')) {
                renderLexiconPackList();
                renderLexAddons();
                // 韻腳地圖的浮層會蓋在這個面板前面，先收掉；開到上次看的分頁（這次開網頁第一次開＝「外觀」；「更多設定…」走自己的路開「韻腳地圖」）
                if (typeof lhMapCloseAll === 'function') lhMapCloseAll();
                lhPrefsSelectTab(_lhPrefsTab, true);
            }
        }

        // ===== 偏好設定分頁（R2）：tablist／tab／tabpanel，左右（上下）方向鍵、Home、End 切換並自動選取 =====
        // 上次看的分頁只記在記憶體（重新整理回到「外觀」），不另存 localStorage
        let _lhPrefsTab = 'look';
        function lhPrefsSelectTab(name, focus) {
            const tabs = [...document.querySelectorAll('#prefsTabs [role="tab"]')];
            const tab = document.getElementById('prefsTab-' + name) || tabs[0];
            _lhPrefsTab = tab.id.slice('prefsTab-'.length);
            for (const t of tabs) {
                const on = t === tab;
                t.setAttribute('aria-selected', String(on));
                t.tabIndex = on ? 0 : -1;
                document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
            }
            if (_lhPrefsTab === 'map' && typeof lhMapPrefsBuild === 'function') lhMapPrefsBuild();   // 韻腳設定第一次看到才建
            if (_lhPrefsTab === 'ai' && typeof byokRenderPrefs === 'function') byokRenderPrefs();
            if (_lhPrefsTab === 'data' && typeof lhDataRender === 'function') lhDataRender();   // 快照、垃圾桶（js/snapshots.js）
            if (_lhPrefsTab === 'help') { for (const v of document.querySelectorAll('.about-ver')) v.textContent = LH_APP_VERSION; renderAboutPackNotice(); }   // 版本號只寫在 js/safety.js；全部都寫（「i」頁的複本在 DOM 前面，querySelector 會只寫到它）；詞庫說明每次看都重讀
            _lhPrefsBgFxSync();
            document.getElementById(tab.getAttribute('aria-controls')).scrollTop = 0;
            tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });   // 手機上分頁列橫向捲動：選到的分頁要看得到
            if (focus) tab.focus({ preventScroll: true });
        }
        document.getElementById('prefsTabs').addEventListener('click', e => {
            const t = e.target.closest('[role="tab"]');
            if (t) lhPrefsSelectTab(t.id.slice('prefsTab-'.length), true);
        });
        // 0.98.41 Andy：小螢幕分頁列放不下時，左右各一個強調色小三角形，提示還能往那邊捲（點了也會捲）；捲到底那邊的就藏起來
        {
            const bar = document.getElementById('prefsTabs'), wrap = document.createElement('div');
            wrap.className = 'prefs-tabs-wrap';
            bar.before(wrap); wrap.append(bar);
            const arr = d => { const b = document.createElement('button'); b.type = 'button'; b.className = 'prefs-tabs-arr ' + (d < 0 ? 'l' : 'r'); b.tabIndex = -1; b.setAttribute('aria-hidden', 'true');
                b.addEventListener('click', () => bar.scrollBy({ left: d * bar.clientWidth * 0.6, behavior: 'smooth' })); wrap.append(b); return b; };
            const L = arr(-1), R = arr(1);
            const sync = () => { const m = bar.scrollWidth - bar.clientWidth; L.hidden = bar.scrollLeft <= 2; R.hidden = bar.scrollLeft >= m - 2; };
            bar.addEventListener('scroll', sync, { passive: true });
            new ResizeObserver(sync).observe(bar);
        }
        document.getElementById('prefsTabs').addEventListener('keydown', e => {
            const tabs = [...document.querySelectorAll('#prefsTabs [role="tab"]')];
            const i = tabs.indexOf(document.activeElement);
            if (i < 0) return;
            const n = tabs.length;
            const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
            if (to === undefined) return;
            e.preventDefault();
            lhPrefsSelectTab(tabs[(to + n) % n].id.slice('prefsTab-'.length), true);
        });
        // 背景動畫與特效：五個等級（js/bgfx.js lhFxLevel／lhFxSetLevel）；沒有這兩個函式就不顯示
        const LH_FX_NAME = ['', '簡單', '省電', '精緻', '生動', '浮誇'];
        function _lhPrefsBgFxSync() {
            const box = document.getElementById('prefsBgFx');
            box.hidden = typeof lhFxLevel !== 'function';
            if (box.hidden) return;
            const lv = lhFxLevel(), r = document.getElementById('prefsFxRange');
            r.value = lv;
            r.setAttribute('aria-valuetext', LH_FX_NAME[lv]);
        }
        document.getElementById('prefsFxRange').addEventListener('input', e => {
            if (typeof lhFxSetLevel !== 'function') return;
            lhFxSetLevel(+e.target.value);
            _lhPrefsBgFxSync();
        });
        // 手機（0.98.14 Andy）：放手停在第 4、5 級先警告——手機畫不動大星雲，會卡、比較耗電；不要就退回第 3 級
        let _lhFxPrev = typeof lhFxLevel === 'function' ? lhFxLevel() : 3;
        document.getElementById('prefsFxRange').addEventListener('change', async e => {
            const lv = +e.target.value, was = _lhFxPrev;
            _lhFxPrev = lv;
            if (lv < 4 || was >= 4 || Math.min(innerWidth, innerHeight) >= 600 || !matchMedia('(pointer: coarse)').matches) return;
            const ok = await lhAsk({ title: '手機開「' + LH_FX_NAME[lv] + '」特效？', body: '手機比較畫不動，星雲詞多時可能會卡、也比較耗電。建議用「預設」。',
                buttons: [{ label: '照樣開啟', value: true }, { label: '改回預設', value: null }] });
            if (ok) return;
            lhFxSetLevel(3); _lhFxPrev = 3;
            _lhPrefsBgFxSync();
        });

        // 詞庫包清單（偏好設定）：只用 createElement + textContent 組畫面，清單文字不會被當成 HTML（T-06-07）
        let _packSwitchSeq = 0;   // 每次點選 +1；連點時只有最後一次的結果會顯示
        async function renderLexiconPackList() {
            const list = document.getElementById('lexiconPackList');
            const status = document.getElementById('lexiconPackStatus');
            if (!list || !status) return;
            status.textContent = '讀取中…';
            const m = await loadLexiconManifest();
            list.replaceChildren();
            if (!m) { status.textContent = '詞庫包清單暫時讀不到，先使用 v0.96 現行詞庫'; return; }
            const activeId = (activeLexiconPack || {}).id ?? m.default;
            for (const p of m.packs) {
                const label = document.createElement('label');
                label.className = 'checkbox-label pack-option';
                const radio = document.createElement('input');
                radio.type = 'radio';
                radio.name = 'lexiconPack';
                radio.value = p.id;
                radio.checked = p.id === activeId;
                const text = document.createElement('span');
                text.className = 'pack-option-text';
                const nameEl = document.createElement('span');
                nameEl.className = 'pack-option-name';
                nameEl.textContent = p.name;
                const metaEl = document.createElement('span');
                metaEl.className = 'pack-option-meta';
                metaEl.textContent = Number(p.entries).toLocaleString('zh-TW') + ' 詞・' + p.description;
                text.append(nameEl, metaEl);
                label.append(radio, text);
                list.append(label);
            }
            status.textContent = '';
        }

        document.getElementById('lexiconPackList').addEventListener('change', async e => {
            const radio = e.target;
            if (!radio || radio.name !== 'lexiconPack') return;
            const status = document.getElementById('lexiconPackStatus');
            const seq = ++_packSwitchSeq;
            status.textContent = '詞庫載入中…';
            const m = await loadLexiconManifest();
            const pack = m && m.packs.find(p => p.id === radio.value);
            const ok = await switchLexiconPack(radio.value);
            if (seq !== _packSwitchSeq) return;   // 後面又選了別的包，以那次為準
            if (ok) { status.textContent = '已改用：' + (pack ? pack.name : radio.value); return; }
            status.textContent = '詞庫載入失敗，請稍後再試';
            showToast('詞庫載入失敗，請稍後再試');
            // 退回原本的包：勾選要跟真正在用的一致
            const activeId = (activeLexiconPack || {}).id ?? (m ? m.default : null);
            document.querySelectorAll('#lexiconPackList input[name="lexiconPack"]').forEach(r => { r.checked = r.value === activeId; });
        });

        // 附加詞庫（v1.0）：每包一個勾選，名稱＋詞數；只列掛在目前主包底下的
        async function renderLexAddons() {
            const sec = document.getElementById('lexAddonSection');
            const list = document.getElementById('lexAddonList');
            if (!sec || !list) return;
            const m = await loadLexiconManifest();
            const parent = (activeLexiconPack || {}).id ?? (m ? m.default : null);
            const addons = m ? m.addons.filter(a => a.parent === parent) : [];
            const on = lexAddonsOn();
            list.replaceChildren();
            for (const a of addons) {
                const label = document.createElement('label');
                label.className = 'checkbox-label pack-option';
                const box = document.createElement('input');
                box.type = 'checkbox';
                box.name = 'lexAddon';
                box.value = a.id;
                box.checked = on.includes(a.id);
                const text = document.createElement('span');
                text.className = 'pack-option-text';
                const nameEl = document.createElement('span');
                nameEl.className = 'pack-option-name';
                nameEl.textContent = a.name;
                const metaEl = document.createElement('span');
                metaEl.className = 'pack-option-meta';
                metaEl.textContent = Number(a.entries).toLocaleString('zh-TW') + ' 詞';
                text.append(nameEl, metaEl);
                label.append(box, text);
                list.append(label);
            }
            sec.hidden = addons.length === 0;
        }
        document.getElementById('lexAddonList').addEventListener('change', async e => {
            const box = e.target;
            if (!box || box.name !== 'lexAddon') return;
            const boxes = [...document.querySelectorAll('#lexAddonList input[name="lexAddon"]')];
            boxes.forEach(b => { b.disabled = true; });
            const ok = await lhSetLexAddon(box.value, box.checked);
            boxes.forEach(b => { b.disabled = false; });
            if (ok) return;
            showToast('詞庫載入失敗，請稍後再試');
            renderLexAddons();
        });

        // Esc 關掉偏好設定（注音組字中的 Esc、別處已經處理過的 Esc 不算）
        document.addEventListener('keydown', e => {
            if (e.key !== 'Escape' || e.isComposing || e.keyCode === 229 || e.defaultPrevented) return;
            const ov = document.getElementById('settingsOverlay');
            if (!ov.classList.contains('show')) return;
            ov.classList.remove('show');
            e.preventDefault();
        });

        function closeSettingsOverlay(event) {
            // 點擊遮罩本身才關閉（內容區已 stopPropagation）；按鈕手動傳 {target: 遮罩} 進來時沒有 currentTarget，直接關
            if (!event.currentTarget || event.target === event.currentTarget) {
                document.getElementById('settingsOverlay').classList.remove('show');
            }
        }

        // 上下限與步進由 js/layout.js 的 setUiScale 夾住
        function zoomIn(){
            setUiScale(lhUiScale + LH_UI_SCALE_STEP);
        }

        function zoomOut(){
            setUiScale(lhUiScale - LH_UI_SCALE_STEP);
        }

        // 「i」鈕：自己一頁（複製設定「說明與回饋」裡的簡介那一塊，內容只寫一份）
        function toggleAbout() {
            const ov = document.getElementById('aboutOverlay');
            const box = document.getElementById('aboutContent');
            ov.classList.toggle('show');
            if (!ov.classList.contains('show')) return;
            const src = document.querySelector('#prefsPanel-help .about-inline');
            box.replaceChildren(src.cloneNode(true));
            box.querySelector('.about-faq')?.remove();   // FAQ（含詞庫說明）只在設定的說明與回饋分頁
            for (const v of box.querySelectorAll('.about-ver')) v.textContent = LH_APP_VERSION;   // 版本號只寫在 js/safety.js
            renderAboutPackNotice();   // 每次打開都重讀：換包之後看到的是目前這一包（設定那份與這份一起更新）
        }
        function closeAbout(event) {
            if (event.target === event.currentTarget) document.getElementById('aboutOverlay').classList.remove('show');
        }
        function _getSearchSingleChar(val) {
            const chars = [...val.trim()].filter(c => /[一-鿿]/.test(c));
            return chars.length === 1 ? chars[0] : null;
        }

        async function _handleSearch(val) {
            const char = _getSearchSingleChar(val);
            // 換字時重置破音字選擇
            if (char !== _polyphonic.char) _polyphonic = { char: null, reading: null };
            // 先 await 一次：此時 .results-header 還是上一輪的舊容器（或不存在），
            // 函式內會先把 _polyphonic 設為第一順位讀音，再因找不到正確 header 而 early return。
            // 這樣 searchRhyme / displayResults 才能尊重該選擇。
            await renderPolyphonicChips(char);
            const results = searchRhyme(val);
            displayResults(results);
            // displayResults 會重建 .results-header，所以再呼叫一次把 chips DOM append 上去
            await renderPolyphonicChips(char);
            updateAIRhymeDisplay(val);
        }

        //標準 input 事件
        searchInputEl.addEventListener('input', (e) => {
            // 如果正在輸入法組字中（如注音輸入法），跳過
            //if (e.isComposing) return;
            selectedChars.clear();
            updateSelectedCharsHint();
            _handleSearch(e.target.value);
        });

        // 輸入法組字完成事件（支援手機注音/拼音輸入法）
        searchInputEl.addEventListener('compositionend', (e) => {
            selectedChars.clear();
            updateSelectedCharsHint();
            _handleSearch(e.target.value);
        });
        
        // 手機／平板按 Enter 或鍵盤上的「搜尋」：收起螢幕鍵盤（結果是邊打邊出來的，不用再查一次）；電腦不動焦點
        searchInputEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229 && matchMedia('(pointer: coarse)').matches) { e.preventDefault(); e.target.blur(); }
        });

        // 確保手機上點擊搜尋框能正確取得焦點
        searchInputEl.addEventListener('touchend', (e) => {
            setTimeout(() => e.target.focus(), 10);
        });

        // 統一走 _handleSearch，displayResults 後會重新 append 破音字 chips
        function _refreshFromCurrentInput() {
            const currentInput = document.getElementById('searchInput').value;
            if (currentInput) _handleSearch(currentInput);
        }
        document.getElementById('showPinyin').addEventListener('change', _refreshFromCurrentInput);
        document.getElementById('highlightSearch').addEventListener('change', _refreshFromCurrentInput);
        document.getElementById('hideRare').addEventListener('change', _refreshFromCurrentInput);
        document.getElementById('filterDuplicate').addEventListener('change', _refreshFromCurrentInput);

        // 按鈕組切換（常用字 / 同聲韻 / 同聲調）
        document.querySelectorAll('.mode-button[data-mode]').forEach(button => {
            button.addEventListener('click', function() {
                document.querySelectorAll('.mode-button[data-mode]').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentMode = this.dataset.mode;
                _refreshFromCurrentInput();
            });
        });


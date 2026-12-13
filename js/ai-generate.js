        // AI 字卡（isAI 時加 AI 徽章）；保留字串樣板，smoke 掃原始碼找 onclick="saveWord(" 的處理器名
        // 詞可能來自詞庫或後台 overrides，這裡自己負責跳脫：
        //   HTML：& < > " ' 轉實體（屬性與內文兩處都用）
        //   JS 字串：JSON.stringify 處理反斜線、引號與換行，再整段做 HTML 跳脫放進 onclick 屬性
        function aiWordCardHtml(w, isAI) {
            const escHtml = s => s.replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
            const jsArg = escHtml(JSON.stringify(w));
            return `<div class="ai-word-card" data-word="${escHtml(w)}" onclick="saveWord(${jsArg})">${escHtml(w)}${isAI ? '<span class="ai-badge">AI</span>' : ''}</div>`;
        }

        // AI 生成補足詞（AI 造詞，不從詞庫選），驗證後顯示並標 "AI" 徽章。0.98.07 起暫時停用（generateAISuggestions 不再呼叫），之後要恢復就把呼叫接回來
        async function generateAIWords(remaining, container, excludeSet, stale = () => false) {
            const statusDiv = document.createElement('div');
            statusDiv.style.cssText = 'text-align:center;font-size:0.8rem;color:var(--text-secondary);padding:0.375rem 0;width:100%;';
            statusDiv.textContent = 'AI 生成補充詞…';
            container.appendChild(statusDiv);

            const prompt = buildGenPrompt(remaining, excludeSet);

            // 一次按鈕只問一次（D-05）；換模型由 Worker 負責，這裡只取一個
            const m = aiTryList()[0];
            const report = () => container.querySelector('.candidate-report');
            const showMsg = text => {
                const msg = document.createElement('div');
                msg.className = 'candidate-report';
                msg.style.fontStyle = 'italic';
                msg.textContent = text;
                const r = report();
                if (r) r.before(msg);
                else container.appendChild(msg);
            };
            let text;
            try {
                statusDiv.textContent = `AI 生成補充詞…（${m.label}）`;
                text = await callLLM(m, prompt);
            } catch (e) {
                lhWarn('AI 造詞失敗', e);
                statusDiv.remove();
                if (stale()) return null;   // 這次按鈕已作廢，不在新面板留訊息
                // AI 根本沒答成（連線、額度、全部忙碌）時顯示原因
                showMsg(e.plain ? e.message : AI_FALLBACK_MSG);
                return null;
            }
            statusDiv.remove();
            if (stale()) return null;   // 等 AI 期間換了搜尋／篩選／重置：不動畫面、不進池子

            // 每個詞都要先過 generatedWordOk 才能進樣板；不合格的只記 log，不顯示（D-08）
            const raw = parseAiWords(text);
            const seen = new Set();
            const kept = [];
            for (const w of raw) {
                if (seen.has(w)) continue;
                seen.add(w);
                if (excludeSet.has(w) || suggestedPool.has(w) || savedWords.includes(w)) continue;
                if (!generatedWordOk(w)) continue;
                kept.push(w);
                if (kept.length >= remaining) break;
            }
            if (raw.length > kept.length) lhWarn(`AI 造詞：丟棄 ${raw.length - kept.length} 個不合格、重複或超出數量的詞`);

            if (kept.length === 0) {
                // AI 有答但沒有詞通過驗證才是「想不到」
                showMsg('唉...ai也想不到更多符合的詞彙，你自己想吧...');
                return 0;
            }
            kept.forEach(w => { suggestedPool.add(w); sentCandidatesSet.add(w); });
            const html = kept.map(w => aiWordCardHtml(w, true)).join('');
            const r = report();
            if (r) r.insertAdjacentHTML('beforebegin', html);
            else container.insertAdjacentHTML('beforeend', html);
            return kept.length;
        }

        async function generateAISuggestions() {
            if (currentRhymes.length === 0) { showToast('請先在上方搜尋要押韻的字'); return; }

            // 歌詞、#標籤、情境都從目前這首歌的模型取（不讀畫面）
            const song = curSong();
            if (!song) return;
            // AI 會參考的三樣（標籤、情境、歌詞）各自可以關掉（右邊 AI 面板頂部的按鈕，lhAiUseOn）
            const st = lhAiRefState();
            const contextText = st && lhAiUseOn('context', st) ? song.context.trim() : '';
            const hashtagStr = st && lhAiUseOn('tags', st) && song.hashtags.length > 0 ? song.hashtags.map(t => '#' + t).join(' ') : '';
            const contextFull = [contextText, hashtagStr].filter(Boolean).join('　');
            const lyricsText = st && lhAiUseOn('lyrics', st) ? (lastLyricsSelection ||
                song.sections.map(s => s.text.trim()).filter(Boolean).join('\n')) : '';
            const tune = lhAiTune(), AI_N = tune.n;

            lhFxAnchorSet(document.getElementById('generateBtn'), 'coins');
            lhAiRefPulse();
            const btn = document.getElementById('generateBtn');
            const loading = document.getElementById('aiLoading');
            const container = document.getElementById('aiWordsContainer');

            btn.disabled = true;
            loading.style.display = 'block';
            container.innerHTML = '';

            // 這次按鈕的快照：任何 await 之後只要搜尋、韻腳模式、篩選或重置變了就作廢（不碰畫面與池子）
            const snapEpoch = _aiEpoch, snapRhymes = currentRhymes, snapMode = rhymeMode;
            const stale = () => _aiEpoch !== snapEpoch || currentRhymes !== snapRhymes || rhymeMode !== snapMode;

            try {
                // 詞庫還在載入就等同一個載入；等完才算候選，絕不把「還沒載好」當成候選太少而造詞
                if (wordlistData === null) {
                    loading.textContent = '詞庫載入中…';
                    await loadWordlist();
                    loading.textContent = 'AI 思考中…';
                    if (stale()) return;   // 等待期間換了搜尋，這次作廢
                    if (wordlistData === null) { showToast('詞庫載入失敗，請重新整理頁面'); return; }
                }
                // 候選來源：選字 → 單字（非萬用）→ 押母音 → 押子音
                // 0.98.44.2 Andy：空白分開多個詞（蒸籠 發粿）＝押其中任一個詞（各詞的候選合起來），不是當成一個四字詞
                const byGroup = g => rhymeMode === 'rhyme' ? getWordlistCandidates(g, g.length) : getWordlistCandidatesInitial(g, g.length);
                const gs = currentRhymes.groups, gl = gs && selectedChars.size === 0 ? gs.map(byGroup) : null;
                const newBatch = gl ? (gl.includes(null) ? null : gl.flat())
                    : selectedChars.size > 0 ? getWordlistCandidatesSelected()
                    : (currentRhymes.length === 1 && !currentRhymes[0]?.isWild) ? getWordlistCandidatesSingle()
                    : byGroup(currentRhymes);
                if (newBatch === null) { showToast('詞庫載入失敗，請重新整理頁面'); return; }

                // 候選池（0.98.06）：照常用度排名（同分的維持隨機），扣掉已推薦、已保留的；常用度滑桿只留前幾 %。
                // 每次只把前 AI_POOL 名送給 AI；AI 挑走的詞進 suggestedPool，下次自然從第 AI_POOL+1 名往後補
                const savedSet = new Set(savedWords);
                const rank = w => wordPriorityMap.get(w) ?? 0;
                let pool = [...new Set(newBatch)].filter(w => !suggestedPool.has(w) && !savedSet.has(w)).sort((a, b) => rank(b) - rank(a));
                // 常用度只留前幾 %，但至少留一次建議的數量（韻很冷門、詞很少時照樣請 AI 挑，不會因為百分比砍太兇就沒得挑）
                if (tune.freq) pool = pool.slice(0, Math.max(AI_N, Math.ceil((pool.length + suggestedPool.size) * (100 - tune.freq) / 100) - suggestedPool.size));
                cumulativeCandidates = pool;
                lastCandidatesTotal = pool.length;

                // 填滿或造詞只差這一個比較：造詞只在池子不夠時才走到（D-03）
                if (pool.length >= AI_N) {
                    const posStr = rhymeMode === 'rhyme' ? '字尾' : '字首';
                    const lead = selectedChars.size > 0 ? `以下詞語的${posStr}含有指定字`
                        : rhymeMode === 'rhyme' ? '以下詞語的押韻符合要求' : '以下詞語的聲母（字首）符合要求';
                    const selectedLine = selectedChars.size > 0 ? `\n【指定${posStr}字】：${[...selectedChars].join('、')}` : '';
                    const ctxBlock = contextFull ? `\n【情境與#標籤】（請重點優先參考）：${contextFull}` : '';
                    const lyricsBlock = lyricsText ? `\n【歌詞風格參考】：${lyricsText}` : '';
                    const savedBlock = savedWords.length > 0 ? `\n已保留（不可重複）：${savedWords.slice(-30).join('、')}` : '';
                    // 只限制送給 AI 的清單；補滿也只從送出去的這批裡照常用度補（下一批留給下次）
                    const fed = pool.slice(0, tune.pool);
                    const prompt = `你是歌詞創作助手。${lead}，請挑出最適合此創作情境的 ${AI_N} 個詞語，最適合的排前面。
候選詞：${fed.join('、')}${selectedLine}${ctxBlock}${lyricsBlock}${savedBlock}
直接輸出詞語，頓號「、」分隔，不要說明或編號。`;

                    // 只呼叫一次 AI 排序，數量由程式補滿（AI 亂回、少回、失敗都一樣給滿）
                    const m = aiTryList()[0];
                    let picks = [], aiErr = null;
                    try {
                        loading.textContent = `AI 思考中…（${m.label}）`;
                        // Jev（只會判斷）：同樣的情境、標籤、歌詞當「狀態」，候選詞當選擇題的選項，照機率排
                        if (m.byok && BYOK_PROVIDERS[m.provider]?.kind === 'jev') picks = (await byokJevRank(m, `${lead}。${selectedLine}${ctxBlock}${lyricsBlock}`.trim(), fed)).slice(0, AI_N);
                        else picks = parseAiWords(await callLLM(m, prompt));
                    } catch (e) {
                        lhWarn('AI 排序失敗，改依常用度補滿', e);
                        aiErr = e;
                    }
                    if (stale()) return;   // callLLM 最久等 35 秒，期間換了搜尋就丟掉這次結果
                    const { words } = fillToTarget(fed, picks, AI_N, rank);
                    words.forEach(w => { suggestedPool.add(w); sentCandidatesSet.add(w); });
                    container.innerHTML = words.map(w => aiWordCardHtml(w, false)).join('')
                        + `<div class="candidate-report">從 ${fed.length} 個詞（${fed.length}/${lastCandidatesTotal}）中，挑出 ${words.length} 個</div>`;
                    if (aiErr) {
                        // AI 沒排成就不假裝是正常結果；原因只在 Worker 白話訊息（e.plain）時附上，用 textContent 塞，不拼 HTML
                        const hint = document.createElement('div');
                        hint.className = 'candidate-report';
                        hint.textContent = 'AI 暫時無法排序，先依常用度列出' + (aiErr.plain ? '（' + aiErr.message + '）' : '');
                        container.appendChild(hint);
                    }
                    return;
                }

                // 候選不足：全數列出（不再請 AI 造詞，0.98.07：造出來的詞幾乎不能用）
                if (pool.length > 0) {
                    pool.forEach(w => { suggestedPool.add(w); sentCandidatesSet.add(w); });
                    container.innerHTML = pool.map(w => aiWordCardHtml(w, false)).join('')
                        + `<div class="candidate-report">剩下 ${pool.length} 個詞，已全數列出</div>`;
                } else {
                    const what = selectedChars.size > 0 ? '含選字' : '符合';
                    container.innerHTML = `<div class="ai-exhausted">已推薦所有${what}的詞彙<button class="reset-pool-btn" onclick="resetSuggestedPool()">↺ 重置</button></div>`;
                }
            } catch (e) {
                // 預期外的例外（資料形狀不對等）：留記錄、給白話提示，不讓 inline onclick 拋出未處理的 rejection
                lhWarn('AI 建議失敗', e);
                if (!stale()) showToast('建議詞產生失敗，請再按一次試試');
            } finally {
                // 任何出口（含提早 return、例外）都在這裡解鎖，不要在別處手動解鎖
                btn.toggleAttribute('disabled', false);
                loading.style.display = 'none';
                loading.textContent = 'AI 思考中…';
            }
        }

        // ===== 從歌詞自動生成情境與標籤 =====
        document.addEventListener('mouseup', (e) => {
            if (e.target.classList.contains('section-textarea')) {
                const sel = e.target.value.substring(e.target.selectionStart, e.target.selectionEnd).trim();
                lastLyricsSelection = sel || '';
            }
        });

        async function generateContextFromLyrics() {
            // 請求要等好幾秒：只記住是哪一首歌的 id，回來時重新找這首（WR-05）。
            // 等待期間別的分頁可能更新過、整份 songs 換成新物件，或這首歌被刪掉；抓著舊物件寫入會存不進去卻顯示成功
            const song = curSong();
            if (!song) return;
            const songId = song.id;
            const text = lastLyricsSelection ||
                song.sections.map(s => s.text.trim()).filter(Boolean).join('\n\n');

            if (!text) { showToast('左側歌詞是空的'); return; }

            // 已經有情境或標籤：先問要取代、擴充還是取消（取消就不打 AI，省額度）
            let mode = 'replace';
            if ((song.context || '').trim() || (song.hashtags || []).length) {
                mode = await lhAsk({
                    title: '這首歌已經有情境與標籤',
                    body: 'AI 整理出新的情境與標籤後，要怎麼處理現有內容？取代＝換成新的；擴充＝保留現有的，把新的接在後面（標籤不重複）。',
                    buttons: [{ label: '取消', value: null }, { label: '擴充', value: 'extend', kind: 'primary' }, { label: '取代', value: 'replace', kind: 'danger' }],
                });
                if (!mode) return;
            }

            const btn = document.querySelector('.context-refresh-btn');
            lhFxAnchorSet(btn, 'bulb');
            if (btn) { btn.disabled = true; }

            const prompt = `根據以下歌詞，只輸出下面兩行，不要其他文字：
                            情境：（用2到3句話描述歌曲的氛圍、情緒和場景，生動有畫面感，約40-60字）
                            標籤：標籤1,標籤2,標籤3,標籤4

                            不要加#符號，標籤之間用逗號分隔。

                            歌詞：
                            ${text.slice(0, 800)}`;

            try {
                // 沿用使用者選的模型 + 自動 fallback
                const tryList = aiTryList();
                let reply = null, lastErr = null;
                for (const m of tryList) {
                    try { reply = await callLLM(m, prompt); break; } catch (e) { lhWarn('情境生成模型失敗，換下一個', e); lastErr = e; }
                }
                if (!reply) throw lastErr || aiError(AI_FALLBACK_MSG);

                const target = songs.find(s => s.id === songId);
                if (!target) { showToast('這首歌已經不在了，結果沒有套用', 3000); return; }

                // 逐行解析，更穩健
                let gotContext = false, gotTags = false;
                for (const line of reply.split('\n')) {
                    const colon = line.indexOf('：') !== -1 ? '：' : ':';
                    const idx = line.indexOf(colon);
                    if (idx === -1) continue;
                    const key = line.slice(0, idx).replace(/\s/g, '');
                    const val = line.slice(idx + 1).trim();
                    if (!val) continue;

                    if (key.includes('情境') && !gotContext) {
                        const old = (target.context || '').trim();
                        target.context = mode === 'extend' && old ? old + '\n' + val : val;
                        gotContext = true;
                    } else if (key.includes('標籤') && !gotTags) {
                        const tags = lhParseTags(val);
                        if (tags.length) {
                            target.hashtags = mode === 'extend' ? [...new Set([...(target.hashtags || []), ...tags])] : tags;
                            gotTags = true;
                        }
                    }
                }
                if (gotContext || gotTags) {
                    markDirty(songId);
                    flushSongs();
                    // 使用者還停在這首歌才更新畫面
                    const now = curSong();
                    if (now && now.id === songId) {
                        const ctxEl = document.getElementById('contextDescription');
                        if (ctxEl) ctxEl.value = target.context;
                        renderHashtags();
                    }
                }
                showToast(gotContext || gotTags ? '情境與標籤已更新 ✓' : '格式異常，請再試一次');
            } catch(e) {
                lhWarn('情境生成失敗', e);
                showToast(e.plain ? e.message : '生成失敗，請再試一次', 4000);
            } finally {
                if (btn) { btn.disabled = false; }
            }
        }


        // ===== AI 會參考什麼（Andy 1-b）：右邊 AI 面板頂部的即時狀態列 =====
        // 0.98.06：三樣（標籤、情境、歌詞）都是開關按鈕，自己決定餵多少給 AI；歌詞送整首（或反白的那段）。
        // 預設：標籤、情境開著；有標籤或情境時歌詞先關著（省 token），都沒有才開歌詞。按過就照你按的（這次開著網頁期間）
        const _lhAiUse = { tags: null, context: null, lyrics: null };
        function lhAiUseOn(ref, st) {
            if (_lhAiUse[ref] !== null) return _lhAiUse[ref];
            return ref === 'lyrics' ? !(st && (st.tags || st.ctx)) : true;
        }
        function lhAiRefState() {
            const song = curSong();
            if (!song) return null;
            const tags = song.hashtags.length, tagList = song.hashtags.slice();
            const ctx = song.context.trim().length > 0;
            const full = song.sections.map(s => s.text.trim()).filter(Boolean).join('\n');
            const sel = lastLyricsSelection;
            const lines = full ? full.split('\n').filter(l => l.trim()).length : 0;
            return { tags, tagList, ctx, lines, sel: sel ? Array.from(sel).length : 0 };
        }

        function lhAiRefRender() {
            const bar = document.getElementById('aiRef');
            const st = lhAiRefState();
            if (!bar || !st) return;
            const items = [];
            const mk = (ref, text, title, toggle) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'ai-ref-item';
                b.dataset.ref = ref;
                b.textContent = text;
                if (toggle) {
                    const on = lhAiUseOn(ref, st);
                    b.setAttribute('aria-pressed', String(on));
                    b.title = (on ? '會送給 AI：' : '不送給 AI：') + title + '（點一下切換）';
                } else b.title = title;
                return b;
            };
            if (st.tags) items.push(mk('tags', st.tagList.map(t => '#' + t).join(' '), '標籤 ' + st.tagList.join('、'), true));
            if (st.ctx) items.push(mk('context', '情境', '情境描述', true));
            if (st.sel) items.push(mk('lyrics', '反白歌詞 ' + st.sel + ' 字', '你在歌詞裡反白的那段', true));
            else if (st.lines) items.push(mk('lyrics', '歌詞 ' + st.lines + ' 行', '整首歌詞', true));
            else if (items.length) {   // 還沒有歌詞：灰的「歌詞」，打不開
                const b = mk('lyrics', '歌詞', '還沒有歌詞', false);
                b.disabled = true;
                b.setAttribute('aria-pressed', 'false');
                items.push(b);
            }
            const label = document.createElement('span');
            label.className = 'ai-ref-label';
            if (items.length) {
                label.textContent = 'AI 會參考';
                bar.classList.remove('is-empty');
                bar.replaceChildren(label, ...items);
                _lhAiRefFitTags(bar, st.tagList);
            } else {
                label.textContent = '先寫幾句歌詞或加標籤，AI 會更懂你';
                bar.classList.add('is-empty');
                bar.replaceChildren(label, mk('context', '去寫 →', '打開左邊的標籤與歌詞', false));
            }
        }

        // ===== AI 用量（偏好設定 → AI）：一次建議幾個、送幾個候選詞、候選詞常用度；存在 lh:aiTune =====
        const LH_AI_TUNE_KEY = 'lh:aiTune';
        function lhAiTune() {
            const o = lhGetJSON(LH_AI_TUNE_KEY, {}, x => !!x && typeof x === 'object' && !Array.isArray(x));
            const num = (v, lo, hi, step, def) => Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v / step) * step)) : def;
            const n = num(o.n, 8, 60, 4, AI_TARGET);
            return { n, pool: Math.max(n, num(o.pool, 40, 1000, 20, AI_POOL_MAX)), freq: num(o.freq, 0, 95, 5, 40) };   // 常用度預設：只用前 60%
        }
        function lhAiTuneSync() {
            const t = lhAiTune();
            const set = (id, v, txt) => { const el = document.getElementById(id); if (el && document.activeElement !== el) el.value = v; const o = document.getElementById(id + 'Out'); if (o) o.textContent = txt; };
            set('aiTuneN', t.n, t.n + ' 個');
            set('aiTunePool', t.pool, '最多 ' + t.pool + ' 個');
            set('aiTuneFreq', t.freq, t.freq ? '只用前 ' + (100 - t.freq) + '%' : '不限');
        }
        (function _wireAiTune() {
            const box = document.getElementById('aiTune');
            if (!box) return;
            box.addEventListener('input', e => {
                const k = { aiTuneN: 'n', aiTunePool: 'pool', aiTuneFreq: 'freq' }[e.target.id];
                if (!k) return;
                const t = lhAiTune();
                t[k] = +e.target.value;
                lhSet(LH_AI_TUNE_KEY, JSON.stringify(t));
                lhAiTuneSync();
            });
            lhAiTuneSync();
        })();

        // 標籤：一行放得下就全列；放不下就少列幾個，後面寫「…共 n 項標籤」，一個都放不下就只寫「n 項標籤」
        function _lhAiRefFitTags(bar, list) {
            const b = bar.querySelector('[data-ref="tags"]');
            if (!b || !bar.offsetParent) return;   // 面板沒顯示時量不到，等它顯示（ResizeObserver）再量
            const oneLine = () => { const f = bar.firstElementChild.getBoundingClientRect(); return [...bar.children].every(c => c.getBoundingClientRect().top < f.bottom); };
            for (let k = list.length - 1; k >= 0 && !oneLine(); k--) {
                b.textContent = (k ? list.slice(0, k).map(t => '#' + t).join(' ') + ' …共 ' : '') + list.length + ' 項標籤';
            }
        }
        let _aiRefW = 0;
        new ResizeObserver(es => {
            const w = es[0].contentRect.width;
            if (w && w !== _aiRefW) { _aiRefW = w; lhAiRefRefresh(); }
        }).observe(document.getElementById('aiRef'));

        let _aiRefRaf = 0;
        function lhAiRefRefresh() {
            if (_aiRefRaf) return;
            _aiRefRaf = requestAnimationFrame(() => { _aiRefRaf = 0; lhAiRefRender(); });
        }
        // 打字、組字確認、反白都會改變要送的內容；模型在各自的監聽器裡已經更新，這裡只重畫狀態列
        for (const ev of ['input', 'compositionend', 'mouseup', 'keyup']) {
            document.addEventListener(ev, e => {
                if (e.target && e.target.closest && e.target.closest('#lyricsSections, #contextDescription')) lhAiRefRefresh();
            });
        }

        // 讓對應的區塊被看見：歌詞在左邊（桌機打開左面板、手機切到歌詞分頁）；標籤、情境就在 AI 建議下方。捲過去並閃一下
        function lhAiRefJump(ref) {
            const lp = document.getElementById('leftPanel');
            if (ref === 'lyrics' && lp && lp.classList.contains('collapsed')) {
                if (lhIsSheetMode()) mobileTab('lyrics');
                else toggleLeftPanel();
            }
            const cs = document.getElementById('contextSection');
            if (ref !== 'lyrics' && cs && cs.classList.contains('collapsed')) toggleContextSection();
            const target = document.getElementById(ref === 'tags' ? 'hashtagChips' : ref === 'context' ? 'contextDescription' : 'lyricsSections');
            if (!target) return;
            const box = ref === 'tags' ? target.closest('.hashtag-field') || target : target;   // 標籤串是 display: contents，捲動與閃框都用外層
            box.scrollIntoView({ block: 'nearest', behavior: lhReducedMotion() ? 'auto' : 'smooth' });
            lhFlash(box);
            // 滑鼠裝置直接把游標放進去；觸控不聚焦（避免鍵盤自己彈出來）
            if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
                const f = ref === 'tags' ? document.getElementById('hashtagInput') : ref === 'context' ? target : target.querySelector('.section-textarea');
                if (f) f.focus({ preventScroll: true });
            }
        }
        document.getElementById('aiRef')?.addEventListener('click', e => {
            const b = e.target.closest('.ai-ref-item');
            if (!b) return;
            if (!b.hasAttribute('aria-pressed')) { lhAiRefJump(b.dataset.ref); return; }
            _lhAiUse[b.dataset.ref] = b.getAttribute('aria-pressed') !== 'true';
            lhAiRefRender();
        });

        function lhReducedMotion() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }
        // 短暫的外框呼應（CSS .lh-flash）；重複觸發時重新播放
        function lhFlash(el) {
            if (!el) return;
            el.classList.remove('lh-flash');
            void el.offsetWidth;
            el.classList.add('lh-flash');
            setTimeout(() => el.classList.remove('lh-flash'), 1300);
        }
        // 按「提供詞語建議」時：狀態列與左邊被參考的區塊一起閃一下（左邊收著就只閃狀態列）
        function lhAiRefPulse() {
            const st = lhAiRefState();
            if (!st) return;
            document.querySelectorAll('#aiRef .ai-ref-item:not([aria-pressed="false"])').forEach(lhFlash);
            if ((st.tags && lhAiUseOn('tags', st)) || (st.ctx && lhAiUseOn('context', st))) lhFlash(document.getElementById('contextSection'));
            const lp = document.getElementById('leftPanel');
            if (!lp || lp.classList.contains('collapsed')) return;
            if (st.lines && lhAiUseOn('lyrics', st)) lhFlash(document.getElementById('lyricsSections'));
        }

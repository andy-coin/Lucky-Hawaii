// R2：偏好設定分頁式（tablist／tab／tabpanel）、「更多設定…」直達「韻腳地圖」、背景動畫開關
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { bootPage } from './helpers.mjs';
import { DEVICES, waitStill, hitMin } from './layout-lib.mjs';

const FIXTURE = JSON.parse(readFileSync(new URL('./fixtures/v096-localStorage.json', import.meta.url), 'utf8'));
const v2Storage = songs => ({ ...FIXTURE, 'lh:schema': '2', 'lh:songs': JSON.stringify(songs), 'lh:activeSong': songs[0].id, leftPanelCollapsed: 'false', rightPanelCollapsed: 'false' });
const song = { id: 's1', title: '測試歌', sections: [{ id: 'sa', type: 'verse', custom: '', color: '', height: null, label: '', text: '我望著遠方的光\n獨自站在窗', collapsed: false }], hashtags: [], context: '', createdAt: 1, updatedAt: 1 };
const TABS = ['外觀', '查詢與詞庫', '韻腳地圖', 'AI', '資料與備份', '說明與回饋'];
const tab = (page, name) => page.getByRole('tab', { name });
const selected = page => page.locator('#prefsTabs [aria-selected="true"]').textContent();

test('分頁：結構、無障礙屬性、每個設定都在某個分頁裡', async ({ browser }) => {
    const { context, page, errors } = await bootPage(browser, { wordlist: 'stub' });
    await page.locator('#settingsTrigger').click();
    await expect(page.getByRole('tablist', { name: '設定分類' })).toBeVisible();
    expect(await page.getByRole('tab').allTextContents()).toEqual(TABS);
    expect(await selected(page), '第一次打開＝第一個分頁').toBe('外觀');
    await expect(tab(page, '外觀')).toBeFocused();
    // 每個 tab 指向一個 tabpanel，panel 也指回來；只有選到的那個看得到；只有選到的 tab 在 Tab 順序裡
    const rel = await page.evaluate(() => [...document.querySelectorAll('#prefsTabs [role=tab]')].map(t => {
        const p = document.getElementById(t.getAttribute('aria-controls'));
        return [p.getAttribute('role'), p.getAttribute('aria-labelledby') === t.id, t.getAttribute('aria-selected'), p.hidden, t.tabIndex];
    }));
    expect(rel).toEqual([['tabpanel', true, 'true', false, 0], ...Array(5).fill(['tabpanel', true, 'false', true, -1])]);
    // 原本的設定都還在（id 不變），各在自己的分頁
    const where = await page.evaluate(() => Object.fromEntries(['sBgColor1', 'sContainerBg', 'sTextColor', 'sHighlightColor', 'showPinyin', 'highlightSearch', 'hideRare', 'filterDuplicate', 'lexiconPackList', 'byokProvider', 'byokKey', 'aiTune', 'snapList', 'mapSettingsSection', 'importFileInput']
        .map(id => [id, document.getElementById(id)?.closest('[role=tabpanel]')?.id ?? null])));
    expect(where).toEqual({
        sBgColor1: 'prefsPanel-look', sContainerBg: 'prefsPanel-look', sTextColor: 'prefsPanel-look', sHighlightColor: 'prefsPanel-look',
        showPinyin: 'prefsPanel-search', highlightSearch: 'prefsPanel-search', hideRare: 'prefsPanel-search', filterDuplicate: 'prefsPanel-search', lexiconPackList: 'prefsPanel-search', byokProvider: 'prefsPanel-ai', byokKey: 'prefsPanel-ai', aiTune: 'prefsPanel-ai',
        snapList: 'prefsPanel-data', mapSettingsSection: 'mapSettingsSection', importFileInput: null,
    });
    const btnTab = async text => page.locator('.settings-dropdown button', { hasText: text }).first().evaluate(b => b.closest('[role=tabpanel]').id);
    expect(await btnTab('重設顏色!')).toBe('prefsPanel-look');
    expect(await btnTab('匯出全部專案')).toBe('prefsPanel-data');
    expect(await btnTab('從檔案匯入')).toBe('prefsPanel-data');
    expect(await btnTab('匯出設定外觀')).toBe('prefsPanel-data');   // 0.98.21：「清除字庫 local 覆寫」拿掉，位置給儲存空間
    expect(await btnTab('重看功能導覽')).toBe('prefsPanel-help');
    expect(await page.locator('.settings-feedback-btn').evaluate(b => b.closest('[role=tabpanel]').id)).toBe('prefsPanel-help');   // 2026-11-25「意見回饋」改名「回饋」（字面會撞到分頁「說明與回饋」）
    // 點分頁切換
    await tab(page, '資料與備份').click();
    await expect(page.locator('#prefsPanel-data')).toBeVisible();
    await expect(page.locator('#prefsPanel-look')).toBeHidden();
    await expect(tab(page, '資料與備份')).toHaveAttribute('aria-selected', 'true');
    // 「關於」已併進說明分頁：不再有獨立按鈕或浮層，內文直接在分頁上
    await tab(page, '說明與回饋').click();
    await expect(page.getByRole('button', { name: '關於好韻器' })).toHaveCount(0);
    await page.evaluate(() => toggleAbout());
    await expect(page.locator('#aboutOverlay')).toHaveClass(/show/);   // 「i」鈕自己一頁，不跳設定
    await expect(page.locator('#aboutContent')).toContainText('希望能幫助大家想出絕妙好詞');
    await expect(page.locator('#aboutContent a[href="donate.html"]')).toHaveCount(1);   // 2026-12-12 Andy：i 頁的贊助
    await expect(page.locator('#aboutContent .about-faq')).toHaveCount(0);    // 0.99 Andy：FAQ 只在說明與回饋
    await page.evaluate(() => closeAbout({ target: document.getElementById('aboutOverlay'), currentTarget: document.getElementById('aboutOverlay') }));
    await expect(page.locator('#prefsPanel-help .about-intro')).toBeHidden();
    await page.evaluate(() => { document.querySelector('#prefsPanel-help .about-ver').textContent = ''; lhPrefsSelectTab('help'); });
    await expect(page.locator('#prefsPanel-help .about-ver')).not.toBeEmpty();   // 開過「i」再開分頁：版本號照樣寫上（0.99 bug）   // 說明與回饋：標題、版本，接著就是 FAQ
    await expect(page.locator('#prefsPanel-help .faq-item')).toHaveCount(6);
    // 每題答案跟「詞庫從哪裡來？」同一款框
    await page.locator('#prefsPanel-help .faq-item summary').first().click();
    const look = sel => page.locator(sel).first().evaluate(el => { const c = getComputedStyle(el); return [c.fontSize, c.borderTopWidth, c.borderRadius, c.backgroundColor, c.color, c.paddingLeft]; });
    expect(await look('#prefsPanel-help .faq-item > p')).toEqual(await look('#prefsPanel-help .faq-pack > p'));
    expect(errors).toEqual([]);
    await context.close();
});

test('分頁：方向鍵、Home、End 切換（頭尾相接），Tab 進到分頁內容', async ({ browser }) => {
    const { context, page, errors } = await bootPage(browser, { wordlist: 'stub' });
    await page.evaluate(() => toggleSettings());
    await expect(tab(page, '外觀')).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(tab(page, '查詢與詞庫')).toBeFocused();
    expect(await selected(page)).toBe('查詢與詞庫');
    await expect(page.locator('#prefsPanel-search')).toBeVisible();
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    expect(await selected(page), '左到頭繞到最後').toBe('說明與回饋');
    await page.keyboard.press('Home');
    expect(await selected(page)).toBe('外觀');
    await page.keyboard.press('End');
    expect(await selected(page)).toBe('說明與回饋');
    await page.keyboard.press('ArrowDown');
    expect(await selected(page), '下＝下一個').toBe('外觀');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    expect(await selected(page)).toBe('韻腳地圖');
    await expect(page.locator('#mapSettingsSection .lm-preview')).toBeAttached();   // 鍵盤切到也會建內容
    // Tab 從分頁鈕離開，下一站在分頁內容裡（不是別的分頁鈕）
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement.closest('#mapSettingsSection'))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.locator('#settingsOverlay')).not.toHaveClass(/show/);
    expect(errors).toEqual([]);
    await context.close();
});

test('分頁：「更多設定…」直接到「韻腳地圖」，齒輪回到上次的分頁', async ({ browser }) => {
    const { context, page, errors } = await bootPage(browser, { wordlist: 'stub', storage: v2Storage([song]) });
    await page.locator('#rhymeMenuBtn').click();
    await page.locator('#rhymeMenu .rm-more').click();
    await expect(page.locator('#rhymeMenu')).toBeHidden();
    await expect(page.locator('#settingsOverlay')).toHaveClass(/show/);
    expect(await selected(page)).toBe('韻腳地圖');
    await expect(tab(page, '韻腳地圖')).toBeFocused();
    await expect(page.locator('#mapSettingsSection .lm-preview')).toBeVisible();
    expect(await page.locator('#mapSettingsSection').evaluate(e => e.scrollTop), '從最上面開始').toBe(0);
    // 換到別的分頁再關，齒輪打開回到那一頁；「更多設定…」不管上次在哪都到韻腳
    await tab(page, '查詢與詞庫').click();
    await page.keyboard.press('Escape');
    await page.locator('#settingsTrigger').click();
    expect(await selected(page)).toBe('查詢與詞庫');
    await page.keyboard.press('Escape');
    await page.locator('#rhymeMenuBtn').click();
    await page.locator('#rhymeMenu .rm-more').click();
    expect(await selected(page)).toBe('韻腳地圖');
    // 已經開著時再叫一次：還是開著、還是韻腳
    await tab(page, '外觀').click();
    await page.evaluate(() => lhMapOpenPrefs());
    await expect(page.locator('#settingsOverlay')).toHaveClass(/show/);
    expect(await selected(page)).toBe('韻腳地圖');
    expect(errors).toEqual([]);
    await context.close();
});

test('分頁：手機上分頁列橫向捲動、每個分頁夠高、選到的看得到、整頁不左右捲', async ({ browser }) => {
    const { context, page, errors } = await bootPage(browser, { device: DEVICES.phone, wordlist: 'stub' });
    await page.evaluate(() => toggleSettings());
    await waitStill(page);
    const tabs = page.locator('#prefsTabs [role=tab]');
    for (let i = 0; i < TABS.length; i++) {
        const b = await tabs.nth(i).boundingBox();
        expect(b.height, TABS[i] + ' 高度').toBeGreaterThanOrEqual(await hitMin(page) - 0.5);
    }
    const list = await page.locator('#prefsTabs').evaluate(n => ({ sw: n.scrollWidth, cw: n.clientWidth, ox: getComputedStyle(n).overflowX }));
    if (list.sw > list.cw + 1) expect(list.ox).toBe('auto');
    await tabs.nth(TABS.length - 1).tap();
    const inView = await page.evaluate(() => { const t = document.getElementById('prefsTab-help').getBoundingClientRect(), l = document.getElementById('prefsTabs').getBoundingClientRect(); return t.left >= l.left - 1 && t.right <= l.right + 1; });
    expect(inView, '選到的最後一個分頁整個看得到').toBe(true);
    await expect(page.locator('#prefsPanel-help')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    expect(errors).toEqual([]);
    await context.close();
});

test('外觀：背景動畫與特效滑桿五級（預設 3，拉了呼叫 lhFxSetLevel、存 lh:bgFx）', async ({ browser }) => {
    const { context, page, errors } = await bootPage(browser, { wordlist: 'stub' });
    await page.evaluate(() => toggleSettings());
    const r = page.getByRole('slider', { name: /背景動畫/ });
    await expect(r).toBeVisible();
    expect(await page.evaluate(() => lhFxLevel())).toBe(3);
    await expect(page.locator('#prefsFxRange')).toHaveAttribute('aria-valuetext', '精緻');
    await r.fill('1');
    expect(await page.evaluate(() => [lhFxLevel(), lhBgFxIsOn(), localStorage.getItem('lh:bgFx')])).toEqual([1, false, '1']);
    await expect(page.locator('#prefsFxRange')).toHaveAttribute('aria-valuetext', '簡單');
    await r.fill('5');
    expect(await page.evaluate(() => [lhFxLevel(), lhBgFxIsOn()])).toEqual([5, true]);
    await expect(page.locator('#prefsFxRange')).toHaveAttribute('aria-valuetext', '浮誇');
    expect(errors).toEqual([]);
    await context.close();
});

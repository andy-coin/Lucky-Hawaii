"""英文詞彙附加包：en-7000.json（Andy 整理的大考中心 111 版 7000 字＋補充字）→ data/packs/v10-en/。
來源每筆：[英文, 常用度前%, 級別, 音節數, 拼字（-分段）, 聲母（每音節）, 韻（每音節）, 另一種聽法（每音節 / 分開，第一個是主選）]。
輸出每行 {"w","z","p","s"}：
  z＝每音節注音（空白分開）。聲母欄是 ㄧ、ㄨ、ㄤ… 這種滑音或母音開頭的，當作沒有子音，只留韻。英文沒有聲調，不加調號。
  p＝常用度換成主詞庫的尺度：英文前 x% → 主詞庫常用度第 (1−x%) 分位，兩邊混排才公平。
  s＝拼字分段（go-ing），AI 參考列用。另一種聽法不收：拿來比對會讓 ㄢ／ㄣ／ㄤ 互押（1.1 Andy 實測）。
FIX＝Andy 實測改的讀音（整串 z，蓋過字表）；-day 結尾一律ㄟ、com-／con- 一律ㄤ、首音節 -an／-am 一律ㄣ。
最後把 v10-en 加進 data/packs/index.json 的附加包（make_packs.py 重跑時會保留）。"""
import hashlib, json
from pathlib import Path
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
PACKS = ROOT / 'data/packs'
PID, NAME, DESC = 'v10-en', '英文詞彙', '高中 7000 單字與常用口語'
CONS = set('ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙ')
FIX = {'complete': 'ㄎㄤ ㄌㄧ', 'wednesday': 'ㄨㄣ ㄉㄟ',
       'fantastic': 'ㄈㄣ ㄊㄝ ㄊㄧ', 'champion': 'ㄔㄨㄣ ㄆㄧㄣ', 'hamburger': 'ㄏㄣ ㄅㄦ ㄍㄦ'}

zp = sorted(json.loads(l)['p'] for f in sorted((PACKS / 'v10').glob('c*.json')) for l in open(f, encoding='utf-8'))
def p_of(pct): return zp[min(len(zp) - 1, int(max(0.02, 1 - pct / 100) * len(zp)))]

rows = []
for w, pct, _lv, n, spell, ini, fin, alt in json.loads((HERE / 'en-7000.json').read_text(encoding='utf-8')):
    I, F = ini.split('-'), fin.split('-')
    if spell.endswith('day'): F[-1] = 'ㄟ'   # 星期幾的 -day 字表標成ㄧ（Wednesday 那類），一律ㄟ
    S = spell.split('-')
    if n > 1 and S[0] in ('com', 'con') and F[0] == 'ㄣ': F[0] = 'ㄤ'          # 輕讀的 com-／con- 也聽成ㄤ（complete，1.1 Andy）
    if n > 1 and S[0][-2:] in ('an', 'am') and F[0] == 'ㄢ': F[0] = 'ㄣ'       # 首音節 -an／-am 聽成ㄣ（candy、fantastic，1.1 Andy）
    assert len(I) == len(F) == n, w
    d = {'w': w, 'z': FIX.get(w) or ' '.join((i if i in CONS else '') + f for i, f in zip(I, F)), 'p': p_of(pct), 's': spell}
    rows.append(d)
rows.sort(key=lambda d: d['w'])
b = ''.join(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n' for d in rows).encode('utf-8')
out = PACKS / PID
out.mkdir(exist_ok=True)
(out / 'c00.json').write_bytes(b)
h = hashlib.sha256(b).hexdigest()
meta = {'id': PID, 'name': NAME, 'description': DESC, 'version': 'en.' + h[:10], 'hash': h, 'entries': len(rows), 'chunks': 1}
(out / 'meta.json').write_text(json.dumps(meta, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

idx_p = PACKS / 'index.json'
idx = json.loads(idx_p.read_text(encoding='utf-8'))
entry = {'id': PID, 'name': NAME, 'description': DESC, 'entries': len(rows), 'meta': f'data/packs/{PID}/meta.json',
         'chunkPattern': f'data/packs/{PID}/c{{NN}}.json', 'parent': 'v10'}
idx['addons'] = [a for a in idx['addons'] if a['id'] != PID] + [entry]
idx_p.write_text(json.dumps(idx, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(PID, len(rows), meta['version'])

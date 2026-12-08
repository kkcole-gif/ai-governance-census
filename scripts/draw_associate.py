"""Stratum 10: associate's colleges, added 2026-12-07.

Usage: python draw_associate.py 2025-Public-Data-File.xlsx out.csv

Population: public and private nonprofit institutions in the 50 states and DC with an
associate or associate/baccalaureate award-level focus (2025 Carnegie ic2025alf 1 or 2), in a
Mixed or Professions-focused Institutional Classification (codes 1 to 20), with no R1 or R2
designation. Puerto Rico associate colleges stay outside, as in the Puerto Rico stratum.
Institutions already in the census (Austin Community College District, stratum 9) are left
out of the pool. Draw: 40, proportional to control with largest-remainder rounding, simple
random sample within each control cell sorted by UNITID. The draw uses its own generator,
random.Random("20261023-associate"), so the draws of build_frame.py are unchanged.

Extension, 2026-12-08: the sample rises to 80. The first 40 stand as drawn. The same generator
continues, allocates 80 proportionally to control with largest-remainder rounding, and draws the
difference from each control cell's institutions not already drawn. Rows from the extension carry
the Draw value "random, proportional by control (extension to 80)".
"""
import openpyxl, random, collections, csv, sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])

src, out = sys.argv[1], sys.argv[2]
rows = list(openpyxl.load_workbook(src, read_only=True)['data'].iter_rows(values_only=True))
h = rows[0]; ix = {k: i for i, k in enumerate(h)}
d = [r for r in rows[1:] if r[ix['unitid']] is not None]
STATES = {'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','District of Columbia','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming'}
CONTROL = {1:'Public',2:'Private not-for-profit',3:'Private for-profit'}
ALF = {1:'Associate',2:'Associate/Baccalaureate'}
SETTING = {1:'Highly residential',2:'Primarily residential',3:'Residential',4:'Primarily non-residential',5:'Primarily online',6:'Online and on-campus learning',7:'Mostly full-time, not residential',8:'Mostly part-time, not residential',9:'Graduate-focused'}
SIZE = {1:'Very Small',2:'Small',3:'Medium',4:'Large',5:'Very Large'}
IN_CENSUS = {'Austin Community College District'}

pool = [r for r in d if r[ix['stabbr']] in STATES and r[ix['control']] in (1, 2)
        and r[ix['ic2025alf']] in (1, 2) and r[ix['research2025']] not in (1, 2)
        and r[ix['ic2025']] is not None and 1 <= r[ix['ic2025']] <= 20
        and r[ix['instnm']] not in IN_CENSUS]
rng = random.Random('20261023-associate')
N = 40
groups = collections.defaultdict(list)
for r in pool: groups[r[ix['control']]].append(r)
quotas = {k: N * len(v) / len(pool) for k, v in groups.items()}
alloc = {k: int(q) for k, q in quotas.items()}
for k, _ in sorted(quotas.items(), key=lambda kv: -(kv[1] - int(kv[1])))[:N - sum(alloc.values())]: alloc[k] += 1
drawn = []
for k in sorted(groups):
    drawn += rng.sample(sorted(groups[k], key=lambda r: r[ix['unitid']]), alloc[k])
first = {r[ix['unitid']] for r in drawn}
N2 = 80
q2 = {k: N2 * len(v) / len(pool) for k, v in groups.items()}
a2 = {k: int(q) for k, q in q2.items()}
for k, _ in sorted(q2.items(), key=lambda kv: -(kv[1] - int(kv[1])))[:N2 - sum(a2.values())]: a2[k] += 1
ext = []
for k in sorted(groups):
    rest = sorted([r for r in groups[k] if r[ix['unitid']] not in first], key=lambda r: r[ix['unitid']])
    ext += rng.sample(rest, a2[k] - alloc[k])
extids = {r[ix['unitid']] for r in ext}
drawn += ext
drawn.sort(key=lambda r: r[ix['instnm']])
print('population', len(pool), {CONTROL[k]: len(v) for k, v in groups.items()}, 'allocation', {CONTROL[k]: v for k, v in alloc.items()}, 'at 80', {CONTROL[k]: v for k, v in a2.items()})
cols = ['Stratum','Draw','UNITID','Institution','City','State','Control','Award level focus','Institutional classification 2025','Research designation 2025','Size','Setting','HBCU','HSI','Tribal','Land-grant','In existing corpus','Website']
with open(out, 'w', newline='') as f:
    w = csv.DictWriter(f, cols); w.writeheader()
    for r in drawn:
        w.writerow({'Stratum': '10 Associate sample', 'Draw': 'random, proportional by control' + (' (extension to 80)' if r[ix['unitid']] in extids else ''), 'UNITID': r[ix['unitid']],
            'Institution': r[ix['instnm']], 'City': r[ix['city']], 'State': r[ix['stabbr']], 'Control': CONTROL[r[ix['control']]],
            'Award level focus': ALF[r[ix['ic2025alf']]], 'Institutional classification 2025': r[ix['ic2025name']],
            'Research designation 2025': r[ix['research2025name']], 'Size': SIZE.get(r[ix['ic2025size']]), 'Setting': SETTING.get(r[ix['setting2025']]),
            'HBCU': 'Yes' if r[ix['hbcu']] == 1 else '', 'HSI': 'Yes' if r[ix['hsi']] == 1 else '', 'Tribal': 'Yes' if r[ix['tribal']] == 1 else '',
            'Land-grant': 'Yes' if r[ix['landgrant']] == 1 else '', 'In existing corpus': '', 'Website': ''})

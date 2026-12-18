import json,pathlib,re
p=pathlib.Path(__file__).resolve().parents[1]/'src'
e=json.loads((p/'extracted.json').read_text())
def rows(n):return [l.split('|') for l in (p/n).read_text().splitlines() if l.strip()]
sv=rows('services.psv'); ns=rows('skill-notes.psv'); sc=rows('scenarios.psv'); mu=rows('multi.psv'); fu=rows('fundamentals.psv')
assert len(sv)==105 and len({r[0] for r in sv})==105
assert set(r[0] for r in sv)==set(r['name'] for r in e['services'])
assert all(len(r)==7 and all(x.strip() for x in r) for r in sv)
assert len(ns)==115 and set(r[0] for r in ns)==set(r['id'] for r in e['skills'])
assert all(len(r)==2 and r[1].strip() for r in ns)
assert all(len(r)==10 and all(x.strip() for x in r) and len(set(r[2:6]))==4 for r in sc)
assert all(len(r)==11 and all(x.strip() for x in r) and len(set(r[2:7]))==5 for r in mu)
assert all(len(r)==4 for r in fu)
names={r[0] for r in sv}
assert all(name in names for r in sv for name in r[-1].split(';'))
print(f'PASS: {len(sv)}/105 service entries, {len(ns)}/115 skill statements, {len(sc)} single-response and {len(mu)} multiple-response scenarios, {len(fu)} expanded topics, valid related services.')

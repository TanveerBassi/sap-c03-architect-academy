import fitz,re,json,unicodedata,sys,subprocess
from pathlib import Path
if len(sys.argv)!=3: raise SystemExit('Usage: python scripts/extract.py REVISION_PDF EXAM_GUIDE_PDF')
rev=fitz.open(sys.argv[1])
def norm(s):return ' '.join(unicodedata.normalize('NFKC',s).split())
rows=[];keywords=[];cat='Compute and containers'
for pi,p in enumerate(rev):
 if not 2<=pi<=31:continue
 headings=[(b[1],norm(b[4]).split('. ',1)[1]) for b in p.get_text('blocks') if b[0]<48 and re.match(r'^\d+\. ',b[4]) and b[1]>30]
 fills=sorted([d for d in p.get_drawings() if d['type']=='f' and 41<d['rect'].x0<43 and d['rect'].width>500],key=lambda x:x['rect'].y0)
 for i,d in enumerate(fills):
  r=d['rect']
  if d['fill'][0]>.3:continue
  before=[(y,t) for y,t in headings if y<r.y0]
  if before:cat=before[-1][1]
  xs=[(s['bbox'][0],s['text']) for b in p.get_text('dict',clip=r)['blocks'] if 'lines' in b for l in b['lines'] for s in l['spans']]
  xs.sort()
  # header text begins at each column
  starts=sorted({round(x,1)-6 for x,t in xs if x>=48})
  if len(starts) not in (2,3):continue
  h=norm(p.get_text(clip=r))
  end=r.y1
  for nd in fills[i+1:]:
   nr=nd['rect']
   if nd['fill'][0]<.3 or abs(nr.y0-end)>.5: break
   vals=[]
   for j,x in enumerate(starts):
    rr=fitz.Rect(x,nr.y0,starts[j+1] if j+1<len(starts) else nr.x1,nr.y1)
    vals.append(norm(p.get_text(clip=rr)))
   if all(vals):
    if h.startswith(('If the exam mentions','Exam wording')):keywords.append(dict(clue=vals[0],answer=vals[1]))
    elif pi<28 and not h.startswith('Step '):
     rows.append(dict(title=vals[0],summary=vals[1],exam=vals[2] if len(vals)==3 else vals[1],category=cat,page=pi+1))
   end=nr.y1
 if headings:cat=headings[-1][1]
guide=subprocess.check_output(['pdftotext','-layout',sys.argv[2],'-'],text=True)
guide=unicodedata.normalize('NFKC',guide)
# remove headers/footers and page breaks
lines=[]
for l in guide.splitlines():
 l=l.strip()
 if not l or l.startswith('AWS Certified Solutions Architect - Professional') or re.search(r'\s{4,}\d+$',l):continue
 lines.append(l)
g='\n'.join(lines)
skills=[]
for m in re.finditer(r'• Skill (\d\.\d+\.\d+):\s*(.*?)(?=\n(?:• Skill |Task \d\.\d+:|Content Domain \d:|In-Scope and Out-of-Scope Services and Features|• Task |$))',g,re.S):
 t=norm(m[2]);skills.append(dict(id=m[1],text=t))
skills=list({a['id']:a for a in skills}.values())
start=g.index('Analytics\n• Amazon AppFlow')
end=g.index('Out-of-scope AWS services and features\nThe following list',start)
services=[];group=''
for l in g[start:end].splitlines():
 if l.startswith('• '):services.append(dict(name=l[2:],category=group))
 elif not l.startswith('In-scope AWS services') and not l.startswith('Task '):group=l
print('rows',len(rows),'keywords',len(keywords),'skills',len(skills),'services',len(services))
for i in rows: print(i['title'],'|',i['category'],'|',i['summary'][:55], '|',i['exam'][:55])
Path('src/extracted.json').write_text(json.dumps(dict(rows=rows,keywords=keywords,skills=skills,services=services),ensure_ascii=False,indent=2))

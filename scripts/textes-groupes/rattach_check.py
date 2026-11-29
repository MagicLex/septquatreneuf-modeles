# First signatory of each cited amendment or bill, checked against the Assemblée's 2027 declarations (txt/partis2027.txt, from
# https://www2.assemblee-nationale.fr/deputes/liste/partis-politiques?annee=2027, the url field of data/rattachements.js).
import re,json,sys,importlib.util,os,unicodedata
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
dep=json.load(open(S+"/out/rattach.json"))
strip=lambda s:"".join(c for c in unicodedata.normalize("NFD",s.lower()) if unicodedata.category(c)!="Mn")
def first(src_files):
    t=" ".join(open(f"{S}/txt/{f}.txt",errors="replace").read() for f in src_files); t=re.sub(r"\s+"," ",t)
    m=re.search(r"présenté(?:e)? par (M\.|Mme) ([^,.]+?)(?:,| et |\s*-{3,}| \(|$)",t)
    return (m.group(1)+" "+m.group(2)).strip() if m else None
def declared(sig):
    if not sig: return None
    k=strip(sig)
    c=[(n,v) for n,v in dep.items() if strip(n)==k]
    if not c:
        parts=k.split(" ",1)
        c=[(n,v) for n,v in dep.items() if strip(n).split(" ",1)[0]==parts[0] and strip(n).split(" ")[-1]==k.split(" ")[-1]]
    return c[0] if c else None
out=[]
for rowsfile in sys.argv[1:]:
    spec=importlib.util.spec_from_file_location("rows",S+"/bin/"+rowsfile); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    for src,(lab,url,files) in m.SRC.items():
        if src.startswith("cb") or src=="pcfHome" or src.startswith("udrA"): continue
        sig=first(files); d=declared(sig)
        out.append((src,sig,d))
json.dump(out,open(S+"/out/rattach_check.json","w"),ensure_ascii=False)
for o in out: print(o)

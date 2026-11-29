# usage: python3 -I verify.py BIN_DIR TXT_DIR
# Strict check: each « » extract (rows R and hors H, and each exclusion label) is a substring of the whitespace-normalised
# text of its source, on one page. Also checks that no cited source text contains « de repli » or « d'appel ».
import sys,re,importlib.util,os,json
bin_dir,txt_dir=sys.argv[1],sys.argv[2]
spec=importlib.util.spec_from_file_location("rows",os.path.join(bin_dir,os.environ.get("ROWS","rows.py"))); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
norm=lambda s:re.sub(r"\s+"," ",s).strip()
def pages(src):
    out=[]
    for f in m.SRC[src][2]:
        txt=open(os.path.join(txt_dir,f+".txt"),errors="replace").read()
        out+= [(f,k,norm(p)) for k,p in enumerate(txt.split("\f"),1)]
    return out
fails=0; n=0
for kind,items in (("ligne",m.R),("hors",m.H),("contrôle",getattr(m,"C",[]))):
    for i,row in enumerate(items):
        n+=1; ex=norm(row["extrait"]); hit=[(f,k) for f,k,t in pages(row["src"]) if ex in t]
        if hit: row["page"]=hit[0][1]
        else: fails+=1; print("FAIL",kind,i,row.get("party"),row.get("mesure",row.get("label")),ex[:80])
# exclusion labels against the open-data text kept in out/excl_labels.json (uid -> text)
EX=os.path.join(os.path.dirname(txt_dir.rstrip("/")),"out",os.environ.get("EXCL","excl_rows.json"))
nex=0
if os.path.exists(EX):
    for e in json.load(open(EX)):
        nex+=1; n+=1
        if norm(e["label"]) not in norm(e["text"]): fails+=1; print("FAIL exclusion",e["id"],e["label"][:60])
bad=[]
for src in m.SRC:
    for f in m.SRC[src][2]:
        t=norm(open(os.path.join(txt_dir,f+".txt"),errors="replace").read())
        if re.search(r"de repli|d.appel",t,re.I): bad.append(f)
print(f"{n} extraits ({len(m.R)} lignes, {len(m.H)} hors, {len(getattr(m,'C',[]))} contrôles, {nex} exclusions), {fails} échecs ; sources citées contenant « de repli » ou « d'appel » : {bad or 'aucune'}")
json.dump({"n":n,"fails":fails,"lignes":len(m.R),"hors":len(m.H),"controles":len(getattr(m,"C",[])),"exclusions":nex,"bad":bad},open(os.path.join(os.path.dirname(txt_dir.rstrip("/")),"out",os.environ.get("OUT","verify.json")),"w"))

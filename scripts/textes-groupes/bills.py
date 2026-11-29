import zipfile, json, collections, sys
O=sys.argv[1]; OUT=sys.argv[2]
G = {"PO845401":"RN","PO845425":"DR","PO872880":"UDR","PO845514":"GDR"}
m=json.load(open(O+"/out/groupmap.json")); gm=m["gm"]; obs=m["obs"]
def aslist(x): return x if isinstance(x,list) else ([] if x is None else [x])
VALID=set(g for v in obs.values() for g in v)
def group(a,date):
    c=[(d,o) for (o,d,f) in gm.get(a,[]) if d and d<=date and (not f or f>=date)]
    if c:
        c.sort(); top=[o for (d,o) in c if d==c[-1][0]]
        if len(set(top))==1: return top[0],"AMO"
    if len(set(obs.get(a,[])))==1: return obs[a][0],"obs"
    return None,"ambig"
z=zipfile.ZipFile(O+"/dossiers/Dossiers_Legislatifs.json.zip")
rows=[];unres=collections.Counter()
for n in z.namelist():
    if not n.startswith("json/document/"): continue
    d=json.loads(z.read(n))["document"]; uid=d["uid"]
    if not uid.startswith("PIONANR5L17B"): continue
    dep=((((d.get("cycleDeVie") or {}).get("chrono") or {}).get("dateDepot")) or "")[:10]
    au=aslist((d.get("auteurs") or {}).get("auteur"))
    if not au: continue
    a=(au[0].get("acteur") or {}).get("acteurRef") if isinstance(au[0].get("acteur"),dict) else None
    if not a: unres["organe"]+=1; continue
    g,how=group(a,dep)
    if not g: unres[how]+=1; continue
    if g in G: rows.append({"uid":uid,"num":d["notice"]["numNotice"],"date":dep,"grp":G[g],"how":how,"titre":d["titres"]["titrePrincipal"]})
print(collections.Counter(r["grp"] for r in rows), dict(unres))
json.dump(rows,open(OUT,"w"),ensure_ascii=False)

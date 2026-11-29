# Extract amendments of the RN, DR, UDR and GDR groups (17th legislature, all dates) from the AN open data archive.
import sys, zipfile, json, re, html
zpath, out = sys.argv[1], sys.argv[2]
G = {"PO845401":"RN","PO845425":"DR","PO872880":"UDR","PO845514":"GDR"}
def clean(s):
    if not isinstance(s,str): return ""
    s = re.sub(r"<[^>]+>"," ",s)
    s = html.unescape(s).replace(" "," ")
    return re.sub(r"\s+"," ",s).strip()
n=kept=0; by={}
with zipfile.ZipFile(zpath) as z, open(out,"w") as o:
    for name in z.namelist():
        if not name.endswith(".json"): continue
        n+=1
        d = json.loads(z.read(name))["amendement"]
        au = d["signataires"]["auteur"]
        g = au.get("groupePolitiqueRef")
        if not isinstance(g,str) or g not in G: continue
        dep = d["cycleDeVie"].get("dateDepot"); dep = dep if isinstance(dep,str) else ""
        c = d["corps"]["contenuAuteur"]
        div = d["pointeurFragmentTexte"].get("division")
        rec = {"uid":d["uid"],"txt":d["texteLegislatifRef"],"num":d["identification"]["numeroLong"],"pref":d["identification"].get("prefixeOrganeExamen"),
               "grp":G[g],"auteur":au.get("acteurRef"),"date":dep,"sort":(d["cycleDeVie"].get("sort") if isinstance(d["cycleDeVie"].get("sort"),str) else None),
               "disp":clean(c.get("dispositif")),"expo":clean(c.get("exposeSommaire")),
               "art":(div or {}).get("articleDesignation") if isinstance(div,dict) else None}
        o.write(json.dumps(rec,ensure_ascii=False)+"\n"); kept+=1; by[G[g]]=by.get(G[g],0)+1
print("entries",n,"kept",kept,by)

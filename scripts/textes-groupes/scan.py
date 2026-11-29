# Topic scan of RN/DR/UDR/GDR amendments (not repli/appel) and bills. usage: scan.py GROUP TOPIC[,TOPIC] [maxlines] [since YYYY-MM-DD]
import json, re, sys, unicodedata
def norm(s):
    s=s.replace("’","'").replace("‘","'").replace("‑","-").replace("–","-").replace("‐","-").lower()
    return "".join(c for c in unicodedata.normalize("NFD",s) if unicodedata.category(c)!="Mn")
T={
"age":r"age legal|age d'ouverture|age de depart|age minimum de depart|age de la retraite",
"duree":r"duree d'assurance|duree de cotisation|trimestres? (requis|de cotisation)|annuites",
"indexpens":r"(revalorisation|indexation|desindexation|revaloriser|indexer)\w*.{0,80}(pensions?|retraites?)|(pensions?|retraites?).{0,80}(revalorisation|indexation|indexer|indexees?)",
"mico":r"minimum vieillesse|\baspa\b|minimum contributif|allocation de solidarite aux personnes agees",
"point":r"point d'indice|valeur du point",
"classes":r"eleves par classe|effectifs? (par|des|dans les) classes?|dedoublement",
"smic":r"\bsmic\b|salaire minimum",
"tvaenergie":r"tva.{0,120}(energie|electricite|gaz|carburant|fioul|bois)|(energie|electricite|gaz|carburant|fioul).{0,120}tva",
"tvaess":r"tva.{0,150}(premiere necessite|produits? essentiels|produits? alimentaires|alimentation)|(premiere necessite|produits? essentiels).{0,150}tva",
"tvatransp":r"tva.{0,100}transports? (public|en commun|collectif|du quotidien)",
"apl":r"\bapl\b|aide personnalisee au logement|aides? au logement",
"logsoc":r"logements? sociau[xl]|construction de logements|logements par an",
"ptz":r"pret a taux zero|\bptz\b",
"rls":r"reduction de loyer de solidarite|\brls\b",
"vss":r"violences sexistes|violences faites aux femmes|violences conjugales",
"musees":r"\bmusees?\b|gratuite.{0,30}(musee|bibliotheque)",
"prisons":r"places? de prison|places? de detention|etablissements? penitentiaires?.{0,60}(construction|places?)|construction de.{0,40}prisons?",
"vitale":r"carte vitale",
"chomage":r"assurance chomage|allocation (de retour a l'emploi|chomage)|indemnisation du chomage|\bare\b",
"rsa":r"\brsa\b|revenu de solidarite active",
"ame":r"\bame\b|aide medicale d'etat|aide medicale de l'etat|\bamu\b|urgence vitale",
"audiov":r"audiovisuel public|france televisions|radio france|privatis\w+.{0,60}(audiovisuel|france televisions)",
"ecole":r"gratuite.{0,40}(cantine|ecole|manuels|fournitures)|cantine",
"autonomie":r"autonomie des jeunes|garantie jeunes|allocation d'autonomie|dotation jeunesse|revenu jeunes",
"creches":r"creches?\b|accueil du jeune enfant|places? d'accueil",
"culture":r"budget de la culture|credits? (de la mission )?culture|\bsport\b.{0,60}budget|budget.{0,40}sport",
"ir":r"bareme de l'impot sur le revenu|tranche.{0,60}impot sur le revenu|impot sur le revenu.{0,80}tranche|taux marginal|quotient familial",
"isf":r"\bifi\b|impot sur la fortune|\bisf\b|fortune financiere|taxe zucman|impot plancher",
"flat":r"flat tax|prelevement forfaitaire unique|\bpfu\b",
"succ":r"droits? de succession|succession|donations?",
"aah":r"\baah\b|allocation aux adultes handicapes",
"cvae":r"\bcvae\b|cotisation sur la valeur ajoutee|impots? de production|\bcfe\b|\bc3s\b|contribution sociale de solidarite des societes",
"csg":r"\bcsg\b|contribution sociale generalisee",
"part2":r"deuxieme enfant|2eme enfant|demi-part|demi part|part fiscale",
"af":r"allocations? familiales?|prestations? familiales?",
"veuves":r"veuve|veuf",
"hsup":r"heures? supplementaires?",
"dividendes":r"dividendes?.{0,60}cotisation|cotisation.{0,60}dividendes?",
"partage":r"partage de la valeur|prime de partage|participation|interessement|epargne salariale",
"dutreil":r"dutreil",
"accise":r"accise.{0,40}electricite|\bticfe\b|\bticpe\b|taxe interieure de consommation",
"retraites10":r"abattement.{0,40}(10 ?%|retraite|pension)",
"cotis":r"cotisations? (patronales?|salariales?|sociales?).{0,60}(taux|point|baisse|reduction|exoneration)",
"immig":r"prestations?.{0,60}(etrangers?|nationalite|preference nationale)|preference nationale|priorite nationale",
}
REPLI=re.compile(r"de repli|d'appel")
import os, pickle
# Dossier de travail : out/amdts4.jsonl, out/ppl4.jsonl et les caches par groupe (TEXTES_DIR, sinon le dossier courant).
S=os.environ.get("TEXTES_DIR", os.getcwd())
# PCF deputies of the GDR group, as declared on the Assemblée's 2027 financial-attachment list (out/rattach.json); Chassaigne is not on the list: amendments by these authors, bills whose first author is one of them.
PCF={"PA720838","PA793174","PA721896","PA605745","PA721270","PA796106","PA794710","PA335612","PA842271"}
PCFN=["Bourouaha","Monnet","Faucillon","SANSU","PEU","BÉNARD","BRUGEROLLES","LECOQ","MAUREL"]
def pcf(g,A,P):
    if g!="GDR" or os.environ.get("ALLGDR"): return A,P
    import re
    A=[a for a in A if a["auteur"] in PCF]
    def first(p):
        m=re.search(r"présentée par (?:M\.|Mme) ([^,]+),",p["text"]); return m.group(1) if m else ""
    P=[p for p in P if any(n.lower() in first(p).lower() for n in PCFN)]
    return A,P
def load(g):
    c=S+"/out/cache_"+g+".pkl"
    if os.path.exists(c): return pcf(g,*pickle.load(open(c,"rb")))
    A=[json.loads(l) for l in open(S+"/out/amdts4.jsonl")]
    P=[json.loads(l) for l in open(S+"/out/ppl4.jsonl")]
    A=[a for a in A if a["grp"]==g]; P=[p for p in P if p["grp"]==g]
    for a in A:
        a["_d"]=norm(a["disp"]); a["_e"]=norm(a["expo"])
    for p in P: p["_t"]=norm(p["text"])
    pickle.dump((A,P),open(c,"wb")); return pcf(g,A,P)
def scan(g,topic,A=None,P=None,since="0000",until="9999"):
    if A is None: A,P=load(g)
    r=re.compile(T[topic]); out=[]; excl=[]
    for a in A:
        if not(since<=a["date"]<=until): continue
        d=a["_d"];e=a["_e"];t=d+" || "+e
        m=r.search(t)
        if not m: continue
        if REPLI.search(e) or REPLI.search(d): excl.append(a); continue
        out.append(("A",a,t,m))
    for p in P:
        if not(since<=p["date"]<=until): continue
        t=p["_t"]; m=r.search(t)
        if m: out.append(("P",p,t,m))
    return out,excl
if __name__=="__main__":
    g=sys.argv[1]; topics=sys.argv[2].split(","); mx=int(sys.argv[3]) if len(sys.argv)>3 else 15
    since=sys.argv[4] if len(sys.argv)>4 else "0000"
    A,P=load(g)
    for tp in topics:
        out,excl=scan(g,tp,A,P,since)
        print(f"== {g} {tp}: {len(out)} hits ({sum(1 for x in out if x[0]=='A')} amdts, {sum(1 for x in out if x[0]=='P')} bills), {len(excl)} repli/appel excluded")
        seen=set()
        for k,r,t,m in sorted(out,key=lambda x:x[1]["date"],reverse=True):
            key=(k,(r["txt"],r["num"]) if k=="A" else r["num"])
            if k=="A":
                dd=(r["disp"][:60]+r["expo"][:60])
                if dd in seen: continue
                seen.add(dd)
            s=max(0,m.start()-70); ctx=t[s:m.end()+110]
            lab=(f"{r['txt']}/{r['pref'] or ''}{r['num']}" if k=="A" else f"PPL{r['num']}")
            print(f"  {r['date']} {lab} {ctx[:210]}")
            mx-=0
        print()

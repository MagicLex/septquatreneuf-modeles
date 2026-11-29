import json, re, html, sys
S=sys.argv[1]
rows=json.load(open(S+"/out/ppl4.json"))
with open(S+"/out/ppl4.jsonl","w") as o:
    for r in rows:
        t=open(f"{S}/raw/ppl/{r['uid']}.html",errors="replace").read()
        t=re.sub(r"(?s)<style.*?</style>","",t); t=re.sub(r"<[^>]+>"," ",t)
        t=re.sub(r"\s+"," ",html.unescape(t).replace(" "," ")).strip()
        r["text"]=t; o.write(json.dumps(r,ensure_ascii=False)+"\n")
print(len(rows))

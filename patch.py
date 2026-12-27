import io,re
p="js/empresa.js"; s=io.open(p,encoding="utf-8").read()
s=re.sub(r"\n  var rank=empDados.*?Sem empresas ainda\.</p>'\);", "", s, flags=re.S)
io.open(p,"w",encoding="utf-8").write(s)
print("empresa limpa")

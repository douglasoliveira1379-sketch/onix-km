import re
s = open('index.html', encoding='utf-8').read()
s = re.sub(r'<button id="btn-sair"[^>]*>.*?</button>', '', s, count=1)
novo = '<button id="btn-sair" class="aba" style="margin-top:auto">&#128682; Sair</button></nav>'
s = s.replace('</nav>', novo, 1)
open('index.html', 'w', encoding='utf-8').write(s)
print('ok', s.count('btn-sair'))

h=open('index.html',encoding='utf-8').read()
i=h.index('data-aba="suporte"')
j=h.rindex('<button',0,i)
h=h[:j]+'<button class="aba" data-aba="contratos">📄 Contratos</button>'+h[j:]
open('index.html','w',encoding='utf-8').write(h)
print('botao:',h.count('data-aba="contratos"'),'tela:',h.count('data-painel="contratos"'))

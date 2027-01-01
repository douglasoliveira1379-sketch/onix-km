import pathlib, re
p = pathlib.Path('css/style.css')
t = p.read_text(encoding='utf-8', errors='ignore')
icones = {
 'inicio':'\\1F3E0 ', 'painel':'\\1F4CA ', 'viagens':'\\1F9ED ',
 'missoes':'\\1F3AF ', 'perfil':'\\1F464 ', 'frota':'\\1F69A ',
 'empresa':'\\1F3E2 ', 'loja':'\\1F6D2 ', 'ranking':'\\1F3C6 ',
 'telemetria':'\\1F4E1 ', 'download':'\\2B07\\FE0F ',
 'config':'\\2699\\FE0F ', 'suporte':'\\1F3A7 ',
 'admin':'\\1F6E1\\FE0F ', 'contratos':'\\1F4C4 ',
 'economia':'\\1F4B0 ',
}
n = 0
for aba, icone in icones.items():
    t, c = re.subn(r'(\[data-aba="' + aba + r'"\]::before\{content:")[^"]*(")', r'\g<1>' + icone.replace('\\','\\\\') + r'\g<2>', t)
    n += c
    print(aba, c)
p.write_text(t, encoding='utf-8')
print('total', n)

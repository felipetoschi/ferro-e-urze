// Gera docs/JOGO.md a partir dos dados do jogo. Uso: node tools/gerar-doc.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.join(__dirname, '..');
const arquivos = ['dados/config', 'dados/itens', 'dados/monstros', 'dados/territorios', 'dados/mapa1', 'dados/caverna', 'dados/serra', 'dados/missoes', 'dados/drop', 'dados/musicas', 'dados/golpes', 'dados/livro', 'dados/habilidades', 'dados/refino', 'dados/loja', 'jogo/personagem'];
const codigo = arquivos.map((a) => fs.readFileSync(path.join(raiz, 'js', a + '.js'), 'utf8')).join('\n').replace('TUDO_A_1 = true', 'TUDO_A_1 = false'); // a doc mostra os preços normais
const J = vm.runInNewContext(
  `var window = { THREE: true }; var matchMedia = () => ({ matches: false }); var P = { buff: 0 };\n${codigo}\n` +
    '({ HALF, ESPERA, TERR, CAMP, CRIA, VOLTA, PESO, FRAGS, terr, SPOTS, ALCE, PASSO, ALTURA, trechoSer, CAVX, CAVN, CAVF, BOCA, SPOTC, TRECHO, VERME, TREMOR, ESTILO, UNICO, pedacos, JUNTA, BAUMAIS, trocaC, ESP, VENENO, LENTO, FRACO, MATILHA, ROLA, REPETE, trecho, queda, MAO, ALFA, LIVROQ, BONUS, MUNDO, HORDA, tituloMissao, ESPECIAL, VEIO, MINA, mdn, MAMUTE, MISSOES, REFMIS, REFMOB, DROPJ, PERDE, nivelMissao, POTV, BOTA_CORRE, ANDA, RESET, TIER, TARMA, PECAS, CAVALO, mats, SW, SLOT, POT, RELS, GEM, MOB, SPOT, SK, need, mxp, mhp, mk, nm, val, reqS, reqA, chance, cost, mch, SHOP, ABAS, LOJA2, S, setS: (o) => { S = { ...S, ...o }; } })',
);

const xy = (x, z) => `X ${x + J.HALF}, Y ${z + J.HALF}`;
const emTeste = fs.readFileSync(path.join(raiz, 'js/dados/config.js'), 'utf8').includes('TUDO_A_1 = true');
const n = (x) => Math.floor(x).toLocaleString('pt-BR');
const v = (x) => String(x).replace('.', ',');
const pc1 = (x) => String(Math.round(x * 1000) / 10).replace('.', ',') + '%';
const pct = (x) => Math.round(x * 100) + '%';
const linha = (l) => `| ${l.join(' | ')} |`;
const tab = (cab, lin) => [linha(cab), linha(cab.map(() => '---')), ...lin.map(linha)].join('\n');
const rank = (l) => l.map((x, i) => [i + 1, ...x]);
const { TIER, TARMA, CAVALO, mats, SLOT, POT, GEM, MOB, SPOT, SK, RELS, ABAS, LOJA2 } = J;
const item = (s, t, l = 0) => J.mk(s, t, l);
const nome = (i) => J.nm(i);
const pecas = J.PECAS;
const niveis = [0, 6, 9, 11];
const joia = (s) => TARMA.map((_, t) => item(s, t));

/* monstros */
const chefe = (m) => m.boss || m.gd == 2;
const dano = (m) => {
  const b = (6 + m.l * 3.3) * (m.gd == 1 ? 1.3 : J.mdn(m));
  return `${n(b * 0.8)} a ${n(b * 1.2)}`;
};
const salaDe = (i) => { const s = J.SPOTC.find((s) => s[0] == i); return J.TRECHO[s ? J.trecho(s[2], s[1]) : 3][0]; };
const altDe = (i) => J.ALTURA[J.trechoSer((J.SPOTS.find((s) => s[0] == i) || [0, 0, J.ALCE.z])[2])][0];
const nivCav = (i) => { const l = [...J.SPOTC, ...J.SPOTS].filter((s) => s[0] == i).map((s) => s[3]); return `${Math.min(...l)} a ${Math.max(...l)}`; };
const casaDe = (i) => { const s = SPOT.find((s) => s[0] == i); return J.terr(s[1], s[2]); };
const nivFlo = (i) => { const l = SPOT.filter((s) => s[0] == i).map((s) => s[3] || MOB[i].l); if (!l.length) return MOB[i].l; const a = Math.min(...l), b = Math.max(...l); return a == b ? a : `${a} a ${b}`; };
const mobs = MOB.map((m, i) => [
  m.n, (m.cav || m.ser) && !m.boss ? nivCav(i) : nivFlo(i), n(J.mhp(m) * (m.gd == 1 ? 4 : 1)), dano(m),
  n(J.mxp(m.l) * (chefe(m) ? (m.ter ? 12 : 25) : m.gd == 1 ? 5 : 1)),
  n((5 + m.l * 5) * (m.mo || 1) * (chefe(m) ? 20 : m.gd == 1 ? 6 : 1)),
  m.ag ? 'Ataca primeiro' : 'Passivo',
  m.rg ? `À distância (${v(m.rg)})` : 'Perto',
  m.gd ? 'Invasão' : m.cav ? 'Caverna, ' + salaDe(i).toLowerCase() : m.ser ? 'Serra, ' + altDe(i).toLowerCase() : m.ter ? 'Toca, ' + xy(...J.CAMP.find((c) => c.chefe == i).toca) : m.boss ? xy(...J.MAMUTE) : J.TERR[casaDe(i)].n + ', ' + SPOT.filter((s) => s[0] == i).length + ' lugares',
]);

/* rankings: do mais fraco ao mais forte */
const armas = TARMA.flatMap((_, t) => niveis.map((l) => item('arma', t, l))).sort((a, b) => J.val(a) - J.val(b));
const defesas = ['escudo', ...pecas].flatMap((s) => mats(s).map((_, t) => item(s, t))).concat(item('manto', 2)).sort((a, b) => J.val(a) - J.val(b));
const conjuntos = TIER.flatMap((T, t) =>
  niveis.map((l) => [
    `${T.n}${l ? ' +' + l : ''}`,
    Math.floor(pecas.reduce((a, s) => a + J.val(item(s, t, l)), 0) * 1.12),
  ]),
).sort((a, b) => a[1] - b[1]);

const loja = (o) => { J.setS(o); return J.SHOP(); };
const produto = (p) => nome(p.i);
const loja1 = loja({ str: 28, agi: 20 });

const md = `# Ferro e Urze: tudo sobre o jogo

> Gerado por \`node tools/gerar-doc.js\` com os números de \`js/dados\` e \`js/jogo/personagem.js\`. Mudou um número lá? Rode o comando de novo. As fórmulas e as chances de drop estão escritas no próprio gerador: se mudar no jogo, mude lá também.

1. [Resumo](#1-resumo)
2. [Controles](#2-controles)
3. [Personagem e fórmulas](#3-personagem-e-fórmulas)
4. [Habilidades](#4-habilidades)
5. [Monstros](#5-monstros)
6. [Drop](#6-drop)
7. [Itens](#7-itens)
8. [Ranking de itens](#8-ranking-de-itens)
9. [Joias e refino](#9-joias-e-refino)
10. [Loja](#10-loja)
11. [Mapa](#11-mapa)
12. [Territórios e campanha](#12-territórios-e-campanha)
13. [Como expandir](#13-como-expandir)
14. [Missões](#14-missões)

## 1. Resumo

RPG de ação 3D para um jogador, com câmera de cima, no navegador. Um cavaleiro sai de uma vila cercada por um rio, caça na floresta, sobe de nível, refina equipamento e reseta para ficar mais forte.

- Nível máximo: **${J.RESET}**. Nele, o reset é liberado.
- Mochila de 8 × 8 espaços e baú com 3 páginas de 8 × 8 (até ${3 + J.BAUMAIS.length}: as outras custam ${J.BAUMAIS.map(n).join(' e ')} moedas). Todo item ocupa 1 espaço.
- O personagem começa com a Espada de Madeira equipada, 20 maçãs e nenhuma moeda.
- O progresso fica no navegador (\`localStorage\`, chave \`ferro-e-urze\`). Em Ajustes dá para exportar e importar o personagem.

## 2. Controles

${tab(['Tecla', 'Ação'], [
  ['WASD', 'Andar'],
  ['Botão esquerdo', 'Andar, selecionar monstro (sem atacar), pegar item e falar com morador'],
  ['Botão direito', 'Golpe comum no monstro sob o mouse; sem ele, no selecionado; sem nenhum, no mais perto. Segurando, passa para o próximo'],
  ['Shift (segurar)', 'Atacar o mais perto'],
  ['1 a 6', 'Usar habilidade, na direção do monstro selecionado ou do mouse'],
  ['Q / R / T', 'Atalhos da barra: cura / mana / Pergaminho de Retorno, conforme entram na mochila'],
  ['Espaço', 'Pegar tudo o que está em volta; sem nada perto, o item mais próximo, até 16 de distância'],
  ['G', 'Vestir o item melhor que acabou de ser pego'],
  ['E', `Esquivar: rolamento de ${v(J.ROLA.dist)} de distância na direção das teclas. Gasta ${J.ROLA.ag} de vigor, recarrega em ${v(J.ROLA.cd)} s, e nada acerta durante ele`],
  ['H', 'Montar e desmontar do cavalo'],
  ['C / V / X / L / O', 'Ficha / mochila / ajustes / Livro de caça / objetivos'],
  ['M / N / B / F', 'Mover para uma área / efeitos sonoros / música / tela cheia'],
  ['Roda do mouse', 'Zoom, sempre perto: 3 voltas do mais perto ao limite'],
])}

O ponteiro é uma manopla de ferro. Ele vira uma mão sobre um item caído e uma flecha-lâmina sobre um monstro. Passar o mouse em item, joia, produto da loja, poção da barra ou item caído mostra as informações, com o preço ou o valor de venda.

Na vila, o cavaleiro guarda a espada e o escudo nas costas. Quando cai uma joia, toca um "plim". As músicas mudam entre vila, floresta e caverna. Efeitos (N) e Música (B) ligam e desligam separados, e o volume da música fica em Ajustes. Quem passa atrás de uma árvore fica escondido por ela.

## 3. Personagem e fórmulas

Começa com força ${J.S.str}, agilidade ${J.S.agi}, vitalidade ${J.S.vit} e energia ${J.S.ene}. Cada nível dá **5 pontos**, e **6** do nível 31 em diante.

${tab(['Valor', 'Fórmula'], [
  ['Dano mínimo', '(força ÷ 5,5 + agilidade ÷ 40 + arma × estilo × 0,85) × bônus'],
  ['Dano máximo', '(força ÷ 3,7 + agilidade ÷ 25 + arma × estilo × 1,15) × bônus'],
  ['Defesa', 'agilidade ÷ 3,5 + soma das peças, +12% com as 5 peças do mesmo material e +30% com o Brado'],
  ['Vida', '(100 + nível × 4,5 + (vitalidade − 25) × 5) × (1 + anéis + relíquias)'],
  ['Mana', '30 + nível + (energia − 10) × 2,5'],
  ['Vigor', '40 + nível + (soma dos 4 atributos) ÷ 12'],
  ['Precisão', 'nível × 4 + agilidade × 1,2 + força ÷ 4'],
  ['Ataques por segundo', '(1,2 + agilidade ÷ 220) × estilo da arma × relíquias'],
  ['Esquiva', 'agilidade ÷ 900, até 35%, mais as relíquias'],
  ['Crítico', '4% + 5% por item com sorte equipado'],
  ['Golpe perfeito', '5% por relíquia equipada'],
  ['Força das habilidades', '1 + energia ÷ 350'],
  ['Velocidade ao andar', `6,2 + 0,08 por nível de refino da bota + 1,3 com manto. Sem bota +${J.BOTA_CORRE} ou mais, ${v(J.ANDA * 100)}% disso; a cavalo, × ${v(CAVALO.vel)} com qualquer bota`],
])}

Bônus de dano: colar, relíquia de dano, manto (12% + 2% por refino) e Brado (30%), multiplicados entre si.

**Combate**

- Chance de acertar: 45% + 50% × precisão ÷ (nível do monstro × 7 + 12), entre 40% e 98%.
- Dano no monstro: dano × multiplicador da habilidade × 100 ÷ (100 + nível do monstro × 1,1).
- Crítico: dano máximo × 1,35 (número amarelo). Golpe perfeito: dano máximo × 1,6 (número verde).
- Dano recebido: dano do monstro × 100 ÷ (100 + defesa × 1,5).
- Ao cair, você perde 1/${Math.round(1 / J.PERDE)} da experiência que tinha juntado no nível, sem nunca perder nível, e volta à vila em 3 segundos.

**Reagir vale a pena**

- **Esquiva perfeita:** rolar no último instante, antes do aviso encher ou da mordida acertar. O tempo fica lento, o vigor volta, a poção recarrega 2 segundos e o próximo golpe vale 2,2 vezes, sempre crítico. Três desses contra-ataques deixam um chefe tonto por 3 segundos, levando 50% a mais de dano.
- **Sequência:** cada abate até 7 segundos depois do outro soma 5% de experiência, até 50%. A cada 10 seguidos, recupera 25% da vida e libera a poção.
- **Calma:** 3 segundos sem bicho bravo por perto, e a vida e a mana voltam depressa.
- **Cair:** volta na entrada do território, ou na porta da caverna ou da serra, com 4 segundos de proteção.

**O jogo ensina mostrando:** a seta dourada leva ao objetivo, e a tecla certa aparece em cima do lugar na hora em que serve, só até ser usada uma vez. No primeiro aviso vermelho, o tempo quase para até você rolar.

**Experiência**

- Para subir: (6 + nível × 0,7) × (10 + nível² × 1,2).
- Por monstro comum: (10 + nível² × 1,2) × ${v(J.MAO)}. A chance de joia também é × ${v(J.MAO)}.

${tab(['Nível', 'Exp para o próximo'], [1, 5, 10, 15, 20, 30, 40, 49].map((l) => [l, n(J.need(l))]))}

**Reset:** volta ao nível 1 com os atributos iniciais e recebe 100 pontos × número de resets. Fica com itens, joias, moedas, baú e Livro de caça. Cada reset, até o ${J.MUNDO.max}º, deixa os monstros com +${pct(J.MUNDO.vida)} de vida e +${pct(J.MUNDO.dano)} de dano, e aumenta em ${pct(J.MUNDO.premio)} as moedas e as chances de item, relíquia e joia. A experiência fica igual.

**Livro de caça:** abates dão até 3 estrelas por bicho: ${J.LIVROQ.comum.join(', ')} abates nos comuns e ${J.LIVROQ.raro.join(', ')} nos chefes e dourados. Cada estrela dá um bônus permanente, conforme o bicho: ${J.BONUS.map((b) => `+${pct(b.p)} de ${b.n}`).join(', ')}. Abre com L ou pelo botão na Ficha.

## 4. Habilidades

${tab(['Habilidade', 'Nível', 'Mana', 'Vigor', 'Recarga', 'Efeito'], SK.map((k, i) => [
  k.n, k.lv, k.mp, k.ag || 0, k.cd ? v(k.cd) + ' s' : 'velocidade de ataque',
  ['Ataque comum', `Corte em arco na frente, dano × ${v(k.m)}`, `Giro em volta, dano × ${v(k.m)}`, `Avanço que atravessa inimigos, dano × ${v(k.m)}`, '+30% de dano e defesa por 25 s', `Pula até ${v(k.rg)} de distância e bate em volta na queda, dano × ${v(k.m)}; atordoa por ${v(k.to)} s, menos chefe`, `Corte que voa ${k.rg} de distância e atravessa todos, dano × ${v(k.m)}`][i],
]))}

A recarga da Meia-lua e do Rodopio diminui com a velocidade de ataque.

## 5. Monstros

O dano é o valor antes da sua defesa. Na caverna, vida, dano, exp e moedas são os do meio da sala (níveis 22, 28, 35, 43 e 47). Moedas são a média de cada vez que caem.

${tab(['Monstro', 'Nível', 'Vida', 'Dano', 'Exp', 'Moedas', 'Atitude', 'Alcance', 'Lugares'], mobs)}

- **Lugares:** são ${SPOT.length} monstros na floresta, cada um no território da sua família. Renascem perto do seu ponto em 5 a 14 segundos. Quanto mais longe da vila, mais fortes. O Mamute Ancestral volta em 90.
- **Área segura em volta da vila:** quem ataca primeiro, e a invasão dourada, só nasce do meio do mapa para a borda, a 50 ou mais do centro. Perto da vila só há animais passivos.
- **Hostis:** lobos, onças, leões, ursos e o Mamute veem você a 6,5 de distância; os animais dourados, a 11. Os outros só reagem quando apanham.
- **Invasão dourada:** a primeira vem 4 minutos depois de abrir o jogo, e as outras a cada 5 minutos. São 6 Lobos Dourados e 1 Urso Dourado, que somem em cerca de 3 minutos se não estiverem lutando.

### Jeitos de lutar

${tab(['Jeito', 'O que faz', 'Quem'], [['foge', 'Ferido, corre e traz a família'], ['longe', 'Atira e recua quando você chega perto'], ['recua', 'Morde e sai de perto'], ['cerca', 'Dois atacam e os outros rodeiam'], ['furia', 'Na metade da vida, fica rápido'], ['escudo', 'De frente, leva só 35% do dano; pelas costas, 70% a mais. Vira devagar']].map(([j, d]) => [j == 'furia' ? 'fúria' : j, d, MOB.filter((m) => m.j == j).map((m) => m.n).join(', ')]))}

### Golpes especiais

Cada bicho luta do seu jeito. O golpe especial sempre avisa antes: o chão fica vermelho (ou da cor do efeito) e acerta quando a marca enche. Saia da área ou esquive (E) na hora.

${tab(['Monstro', 'Golpe', 'O que faz', 'Aviso', 'Dano'], MOB.flatMap((m) => [].concat(m.es || []).filter((k) => J.ESP[k]).map((k) => { const e = J.ESP[k]; return [m.n, e.n, e.d, v(e.av) + ' s', e.m ? '× ' + v(e.m) : 'nenhum']; })))}

- **Cobra Verde:** o cuspe envenena por 3 segundos. **Morcego Gigante:** recupera ${pct(MOB[11].su)} da vida quando morde. **Lobo Cinzento e Lobo Branco:** quando um entra em luta, uiva e chama os outros a até ${J.MATILHA} de distância.
- **Veneno:** tira ${pc1(J.VENENO)} da vida máxima por segundo, mas nunca mata. **Teia:** metade da velocidade; esquivar solta. **Enfraquecido:** −${pct(1 - J.FRACO)} de dano. **Derrubado:** não anda nem ataca. O efeito ativo aparece no canto de cima.

**Animal Alfa:** cada vez que um bicho comum renasce, há ${pct(J.ALFA.p)} de chance de vir Alfa: maior, com anel dourado no chão, ${J.ALFA.vida} vezes a vida e ${v(J.ALFA.dano)} vez o dano. O lugar dele aparece nas mensagens. Dá ${J.ALFA.exp} vezes a experiência, ${J.ALFA.ouro} vezes as moedas, 1 item com refino de missão (${pct(J.ALFA.rel)} de chance de relíquia) e 1 joia.

## 6. Drop

${tab(['Drop', 'Comum', 'Lobo Dourado', 'Mamute Ancestral e Urso Dourado', 'Verme de Pedra'], [
  ['Moedas', '55%', '55%', '100%', '100%'],
  ['Equipamento', '12%', '70%', '12% + 2 garantidos, 1 deles relíquia', '12% + 2 garantidos de Titânio, 1 deles relíquia'],
  ['Chance de o equipamento ser relíquia', '2,5%', '20%', '1 garantida', '1 garantida'],
  ['Poção (1 a 3)', '7%', '7%', '7%', '7%'],
  ...['t', 'r', 's', 'n'].map((k) => {
    const j = J.DROPJ[k], c = pc1(j.p), nome = GEM[k].n + (j.l > 1 ? ` (monstro nível ${j.l}+)` : '');
    return [nome, c + (j.jo ? ` (Escorpião ${pc1(j.p * 2)}, Aranha-Rainha ${pc1(j.p * 3)}, sala 4 ${pc1(j.p * 4)})` : ''), j.l > 8 ? 'não cai' : pc1(j.el), c + ' + 1 garantida', c + (k == 'n' ? ' + 3 garantidas' : ' + 1 garantida')];
  }),
])}

- O equipamento vem do melhor material liberado para o nível do monstro, com 45% de chance de vir um abaixo.
- 12% dos equipamentos são anel ou colar. A chance de sorte é 20%.
- O item pode vir refinado, de +0 a +6: ${J.REFMOB.map((x, i) => `+${i} ${pc1(x)}`).join(', ')}. Vale para todos os monstros. Nas [missões](#14-missões) as chances são melhores. 18% das armas e armaduras vêm com adicional.
- A cura que cai é maçã até o monstro de nível 4, e poção de vida do 5 em diante.
- O 3º abate do personagem sempre derruba um item.
- **Titânio** só cai nas salas 3 e 4 da caverna e no Verme de Pedra (exige monstro de nível 32 ou mais). **Aço e Ferro** caem em toda a caverna, no Mamute Ancestral e no Urso Dourado.

## 7. Itens

**Materiais**

Armadura (elmo, peitoral, calça, luvas e botas):

${tab(['Material', 'Força', 'Agilidade', 'Cai de monstro nível'], TIER.map((T) => [T.n, T.st || '-', T.ag || '-', Math.max(1, T.lv - 4) + '+']))}

Arma e escudo (a agilidade só vale para o escudo):

${tab(['Material', 'Arma', 'Força', 'Agilidade', 'Cai de monstro nível'], TARMA.map((T, t) => [T.n, J.SW[t], T.st, T.ag || '-', Math.max(1, T.lv - 4) + '+']))}

**Estilos de arma:** toda arma que cai é espada (40%), machado, lança ou adagas (20% cada). Todos pedem a mesma força, e a Nina vende os quatro em Madeira.

${tab(['Estilo', 'Dano da arma', 'Ataques por segundo', 'Alcance', 'Diferença'], J.ESTILO.map((e) => [e.n, '× ' + v(e.dano), '× ' + v(e.vel), e.alc ? '+' + v(e.alc) : 'normal', e.d || 'Equilibrada']))}

O machado tira metade do dano de quem está colado ao alvo; a lança, 60% de quem está atrás dele. Sem escudo, as adagas aparecem nas duas mãos.

**Itens únicos:** só caem de um monstro, já com um bônus de relíquia. Aparecem em laranja.

${tab(['Item', 'Tipo', 'Cai de', 'Chance', 'Efeito próprio'], Object.values(J.UNICO).map((u) => [u.n, u.w ? J.ESTILO[u.w].n + ' de ' + mats(u.s)[u.t].n : SLOT[u.s].n, MOB[u.m].n, pct(u.p), u.d]))}

**Valores sem refino**

${tab(['Defesa', ...TIER.map((T) => T.n)], pecas.map((s) => [SLOT[s].n, ...TIER.map((_, t) => J.val(item(s, t)))]))}

${tab(['Item', ...TARMA.map((T) => T.n)], ['arma', 'escudo'].map((s) => [SLOT[s].n + (s == 'arma' ? ' (dano)' : ' (defesa)'), ...TARMA.map((_, t) => J.val(item(s, t)))]))}

**Valor com refino:** base + pontos × (1 + base × 0,075). Os pontos são o nível do refino, mais 0,8 por nível acima do +6 e mais 1,5 por nível acima do +9.

**Acessórios e manto**

${tab(['Item', 'Efeito', 'Requisito'], [
  ...joia('anel').map((i) => [nome(i), `+${J.val(i)}% de vida máxima`, 'nenhum']),
  ...joia('colar').map((i) => [nome(i), `+${J.val(i)}% de dano`, 'nenhum']),
  ['Manto de Urze', `defesa ${J.val(item('manto', 2))}, +12% de dano (+2% por refino) e velocidade`, 'força ' + J.reqS(item('manto', 2))],
])}

Dá para usar 2 anéis. Anel e colar sobem 0,8% por nível de refino, arredondado para baixo.

**Bônus especiais**

${tab(['Bônus', 'Efeito'], [
  ['Sorte', '+5% de crítico e refino mais seguro'],
  ['Adicional', '+4 por nível, até +16: dano na arma, defesa na armadura'],
  ...Object.values(RELS).map((x) => ['Relíquia', x]),
])}

**Poções**

${tab(['Item', 'Vida', 'Mana', 'Preço da vida ou da mana'], J.POTV.map((p, i) => [i ? 'Poção ' + p.n : p.n, `${p.f} + ${pct(p.p)}`, i ? `${v(p.f / 2)} + ${pct(p.p + 0.1)}` : '-', p.c]))}

Até 100 por espaço. Espera de ${J.ESPERA.poh} segundos entre uma cura e outra, e de ${J.ESPERA.pom} entre uma de mana e outra. Uma não prende a outra.

**Atalhos Q, R e T:** o primeiro de cada tipo que entra na mochila vai sozinho para o seu atalho (cura no Q, mana no R, pergaminho no T). Para trocar, arraste o item da mochila até a barra, ou clique nele e escolha Q, R ou T. Para tirar, botão direito no atalho, ou clique de novo na letra. Atalho esvaziado por você não volta a encher sozinho. Se o item do atalho acabar, ele usa outro do mesmo tipo até você repor.

## 8. Ranking de itens

Do mais fraco ao mais forte, sem contar sorte, adicional e relíquia.

**Armas, com refino**

${tab(['Posição', 'Arma', 'Dano', 'Pede força'], rank(armas.map((i) => [nome(i), J.val(i), J.reqS(i)])))}

**Conjuntos completos (5 peças, sem escudo, já com o bônus de 12%)**

${tab(['Posição', 'Conjunto', 'Defesa'], rank(conjuntos))}

**Escudos, armaduras e manto, sem refino**

${tab(['Posição', 'Item', 'Defesa', 'Pede força', 'Pede agilidade'], rank(defesas.map((i) => [nome(i), J.val(i), J.reqS(i) || '-', J.reqA(i) || '-'])))}

**Anéis e colares**

${tab(['Posição', 'Anel', 'Vida', 'Colar', 'Dano'], rank(TARMA.map((_, t) => [nome(item('anel', t)), `+${J.val(item('anel', t))}%`, nome(item('colar', t)), `+${J.val(item('colar', t))}%`])))}

## 9. Joias e refino

Na Ficha, o botão de teste "Refino 100%" faz tudo dar certo até recarregar a página.

${tab(['Joia', 'Uso'], [
  [GEM.t.n, 'Refino do +1 ao +6'],
  [GEM.r.n, 'Refino do +7 ao +9'],
  [GEM.n.n, 'Refino +10 e +11 e Manto de Urze, na forja'],
  [GEM.s.n, 'Adicional de +4 até +16'],
])}

${tab(['Refino', 'Chance', 'Com sorte', 'Custo', 'Se falhar'], Array.from({ length: 11 }, (_, l) => {
  const c = J.cost({ l });
  return [
    '+' + (l + 1), pct(J.chance({ l })), pct(J.chance({ l, luck: true })),
    Object.keys(c).map((k) => (k == 'g' ? n(c.g) + ' moedas' : `${c[k]} ${GEM[k].n}`)).join(', '),
    l < 6 ? 'não falha' : l < 9 ? 'cai para +' + J.queda({ l }) : 'o item quebra e sobram os pedaços do desmanche',
  ];
}))}

- **Adicional:** 50% de chance de subir +4. Se falhar, zera.
- **Manto de Urze:** sacrifica um item +4 ou mais e 1 ${GEM.n.n}. A chance é ${J.mch({ l: 4 })}% no +4, mais 9% por nível, mais 5% com sorte e 20% com relíquia, até 95%. Se falhar, perde os dois. Anel, colar e manto não servem.

**Desmanchar (Zefa):** transforma item em pedaços, e pedaços em joia. Cada item dá de 1 (Tecido, Couro, Madeira) a 5 (Titânio) pedaços, mais 1 por nível de refino; × 1,5 com sorte, × 3 se for relíquia e × 6 se for único. "Desmanchar comuns" poupa relíquias, sorte, adicional e +4 ou mais.

${tab(['Joia', 'Pedaços'], Object.keys(J.JUNTA).map((k) => [GEM[k].n, J.JUNTA[k]]))}

**Trocar bônus (Zefa):** sorteia outro bônus para a relíquia. Custa 1 ${GEM.r.n} e 3.000 moedas × posição do material (Tecido 1, Couro ou Bronze 2...).

## 10. Loja

${emTeste ? '> **Modo de teste ligado:** no jogo, lojas, Mover e refino cobram 1 moeda. Abaixo estão os preços normais.\n' : ''}
**Tonho, o mercador**

${tab(['Produto', 'Preço'], loja1.map((p) => [produto(p), n(p.c)]))}

**Cavalo:** não se vende e não cai de monstro. É o prêmio de uma missão do Bento, no nível 15 (veja Missões). H monta e desmonta. Anda ${Math.round((CAVALO.vel - 1) * 100)}% mais rápido; atacar, usar habilidade ou cair desmonta.

**Nina, a colecionadora** (vila, perto da saída sul): vende armas, armaduras e acessórios. As duas lojas só vendem até a armadura de Couro e a arma do mesmo nível, a de Madeira. Joias só vêm de monstros e missões.

${tab(['Produto', 'Preço'], ABAS.flatMap((_, a) => LOJA2(a).map((p) => [produto(p), n(p.c)])))}

**Venda:** 30 × peso do material (0,5 no Tecido; 1 no Couro e na Madeira; 4 no Bronze; 7 no Aço e no Ferro; 10 no Titânio) × (1 + refino × 0,6), × 4 se for relíquia, × 8 se for único e × 1,5 se tiver sorte. Poções e pergaminhos valem 30% do preço.

**Zefa, a ferreira:** refina até o +11, faz mantos e também compra itens.

## 11. Mapa

- As coordenadas X e Y vão de 0 a ${J.HALF * 2}, e a vila fica no centro (${J.HALF}, ${J.HALF}). Não há mapa na tela: só as coordenadas, no canto de cima.
- A vila é área segura e recupera vida e mana. O rio só se atravessa pelas 4 pontes.
- **Mover (M):** ir para a vila é grátis. Ir à entrada de um território custa 15 moedas × o nível mais baixo de lá, e pede até 2 níveis abaixo dele.
- Nada é pego sozinho, nem moeda: clique no item, ou aperte Espaço.

## 12. Territórios e campanha

O mundo é dividido em ${J.TERR.length} territórios, cada um de uma família de bichos.

${tab(['Território', 'Família', 'Nível', 'Entrada', 'Campanha'], J.TERR.map((t, i) => { const c = J.CAMP.find((c) => c.i == i); return [t.n, t.b, t.nv.join(' a '), t.ent ? xy(...t.ent) : xy(...(i == 6 ? J.BOCA : J.PASSO).p.map(Math.round)), c ? MOB[c.chefe].n : 'em uma próxima versão']; }))}

**Objetivo do jogo:** juntar os ${J.FRAGS} fragmentos, um de cada território, para abrir o portão do último chefe. O portão ainda não existe nesta versão.

Em cada território, na ordem e sem precisar aceitar com ninguém:

1. **Caçar** os bichos da família.
2. **Destruir os ninhos.** Atacado, o ninho solta ${J.CRIA.q} crias a cada ${J.CRIA.cada} segundos, até ${J.CRIA.max} vivas. Cria dá experiência, mas não larga nada. Quem se afasta encontra o ninho inteiro de novo; o que já caiu fica caído.
3. **Vencer a guarda** na toca do chefe. Uma delas, com o cristal dourado, protege as outras: enquanto ela vive, as outras levam só 12% do dano. Cair ou fugir faz a guarda voltar inteira.
4. **Derrotar o chefe**, que só aparece depois disso, e pegar o fragmento. O fragmento não some do chão e fica salvo.

${tab(['Território', 'Caça', 'Ninhos', 'Guarda', 'Chefe', 'Toca'], J.CAMP.map((c) => [J.TERR[c.i].n, c.caca, c.ninho.L.map((l) => xy(...l)).join('<br>'), `${c.guarda.q}× ${c.guarda.n}, nível ${c.guarda.l}`, `${MOB[c.chefe].n}, nível ${MOB[c.chefe].l}`, xy(...c.toca)]))}

- **Prêmio das três primeiras missões:** ${J.CAMP.map((c) => `${n(c.o)}, ${n(c.o * 2)} e ${n(c.o * 3)} moedas em ${J.TERR[c.i].n}`).join('; ')}, mais 1 ${GEM.t.n} cada.
- **Chefes:** a mordida é fraca, mas os golpes com aviso no chão valem ${J.PESO} vezes mais. Com metade da vida, e de novo com um quarto, entram em fúria: chamam crias e atacam mais vezes. Dão 1 relíquia garantida e joias, e voltam ${J.VOLTA} minutos depois.
- O próximo passo aparece no canto de cima, e o painel **Objetivos (O)** mostra todos os territórios.

## 13. Como expandir

${tab(['Quero mudar', 'Arquivo'], [
  ['Itens, poções e joias', '`js/dados/itens.js`'],
  ['Monstros', '`js/dados/monstros.js`'],
  ['Desenho dos itens', '`js/telas/icones.js` (menus) e `js/cena/itens.js` (no chão)'],
  ['Cavalo', '`js/dados/itens.js` e `js/cena/montaria.js`'],
  ['Lugar de cada monstro', '`js/dados/mapa1.js`'],
  ['Habilidades e experiência', '`js/dados/habilidades.js`'],
  ['Chances de refino', '`js/dados/refino.js`'],
  ['Preços', '`js/dados/loja.js`'],
  ['Fórmulas do personagem', '`js/jogo/personagem.js`'],
  ['Combate', '`js/jogo/combate.js`'],
  ['Golpes especiais e esquiva', '`js/dados/golpes.js` e `js/jogo/golpes.js`'],
  ['Chances de joia e de refino do drop', '`js/dados/drop.js`'],
  ['Sons e músicas', '`js/dados/sons.js`, `js/dados/musicas.js` e `sons/`'],
  ['Territórios, missões deles e chefes', '`js/dados/territorios.js`, `js/jogo/campanha.js` e `js/cena/territorios.js`'],
  ['Caverna: salas, monstros, portas e chefe', '`js/dados/caverna.js`, `js/jogo/caverna.js` e `js/cena/caverna.js`'],
  ['Missões', '`js/dados/missoes.js` e `js/jogo/missoes.js`'],
  ['Cenário', '`js/cena/mapa1.js`'],
  ['Modelos dos monstros', '`js/cena/criaturas.js`'],
  ['Cavaleiro e moradores', '`js/cena/personagens.js`'],
  ['Menus e cursores', '`js/telas/`'],
])}

Os arquivos são carregados em ordem pelo \`index.html\` e compartilham as mesmas variáveis: um arquivo novo precisa entrar na lista de lá. Monstro novo vai no fim de \`MOB\`, porque o mapa e a invasão usam a posição na lista.

## 14. Missões

O **Bento, o caçador**, fica na vila, a oeste do braseiro, ao lado do quadro de avisos (${xy(-6, 3)}). Uma missão por vez; dá para desistir e para repetir quantas vezes quiser, menos a do cavalo. O andamento aparece no canto de cima.

${tab(['Abater', 'Quantidade', 'Pede nível', 'Moedas', 'Prêmio'], J.MISSOES.filter((q) => !q.tipo).map((q) => [MOB[q.m].n, q.q, J.nivelMissao(q), q.cav ? '-' : n(q.o), q.cav ? '1 cavalo (uma vez só)' : Object.keys(q.g).map((k) => `${q.g[k]}× ${GEM[k].n}`).join(', ')]))}

**Especiais:**

${tab(['Missão', 'Como fazer', 'Pede nível', 'Moedas', 'Prêmio'], J.MISSOES.filter((q) => q.tipo).map((q) => [J.tituloMissao(q), J.ESPECIAL[q.tipo][1], J.nivelMissao(q), n(q.o), Object.keys(q.g).map((k) => `${q.g[k]}× ${GEM[k].n}`).join(', ')]))}

A horda começa em ${xy(...J.HORDA.p)}, com ondas de ${J.HORDA.ondas.join(', ')} bichos perto do seu nível; o último grupo traz um Alfa. Cair ou se afastar mais de ${J.HORDA.sai} perde a tentativa, não a missão. Nas especiais, o item do prêmio segue o nível do jogador. Os lugares das caixas são sorteados a cada vez.

As joias da tabela são da primeira vez. Quem repete ganha ${Object.keys(J.REPETE[0]).map((k) => `${J.REPETE[0][k]}× ${GEM[k].n}`).join(', ')} (nos chefes, ${Object.keys(J.REPETE[1]).map((k) => `${J.REPETE[1][k]}× ${GEM[k].n}`).join(', ')}), além das moedas e do item.

Toda missão, menos a do cavalo, dá também um item, sempre do melhor material que o monstro libera (a do Mamute, do nível 20; a do Verme, Titânio), com esta chance de refino:

${tab(J.REFMIS.map((_, i) => '+' + i), [J.REFMIS.map(pct)])}

O painel do Bento tem cinco abas: Floresta, 11+ (floresta do nível 11 em diante), Caverna, Serra e Especiais.

## 15. Caverna

A entrada fica na borda norte, em ${xy(...J.BOCA.p)}, e pede nível ${J.CAVN}. Pise na boca para entrar e na luz do dia para sair. O **Mover (M)** leva até a porta. O pergaminho funciona lá dentro.

${tab(['Trecho', 'Monstro', 'Nível', 'Quantos', 'O que cai'], [
  ...[11, 12, 13, 17, 18].map((i) => [salaDe(i), MOB[i].n, nivCav(i), J.SPOTC.filter((s) => s[0] == i).length, (MOB[i].l < 32 ? 'Aço e Ferro' : 'Titânio') + (MOB[i].jo ? `, com ${MOB[i].jo} vezes a chance de Soul e Life` : '')]),
  [J.TRECHO[3][0], MOB[J.VERME.m].n, MOB[J.VERME.m].l, 1, 'Titânio e relíquia garantidos, 3 Chaos'],
])}

- **Risco:** tudo ataca primeiro. Os monstros comuns têm ${v(J.CAVF.vida)} vez a vida a de um monstro normal do mesmo nível. O dano é igual ao normal no nível ${J.CAVN} e sobe ${pct(J.CAVF.sobe)} por nível, até ${v(J.CAVF.max)} vezes. Não há área segura.
- **Verme de Pedra:** anda por baixo da terra e sai para morder. A cada ${J.TREMOR.cada} segundos marca um círculo vermelho onde você está; ${v(J.TREMOR.aviso)} segundo depois o chão treme e tira ${pct(J.TREMOR.dano)} da sua vida máxima, sem contar defesa nem esquiva. Saia do círculo. Com menos da metade da vida, ele marca 3 círculos de uma vez.
- **Volta do chefe:** ${J.VERME.min} minutos no relógio, mesmo com o jogo fechado. O tempo aparece no canto, na sala 3 e no covil.
- **Sala 4:** fica a leste da sala 3, sem passar pelo chefe.
- **Veios de minério:** são ${J.VEIO.length}, rente às paredes, com pepitas douradas. Fique parado ao lado por ${v(J.MINA.seg)} segundos, sem monstro bravo por perto, para quebrar. Cada um dá cerca de ${[0, 1, 2].map((k) => J.MINA.ped[k]).join(', ')} ou ${J.MINA.ped[4]} pedaços (salas 1, 2, 3 e 4), com ${pct(J.MINA.joia)} de chance de uma joia, e volta em ${J.MINA.min} minutos.
- Morrer na caverna leva de volta à vila.

## 16. Serra Nevada

Outro caminho do nível ${J.CAVN} ao 50, ao ar livre. A entrada fica no fim da estrada do oeste, em ${xy(...J.PASSO.p).replace(/-?\d+\.\d+/g, (x) => Math.round(x))}, e pede nível ${J.CAVN}. O **Mover (M)** leva até a porta.

${tab(['Trecho', 'Monstro', 'Nível', 'Quantos', 'Ataca primeiro'], [
  ...[19, 20, 21, 22, 23].map((i) => [altDe(i), MOB[i].n, nivCav(i), J.SPOTS.filter((s) => s[0] == i).length, MOB[i].ag ? 'Sim' : 'Não']),
  ['Topo', MOB[J.ALCE.m].n, MOB[J.ALCE.m].l, 1, 'Sim'],
])}

- **Caverna ou serra:** vida e dano seguem a mesma conta da caverna. A serra dá ${v(MOB[19].mo)} vez as moedas e ${v(MOB[19].it)} vez a chance de item; a caverna dá até 4 vezes a chance de Soul e Life e tem os veios.
- **Lagos gelados:** dá para andar por cima.
- **Alce Ancestral:** marca o chão onde você está e gela, deixando lento por 3 segundos; de longe, corre em linha reta. Solta Titânio e relíquia garantidos, 3 Chaos e, às vezes, o Elmo da Galhada. Volta ${J.ALCE.min} minutos depois.
`;
fs.mkdirSync(path.join(raiz, 'docs'), { recursive: true });
fs.writeFileSync(path.join(raiz, 'docs', 'JOGO.md'), md);
console.log('docs/JOGO.md gerado');

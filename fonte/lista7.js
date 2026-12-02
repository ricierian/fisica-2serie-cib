/* ===== Lista 7 · Dilatação térmica ===== */
const TOOLS7 = [
  ['Dilatação linear', `ΔL = L<sub>0</sub> · α · ΔT<br>L = L<sub>0</sub> + ΔL`],
  ['Superficial e volumétrica', `ΔA = A<sub>0</sub> · β · ΔT<br>ΔV = V<sub>0</sub> · γ · ΔT<br>β ≈ 2α &nbsp;;&nbsp; γ ≈ 3α`],
  ['Cuidados', `ΔT = T<sub>final</sub> − T<sub>inicial</sub> (variar 1 °C é o mesmo que variar 1 K).<br>Com α em °C<sup>−1</sup>, ΔL sai na mesma unidade de L<sub>0</sub>.`],
];

const E5 = n => `${n} × 10<sup>−5</sup>`;

/* Q1: trilhos com folga */
function figTrilho(){
  const [d, mk] = seta('var(--ink)');
  let s = d;
  for (let x = 20; x < 330; x += 34) s += `<rect x="${x}" y="64" width="18" height="10" rx="2" fill="var(--muted)" opacity=".45"/>`;
  s += `<rect x="10" y="50" width="148" height="14" rx="2" fill="var(--sign)" opacity=".75"/><rect x="182" y="50" width="148" height="14" rx="2" fill="var(--sign)" opacity=".75"/>
    <line x1="158" y1="36" x2="182" y2="36" stroke="var(--ink)" stroke-width="1.4" marker-start="${mk}" marker-end="${mk}"/>
    <line x1="158" y1="30" x2="158" y2="50" stroke="var(--muted)" stroke-dasharray="3 3"/><line x1="182" y1="30" x2="182" y2="50" stroke="var(--muted)" stroke-dasharray="3 3"/>
    <text x="170" y="24" text-anchor="middle" class="pt pt-strong">folga</text>
    <line x1="10" y1="96" x2="158" y2="96" stroke="var(--ink)" stroke-width="1.4" marker-start="${mk}" marker-end="${mk}"/>
    <text x="84" y="114" text-anchor="middle" class="pt pt-strong">trilho: 12 m</text>
    <text x="256" y="114" text-anchor="middle" class="pt">trilho seguinte</text>`;
  return fig('0 0 340 124', 'Esquema fora de escala: dois trilhos alinhados sobre dormentes, separados por um pequeno espaço marcado como folga. O primeiro trilho tem a cota de 12 metros.', s);
}

/* Q4: ΔL × ΔT de duas ligas, L0 = 1,5 m */
const G7_4 = plot({
  aria: 'Gráfico do aumento de comprimento, em milímetros, em função da variação de temperatura, de 0 a 60 graus Celsius. Duas retas partem da origem: a da liga A, laranja e contínua, mais inclinada, e a da liga B, azul e tracejada, menos inclinada. Os pontos marcados em 50 graus estão em cruzamentos da grade.',
  xmax: 60, ymax: 2.4, xt: [0, 10, 20, 30, 40, 50, 60], yt: [0, 0.3, 0.6, 0.9, 1.2, 1.5, 1.8, 2.1, 2.4],
  xl: 'ΔT (°C)', yl: 'ΔL (mm)',
  L: [
    { p: [[0, 0], [60, 2.16]], c: 'var(--plot2)', lab: 'A', lp: [36, 1.62] },
    { p: [[0, 0], [60, 1.08]], c: 'var(--sign)', dash: '8 6', lab: 'B', lp: [40, 0.45] },
  ],
  pts: [[50, 1.8], [50, 0.9]],
});

/* Q5: polia e eixo */
function figPolia(){
  const s = `<circle cx="95" cy="88" r="62" fill="var(--sign)" fill-opacity=".22" stroke="var(--sign)" stroke-width="2"/>
    <circle cx="95" cy="88" r="52" fill="none" stroke="var(--sign)" stroke-width="1.2" stroke-dasharray="4 4"/>
    <circle cx="95" cy="88" r="24" fill="var(--surface)" stroke="var(--sign)" stroke-width="2"/>
    <line x1="71" y1="88" x2="119" y2="88" stroke="var(--ink)" stroke-width="1.2"/>
    <text x="95" y="16" text-anchor="middle" class="pt pt-strong">furo: 40,00 mm</text>
    <line x1="95" y1="22" x2="95" y2="64" stroke="var(--muted)" stroke-dasharray="3 3"/>
    <text x="95" y="168" text-anchor="middle" class="pt">polia de aço</text>
    <circle cx="262" cy="88" r="25" fill="var(--muted)" fill-opacity=".35" stroke="var(--ink)" stroke-width="2"/>
    <line x1="237" y1="88" x2="287" y2="88" stroke="var(--ink)" stroke-width="1.2"/>
    <text x="262" y="16" text-anchor="middle" class="pt pt-strong">eixo: 40,05 mm</text>
    <line x1="262" y1="22" x2="262" y2="63" stroke="var(--muted)" stroke-dasharray="3 3"/>
    <text x="262" y="168" text-anchor="middle" class="pt">seção do eixo</text>`;
  return fig('0 0 340 176', 'Esquema fora de escala: à esquerda, uma polia de aço vista de frente, com um furo central de 40,00 milímetros de diâmetro; à direita, a seção circular do eixo, com 40,05 milímetros de diâmetro.', s);
}

/* Q6: lâmina bimetálica reta, presa na base */
function figLamina(){
  let s = `<rect x="60" y="160" width="100" height="18" fill="var(--muted)" fill-opacity=".35" stroke="var(--muted)"/>`;
  for (let x = 66; x < 160; x += 12) s += `<line x1="${x}" y1="178" x2="${x + 10}" y2="160" stroke="var(--muted)" stroke-width="1"/>`;
  s += `<rect x="98" y="20" width="12" height="140" fill="var(--plot2)"/><rect x="110" y="20" width="12" height="140" fill="var(--sign)"/>
    <line x1="96" y1="70" x2="62" y2="70" stroke="var(--ink)" stroke-width="1"/><text x="58" y="74" text-anchor="end" class="pt pt-strong">cobre</text>
    <line x1="124" y1="70" x2="158" y2="70" stroke="var(--ink)" stroke-width="1"/><text x="162" y="74" class="pt pt-strong">aço</text>
    <text x="110" y="196" text-anchor="middle" class="pt">base fixa</text>`;
  return fig('0 0 220 204', 'Esquema de uma lâmina bimetálica reta e vertical, presa por baixo numa base fixa. A tira da esquerda é de cobre e a da direita é de aço, soldadas lado a lado.', s, 260);
}

/* Q8: volume de 1 g de água entre 0 e 10 °C */
const G7_8 = plot({
  aria: 'Gráfico do volume ocupado por 1 grama de água líquida, em centímetros cúbicos, em função da temperatura, de 0 a 10 graus Celsius. A curva tem forma de U: o volume diminui de 0 a 4 graus, passa por um mínimo de 1,0000 centímetro cúbico em 4 graus e volta a aumentar até 10 graus.',
  l: 56, xmax: 10, ymin: 0.99996, ymax: 1.0003, xt: [0, 2, 4, 6, 8, 10], yt: ['1.0000', '1.0001', '1.0002', '1.0003'],
  xl: 'T (°C)', yl: 'V (cm³)',
  L: [{ p: [[0,1.0001318],[0.5,1.0001006],[1,1.0000736],[1.5,1.0000509],[2,1.0000325],[2.5,1.0000182],[3,1.0000081],[3.5,1.0000020],[4,1.0000001],[4.5,1.0000021],[5,1.0000081],[5.5,1.0000179],[6,1.0000317],[6.5,1.0000492],[7,1.0000705],[7.5,1.0000954],[8,1.0001240],[8.5,1.0001561],[9,1.0001917],[9.5,1.0002307],[10,1.0002731]], c: 'var(--sign)' }],
});

/* Q10: tabuleiro de ponte com junta */
function figPonte(){
  const [d, mk] = seta('var(--ink)');
  const s = `${d}<rect x="20" y="54" width="270" height="16" fill="var(--sign)" fill-opacity=".3" stroke="var(--sign)" stroke-width="1.6"/>
    <rect x="298" y="54" width="36" height="72" fill="var(--muted)" fill-opacity=".35" stroke="var(--muted)"/>
    <path d="M34 70 L22 92 L46 92 Z" fill="var(--ink)"/><line x1="14" y1="96" x2="54" y2="96" stroke="var(--ink)" stroke-width="2"/>
    <circle cx="276" cy="77" r="6" fill="none" stroke="var(--ink)" stroke-width="1.6"/><line x1="262" y1="85" x2="290" y2="85" stroke="var(--ink)" stroke-width="2"/>
    <line x1="290" y1="38" x2="298" y2="38" stroke="var(--ink)" stroke-width="1.2"/>
    <line x1="290" y1="34" x2="290" y2="54" stroke="var(--muted)" stroke-dasharray="3 3"/><line x1="298" y1="34" x2="298" y2="54" stroke="var(--muted)" stroke-dasharray="3 3"/>
    <text x="294" y="26" text-anchor="middle" class="pt pt-strong">junta</text>
    <line x1="20" y1="116" x2="290" y2="116" stroke="var(--ink)" stroke-width="1.4" marker-start="${mk}" marker-end="${mk}"/>
    <text x="140" y="134" text-anchor="middle" class="pt pt-strong">tabuleiro de concreto: 50 m</text>
    <text x="34" y="46" text-anchor="middle" class="pt">apoio fixo</text>
    <text x="336" y="146" text-anchor="end" class="pt">cabeceira</text>`;
  return fig('0 0 340 150', 'Esquema simplificado e fora de escala de uma ponte: um tabuleiro de concreto de 50 metros, preso num apoio fixo na ponta esquerda e sobre um apoio de rolete perto da ponta direita, onde um pequeno vão, a junta, o separa da cabeceira.', s);
}

const QL7 = [
{
  src:'Inédita', nivel:'básico',
  text:`Em uma ferrovia, trilhos de aço de 12 m são instalados num dia a 10 °C. No verão, sob o sol, eles chegam a 60 °C. Para que não empenem, a folga entre um trilho e o seguinte (figura, fora de escala) deve ser, no mínimo, igual ao aumento de comprimento de um trilho. Considere α<sub>aço</sub> = ${E5('1,2')} °C<sup>−1</sup>.${figTrilho()}A folga mínima é de`,
  opts:['0,7 mm','3,6 mm','7,2 mm','8,6 mm','14,4 mm'], ans:2,
  hint:'Quanto a temperatura do trilho variou entre a instalação e o dia de sol? E, com L<sub>0</sub> em metros, em que unidade sai o ΔL?',
  steps:[
    ['Dados', `<div class="eq">L<sub>0</sub> = 12 m</div><div class="eq">ΔT = 60 − 10 = 50 °C</div>`],
    ['Dilatação de um trilho', `<div class="eq">ΔL = L<sub>0</sub> · α · ΔT</div><div class="eq">ΔL = 12 · 1,2 × 10<sup>−5</sup> · 50</div><div class="eq">ΔL = 7,2 × 10<sup>−3</sup> m</div>`],
    ['Em milímetros', `<p>Como 1 mm = 10<sup>−3</sup> m, a folga mínima é de <span class="hl">7,2 mm</span>.</p>`],
  ],
  alt:'Atalho: α = 1,2 × 10<sup>−5</sup> °C<sup>−1</sup> quer dizer que cada metro de aço cresce 0,012 mm a cada grau. Então 12 m · 50 °C · 0,012 mm = 7,2 mm.',
  warn: erros([
    ['0,7 mm:', 'errou a conversão; 7,2 × 10<sup>−3</sup> m são 7,2 mm.'],
    ['3,6 mm:', 'dividiu por 2, como se a folga fosse repartida entre dois trilhos; o enunciado pede o aumento de um trilho inteiro.'],
    ['8,6 mm:', 'usou a temperatura final (60 °C) no lugar da variação (50 °C).'],
    ['14,4 mm:', 'multiplicou por 2, somando a dilatação de dois trilhos.'],
  ]),
  mod:'Inédita. Descritor D1 (ΔL = L₀·α·ΔT). Formato ENEM enxuto.'
},
{
  src:'Inédita', nivel:'básico',
  text:`Uma garrafa de vidro, completamente cheia de água e bem fechada, é esquecida no congelador. Horas depois, ela está rachada. O que explica a quebra?`,
  opts:[
    'O vidro se contrai com o frio mais que a água e acaba apertando o líquido.',
    'O frio passa para o vidro e o deixa quebradiço, sem relação com a água.',
    'A água se contrai ao esfriar, e o vácuo formado puxa as paredes para dentro.',
    'O gelo formado é mais denso que a água e empurra com força o fundo da garrafa.',
    'A água aumenta de volume ao congelar e não cabe mais no espaço da garrafa.'
  ], ans:4,
  hint:'Um cubo de gelo boia num copo de água. O que isso diz sobre o volume que a mesma massa de água ocupa quando vira gelo?',
  steps:[
    ['Água que vira gelo', `<p>O gelo boia porque é menos denso que a água líquida. A mesma massa, ao congelar, passa a ocupar cerca de 9% a mais de volume.</p>`],
    ['Garrafa cheia e fechada', `<p>Não há espaço livre. O gelo que se forma empurra as paredes, e o vidro, que quase não se deforma, racha. A água <span class="hl">aumenta de volume ao congelar</span>.</p>`],
  ],
  alt:'É o mesmo motivo pelo qual canos de água podem estourar em lugares onde a temperatura fica abaixo de 0 °C por muito tempo.',
  warn: erros([
    ['Vidro que aperta:', 'o vidro também se contrai, mas muito pouco; o que muda de volume de forma decisiva é a água ao congelar.'],
    ['Frio que passa:', 'o “frio” não passa para nada: o vidro perde calor. E a quebra tem causa mecânica, o gelo empurrando as paredes.'],
    ['Vácuo:', 'a maioria dos líquidos se contrai ao esfriar, mas a água, ao congelar, faz o contrário.'],
    ['Gelo mais denso:', 'o gelo é menos denso que a água, e por isso boia.'],
  ]),
  mod:'Inédita. Descritor D4 (comportamento anômalo da água). Formato ENEM enxuto.'
},
{
  src:'Inédita', nivel:'básico',
  text:`Assinale a alternativa que preenche corretamente as lacunas do enunciado abaixo, na ordem em que aparecem.<br><br>O material de uma obturação dentária deve ter coeficiente de dilatação ________ ao do dente. Se o coeficiente da obturação fosse bem maior, ao tomar um sorvete ela se contrairia ________ que o dente, e a vedação entre os dois ________.`,
  opts:[
    'próximo – menos – melhoraria',
    'superior – mais – pioraria',
    'próximo – mais – melhoraria',
    'próximo – mais – pioraria',
    'superior – menos – melhoraria'
  ], ans:3,
  hint:'Com o sorvete, dente e obturação esfriam juntos. Se um dos dois encolher mais que o outro, o que acontece no encontro entre eles?',
  steps:[
    ['Por que α próximo', `<p>Com a mesma variação de temperatura, materiais de α parecidos variam de tamanho quase igual: dente e obturação “andam juntos”, sem frestas nem tensões.</p>`],
    ['Se o α da obturação fosse maior', `<p>Pela relação ΔL = L<sub>0</sub> · α · ΔT, no frio quem tem α maior encolhe <b>mais</b>. A obturação se afastaria da parede do dente, e a vedação pioraria.</p>`],
    ['Resposta', `<p><span class="hl">próximo – mais – pioraria</span></p>`],
  ],
  alt:'Com uma bebida quente acontece o contrário: a obturação se dilataria mais que o dente e o pressionaria, podendo trincá-lo. Os dois casos levam à mesma exigência: α próximo ao do dente.',
  warn: erros([
    ['próximo – menos – melhoraria:', 'achou que α maior faz encolher menos; é o contrário, a variação de tamanho é proporcional a α.'],
    ['superior – mais – pioraria:', 'acertou o que aconteceria, mas um α superior é justamente o que se quer evitar.'],
    ['próximo – mais – melhoraria:', 'achou que encolher mais “aperta” a obturação; ela se afasta da parede do dente.'],
    ['superior – menos – melhoraria:', 'inverteu a relação entre α e a variação de tamanho e ainda escolheu o α que causa o problema.'],
  ]),
  mod:'Inédita, no formato UFRGS de lacunas. Descritor D3 (materiais com α diferentes).'
},
{
  src:'Inédita', nivel:'intermediário',
  text:`Um fabricante testa duas ligas metálicas, A e B, para trilhos de cortina. Barras das duas ligas, ambas com 1,5 m, são aquecidas, e o aumento de comprimento é medido. No gráfico, a liga A é a linha laranja contínua, e a liga B, a linha azul tracejada.${G7_4}O coeficiente de dilatação linear da liga B, em °C<sup>−1</sup>, é`,
  opts:[E5('1,2'), E5('1,8'), E5('2,4'), '6,0 × 10<sup>−4</sup>', '1,2 × 10<sup>−2</sup>'], ans:0,
  hint:'Escolha um ponto da reta B que caia num cruzamento da grade. Que ΔL e que ΔT você lê ali? E o comprimento inicial entra onde na fórmula?',
  steps:[
    ['Leitura do gráfico', `<p>Na reta B (tracejada), para ΔT = 50 °C, lê-se:</p><div class="eq">ΔL = 0,9 mm</div><div class="eq">ΔL = 0,9 × 10<sup>−3</sup> m</div>`],
    ['Isolando α', `<div class="eq">ΔL = L<sub>0</sub> · α · ΔT</div><div class="eq">α = ${f('ΔL','L<sub>0</sub> · ΔT')}</div>`],
    ['Cálculo', `<div class="eq">α = ${f('0,9 × 10<sup>−3</sup>','1,5 · 50')}</div><div class="eq">α = <span class="hl">1,2 × 10<sup>−5</sup> °C<sup>−1</sup></span></div>`],
  ],
  alt:'Comparando as retas: com o mesmo L<sub>0</sub> e o mesmo ΔT, a barra A dilata o dobro da B (1,8 mm contra 0,9 mm). Então α<sub>A</sub> = 2 · α<sub>B</sub> = 2,4 × 10<sup>−5</sup> °C<sup>−1</sup>, valor típico do alumínio; o da liga B é típico do aço.',
  deep:['A inclinação da reta vale L<sub>0</sub> · α', `<p>A relação ΔL = L<sub>0</sub> · α · ΔT tem a forma y = k · x: por isso o gráfico de ΔL em função de ΔT é uma reta que passa pela origem, e a inclinação dela é k = L<sub>0</sub> · α.</p>
    <div class="eq">k<sub>B</sub> = ${f('0,9 mm','50 °C')}</div>
    <div class="eq">k<sub>B</sub> = 0,018 mm/°C</div>
    <p>Com L<sub>0</sub> = 1 500 mm:</p>
    <div class="eq">α<sub>B</sub> = ${f('k<sub>B</sub>','L<sub>0</sub>')} = ${f('0,018','1 500')}</div>
    <div class="eq">α<sub>B</sub> = 1,2 × 10<sup>−5</sup> °C<sup>−1</sup></div>
    <p>Se o eixo vertical mostrasse ΔL/L<sub>0</sub> (a dilatação relativa, sem unidade), a inclinação seria o próprio α. É assim que os laboratórios costumam apresentar a dilatação dos materiais.</p>`],
  warn: erros([
    [`${E5('1,8')}:`, 'esqueceu de dividir por L<sub>0</sub> = 1,5 m.'],
    [`${E5('2,4')}:`, 'leu a reta A (contínua) no lugar da B.'],
    ['6,0 × 10<sup>−4</sup>:', 'esqueceu de dividir por ΔT.'],
    ['1,2 × 10<sup>−2</sup>:', 'não converteu 0,9 mm para metro.'],
  ]),
  mod:'Inédita, no estilo UNESP/ENEM de leitura de gráfico. Descritor D1. α da liga A (2,4 × 10⁻⁵) e da B (1,2 × 10⁻⁵) próximos dos de alumínio e aço.'
},
{
  src:'Inédita', nivel:'intermediário',
  text:`Em uma oficina, um mecânico precisa montar uma polia de aço num eixo. Na temperatura ambiente, o furo da polia é um pouco menor que o eixo (figura, fora de escala), e a peça não entra. Ele pensa em aquecer a polia num forno antes de montá-la.${figPolia()}Ao aquecer a polia, o diâmetro do furo`,
  opts:[
    'diminui, pois o aço se expande também em direção ao centro.',
    'não se altera, pois o furo é vazio e não há material para dilatar.',
    'aumenta, mas em proporção menor que o diâmetro externo da polia.',
    'diminui, pois o aço fica mais denso nas regiões próximas ao furo.',
    'aumenta, na mesma proporção que o diâmetro externo da polia.'
  ], ans:4,
  hint:'Ao aquecer, a distância entre dois pontos quaisquer do aço aumenta ou diminui? E a distância entre dois pontos opostos da borda do furo?',
  steps:[
    ['Todas as distâncias crescem', `<p>Na dilatação, a distância entre quaisquer dois pontos do material é multiplicada pelo mesmo fator (1 + α · ΔT), como numa foto ampliada.</p>`],
    ['E o furo?', `<p>Os pontos da borda do furo também se afastam uns dos outros. O diâmetro do furo <span class="hl">aumenta na mesma proporção</span> que o diâmetro externo.</p>`],
    ['O encaixe', `<p>Quente, o furo fica maior que o eixo e a polia entra. Ao esfriar, o furo tenta voltar ao tamanho original e aperta o eixo: a polia fica presa.</p>`],
  ],
  alt:'Pense numa foto ampliada: tudo cresce na mesma proporção, inclusive os buracos. Aquecer um corpo por igual é como ampliar sua foto, só que muito pouco.',
  deep:['O furo dilata como se fosse de aço, e de onde vem β ≈ 2α', `<p>Imagine o furo preenchido por um disco do mesmo aço. Aquecida, a peça inteira (disco incluído) dilata por igual. Retirando o disco, sobra um furo do tamanho do disco dilatado. Num aquecimento de 200 °C, com α = 1,2 × 10<sup>−5</sup> °C<sup>−1</sup>:</p>
    <div class="eq">α · ΔT = 0,0024</div>
    <div class="eq">Δd = 40,00 · 0,0024</div>
    <div class="eq">Δd ≈ 0,096 mm</div>
    <p>O furo passa a ter cerca de 40,10 mm, maior que os 40,05 mm do eixo.</p>
    <p>A mesma ideia explica β ≈ 2α. Um quadrado de lado L<sub>0</sub> passa a ter lado L<sub>0</sub> · (1 + x), com x = α · ΔT. Então:</p>
    <div class="eq">A = A<sub>0</sub> · (1 + x)<sup>2</sup></div>
    <div class="eq">(1 + x)<sup>2</sup> = 1 + 2x + x<sup>2</sup></div>
    <p>Aqui x = 0,0024, então 2x = 0,0048, enquanto x<sup>2</sup> ≈ 0,0000058, desprezível. Sobra ΔA ≈ A<sub>0</sub> · 2α · ΔT, ou seja, β ≈ 2α. Com um cubo, (1 + x)<sup>3</sup> ≈ 1 + 3x, e γ ≈ 3α.</p>`],
  warn: erros([
    ['Diminui (expande para o centro):', 'o aço não “invade” o furo; todas as distâncias crescem, inclusive o diâmetro do furo.'],
    ['Não se altera:', 'o furo não tem material, mas a borda dele tem, e os pontos da borda se afastam.'],
    ['Aumenta menos:', 'o fator 1 + αΔT é o mesmo para o furo e para a borda externa; a proporção é igual.'],
    ['Diminui (mais denso):', 'aquecido, o aço fica menos denso (mesma massa, volume maior), e o furo cresce.'],
  ]),
  mod:'Inédita, inspirada em itens do ENEM sobre encaixe de peças por aquecimento. Descritor D2 (dilatação de furos).'
},
{
  src:'Inédita', nivel:'intermediário',
  text:`Disjuntores térmicos usam uma lâmina bimetálica: duas tiras de metais diferentes, soldadas ao longo de todo o comprimento. Quando a corrente é alta demais, a lâmina esquenta, curva-se e destrava o mecanismo que desliga o circuito. Na lâmina da figura, a tira da esquerda é de cobre e a da direita, de aço.${figLamina()}${tabela(['Metal', 'α (°C<sup>−1</sup>)'], [['Cobre', E5('1,7')], ['Aço', E5('1,2')]])}Ao ser aquecida, a lâmina`,
  opts:[
    'curva-se para o lado do cobre, pois o cobre dilata mais.',
    'curva-se para o lado do aço, pois o aço dilata mais.',
    'continua reta, pois as duas tiras recebem o mesmo calor.',
    'curva-se para o lado do aço, pois o cobre dilata mais.',
    'curva-se para o lado do cobre, pois o aço dilata mais.'
  ], ans:3,
  hint:'Pela tabela, qual tira fica mais comprida com o mesmo aquecimento? Num arco, a faixa de fora é mais longa ou mais curta que a de dentro?',
  steps:[
    ['Quem dilata mais', `<p>α<sub>cobre</sub> = 1,7 × 10<sup>−5</sup> °C<sup>−1</sup> é maior que α<sub>aço</sub> = 1,2 × 10<sup>−5</sup> °C<sup>−1</sup>. Com o mesmo ΔT, o cobre se alonga mais.</p>`],
    ['Por que curva', `<p>Soldadas, as tiras não podem escorregar uma sobre a outra. A única forma de uma ficar mais longa que a outra é a lâmina virar um arco, com a mais longa por fora, como a raia de fora numa pista de corrida.</p>`],
    ['Para que lado', `<p>O cobre fica do lado de fora da curva, então a lâmina <span class="hl">curva-se para o lado do aço</span>.</p>`],
  ],
  alt:'Se a lâmina fosse resfriada abaixo da temperatura inicial, aconteceria o contrário: o cobre encolheria mais, ficaria por dentro, e a lâmina curvaria para o lado do cobre.',
  warn: erros([
    ['Lado do cobre, cobre dilata mais:', 'quem dilata mais fica por fora da curva, não por dentro.'],
    ['Lado do aço, aço dilata mais:', 'leu a tabela ao contrário (o α do aço é menor) e ainda inverteu o lado: quem dilata mais fica por fora.'],
    ['Continua reta:', 'o calor pode ser o mesmo, mas cada metal dilata de acordo com o seu α.'],
    ['Lado do cobre, aço dilata mais:', 'leu a tabela ao contrário: o α do aço é menor que o do cobre.'],
  ]),
  mod:'Inédita. Descritor D3 (lâmina bimetálica). Formato ENEM enxuto. Contexto diferente do termostato de ferro usado no app do terceirão.'
},
{
  src:'Inédita', nivel:'intermediário',
  text:`Um caminhão-tanque descarrega 20 000 L de gasolina a 32 °C no tanque subterrâneo de um posto, onde ela esfria até 22 °C. Considere o coeficiente de dilatação volumétrica da gasolina γ = 1,0 × 10<sup>−3</sup> °C<sup>−1</sup> e despreze a dilatação do tanque. Em quantos litros o volume da gasolina diminui?`,
  opts:['67 L','200 L','440 L','600 L','19 800 L'], ans:1,
  hint:'O coeficiente dado é o linear ou o volumétrico? Qual é a variação de temperatura da gasolina? E a pergunta é o volume final ou quanto ele mudou?',
  steps:[
    ['Dados', `<div class="eq">V<sub>0</sub> = 20 000 L</div><div class="eq">ΔT = 22 − 32 = −10 °C</div><p>O γ dado já é o volumétrico: entra direto na fórmula.</p>`],
    ['Variação de volume', `<div class="eq">ΔV = V<sub>0</sub> · γ · ΔT</div><p>Primeiro, V<sub>0</sub> · γ:</p><div class="eq">20 000 · 0,001 = 20</div><div class="eq">ΔV = 20 · (−10)</div><div class="eq">ΔV = −200 L</div>`],
    ['Resposta', `<p>O sinal negativo indica redução: o volume diminui <span class="hl">200 L</span> e fica com 19 800 L.</p>`],
  ],
  alt:'É por isso que comprar combustível mais quente não é vantagem: o litro medido na bomba contém um pouco menos de massa de gasolina, e é a massa que o motor queima.',
  warn: erros([
    ['67 L:', 'dividiu γ por 3, como se fosse preciso passar do coeficiente volumétrico para o linear.'],
    ['440 L:', 'usou a temperatura final (22 °C) no lugar da variação (10 °C).'],
    ['600 L:', 'multiplicou γ por 3, mas o coeficiente dado já é o volumétrico.'],
    ['19 800 L:', 'é o volume final, não quanto o volume diminuiu.'],
  ]),
  mod:'Inédita, inspirada no ENEM 2009 (compra de combustível em horários quentes). Descritor D2/D4 (dilatação volumétrica de líquidos). Formato ENEM enxuto. γ da gasolina aproximado (≈ 1 × 10⁻³ °C⁻¹).'
},
{
  src:'Inédita', nivel:'avançado',
  text:`Em regiões de inverno rigoroso, a superfície de lagos congela, mas a água do fundo continua líquida, e os peixes sobrevivem. O gráfico mostra o volume V ocupado por 1 g de água líquida em função da temperatura T, entre 0 °C e 10 °C.${G7_8}Em pleno inverno, a temperatura da água no fundo de um lago profundo fica próxima de`,
  opts:[
    '0 °C, pois nessa temperatura a água ocupa o menor volume.',
    '4 °C, pois nessa temperatura a água ocupa o maior volume.',
    '4 °C, pois nessa temperatura a água ocupa o menor volume.',
    '0 °C, pois o gelo da superfície afunda e resfria o fundo.',
    'abaixo de 0 °C, pois o frio do gelo desce até o fundo.'
  ], ans:2,
  hint:'Num lago, qual água vai para o fundo: a mais densa ou a menos densa? E, com a massa fixa em 1 g, o que o volume diz sobre a densidade?',
  steps:[
    ['Quem fica no fundo', `<p>A água mais densa afunda; a menos densa sobe.</p>`],
    ['Densidade e volume', `<div class="eq">d = ${f('m','V')}</div><p>Com a massa fixa (1 g), menor volume significa maior densidade.</p>`],
    ['Leitura do gráfico', `<p>O volume é mínimo em 4 °C: é aí que a água é mais densa. Essa água ocupa o fundo, e a mais fria (menos densa) e o gelo ficam por cima. Resposta: <span class="hl">4 °C, menor volume</span>.</p>`],
  ],
  alt:'Entre 0 °C e 4 °C a água faz o contrário da maioria das substâncias: ao esfriar, aumenta de volume. É a dilatação anômala da água. Sem ela, os lagos congelariam de baixo para cima, e o gelo, que é mau condutor de calor, não protegeria a água de baixo.',
  deep:['Por que a água se comporta assim', `<p>As moléculas de água se atraem por <b>ligações de hidrogênio</b>. No gelo, cada molécula se liga a quatro vizinhas numa rede hexagonal cheia de espaços vazios. Por isso o gelo é menos denso que a água líquida (cerca de 0,92 g/cm<sup>3</sup>).</p>
    <p>Logo acima de 0 °C, ainda restam na água líquida pequenos aglomerados com essa estrutura aberta. Aquecer até 4 °C desmancha esses aglomerados, as moléculas se acomodam mais perto umas das outras e o volume diminui. Acima de 4 °C passa a valer a dilatação comum: a agitação das moléculas aumenta, e o volume cresce.</p>`],
  warn: erros([
    ['0 °C, menor volume:', 'no gráfico, 0 °C não é o ponto mais baixo da curva; o mínimo está em 4 °C.'],
    ['4 °C, maior volume:', 'maior volume significa menor densidade, e a água menos densa sobe.'],
    ['0 °C, gelo afunda:', 'o gelo é menos denso que a água e flutua.'],
    ['Abaixo de 0 °C:', 'o “frio” não desce: é o calor que sai. E a água do fundo, líquida, não fica abaixo de 0 °C.'],
  ]),
  mod:'Inédita, inspirada em itens do ENEM sobre a dilatação anômala da água. Descritor D4. Gráfico feito com valores tabelados da densidade da água (ajuste polinomial; erro < 10⁻⁶ cm³).'
},
{
  src:'Inédita', nivel:'avançado',
  text:`Uma janela tem um vidro encaixado numa moldura de alumínio e é montada num dia a 30 °C. No inverno, ela chega a 0 °C. Ao longo da largura, de 1,2 m, a moldura não pode apertar o vidro quando esfriar.<div class="nota"><b>Note e adote</b><br>α<sub>alumínio</sub> = 2,4 × 10<sup>−5</sup> °C<sup>−1</sup><br>α<sub>vidro</sub> = 0,9 × 10<sup>−5</sup> °C<sup>−1</sup><br>Use 1,2 m para o vidro e para a moldura.</div>A menor folga total (soma das folgas dos dois lados) que deve existir na montagem, ao longo da largura, é de`,
  opts:['0,54 mm','0,86 mm','1,08 mm','1,19 mm','5,40 mm'], ans:0,
  hint:'No frio, só a moldura encolhe? Se o vidro também encolhe, o que exatamente a folga precisa compensar?',
  steps:[
    ['Dados', `<div class="eq">L<sub>0</sub> = 1,2 m</div><div class="eq">ΔT = 0 − 30 = −30 °C</div><p>Os dois materiais encolhem; o alumínio, de α maior, encolhe mais. Para a conta sair direto em milímetros, use 1 m = 1 000 mm:</p><p>Como 2,4 × 10<sup>−5</sup> · 1 000 = 0,024, cada metro de alumínio muda 0,024 mm por grau; o de vidro, 0,009 mm.</p>`],
    ['Quanto cada um encolhe', `<p>Moldura:</p><div class="eq">ΔL = 1,2 · 0,024 · 30</div><div class="eq">ΔL = 0,864 mm</div><p>Vidro:</p><div class="eq">ΔL = 1,2 · 0,009 · 30</div><div class="eq">ΔL = 0,324 mm</div>`],
    ['A folga', `<p>A folga tem de cobrir só o quanto a moldura encolhe a mais que o vidro:</p><div class="eq">0,864 − 0,324</div><div class="eq">= 0,54 mm</div><p>Folga mínima: <span class="hl">0,54 mm</span>.</p>`],
  ],
  alt:'Atalho: só a diferença entre os coeficientes importa. 1,2 m · (2,4 − 0,9) × 10<sup>−5</sup> °C<sup>−1</sup> · 30 °C = 0,54 mm. Se os dois tivessem o mesmo α, nenhuma folga seria necessária: é a mesma ideia da obturação da questão 3.',
  warn: erros([
    ['0,86 mm:', 'considerou só o encolhimento da moldura e esqueceu que o vidro também encolhe.'],
    ['1,08 mm:', 'dobrou o resultado por haver dois lados, mas o enunciado já pede a soma das folgas.'],
    ['1,19 mm:', 'somou os encolhimentos em vez de subtrair.'],
    ['5,40 mm:', 'errou a conversão; 5,4 × 10<sup>−4</sup> m são 0,54 mm.'],
  ]),
  mod:'Inédita, no formato FUVEST (enunciado direto com “Note e adote”). Descritores D1 e D3. α do vidro comum aproximado (≈ 9 × 10⁻⁶ °C⁻¹).'
},
{
  src:'Inédita', nivel:'avançado',
  text:`A figura representa, de forma simplificada e fora de escala, o tabuleiro de concreto de uma ponte, com 50 m de comprimento. Ele está preso no apoio fixo da esquerda e, na outra ponta, separado da cabeceira por uma junta de dilatação. Considere α<sub>concreto</sub> = ${E5('1,2')} °C<sup>−1</sup>.${figPonte()}Considere as afirmações abaixo.<br><br>I. Nos dias quentes, a abertura da junta diminui, pois o tabuleiro se alonga em direção à cabeceira.<br>II. Se a temperatura do tabuleiro varia 30 °C, a abertura da junta varia 1,8 cm.<br>III. Um tabuleiro de 100 m, do mesmo concreto, teria a mesma variação de abertura para a mesma variação de temperatura, pois o α é o mesmo.<br><br>Quais estão corretas?`,
  opts:['Apenas I.','Apenas I e II.','Apenas I e III.','Apenas II e III.','I, II e III.'], ans:1,
  hint:'Teste cada afirmação com ΔL = L<sub>0</sub> · α · ΔT: de quais grandezas a variação de comprimento depende? E confira a unidade do resultado em II.',
  steps:[
    ['Afirmação I', `<p>Preso na esquerda, o tabuleiro aquecido se alonga para a direita e avança sobre a junta: a abertura diminui. <b>Correta.</b></p>`],
    ['Afirmação II', `<div class="eq">ΔL = 50 · 1,2 × 10<sup>−5</sup> · 30</div><div class="eq">ΔL = 0,018 m = 1,8 cm</div><p><b>Correta.</b></p>`],
    ['Afirmação III', `<p>ΔL é proporcional a L<sub>0</sub>: com 100 m, a variação seria o dobro, 3,6 cm. <b>Incorreta.</b> Resposta: <span class="hl">apenas I e II</span>.</p>`],
  ],
  alt:'Pontes longas têm várias juntas ao longo do caminho: cada trecho dilata pouco, e nenhuma junta precisa ser enorme. O rolete perto da junta deixa o tabuleiro deslizar sem forçar o pilar.',
  warn: erros([
    ['Apenas I:', 'rejeitou a II, provavelmente por erro de conversão; 0,018 m são 1,8 cm.'],
    ['Apenas I e III:', 'rejeitou a II e aceitou a III; ΔL é proporcional a L<sub>0</sub>, então 100 m dilatam o dobro.'],
    ['Apenas II e III:', 'achou que no calor a junta abre; o tabuleiro se alonga e avança sobre ela.'],
    ['I, II e III:', 'aceitou a III; ter o mesmo α não basta, a variação também depende do comprimento.'],
  ]),
  mod:'Inédita, no formato UFRGS de afirmações (Quais estão corretas?). Descritores D1 e D3. α do concreto ≈ 1,2 × 10⁻⁵ °C⁻¹.'
},
];

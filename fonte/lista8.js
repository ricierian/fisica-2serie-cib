/* ===== Lista 8 · Calorimetria ===== */
const TOOLS8 = [
  ['Calor sensível', `Q = m · c · ΔT<br>Capacidade térmica: C = m · c`],
  ['Calor latente', `Q = m · L<br>Durante a mudança de fase, a temperatura não muda.`],
  ['Equilíbrio térmico', `Sistema isolado: Q<sub>cedido</sub> + Q<sub>recebido</sub> = 0<br>(quem cede calor tem Q negativo)`],
  ['Dados da água', `c<sub>água</sub> = 1,0 cal/(g·°C) &nbsp;;&nbsp; c<sub>gelo</sub> = 0,5 cal/(g·°C)<br>L<sub>fusão</sub> = 80 cal/g &nbsp;;&nbsp; L<sub>vaporização</sub> = 540 cal/g<br>1 L de água tem massa de 1 kg &nbsp;;&nbsp; 1 kcal = 1 000 cal`],
];

/* Q4: curva de aquecimento de 50 g de parafina, T × Q */
const G8_4 = plot({
  aria: 'Gráfico da temperatura, em graus Celsius, em função do calor recebido, em calorias, de 0 a 4 000. A curva sobe em linha reta de 20 graus, com 0 caloria, até 60 graus, com 800 calorias; fica horizontal em 60 graus até 2 800 calorias; e volta a subir em linha reta até 100 graus em 3 800 calorias. Linhas verticais tracejadas separam os trechos I, II e III.',
  l: 44, xmax: 4000, ymin: 0, ymax: 120, xt: [0, 800, 1600, 2400, 3200, 4000], yt: [0, 20, 40, 60, 80, 100, 120],
  xl: 'Q (cal)', yl: 'T (°C)',
  L: [
    { p: [[800, 0], [800, 120]], c: 'var(--muted)', w: 1.2, dash: '4 4' },
    { p: [[2800, 0], [2800, 120]], c: 'var(--muted)', w: 1.2, dash: '4 4' },
    { p: [[0, 20], [800, 60], [2800, 60], [3800, 100]], c: 'var(--sign)' },
  ],
  ann: [[400, 108, 'I'], [1800, 108, 'II'], [3400, 108, 'III']],
});

/* Q6: dois líquidos de mesma massa, mesma fonte */
const G8_6 = plot({
  aria: 'Gráfico da temperatura, em graus Celsius, em função do tempo, em minutos, de 0 a 5 minutos. Duas retas partem de 20 graus no instante zero: a do líquido A, laranja e contínua, chega a 60 graus em 4 minutos; a do líquido B, azul e tracejada, chega a 40 graus em 4 minutos. Os pontos em 4 minutos estão em cruzamentos da grade.',
  xmax: 5, ymin: 10, ymax: 80, xt: [0, 1, 2, 3, 4, 5], yt: [10, 20, 30, 40, 50, 60, 70, 80],
  xl: 't (min)', yl: 'T (°C)',
  L: [
    { p: [[0, 20], [5, 70]], c: 'var(--plot2)', lab: 'A', lp: [2.3, 50] },
    { p: [[0, 20], [5, 45]], c: 'var(--sign)', dash: '8 6', lab: 'B', lp: [2.6, 25] },
  ],
  pts: [[4, 60], [4, 40]],
});

/* Q9: corte de uma garrafa térmica */
function figGarrafa(){
  const s = `<rect x="70" y="40" width="96" height="150" rx="14" fill="var(--muted)" fill-opacity=".18" stroke="var(--ink)" stroke-width="2"/>
    <rect x="82" y="52" width="72" height="126" rx="10" fill="var(--surface)" stroke="var(--sign)" stroke-width="3"/>
    <rect x="86" y="86" width="64" height="88" rx="7" fill="var(--plot2)" fill-opacity=".35"/>
    <rect x="96" y="18" width="44" height="36" rx="5" fill="var(--muted)" fill-opacity=".55" stroke="var(--ink)" stroke-width="1.6"/>
    <line x1="140" y1="30" x2="196" y2="30" stroke="var(--ink)" stroke-width="1"/><text x="200" y="34" class="pt pt-strong">tampa</text>
    <line x1="160" y1="66" x2="196" y2="66" stroke="var(--ink)" stroke-width="1"/><text x="200" y="62" class="pt pt-strong">paredes</text><text x="200" y="76" class="pt pt-strong">espelhadas</text>
    <line x1="160" y1="118" x2="196" y2="118" stroke="var(--ink)" stroke-width="1"/><text x="200" y="114" class="pt pt-strong">vácuo entre</text><text x="200" y="128" class="pt pt-strong">as paredes</text>
    <line x1="140" y1="156" x2="196" y2="156" stroke="var(--ink)" stroke-width="1"/><text x="200" y="160" class="pt pt-strong">café quente</text>`;
  return fig('0 0 300 200', 'Esquema simplificado, em corte, de uma garrafa térmica: um frasco interno de parede espelhada dentro de um frasco externo, com vácuo no espaço entre as duas paredes, uma tampa no alto e café quente dentro.', s);
}

/* Q10: resfriamento da água no congelador, primeiros 15 min */
const G8_10 = plot({
  aria: 'Gráfico da temperatura, em graus Celsius, em função do tempo, em minutos, de 0 a 15 minutos. A temperatura cai em linha reta de 20 graus, no instante zero, até 0 grau, em 10 minutos, e depois permanece em 0 grau até 15 minutos, onde o gráfico termina.',
  xmax: 15, ymin: -10, ymax: 25, xt: [0, 5, 10, 15], yt: [-10, -5, 0, 5, 10, 15, 20, 25],
  xl: 't (min)', yl: 'T (°C)',
  L: [{ p: [[0, 20], [10, 0], [15, 0]], c: 'var(--sign)' }],
});

const QL8 = [
{
  src:'Inédita', nivel:'básico',
  text:`Para passar um café, aquecem-se 500 g de água de 20 °C até 90 °C. Desprezando as perdas, a quantidade de calor que a água recebe é de`,
  opts:['0,035 kcal','10 kcal','35 kcal','45 kcal','55 kcal'], ans:2,
  hint:'Qual é a variação de temperatura da água? E, com c em cal/(g·°C), em que unidade a massa deve entrar?',
  steps:[
    ['Dados', `<div class="eq">m = 500 g</div><div class="eq">c = 1,0 cal/(g·°C)</div><div class="eq">ΔT = 90 − 20 = 70 °C</div>`],
    ['Calor sensível', `<div class="eq">Q = m · c · ΔT</div><div class="eq">Q = 500 · 1,0 · 70</div><div class="eq">Q = 35 000 cal</div>`],
    ['Em kcal', `<p>Como 1 kcal = 1 000 cal, Q = <span class="hl">35 kcal</span>.</p>`],
  ],
  alt:'Pela definição de c da água: cada grama precisa de 1 cal para subir 1 °C. São 500 g subindo 70 °C: 500 · 70 = 35 000 cal.',
  warn: erros([
    ['0,035 kcal:', 'usou a massa em quilogramas (0,5) com c em cal/(g·°C).'],
    ['10 kcal:', 'usou a temperatura inicial (20 °C) no lugar da variação.'],
    ['45 kcal:', 'usou a temperatura final (90 °C) no lugar da variação.'],
    ['55 kcal:', 'somou as temperaturas (20 + 90) em vez de subtrair.'],
  ]),
  mod:'Inédita. Descritor D1 (Q = m·c·ΔT). Formato ENEM enxuto.'
},
{
  src:'Inédita', nivel:'básico',
  text:`Os aparelhos de ar-condicionado costumam ser instalados no alto das paredes. Essa posição resfria o ambiente de modo mais eficiente porque`,
  opts:[
    'o ar frio sobe e se espalha junto ao teto, onde o calor do ambiente se acumula.',
    'o frio se propaga melhor de cima para baixo, por condução através do ar parado.',
    'o ar frio é menos denso e, saindo do alto, se mistura mais depressa com o ar.',
    'o aparelho no alto emite radiação fria, que atinge todo o ambiente por igual.',
    'o ar frio, mais denso, desce, e o ar quente, menos denso, sobe até o aparelho.'
  ], ans:4,
  hint:'Pense num balão de ar quente: por que ele sobe? E o que aconteceria com um “balão” de ar mais frio que o ambiente?',
  steps:[
    ['Densidade do ar', `<p>Ao esfriar, o ar se contrai: a mesma massa ocupa menos volume, e ele fica mais denso. O ar quente, ao contrário, é menos denso.</p>`],
    ['Correntes de convecção', `<p>O ar frio que sai do aparelho desce, e o ar quente do ambiente sobe até o aparelho, onde é resfriado. Forma-se uma circulação contínua: <span class="hl">convecção</span>.</p>`],
  ],
  alt:'Com o aquecedor é o contrário: ele fica perto do chão, porque o ar aquecido sobe e o frio desce até ele. Nas geladeiras antigas, o congelador fica em cima pelo mesmo motivo.',
  warn: erros([
    ['Ar frio sobe:', 'é o ar quente, menos denso, que sobe.'],
    ['Condução pelo ar parado:', 'o ar é mau condutor de calor; o ambiente esfria pela circulação do ar, a convecção.'],
    ['Ar frio menos denso:', 'inverteu: o ar mais frio é mais denso.'],
    ['Radiação fria:', 'não existe “radiação fria”; o aparelho troca calor com o ar que passa por ele.'],
  ]),
  mod:'Inédita. Descritor D4 (convecção). Formato ENEM enxuto.'
},
{
  src:'Inédita', nivel:'básico',
  text:`Assinale a alternativa que preenche corretamente as lacunas do enunciado abaixo, na ordem em que aparecem.<br><br>Uma panela grande de ferro e uma colher pequena do mesmo ferro têm o mesmo ________, mas capacidades térmicas ________. Se cada uma receber a mesma quantidade de calor, a variação de temperatura da colher será ________ que a da panela.`,
  opts:[
    'calor específico – diferentes – maior',
    'capacidade térmica – diferentes – menor',
    'calor específico – iguais – menor',
    'capacidade térmica – iguais – maior',
    'calor específico – diferentes – menor'
  ], ans:0,
  hint:'Qual das duas grandezas depende só do material, e qual depende também da massa do objeto?',
  steps:[
    ['Calor específico', `<p>O calor específico c depende só do material: panela e colher, ambas de ferro, têm o mesmo c.</p>`],
    ['Capacidade térmica', `<div class="eq">C = m · c</div><p>Com massas diferentes, as capacidades térmicas são diferentes: a da panela é bem maior.</p>`],
    ['Mesmo calor', `<div class="eq">ΔT = ${f('Q','C')}</div><p>Com o mesmo Q, quem tem C menor (a colher) varia mais de temperatura. Resposta: <span class="hl">calor específico – diferentes – maior</span>.</p>`],
  ],
  alt:'É por isso que uma colher esquecida na panela no fogão esquenta muito antes da água: ela precisa de pouco calor para subir muitos graus.',
  warn: erros([
    ['capacidade térmica – diferentes – menor:', 'trocou c por C e inverteu a relação: C menor significa variar mais de temperatura.'],
    ['calor específico – iguais – menor:', 'achou que mesmo material dá a mesma C; C também depende da massa.'],
    ['capacidade térmica – iguais – maior:', 'trocou c por C: a capacidade térmica depende da massa, e as massas são diferentes.'],
    ['calor específico – diferentes – menor:', 'acertou as grandezas, mas inverteu o efeito: C menor varia mais de temperatura.'],
  ]),
  mod:'Inédita, no formato UFRGS de lacunas. Descritor D1 (c × C).'
},
{
  src:'Inédita', nivel:'intermediário',
  text:`Uma fábrica de velas testa uma parafina. Uma amostra sólida de 50 g recebe calor de forma lenta e contínua, e sua temperatura é registrada no gráfico, dividido nos trechos I, II e III.${G8_4}O calor específico da parafina no estado sólido, em cal/(g·°C), é`,
  opts:['0,27','0,40','1,40','2,50','20,00'], ans:1,
  hint:'Em qual trecho a parafina ainda é sólida? Quanto calor ela recebe nesse trecho, e quanto a temperatura varia?',
  steps:[
    ['O trecho certo', `<p>No trecho I a parafina é sólida e esquenta; no II ela derrete (temperatura constante); no III, já líquida, volta a esquentar.</p>`],
    ['Leitura do trecho I', `<div class="eq">Q = 800 cal</div><div class="eq">ΔT = 60 − 20 = 40 °C</div>`],
    ['Cálculo', `<div class="eq">c = ${f('Q','m · ΔT')}</div><div class="eq">c = ${f('800','50 · 40')}</div><div class="eq">c = <span class="hl">0,40 cal/(g·°C)</span></div>`],
  ],
  alt:'O trecho II mostra outra coisa: entre 800 cal e 2 800 cal a temperatura fica em 60 °C. É a fusão, e os 2 000 cal desse trecho servem só para mudar o estado.',
  deep:['O gráfico guarda os três dados da parafina', `<p>Em cada trecho reto, Q = m · c · ΔT dá ΔT = ${f('1','m · c')} · Q. A inclinação do gráfico é ${f('1','m · c')}: quanto <b>maior</b> o calor específico, <b>menos</b> inclinado o trecho.</p>
    <p>Trecho III (líquido): de 2 800 cal a 3 800 cal, a temperatura sobe de 60 °C a 100 °C.</p>
    <div class="eq">c<sub>líq</sub> = ${f('1 000','50 · 40')}</div><div class="eq">c<sub>líq</sub> = 0,50 cal/(g·°C)</div>
    <p>O trecho III é menos inclinado que o I porque o líquido tem c maior. E o patamar dá o calor latente de fusão:</p>
    <div class="eq">L = ${f('2 000','50')}</div><div class="eq">L = 40 cal/g</div>`],
  warn: erros([
    ['0,27:', 'usou a temperatura final (60 °C) no lugar da variação (40 °C).'],
    ['1,40:', 'usou o calor acumulado no fim do patamar (2 800 cal), que inclui a fusão.'],
    ['2,50:', 'inverteu a fórmula: calculou m · ΔT / Q.'],
    ['20,00:', 'esqueceu de dividir pela massa.'],
  ]),
  mod:'Inédita, no estilo ENEM de leitura de curva de aquecimento. Descritores D1 e D2. Valores da parafina simplificados (c sólido 0,40, c líquido 0,50 cal/(g·°C), L = 40 cal/g, fusão a 60 °C).'
},
{
  src:'Inédita', nivel:'intermediário',
  text:`Para lavar o chão, uma pessoa mistura num balde 3 L de água a 80 °C com 2 L de água da torneira a 20 °C. Desprezando as trocas de calor com o balde e com o ar, a temperatura final da água é`,
  opts:['24 °C','44 °C','50 °C','56 °C','60 °C'], ans:3,
  hint:'Qual das duas porções de água tem mais massa? A temperatura final deve ficar mais perto de 80 °C ou de 20 °C?',
  steps:[
    ['Massas', `<p>1 L de água tem 1 kg: são 3 000 g a 80 °C e 2 000 g a 20 °C. Chame de T a temperatura final.</p>`],
    ['Calor de cada parte', `<div class="eq">Q<sub>1</sub> = 3 000 · (T − 80)</div><div class="eq">Q<sub>2</sub> = 2 000 · (T − 20)</div><p>(c = 1 nas duas, então ele não aparece.)</p>`],
    ['Equilíbrio', `<div class="eq">Q<sub>1</sub> + Q<sub>2</sub> = 0</div><div class="eq">5 000 · T = 280 000</div><div class="eq">T = <span class="hl">56 °C</span></div>`],
  ],
  alt:'Confira o sentido: a temperatura final fica mais perto de 80 °C, porque há mais água quente que fria. A quente esfria 24 °C, e a fria esquenta 36 °C: 3 000 · 24 = 2 000 · 36.',
  deep:['A média ponderada e quando ela vale', `<p>Quando as substâncias têm o mesmo calor específico e não há perdas, a equação do equilíbrio vira uma média ponderada pelas massas:</p>
    <div class="eq">T = ${f('m<sub>1</sub> · T<sub>1</sub> + m<sub>2</sub> · T<sub>2</sub>','m<sub>1</sub> + m<sub>2</sub>')}</div>
    <div class="eq">T = ${f('3 · 80 + 2 · 20','3 + 2')}</div><div class="eq">T = 56 °C</div>
    <p>Ela sai de Q<sub>1</sub> + Q<sub>2</sub> = 0: o c aparece nos dois termos e se cancela. Com materiais diferentes, cada massa precisa ser multiplicada pelo seu c, ou seja, o peso de cada parte passa a ser a capacidade térmica C = m · c.</p>`],
  warn: erros([
    ['24 °C:', 'é quanto a água quente esfriou (80 − 56), não a temperatura final.'],
    ['44 °C:', 'trocou os pesos: deu a massa maior à água fria.'],
    ['50 °C:', 'fez a média simples, como se as massas fossem iguais.'],
    ['60 °C:', 'calculou a diferença entre as temperaturas (80 − 20).'],
  ]),
  mod:'Inédita. Descritor D3 (equilíbrio térmico). Formato ENEM enxuto.'
},
{
  src:'Inédita', nivel:'intermediário',
  text:`Num laboratório, massas iguais de dois líquidos, A e B, são aquecidas em aquecedores idênticos, que fornecem a mesma quantidade de calor por minuto. No gráfico, o líquido A é a linha laranja contínua, e o B, a linha azul tracejada.${G8_6}Desprezando as perdas, a razão c<sub>A</sub>/c<sub>B</sub> entre os calores específicos dos líquidos é`,
  opts:['0,50','0,67','1,00','1,50','2,00'], ans:0,
  hint:'Em 4 minutos, os dois recebem o mesmo calor. Quanto a temperatura de cada um variou? Quem varia mais tem c maior ou menor?',
  steps:[
    ['Mesmo calor, mesma massa', `<p>Em 4 min, A e B recebem o mesmo Q. Leitura do gráfico:</p><div class="eq">ΔT<sub>A</sub> = 60 − 20 = 40 °C</div><div class="eq">ΔT<sub>B</sub> = 40 − 20 = 20 °C</div>`],
    ['Igualando os calores', `<div class="eq">m · c<sub>A</sub> · 40 = m · c<sub>B</sub> · 20</div><div class="eq">${f('c<sub>A</sub>','c<sub>B</sub>')} = ${f('20','40')}</div><div class="eq">${f('c<sub>A</sub>','c<sub>B</sub>')} = <span class="hl">0,50</span></div>`],
  ],
  alt:'Calor específico funciona como uma “inércia térmica”: o líquido que esquenta mais depressa, com a mesma fonte, é o de c menor. Água e óleo de cozinha têm aproximadamente essa razão: o óleo esquenta cerca de duas vezes mais rápido.',
  warn: erros([
    ['0,67:', 'usou as temperaturas finais (40/60) no lugar das variações.'],
    ['1,00:', 'achou que o mesmo calor dá o mesmo c; o c é o que faz as variações serem diferentes.'],
    ['1,50:', 'usou as temperaturas finais (60/40) no lugar das variações.'],
    ['2,00:', 'inverteu a relação: quem esquenta mais tem c menor.'],
  ]),
  mod:'Inédita, no estilo ENEM de comparação de curvas. Descritor D1 (calor específico).'
},
{
  src:'Inédita', nivel:'intermediário',
  text:`Depois de uma torção, um atleta usa uma bolsa com 200 g de gelo a 0 °C sobre o tornozelo. Quando a bolsa é retirada, todo o gelo virou água a 20 °C. A quantidade de calor que a bolsa recebeu foi de`,
  opts:['4 kcal','16 kcal','18 kcal','20 kcal','112 kcal'], ans:3,
  hint:'O gelo passa por duas etapas até virar água a 20 °C. Quais são elas, e qual fórmula vale em cada uma?',
  steps:[
    ['Etapa 1: fusão a 0 °C', `<div class="eq">Q<sub>1</sub> = m · L<sub>fusão</sub></div><div class="eq">Q<sub>1</sub> = 200 · 80</div><div class="eq">Q<sub>1</sub> = 16 000 cal</div>`],
    ['Etapa 2: água de 0 °C a 20 °C', `<div class="eq">Q<sub>2</sub> = m · c<sub>água</sub> · ΔT</div><div class="eq">Q<sub>2</sub> = 200 · 1,0 · 20</div><div class="eq">Q<sub>2</sub> = 4 000 cal</div>`],
    ['Total', `<div class="eq">Q = 16 000 + 4 000</div><div class="eq">Q = 20 000 cal</div><p>Q = <span class="hl">20 kcal</span>.</p>`],
  ],
  alt:'Repare na proporção: derreter o gelo custou 4 vezes mais calor que aquecê-lo depois em 20 °C. É por isso que gelo resfria muito melhor que a mesma massa de água gelada.',
  warn: erros([
    ['4 kcal:', 'considerou só o aquecimento da água e esqueceu a fusão.'],
    ['16 kcal:', 'considerou só a fusão e parou uma etapa antes.'],
    ['18 kcal:', 'usou o calor específico do gelo (0,5) para aquecer a água, que já é líquida.'],
    ['112 kcal:', 'usou o calor latente de vaporização (540 cal/g) no lugar do de fusão.'],
  ]),
  mod:'Inédita. Descritor D2 (calor latente + sensível). Formato ENEM enxuto.'
},
{
  src:'Inédita', nivel:'avançado',
  text:`Para gelar 200 g de água a 30 °C, uma pessoa coloca num copo térmico 50 g de gelo a 0 °C. Considere que só há trocas de calor entre a água e o gelo. Quando o equilíbrio é atingido, a temperatura no copo é`,
  opts:['0 °C','8 °C','10 °C','15 °C','24 °C'], ans:1,
  hint:'Antes de escrever a equação: a água, esfriando até 0 °C, libera calor suficiente para derreter todo o gelo?',
  steps:[
    ['Quanto custa derreter o gelo', `<div class="eq">Q = m · L</div><div class="eq">Q = 50 · 80 = 4 000 cal</div>`],
    ['Quanto a água pode ceder até 0 °C', `<div class="eq">Q = 200 · 1,0 · 30</div><div class="eq">Q = 6 000 cal</div><p>É mais do que os 4 000 cal da fusão: todo o gelo derrete e sobram 2 000 cal.</p>`],
    ['O que sobra aquece tudo', `<p>Os 2 000 cal aquecem, a partir de 0 °C, os 250 g de água (200 g + 50 g do gelo derretido):</p><div class="eq">2 000 = 250 · 1,0 · T</div><div class="eq">T = <span class="hl">8 °C</span></div>`],
  ],
  alt:'Esse é o “método do orçamento”: primeiro ver se o calor disponível paga a mudança de fase. Só depois calcular a temperatura final com o que sobra.',
  deep:['A equação completa, e quando sobra gelo', `<p>Com todo o gelo derretido, o equilíbrio também sai de uma equação só, somando os três calores:</p>
    <div class="eq">200 · (T − 30)</div><div class="eq">+ 50 · 80</div><div class="eq">+ 50 · (T − 0) = 0</div>
    <div class="eq">250 · T = 2 000</div><div class="eq">T = 8 °C</div>
    <p>Mas essa equação só vale se o gelo derreter todo. Com 100 g de gelo, a fusão custaria 8 000 cal, e a água só pode ceder 6 000 cal até 0 °C. A equação daria uma temperatura negativa, o que é impossível com água líquida. O que acontece de fato: a temperatura final é 0 °C e derretem só 6 000 ÷ 80 = 75 g de gelo. Por isso o orçamento vem antes.</p>`],
  warn: erros([
    ['0 °C:', 'supôs que sobra gelo sem conferir; a água tem calor de sobra para derreter os 50 g.'],
    ['10 °C:', 'esqueceu que a água vinda do gelo também precisa ser aquecida (dividiu 2 000 por 200 g, não por 250 g).'],
    ['15 °C:', 'fez a média simples entre 30 °C e 0 °C.'],
    ['24 °C:', 'ignorou o calor latente, como se o gelo fosse água líquida a 0 °C.'],
  ]),
  mod:'Inédita, inspirada em itens do ENEM e da UFRGS de mistura de água e gelo. Descritores D2 e D3.'
},
{
  src:'Inédita', nivel:'avançado',
  text:`A figura representa, de forma simplificada e em corte, uma garrafa térmica com café quente.${figGarrafa()}Considere as afirmações abaixo.<br><br>I. As paredes espelhadas reduzem a troca de calor por irradiação.<br>II. O vácuo entre as paredes reduz a troca de calor por condução e por convecção.<br>III. A tampa bem fechada também ajuda a manter o café quente, pois impede a saída de ar quente e de vapor.<br><br>Quais estão corretas?`,
  opts:['Apenas I.','Apenas II.','Apenas I e II.','Apenas II e III.','I, II e III.'], ans:4,
  hint:'Quais processos de propagação precisam de um meio material e qual não precisa? Por onde o café ainda poderia perder calor se a garrafa ficasse aberta?',
  steps:[
    ['Afirmação I', `<p>A irradiação acontece por ondas eletromagnéticas (infravermelho). As superfícies espelhadas refletem essa radiação de volta. <b>Correta.</b></p>`],
    ['Afirmação II', `<p>Condução e convecção precisam de matéria para acontecer. No vácuo quase não há partículas, então essas duas trocas ficam muito reduzidas. <b>Correta.</b></p>`],
    ['Afirmação III', `<p>Aberta, a garrafa perderia calor pelo ar quente que sobe e sai (convecção) e pela evaporação do café. A tampa bloqueia as duas saídas. <b>Correta.</b> Resposta: <span class="hl">I, II e III</span>.</p>`],
  ],
  alt:'Nenhuma garrafa térmica é perfeita: o calor ainda escapa aos poucos pela tampa e pelo gargalo, onde as duas paredes se encostam. Por isso o café esfria em algumas horas, e não em minutos.',
  warn: erros([
    ['Apenas I:', 'rejeitou a II; condução e convecção dependem de matéria, e o vácuo as reduz.'],
    ['Apenas II:', 'achou que o espelhamento só reflete a luz visível; ele reflete também o infravermelho.'],
    ['Apenas I e II:', 'achou que a tampa só evita derramar; ela também barra a convecção e a evaporação.'],
    ['Apenas II e III:', 'achou que o espelhamento não tem papel térmico; ele reduz a irradiação.'],
  ]),
  mod:'Inédita, no formato UFRGS de afirmações (Quais estão corretas?). Descritor D4 (propagação do calor).'
},
{
  src:'Inédita', nivel:'avançado',
  text:`Uma forminha com 100 g de água a 20 °C é colocada num congelador, que retira calor da água a uma taxa constante. O gráfico mostra a temperatura da água nos primeiros 15 min.${G8_10}Use c<sub>água</sub> = 1,0 cal/(g·°C) e L<sub>fusão</sub> = 80 cal/g. Toda a água estará congelada no instante`,
  opts:['10,4 min','40 min','50 min','90 min','280 min'], ans:2,
  hint:'Pelo primeiro trecho do gráfico, quantas calorias o congelador retira por minuto? E quanto calor ainda precisa ser retirado para congelar tudo?',
  steps:[
    ['Taxa do congelador', `<p>No primeiro trecho, a água esfria de 20 °C a 0 °C em 10 min:</p><div class="eq">Q = 100 · 1,0 · 20</div><div class="eq">Q = 2 000 cal</div><div class="eq">taxa = ${f('2 000 cal','10 min')}</div><div class="eq">taxa = 200 cal/min</div>`],
    ['Calor para congelar', `<div class="eq">Q = m · L</div><div class="eq">Q = 100 · 80</div><div class="eq">Q = 8 000 cal</div>`],
    ['Tempo', `<div class="eq">Δt = ${f('8 000','200')} = 40 min</div><p>O congelamento começa em t = 10 min e termina em 10 + 40 = <span class="hl">50 min</span>.</p>`],
  ],
  alt:'Leitura por proporção: retirar 2 000 cal levou 10 min. Retirar 8 000 cal (4 vezes mais) leva 4 vezes mais tempo: 40 min, depois dos 10 min iniciais.',
  warn: erros([
    ['10,4 min:', 'esqueceu a massa no calor latente (usou só 80 cal).'],
    ['40 min:', 'é a duração do congelamento; faltou somar os 10 min iniciais.'],
    ['90 min:', 'usou c = 0,5 (o do gelo) no primeiro trecho, quando a água ainda é líquida, e achou uma taxa de 100 cal/min.'],
    ['280 min:', 'usou o calor latente de vaporização (540 cal/g) no lugar do de fusão.'],
  ]),
  mod:'Inédita, no estilo UNESP/FUVEST (gráfico + várias etapas). Descritores D2 e D3.'
},
];

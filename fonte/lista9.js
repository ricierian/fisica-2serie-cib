/* ===== Lista 9 · Comportamento térmico dos gases ===== */
const TOOLS9 = [
  ['Temperatura absoluta', `T(K) = T(°C) + 273<br>Nas leis dos gases, use sempre a temperatura em kelvin.`],
  ['Equação geral', `${f('p<sub>1</sub> · V<sub>1</sub>','T<sub>1</sub>')} = ${f('p<sub>2</sub> · V<sub>2</sub>','T<sub>2</sub>')}<br>(mesma quantidade de gás)`],
  ['Casos particulares', `isotérmica (T constante):<br>p<sub>1</sub> · V<sub>1</sub> = p<sub>2</sub> · V<sub>2</sub><br>isobárica (p constante):<br>${f('V<sub>1</sub>','T<sub>1</sub>')} = ${f('V<sub>2</sub>','T<sub>2</sub>')}<br>isocórica (V constante):<br>${f('p<sub>1</sub>','T<sub>1</sub>')} = ${f('p<sub>2</sub>','T<sub>2</sub>')}`],
];

/* Q2: seringa com o bico tampado, antes e depois */
function figSeringa(){
  const ser = (y, vol, rot) => {
    const L = 170, xb = 60, xa = xb + L * vol / 20; // corpo graduado de 0 a 20 mL
    let s = `<rect x="${xb}" y="${y}" width="${L}" height="28" rx="3" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
      <rect x="${xb}" y="${y + 1}" width="${(xa - xb).toFixed(1)}" height="26" fill="var(--sign)" fill-opacity=".18"/>
      <rect x="${xb - 14}" y="${y + 10}" width="14" height="8" fill="var(--ink)"/><circle cx="${xb - 18}" cy="${y + 14}" r="6" fill="var(--plot2)"/>
      <rect x="${xa.toFixed(1)}" y="${y + 2}" width="6" height="24" fill="var(--muted)"/><rect x="${(xa + 6).toFixed(1)}" y="${y + 11}" width="${(250 - xa).toFixed(1)}" height="6" fill="var(--muted)"/>
      <rect x="${(256).toFixed(1)}" y="${y - 2}" width="6" height="32" fill="var(--muted)"/>`;
    for (let k = 0; k <= 20; k += 5) s += `<line x1="${xb + L * k / 20}" y1="${y + 28}" x2="${xb + L * k / 20}" y2="${y + 34}" stroke="var(--ink)"/><text x="${xb + L * k / 20}" y="${y + 46}" text-anchor="middle" class="pt">${k}</text>`;
    return s + `<text x="10" y="${y - 6}" class="pt pt-strong">${rot}</text>`;
  };
  const s = ser(24, 20, 'antes: ar a 1,0 atm') + ser(108, 5, 'depois: êmbolo empurrado') + `<text x="300" y="164" text-anchor="end" class="pt">escala em mL</text>`;
  return fig('0 0 310 168', 'Esquema de duas seringas com o bico tampado pelo dedo, com escala de 0 a 20 mililitros. Antes, o ar ocupa 20 mililitros, a 1,0 atmosfera. Depois, o êmbolo foi empurrado e o ar ocupa 5 mililitros.', s);
}

/* Q5: pressão × temperatura (°C), volume constante */
const G9_5 = plot({
  aria: 'Gráfico da pressão do ar, em atmosferas, em função da temperatura, em graus Celsius, de 0 a 100 graus. Cinco pontos medidos estão alinhados numa reta crescente: 2,73 atmosferas em 0 grau, 2,98 em 25, 3,23 em 50, 3,48 em 75 e 3,73 em 100 graus.',
  l: 48, xmax: 100, ymin: 2.5, ymax: 4.0, xt: [0, 25, 50, 75, 100], yt: [2.73, 3.23, 3.73],
  xl: 'T (°C)', yl: 'p (atm)',
  L: [{ p: [[0, 2.73], [100, 3.73]], c: 'var(--sign)', w: 2 }],
  pts: [[0, 2.73], [25, 2.98], [50, 3.23], [75, 3.48], [100, 3.73]],
});

/* Q7: volume × temperatura absoluta, pressão constante */
const G9_7 = plot({
  aria: 'Gráfico do volume, em litros, em função da temperatura absoluta, em kelvins, de 0 a 400. A reta parte da origem, tracejada até 200 kelvins e contínua daí em diante, e passa pelo ponto marcado de 300 kelvins e 6 litros.',
  xmax: 400, ymax: 8, xt: [0, 100, 200, 300, 400], yt: [0, 2, 4, 6, 8],
  xl: 'T (K)', yl: 'V (L)',
  L: [{ p: [[0, 0], [200, 4]], c: 'var(--sign)', dash: '6 5', w: 2 }, { p: [[200, 4], [400, 8]], c: 'var(--sign)' }],
  pts: [[300, 6]],
});

/* Q8: diagrama p × V, A → B → C */
const G9_8 = plot({
  aria: 'Diagrama da pressão, em atmosferas, em função do volume, em litros. O gás vai do estado A, com 2 litros e 3 atmosferas, ao estado B, com 6 litros e 3 atmosferas, por um segmento horizontal; e de B ao estado C, com 6 litros e 1 atmosfera, por um segmento vertical. Setas indicam o sentido A para B e B para C.',
  xmax: 8, ymax: 4, xt: [0, 2, 4, 6, 8], yt: [0, 1, 2, 3, 4],
  xl: 'V (L)', yl: 'p (atm)',
  L: [{ p: [[2, 3], [6, 3], [6, 1]], c: 'var(--sign)' }],
  pts: [[2, 3], [6, 3], [6, 1]],
  ann: [[2, 3.3, 'A'], [6.35, 3.3, 'B'], [6.4, 0.75, 'C'], [4, 3.18, '▶'], [6.32, 2.0, '▼']],
});

const QL9 = [
{
  src:'Inédita', nivel:'básico',
  text:`Uma garrafa PET vazia e bem tampada é esquecida dentro de um carro ao sol. Horas depois, ela está dura e estufada, porque a pressão do ar dentro dela aumentou. Esse aumento de pressão acontece porque`,
  opts:[
    'as moléculas de ar se dilatam com o calor e passam a ocupar mais espaço.',
    'o calor entra na garrafa como uma substância e se soma ao ar que já estava lá.',
    'a garrafa amolece com o calor e comprime o ar, que fica com menos espaço.',
    'as moléculas ficam mais lentas e se acumulam junto às paredes da garrafa.',
    'as moléculas, mais rápidas, batem nas paredes mais vezes e com mais força.'
  ], ans:4,
  hint:'O que a temperatura mede no nível das moléculas? E de onde vem a força que o ar faz nas paredes?',
  steps:[
    ['Temperatura e movimento', `<p>A temperatura de um gás mede a agitação das moléculas: aquecido, o ar tem moléculas que se movem, em média, mais depressa.</p>`],
    ['Origem da pressão', `<p>A pressão é o efeito das colisões das moléculas contra as paredes. Mais rápidas, elas batem <span class="hl">mais vezes e com mais força</span>, e a pressão aumenta.</p>`],
  ],
  alt:'O número de moléculas e o tamanho de cada uma não mudam. O que muda é só a velocidade média delas, e isso basta para a garrafa endurecer.',
  warn: erros([
    ['Moléculas que se dilatam:', 'as moléculas não mudam de tamanho; o que muda é a velocidade delas.'],
    ['Calor como substância:', 'calor é energia em trânsito, não uma substância que ocupa espaço.'],
    ['Garrafa que comprime:', 'a garrafa fica estufada, ou seja, o volume aumenta; quem empurra é o ar de dentro.'],
    ['Moléculas mais lentas:', 'inverteu: aquecidas, as moléculas ficam mais rápidas.'],
  ]),
  mod:'Inédita. Descritor D1 (modelo cinético e pressão). Formato ENEM enxuto.'
},
{
  src:'Inédita', nivel:'básico',
  text:`Um estudante tampa o bico de uma seringa com 20 mL de ar a 1,0 atm e empurra o êmbolo devagar, até o ar ocupar 5 mL (figura). Considere que a temperatura do ar não muda e que nenhum ar escapa.${figSeringa()}A pressão do ar na seringa passa a ser`,
  opts:['0,25 atm','3,0 atm','4,0 atm','15 atm','100 atm'], ans:2,
  hint:'Com a temperatura constante, o que acontece com o produto p · V? Se o volume ficou 4 vezes menor, o que acontece com a pressão?',
  steps:[
    ['Transformação isotérmica', `<div class="eq">p<sub>1</sub> · V<sub>1</sub> = p<sub>2</sub> · V<sub>2</sub></div>`],
    ['Cálculo', `<div class="eq">1,0 · 20 = p<sub>2</sub> · 5</div><div class="eq">p<sub>2</sub> = ${f('20','5')}</div><div class="eq">p<sub>2</sub> = <span class="hl">4,0 atm</span></div>`],
  ],
  alt:'Por proporção: o volume caiu para 1/4, então a pressão fica 4 vezes maior. É a mesma sensação de quando você aperta uma seringa tampada: quanto mais empurra, mais difícil fica.',
  deep:['Por que p · V fica constante', `<p>Com a temperatura constante, as moléculas mantêm a mesma velocidade média. Reduzindo o volume a 1/4, cabem as mesmas moléculas num espaço 4 vezes menor: cada pedaço de parede passa a receber 4 vezes mais colisões por segundo, cada uma com a mesma força média. A pressão fica 4 vezes maior.</p>
    <p>Por isso, no gráfico de p em função de V, a transformação isotérmica é uma curva em que p · V tem sempre o mesmo valor (uma hipérbole): dobrou o volume, a pressão cai pela metade.</p>`],
  warn: erros([
    ['0,25 atm:', 'inverteu a relação: volume menor dá pressão maior.'],
    ['3,0 atm:', 'usou a variação de volume (15 mL) dividida pelo volume final, em vez da razão entre os volumes.'],
    ['15 atm:', 'usou a variação de volume (20 − 5) como se fosse a pressão.'],
    ['100 atm:', 'multiplicou tudo (1,0 · 20 · 5) em vez de isolar p<sub>2</sub>.'],
  ]),
  mod:'Inédita. Descritor D2 (isotérmica). Formato ENEM enxuto, com esquema que carrega os volumes.'
},
{
  src:'Inédita', nivel:'básico',
  text:`Assinale a alternativa que preenche corretamente as lacunas do enunciado abaixo, na ordem em que aparecem.<br><br>Numa transformação isobárica de um gás ideal, o volume é diretamente proporcional à temperatura ________. Assim, se o gás for aquecido de 27 °C para 54 °C, seu volume ________, pois sua temperatura passa de 300 K para ________.`,
  opts:[
    'absoluta – cresce 9% – 327 K',
    'em Celsius – dobra – 327 K',
    'absoluta – dobra – 327 K',
    'em Celsius – cresce 9% – 600 K',
    'em Celsius – dobra – 600 K'
  ], ans:0,
  hint:'Na escala Celsius, o zero é a temperatura de fusão do gelo, que não tem nada de especial para um gás. Quanto vale 54 °C em kelvin?',
  steps:[
    ['Qual temperatura', `<p>As leis dos gases valem com a temperatura <b>absoluta</b> (em kelvin), cujo zero é o zero absoluto.</p>`],
    ['Conversão', `<div class="eq">54 + 273 = 327 K</div>`],
    ['Quanto o volume cresce', `<div class="eq">${f('V<sub>2</sub>','V<sub>1</sub>')} = ${f('327','300')} = 1,09</div><p>O volume cresce cerca de 9%. Resposta: <span class="hl">absoluta – cresce 9% – 327 K</span>.</p>`],
  ],
  alt:'Dobrar a temperatura em Celsius quase nunca dobra a temperatura de verdade. Para o volume dobrar, a temperatura teria de ir de 300 K para 600 K, ou seja, de 27 °C para 327 °C.',
  warn: erros([
    ['em Celsius – dobra – 327 K:', 'usou a proporcionalidade com a temperatura em Celsius, que não vale.'],
    ['absoluta – dobra – 327 K:', 'converteu certo, mas não fez a conta: de 300 K para 327 K não é o dobro.'],
    ['em Celsius – cresce 9% – 600 K:', 'dobrou a temperatura em kelvin, como se 54 °C fosse o dobro de 27 °C também em kelvin.'],
    ['em Celsius – dobra – 600 K:', 'aplicou a proporção em Celsius e ainda dobrou a temperatura em kelvin.'],
  ]),
  mod:'Inédita, no formato UFRGS de lacunas. Descritores D1 e D2 (temperatura absoluta e isobárica).'
},
{
  src:'Inédita', nivel:'intermediário',
  text:`Um frasco de vidro de conserva, bem fechado, contém ar a 1,0 atm e 27 °C. Para esterilizá-lo, ele é posto em banho-maria, e o ar dentro dele chega a 87 °C. Desprezando a dilatação do vidro, a pressão do ar no frasco passa a ser`,
  opts:['0,29 atm','0,83 atm','1,0 atm','1,2 atm','3,2 atm'], ans:3,
  hint:'O volume do ar muda? Então qual lei vale aqui, e em que escala as temperaturas devem entrar?',
  steps:[
    ['Volume constante', `<div class="eq">${f('p<sub>1</sub>','T<sub>1</sub>')} = ${f('p<sub>2</sub>','T<sub>2</sub>')}</div>`],
    ['Em kelvin', `<div class="eq">T<sub>1</sub> = 27 + 273 = 300 K</div><div class="eq">T<sub>2</sub> = 87 + 273 = 360 K</div>`],
    ['Cálculo', `<div class="eq">p<sub>2</sub> = 1,0 · ${f('360','300')}</div><div class="eq">p<sub>2</sub> = <span class="hl">1,2 atm</span></div>`],
  ],
  alt:'É por isso que frascos e garrafas fechados não devem ir ao fogo ou ao forno: a pressão interna sobe junto com a temperatura absoluta.',
  warn: erros([
    ['0,29 atm:', 'converteu só a temperatura inicial (300 K) e usou a final em Celsius (87).'],
    ['0,83 atm:', 'inverteu a razão entre as temperaturas.'],
    ['1,0 atm:', 'achou que, com o volume fixo, a pressão não muda.'],
    ['3,2 atm:', 'usou as temperaturas em Celsius (87/27).'],
  ]),
  mod:'Inédita. Descritor D2 (isocórica). Formato ENEM enxuto.'
},
{
  src:'Inédita', nivel:'intermediário',
  text:`Num laboratório, um estudante mede a pressão do ar dentro de um recipiente rígido e fechado, em várias temperaturas. Os pontos do gráfico ficam alinhados numa reta.${G9_5}Prolongando a reta para temperaturas mais baixas, a pressão se anularia em aproximadamente`,
  opts:['−373 °C','−273 °C','−100 °C','−27,3 °C','0 °C'], ans:1,
  hint:'Quanto a pressão aumenta a cada 1 °C? Partindo de 2,73 atm em 0 °C, quantos graus seria preciso descer para chegar a zero?',
  steps:[
    ['Inclinação da reta', `<p>De 0 °C a 100 °C, a pressão sobe de 2,73 atm para 3,73 atm:</p><div class="eq">${f('1,00 atm','100 °C')} = 0,01 atm/°C</div>`],
    ['Descendo até p = 0', `<p>Em 0 °C a pressão é 2,73 atm. Cada grau a menos tira 0,01 atm:</p><div class="eq">${f('2,73','0,01')} = 273 graus</div>`],
    ['Resposta', `<p>A pressão se anularia em <span class="hl">−273 °C</span>, o zero absoluto.</p>`],
  ],
  alt:'Qualquer gás, em qualquer recipiente rígido, dá uma reta que aponta para o mesmo lugar: cerca de −273 °C. Foi assim que se chegou à ideia de zero absoluto.',
  deep:['O zero absoluto e a escala Kelvin', `<p>A reta do gráfico pode ser escrita como:</p><div class="eq">p = 2,73 + 0,01 · T<sub>C</sub></div><p>Colocando o zero da escala no ponto em que p = 0 (−273 °C), isto é, usando T = T<sub>C</sub> + 273, a equação fica:</p><div class="eq">p = 0,01 · T</div><p>A pressão passa a ser <b>proporcional</b> à temperatura. É por isso que as leis dos gases só valem com a temperatura em kelvin.</p><p>O zero absoluto é uma extrapolação: um gás real vira líquido antes de chegar lá, e nenhum corpo atinge exatamente 0 K.</p>`],
  warn: erros([
    ['−373 °C:', 'somou os 100 °C do intervalo do gráfico aos 273 graus.'],
    ['−100 °C:', 'supôs que a reta desce até zero na mesma distância do intervalo medido (100 °C).'],
    ['−27,3 °C:', 'errou a inclinação: usou 0,1 atm/°C em vez de 0,01 atm/°C.'],
    ['0 °C:', 'confundiu o zero da escala Celsius com a temperatura de pressão nula.'],
  ]),
  mod:'Inédita, no estilo ENEM de extrapolação de dados experimentais. Descritores D1 e D4. Dados idealizados (p = 2,73 atm a 0 °C).'
},
{
  src:'Inédita', nivel:'intermediário',
  text:`Um mergulhador, a 20 m de profundidade, solta uma bolha de ar de 2,8 mL. Lá, a pressão é de 3,0 atm e a água está a 7 °C. Na superfície, a pressão é de 1,0 atm e a água está a 27 °C. Supondo que a bolha fique sempre à temperatura da água e não troque ar com ela, o volume da bolha ao chegar à superfície é`,
  opts:['1,0 mL','7,8 mL','8,4 mL','9,0 mL','32,4 mL'], ans:3,
  hint:'Pressão e temperatura mudam ao mesmo tempo. Qual equação junta as três grandezas? E não esqueça a escala da temperatura.',
  steps:[
    ['Dados em kelvin', `<div class="eq">T<sub>1</sub> = 7 + 273 = 280 K</div><div class="eq">T<sub>2</sub> = 27 + 273 = 300 K</div>`],
    ['Equação geral', `<div class="eq">${f('p<sub>1</sub> · V<sub>1</sub>','T<sub>1</sub>')} = ${f('p<sub>2</sub> · V<sub>2</sub>','T<sub>2</sub>')}</div><div class="eq">${f('3,0 · 2,8','280')} = ${f('1,0 · V<sub>2</sub>','300')}</div>`],
    ['Cálculo', `<div class="eq">V<sub>2</sub> = 3,0 · 2,8 · ${f('300','280')}</div><div class="eq">V<sub>2</sub> = <span class="hl">9,0 mL</span></div>`],
  ],
  alt:'Separando os efeitos: a pressão caiu para 1/3, o que sozinho triplica o volume (8,4 mL); a temperatura subiu de 280 K para 300 K, o que aumenta mais um pouco, cerca de 7%.',
  deep:['Da equação geral à equação de Clapeyron', `<p>Para uma mesma quantidade de gás, p · V / T não muda. Esse valor constante depende só da quantidade de gás, em mols (n):</p>
    <div class="eq">${f('p · V','T')} = n · R</div><div class="eq">p · V = n · R · T</div>
    <p>R = 0,082 atm·L/(mol·K) é a constante universal dos gases. Para a bolha, no fundo (2,8 mL = 0,0028 L):</p>
    <div class="eq">n = ${f('3,0 · 0,0028','0,082 · 280')}</div><div class="eq">n ≈ 3,7 × 10<sup>−4</sup> mol</div>
    <p>Na superfície, com 1,0 atm e 300 K, esse mesmo n dá V = 9,0 mL: as duas equações contam a mesma história.</p>`],
  warn: erros([
    ['1,0 mL:', 'inverteu a razão entre as pressões: a bolha cresce ao subir, não encolhe.'],
    ['7,8 mL:', 'inverteu a razão entre as temperaturas.'],
    ['8,4 mL:', 'considerou só a mudança de pressão e esqueceu a de temperatura.'],
    ['32,4 mL:', 'usou as temperaturas em Celsius (27/7).'],
  ]),
  mod:'Inédita. Descritor D3 (equação geral). Formato ENEM enxuto.'
},
{
  src:'Inédita', nivel:'intermediário',
  text:`Uma amostra de gás é mantida a pressão constante, e seu volume é medido em várias temperaturas. O gráfico mostra o volume em função da temperatura absoluta; o trecho tracejado é um prolongamento da reta.${G9_7}Se a amostra for aquecida até 87 °C, o seu volume será de`,
  opts:['1,2 L','1,7 L','5,0 L','6,0 L','7,2 L'], ans:4,
  hint:'O eixo do gráfico está em kelvin. Quanto vale 87 °C nessa escala? E como o volume varia com a temperatura absoluta?',
  steps:[
    ['Leitura do gráfico', `<p>O ponto marcado dá V<sub>1</sub> = 6,0 L em T<sub>1</sub> = 300 K. A reta passa pela origem: V é proporcional a T.</p>`],
    ['Em kelvin', `<div class="eq">T<sub>2</sub> = 87 + 273 = 360 K</div>`],
    ['Cálculo', `<div class="eq">V<sub>2</sub> = 6,0 · ${f('360','300')}</div><div class="eq">V<sub>2</sub> = <span class="hl">7,2 L</span></div>`],
  ],
  alt:'Pela inclinação: a reta sobe 2 L a cada 100 K, ou seja, 0,02 L/K. Em 360 K, V = 0,02 · 360 = 7,2 L.',
  warn: erros([
    ['1,2 L:', 'calculou quanto o volume aumentou, não o volume final.'],
    ['1,7 L:', 'usou 87 como se já estivesse em kelvin.'],
    ['5,0 L:', 'inverteu a razão entre as temperaturas.'],
    ['6,0 L:', 'achou que, com a pressão constante, o volume também não muda.'],
  ]),
  mod:'Inédita, no estilo ENEM de leitura de gráfico. Descritores D2 e D4 (isobárica).'
},
{
  src:'Inédita', nivel:'avançado',
  text:`Uma amostra de gás ideal passa do estado A para o estado B e, depois, para o estado C, como mostra o diagrama. No estado A, a temperatura é de 300 K.${G9_8}A temperatura do gás no estado C é`,
  opts:['33 K','100 K','300 K','900 K','2 700 K'], ans:2,
  hint:'Leia p e V em A e em C. A equação geral compara diretamente esses dois estados: o caminho por B importa?',
  steps:[
    ['Leitura do diagrama', `<div class="eq">A: p = 3 atm; V = 2 L</div><div class="eq">C: p = 1 atm; V = 6 L</div>`],
    ['Equação geral de A para C', `<div class="eq">${f('3 · 2','300')} = ${f('1 · 6','T<sub>C</sub>')}</div><div class="eq">T<sub>C</sub> = <span class="hl">300 K</span></div>`],
    ['Conferindo por B', `<p>De A para B (isobárica), o volume triplica e a temperatura também: T<sub>B</sub> = 900 K. De B para C (isocórica), a pressão cai a 1/3, e a temperatura também: T<sub>C</sub> = 300 K.</p>`],
  ],
  alt:'Em A e em C, o produto p · V vale 6 atm·L. Mesmo p · V, mesma quantidade de gás: mesma temperatura. Os estados A e C estão na mesma isoterma.',
  warn: erros([
    ['33 K:', 'inverteu a razão entre os volumes na etapa A → B.'],
    ['100 K:', 'considerou só a queda de pressão e esqueceu que o volume triplicou.'],
    ['900 K:', 'parou no estado B e não aplicou a etapa B → C.'],
    ['2 700 K:', 'na etapa B → C, multiplicou pela razão das pressões em vez de dividir.'],
  ]),
  mod:'Inédita, no estilo UNESP/ENEM de diagrama p × V. Descritores D3 e D4.'
},
{
  src:'Inédita', nivel:'avançado',
  text:`Considere as afirmações abaixo sobre um gás ideal.<br><br>I. Numa transformação isotérmica, a energia cinética média das moléculas do gás não varia.<br>II. Numa transformação isocórica, se a temperatura do gás passar de 20 °C para 40 °C, a pressão dobra.<br>III. Quando o gás é comprimido, suas moléculas ficam menores e passam a caber num volume menor.<br><br>Quais estão corretas?`,
  opts:['Apenas I.','Apenas II.','Apenas III.','Apenas I e III.','I, II e III.'], ans:0,
  hint:'Para II, converta as duas temperaturas para kelvin. Para III, o que é que diminui quando o gás é comprimido: as moléculas ou o espaço entre elas?',
  steps:[
    ['Afirmação I', `<p>A temperatura mede a energia cinética média das moléculas. Se T não muda, essa energia também não muda. <b>Correta.</b></p>`],
    ['Afirmação II', `<div class="eq">${f('p<sub>2</sub>','p<sub>1</sub>')} = ${f('313','293')} ≈ 1,07</div><p>A pressão aumenta só cerca de 7%. <b>Incorreta.</b></p>`],
    ['Afirmação III', `<p>As moléculas não mudam de tamanho; o que diminui é o espaço vazio entre elas, que num gás é quase todo o volume. <b>Incorreta.</b> Resposta: <span class="hl">apenas I</span>.</p>`],
  ],
  alt:'Num gás nas condições do dia a dia, as moléculas ocupam menos de 0,1% do volume: o resto é espaço vazio. É por isso que os gases se deixam comprimir com tanta facilidade, e os líquidos não.',
  warn: erros([
    ['Apenas II:', 'aceitou a II (dobro em Celsius não é dobro em kelvin) e rejeitou a I.'],
    ['Apenas III:', 'aceitou a III e rejeitou a I; as moléculas não encolhem.'],
    ['Apenas I e III:', 'aceitou a III; ao comprimir, diminui o espaço entre as moléculas, não elas.'],
    ['I, II e III:', 'aceitou a II, que usa a temperatura em Celsius, e a III.'],
  ]),
  mod:'Inédita, no formato UFRGS de afirmações (Quais estão corretas?). Descritores D1 e D2.'
},
{
  src:'Inédita', nivel:'avançado',
  text:`Um balão meteorológico é lançado com 3,0 m³ de hélio, ao nível do solo, onde a pressão é de 1,0 atm e a temperatura é de 27 °C. A certa altitude, a pressão é de 0,25 atm e a temperatura, de −63 °C.<div class="nota"><b>Note e adote</b><br>Considere o hélio um gás ideal, à mesma pressão e à mesma temperatura do ar em volta do balão.<br>Nenhum gás escapa do balão.<br>T(K) = T(°C) + 273</div>O volume do balão nessa altitude é de`,
  opts:['0,53 m³','8,4 m³','12 m³','17,1 m³','28 m³'], ans:1,
  hint:'Quanto valem as duas temperaturas em kelvin? A queda de pressão faz o balão crescer ou encolher? E a queda de temperatura?',
  steps:[
    ['Em kelvin', `<div class="eq">T<sub>1</sub> = 27 + 273 = 300 K</div><div class="eq">T<sub>2</sub> = −63 + 273 = 210 K</div>`],
    ['Equação geral', `<div class="eq">V<sub>2</sub> = V<sub>1</sub> · ${f('p<sub>1</sub>','p<sub>2</sub>')} · ${f('T<sub>2</sub>','T<sub>1</sub>')}</div><div class="eq">V<sub>2</sub> = 3,0 · ${f('1,0','0,25')} · ${f('210','300')}</div>`],
    ['Cálculo', `<div class="eq">V<sub>2</sub> = 3,0 · 4 · 0,7</div><div class="eq">V<sub>2</sub> = <span class="hl">8,4 m³</span></div>`],
  ],
  alt:'Os dois efeitos brigam: a pressão 4 vezes menor quadruplica o volume, e o frio reduz o volume a 70%. Ganha a pressão, e o balão sobe inflando, até estourar e descer de paraquedas com os instrumentos.',
  warn: erros([
    ['0,53 m³:', 'inverteu a razão entre as pressões: com menos pressão em volta, o balão cresce.'],
    ['12 m³:', 'considerou só a pressão e esqueceu o efeito do frio.'],
    ['17,1 m³:', 'inverteu a razão entre as temperaturas: o frio diminui o volume.'],
    ['28 m³:', 'usou as temperaturas em Celsius, sem o sinal (63/27).'],
  ]),
  mod:'Inédita, no formato FUVEST (enunciado direto com “Note e adote”). Descritor D3 (equação geral).'
},
];

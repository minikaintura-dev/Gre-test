/* =====================================================================
   QUESTION BANK
   Question types:
     qc      -> { type:'qc', stem, qa, qb, answer: QA|QB|EQ|ND }
     mcq     -> { type:'mcq', stem, choices:[...], answer: index (0 = first) }
     multi   -> { type:'multi', stem, choices:[...], answer:[indices], allWord:'values' }
     numeric -> { type:'numeric', stem, prefix:'$', suffix:'', answer: 19.1 }
   Optional on any question: figure (HTML/SVG), explain (shown on results page)
   To add another test, copy the object inside TESTS and change it.
   ===================================================================== */
const QA = 0, QB = 1, EQ = 2, ND = 3;
const F = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;

/* ---------- Figures ---------- */
const FIG_CIRCLE = `<svg width="300" height="200" viewBox="0 0 300 200" font-family="Times New Roman" font-style="italic" font-size="16">
<circle cx="150" cy="100" r="80" fill="none" stroke="#000" stroke-width="1.5"/>
<g stroke="#000"><line x1="70" y1="100" x2="219.3" y2="60"/><line x1="70" y1="100" x2="230" y2="100"/><line x1="70" y1="100" x2="224.2" y2="130"/></g>
<g fill="#000"><circle cx="150" cy="100" r="3"/><circle cx="219.3" cy="60" r="3"/><circle cx="227.3" cy="79.3" r="3"/><circle cx="230" cy="100" r="3"/><circle cx="228.5" cy="115.3" r="3"/><circle cx="224.2" cy="130" r="3"/></g>
<text x="55" y="105">A</text><text x="145" y="92">O</text><text x="224" y="55">B</text><text x="233" y="80">R</text><text x="236" y="105">C</text><text x="234" y="122">S</text><text x="228" y="146">D</text>
</svg>`;

const TABLE_25 = `<table class="data">${[[0,3,0,2,2],[8,10,2,9,1],[9,14,10,11,15],[12,13,4,7,4],[17,2,13,23,22]]
  .map(r => '<tr>' + r.map(v => `<td>${v}</td>`).join('') + '</tr>').join('')}</table>`;

const FIG_KITE = `<svg width="370" height="230" viewBox="0 0 370 230" font-family="Times New Roman" font-style="italic" font-size="15">
<g stroke="#000" stroke-width="1.3" fill="none">
<line x1="30" y1="62" x2="97" y2="35"/><line x1="97" y1="35" x2="281" y2="35"/><line x1="281" y1="35" x2="337" y2="63"/>
<line x1="30" y1="62" x2="188" y2="205"/><line x1="97" y1="35" x2="188" y2="205"/><line x1="281" y1="35" x2="188" y2="205"/><line x1="337" y1="63" x2="188" y2="205"/>
<polyline points="89.6,38 93.4,45 100.8,42.1"/><polyline points="288.2,38.6 284.3,45.6 277.2,42"/><polyline points="182.1,199.6 187.9,194.1 193.8,199.5"/>
</g>
<text x="90" y="28">C</text><text x="276" y="28">D</text><text x="14" y="67">B</text><text x="342" y="68">E</text><text x="183" y="224">A</text>
<text x="40" y="69" font-size="13">x°</text><text x="106" y="51" font-size="13">y°</text>
</svg>`;

const FIG_ANGLES = `<svg width="300" height="190" viewBox="0 0 300 190" font-family="Times New Roman" font-style="italic" font-size="15">
<g stroke="#000" stroke-width="1.5"><line x1="40" y1="120" x2="290" y2="120"/><line x1="40" y1="120" x2="100" y2="25"/><line x1="100" y1="25" x2="250" y2="175"/></g>
<text x="52" y="115">x°</text><text x="94" y="50">y°</text><text x="222" y="137">z°</text>
</svg>`;

const FIG_NORMAL = (() => {
  const X = z => 200 + z*55, Y = z => 105 - 85*Math.exp(-z*z/2);
  let d = ''; for(let z = -3.4; z <= 3.401; z += 0.1) d += (d ? 'L' : 'M') + X(z).toFixed(1) + ',' + Y(z).toFixed(1);
  const lines = [-2,-1,0,1,2].map(z => `<line x1="${X(z)}" y1="105" x2="${X(z)}" y2="${Y(z).toFixed(1)}"/>`).join('');
  const labs = ['m − 2d','m − d','m','m + d','m + 2d'].map((t,i) => `<text x="${X(i-2)}" y="123" text-anchor="middle" font-style="italic">${t}</text>`).join('');
  const pct = [[-2.6,'2%',90],[-1.5,'14%',100],[-0.5,'34%',72],[0.5,'34%',72],[1.5,'14%',100],[2.6,'2%',90]]
    .map(([z,t,y]) => `<text x="${X(z)}" y="${y}" text-anchor="middle">${t}</text>`).join('');
  return `<svg width="400" height="132" viewBox="0 0 400 132" font-family="Times New Roman" font-size="13">
    <g stroke="#000" fill="none" stroke-width="1.2"><line x1="5" y1="105" x2="395" y2="105"/><path d="${d}"/>${lines}</g>${labs}${pct}</svg>`;
})();

const TABLE_CLEAN = `<table class="data">
<tr><th>Cleaner</th><th>Charge for Initial Time</th><th>Charge for Subsequent Time</th></tr>
<tr><td><i>J</i></td><td>$40 per hour for first 4-hour period</td><td>$25 per hour</td></tr>
<tr><td><i>K</i></td><td>$50 per hour for first 3-hour period</td><td>$20 per hour</td></tr></table>`;

/* ---------- Tests ---------- */
const TESTS = [
{
  title: "DL-2 Quant",
  sections: [
  {
    minutes: 30,
    questions: [
      { type:'qc', stem:'',
        qa:'The number of multiples of 3 between 1 and 10,000', qb:'The number of multiples of 7 between 1 and 23,000', answer:QA,
        explain:'Multiples of 3 below 10,000: ⌊9,999/3⌋ = 3,333. Multiples of 7 below 23,000: ⌊23,000/7⌋ = 3,285 (7 × 3,285 = 22,995). 3,333 > 3,285.' },

      { type:'qc', figure:FIG_CIRCLE,
        stem:'For the circle with center <i>O</i>, the length of arc <i>BRC</i> is greater than the length of arc <i>CSD</i>.',
        qa:'The length of line segment <i>AB</i>', qb:'The length of line segment <i>AD</i>', answer:QB,
        explain:'AC is a diameter, so C is the point on the circle farthest from A. The farther a point is from C, the shorter its chord from A. Arc BRC > arc CSD means B is farther from C than D is, so AB < AD.' },

      { type:'qc', figure:TABLE_25,
        stem:'In the table above, <i>p</i> percent of the numbers are less than or equal to 11, and <i>q</i> percent of the numbers are less than or equal to 3.',
        qa:'<i>p</i>', qb:'100 − <i>q</i>', answer:EQ,
        explain:'There are 25 numbers. 17 are ≤ 11, so p = 68. 8 are ≤ 3, so q = 32 and 100 − q = 68.' },

      { type:'qc',
        stem:'Triangle <i>T</i> is equilateral and has a height of 20, and triangle <i>W</i> is isosceles and has a height of 20.',
        qa:'The area of triangle <i>T</i>', qb:'The area of triangle <i>W</i>', answer:ND,
        explain:'T is fixed: side = 40/√3, area = 400/√3 ≈ 231. W\'s base is not fixed: a wide isosceles triangle with height 20 has a large area, a narrow one a small area.' },

      { type:'qc',
        stem:`<i>x</i> and <i>y</i> are integers.<br><br>${F('2<sup><i>x</i>+<i>y</i></sup>','2<sup><i>x</i>−<i>y</i></sup>')} = 4`,
        qa:'<i>y</i>', qb:'1', answer:EQ,
        explain:'2^((x+y) − (x−y)) = 2^(2y) = 4 = 2², so 2y = 2 and y = 1.' },

      { type:'qc',
        stem:'Last month in Company <i>X</i>, the ratio of the amount of money spent by the production department to the amount spent by the research department was 5 to 2, and the ratio of the amount of money spent by the sales department to the amount spent by the production department was 3 to 5. Last month the sales department spent <i>s</i> dollars.',
        qa:'The amount of money spent by the research department last month in Company <i>X</i>', qb:`${F('2<i>s</i>','3')} dollars`, answer:EQ,
        explain:'Sales : production = 3 : 5, so production = 5s/3. Research = (2/5)(5s/3) = 2s/3.' },

      { type:'qc', stem:'',
        qa:'The sum of the integers from 29 through 89', qb:'The sum of the integers from 32 through 90', answer:EQ,
        explain:'Both sums include 32 through 89. A adds 29 + 30 + 31 = 90; B adds 90. Equal.' },

      { type:'qc',
        stem:`<i>x</i> &gt; 0<br><i>x</i><sup>2</sup> is ${F(1,2)} of <i>y</i><sup>2</sup>.`,
        qa:'<i>x</i>', qb:'<i>y</i>', answer:ND,
        explain:'y² = 2x², so y = √2·x or y = −√2·x. In the first case B is greater; in the second, A is greater.' },

      { type:'mcq',
        stem:'If <i>p</i> is an even integer, which of the following must be an odd integer?',
        choices:[ F('3<i>p</i>',2), F('3<i>p</i>',2)+' + 1', F('3<i>p</i><sup>2</sup>',2), F('3<i>p</i><sup>2</sup>',2)+' + 1', '<i>p</i><sup>3</sup>' ],
        answer:3,
        explain:'Let p = 2k. Then 3p²/2 = 6k², which is always even, so 3p²/2 + 1 is always odd. 3p/2 = 3k can be odd or even.' },

      { type:'mcq',
        stem:`What is the least positive integer <i>k</i> such that ${F('(4)(5)(6)(7)(8)(9) + 2<i>k</i>','10')} is an integer?`,
        choices:['1','2','5','8','10'], answer:2,
        explain:'The product contains 4 × 5, so it is a multiple of 10. So 2k must be a multiple of 10; the least such k is 5.' },

      { type:'mcq',
        stem:'Jack and Marie each have a collection of United States postage stamps. Of all the various United States postage stamps issued from 1900 to 2000, 60 percent are in Jack\'s collection and 75 percent are in Marie\'s collection. What is the greatest possible percent of all the various stamps issued from 1900 to 2000 that are <u>not</u> in either of the two collections?',
        choices:['10%','15%','25%','35%','40%'], answer:2,
        explain:'To leave the most stamps out, overlap the collections as much as possible: put all of Jack\'s 60% inside Marie\'s 75%. Then only 75% are in a collection, so 25% are in neither.' },

      { type:'mcq',
        stem:'<div class="center">2, 1, 4, 2, 1, 4, 2, 1, 4, 2, 1, 4, …</div><br>In the sequence shown, the first 3 terms are 2, 1, and 4, and the numbers 2, 1, 4 repeat indefinitely. What is the sum of the 138th and 139th terms?',
        choices:['2','3','4','5','6'], answer:4,
        explain:'The pattern has length 3. 138 is divisible by 3, so the 138th term is the 3rd in the pattern (4). The 139th term is the 1st (2). Sum = 6.' },

      { type:'numeric', prefix:'$',
        stem:'A gardening store sells four different brands of grass seed priced at $23.40, $29.99, $42.50, and $31.75 per bag, respectively. What is the range of the prices per bag of the four brands of grass seed?',
        answer:19.1,
        explain:'Range = 42.50 − 23.40 = 19.10.' },

      { type:'numeric', prefix:'<i>x</i> =', figure:FIG_KITE,
        stem:'Triangles <i>ABC</i> and <i>AED</i> are congruent, where <i>BC</i> = <i>DE</i>. If <i>y</i> = 63, what is the value of <i>x</i>?',
        answer:72,
        explain:'AC = AD (corresponding sides), so triangle ACD is isosceles: ∠ADC = 63° and ∠CAD = 180 − 126 = 54°. ∠BAE = 90° and ∠BAC = ∠EAD, so each is (90 − 54)/2 = 18°. In right triangle ABC, x = 90 − 18 = 72.' },

      { type:'mcq',
        stem:'The price of <i>n</i> nails is <i>d</i> dollars. At this rate, what is the price of <i>n</i> + 600 nails, in dollars?',
        choices:[ F('600<i>n</i> + <i>n</i><sup>2</sup>','<i>d</i>'), F('600<i>nd</i> + <i>d</i>','<i>n</i>'), F('600<i>d</i> + <i>nd</i>','<i>n</i>'), F('<i>nd</i> + <i>d</i>','600<i>n</i>'), F('600<i>d</i> + <i>n</i>','<i>d</i>') ],
        answer:2,
        explain:'Price per nail = d/n. So (n + 600) nails cost (n + 600)(d/n) = (nd + 600d)/n.' },

      { type:'multi', allWord:'values',
        stem:'A rectangular playing field with a perimeter of 140<i>t</i> + 10 feet has length 40<i>t</i> feet, where 10 ≤ <i>t</i> ≤ 12. Which of the following values could be the width, in feet, of the field?',
        choices:['300','325','340','370','375'], answer:[1,2],
        explain:'2(40t + w) = 140t + 10, so w = 30t + 5. For 10 ≤ t ≤ 12, 305 ≤ w ≤ 365. Only 325 and 340 are in that range.' },

      { type:'mcq',
        stem:'If an integer greater than 100 and less than 1,000 is to be selected at random, what is the probability that the integer selected will be a multiple of 7?',
        choices:[ F(142,999), F(142,900), F(142,899), F(128,900), F(128,899) ], answer:4,
        explain:'101 through 999 is 899 integers. Multiples of 7 run from 105 (7×15) to 994 (7×142): 142 − 15 + 1 = 128. Probability = 128/899.' }
    ]
  },
  {
    minutes: 18,
    questions: [
      { type:'qc', stem:'<i>x</i> + <i>y</i> = 10<br><i>x</i> &gt; 6',
        qa:'<i>y</i>', qb:'4', answer:QB,
        explain:'y = 10 − x, and x > 6, so y < 4.' },

      { type:'qc',
        stem:'On the number line, the points <i>P</i>, <i>Q</i>, <i>R</i>, and <i>S</i> have coordinates −3, −2, 4, and 6, respectively.',
        qa:'The coordinate of the midpoint of line segment <i>PS</i>', qb:'The coordinate of the midpoint of line segment <i>QR</i>', answer:QA,
        explain:'Midpoint of PS = (−3 + 6)/2 = 1.5. Midpoint of QR = (−2 + 4)/2 = 1.' },

      { type:'qc', figure:FIG_ANGLES, stem:'In the figure above, <i>y</i> + <i>z</i> = 122.',
        qa:'<i>x</i>', qb:'60', answer:QB,
        explain:'z is vertical to the triangle\'s third angle, so x + y + z = 180 and x = 180 − 122 = 58 < 60.' },

      { type:'qc',
        stem:'The operation ◊ is defined for all positive two-digit integers <i>m</i> and <i>p</i> as follows. <i>m</i> ◊ <i>p</i> is the sum of <i>m</i> and the integer obtained by interchanging the units digit and the tens digit of <i>p</i>. For example, 12 ◊ 53 = 12 + 35 = 47.',
        qa:'(17 ◊ 36) ◊ 36', qb:'140', answer:QA,
        explain:'17 ◊ 36 = 17 + 63 = 80. Then 80 ◊ 36 = 80 + 63 = 143 > 140.' },

      { type:'qc', stem:`<i>a</i> &gt; ${F(1,3)}`,
        qa:'3(−<i>a</i>)', qb:'−1', answer:QB,
        explain:'a > 1/3 means 3a > 1, so −3a < −1.' },

      { type:'qc',
        stem:`The standard deviation of <i>n</i> numerical data <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>, …, <i>x<sub>n</sub></i> with mean <span class="ov"><i>x</i></span> is equal to √<span class="ov">${F('<i>S</i>','<i>n</i>')}</span>, where <i>S</i> is the sum of the squared differences (<i>x<sub>i</sub></i> − <span class="ov"><i>x</i></span>)<sup>2</sup> for 1 ≤ <i>i</i> ≤ <i>n</i>.<br><br>Each book that a bookstore sold last year was either new or used. The bookstore sold new books for $80 each and used books for $40 each. The standard deviation of the prices of the books sold last year was $16.`,
        qa:'The fraction of the books sold last year that were new', qb:F(1,2), answer:ND,
        explain:'Let f = fraction new. With two values 40 apart, SD = 40√(f(1 − f)). Setting this to 16 gives f(1 − f) = 0.16, so f = 0.2 or f = 0.8. It could be less than or greater than 1/2.' },

      { type:'multi', allWord:'numbers',
        stem:'In a group of 50 students, 15 students enjoy board games and 20 students enjoy video games. Which of the following could be the number of students who enjoy both board games and video games?',
        choices:['0','5','10','15','20','25','30','35'], answer:[0,1,2,3],
        explain:'"Both" can\'t exceed the smaller group (15). It can be 0, since 15 + 20 = 35 ≤ 50. Any number from 0 to 15 works.' },

      { type:'mcq', figure:FIG_NORMAL,
        stem:'The figure shows a normal distribution with mean <i>m</i> and standard deviation <i>d</i>, including approximate percents of the distribution corresponding to the six regions shown.<br><br>The distribution of the scores of 1,000 students on a final exam, including Angelique\'s score, is approximately normal with mean 60 and standard deviation 13.5. If Angelique\'s score on the exam was 87, which of the following is the best estimate of the number of students who had a score that was less than Angelique\'s score?',
        choices:['600','670','840','870','980'], answer:4,
        explain:'87 = 60 + 2(13.5) = m + 2d. About 98% of scores are below m + 2d, so about 0.98 × 1,000 = 980.' },

      { type:'mcq', figure:TABLE_CLEAN,
        stem:'Two cleaning services, <i>J</i> and <i>K</i>, have different charging structures for cleaning houses based on the time spent cleaning, as shown in the table. The two services provided the following estimates for a certain cleaning job: <i>J</i> provided an estimate of 10 hours and <i>K</i> provided an estimate of 12 hours. Which of the following changes to one of the estimates would make the total charge for each estimate the same?',
        choices:[ '<i>J</i> changes its estimate from 10 hours to 9 hours.', '<i>J</i> changes its estimate from 10 hours to 11 hours.', '<i>J</i> changes its estimate from 10 hours to 12 hours.', '<i>K</i> changes its estimate from 12 hours to 10 hours.', '<i>K</i> changes its estimate from 12 hours to 11 hours.' ],
        answer:4,
        explain:'J for 10 h: 4(40) + 6(25) = $310. K for 12 h: 3(50) + 9(20) = $330. If K changes to 11 h: 150 + 8(20) = $310, which matches J.' },

      { type:'mcq',
        stem:'In the <i>xy</i>-plane, the parabola <i>y</i> = −<i>x</i><sup>2</sup> + 6 and the line <i>y</i> = <i>x</i> + 4 intersect at two points. What is the midpoint of the line segment connecting the two points of intersection?',
        choices:[ `(−${F(1,2)}, ${F(7,2)})`, `(−${F(1,2)}, ${F(11,2)})`, `(${F(1,2)}, ${F(9,2)})`, `(${F(1,2)}, ${F(11,2)})`, `(${F(1,2)}, ${F(13,2)})` ],
        answer:0,
        explain:'−x² + 6 = x + 4 gives x² + x − 2 = 0, so x = 1 or x = −2. The points are (1, 5) and (−2, 2). Midpoint = (−1/2, 7/2).' }
    ]
  }
  ]
}
];

/* ---------- All questions in one section ---------- */
const ALL_QUESTIONS = TESTS[0].sections.flatMap(s => s.questions);
TESTS.unshift({
  title: "DL-2 Quant — All 27 questions",
  sections: [{ minutes: 47, questions: ALL_QUESTIONS }]
});

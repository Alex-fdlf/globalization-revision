// One-night summary: all the lectures on one page. Figures come from the memos: if you change one there, change it here.
const SUMMARY = `
<p class="lead">Globalization is not ending, it is being reorganized. Firms drive it, states are taking back control, and the US and China compete to set the rules.</p>
<p>That sentence links all the lectures, and it can open or close almost any answer.</p>

<h2>1. Globalization</h2>
<p class="def">The process of growing interdependence between economies, societies and cultures, driven by cross-border flows (goods, services, capital, people, data, ideas).</p>
<ul><li><b>Four dimensions:</b> economic, political, cultural, technological. Sustainability limits all four</li>
<li><b>Waves:</b> 1870–1914 first globalization, 1914–1945 deglobalization, 1945–1990 Bretton Woods, 1990–2008 hyper-globalization, since 2008 slowbalization</li>
<li><b>Four drivers:</b> technology (containers, 1956), trade liberalization (GATT, then WTO in 1995), finance (the 3 D), multinationals</li>
<li><b>Smile curve:</b> high value in R&D, design, marketing and services, low value in assembly. Example: the iPad, designed in the US, mainly assembled in China</li>
<li><b>Today:</b> COVID-19, war in Ukraine and US tariffs push firms to reshoring (home), nearshoring (close), friend-shoring (allies) and “China + 1”</li></ul>

<h2>2. Key actors</h2>
<ul><li><b>Multinationals</b> bring jobs, technology and infrastructure, but also poor labour conditions (Rana Plaza, 2013), tax optimization and dependence</li>
<li><b>States</b> used to open markets (India, 1991). Now they protect: tariffs, sanctions, industrial policy (CHIPS Act)</li>
<li><b>Organizations:</b> WTO = trade rules, weakened since its Appellate Body was blocked in 2019. IMF = crisis loans. World Bank = long-term development</li>
<li><b>NGOs</b> name and shame. They are stronger in coalitions</li>
<li><b>The 3 D:</b> deregulation, disintermediation (firms borrow on markets, not from banks), decompartmentalization</li></ul>
<p>Who has the most power in a negotiation? The actor who can walk away.</p>

<h2>3. International economics</h2>
<p class="formula">GDP: Y = C + I + G + (X − M)</p>
<ul><li>Imports are subtracted because C, I and G already include them</li>
<li>You cannot add trade to GDP: trade counts gross sales, GDP counts value added</li>
<li><b>Four gains from trade:</b> access, specialization, scale, time and risk</li>
<li>The country gains as a whole, but some groups lose. In France, skilled workers and capital win, low-skilled workers lose</li>
<li><b>A trade deficit</b> can mean lost jobs and debt, but it is also the mirror of capital inflows. The US finances its deficit because foreigners buy dollar assets</li></ul>

<h2>4. Trade theories</h2>
<div class="scroll"><table><tr><th>Theory</th><th>Why countries trade</th><th>Example</th></tr>
<tr><td><b>Ricardo</b>, 1817</td><td>Relative productivity: export where your disadvantage is smallest</td><td>Chinese clothing, 1995</td></tr>
<tr><td><b>Economies of scale</b> (Krugman)</td><td>Unit cost falls with size: of the firm (internal) or of the local industry (external)</td><td>Airbus. Silicon Valley</td></tr>
<tr><td><b>Heckscher-Ohlin</b></td><td>Export what uses your abundant factors</td><td>French aeronautics. But not cosmetics</td></tr>
<tr><td><b>Vernon</b>, 1966</td><td>Production moves as a product ages: new, maturing, standardised</td><td>The innovator ends up importing</td></tr></table></div>
<p class="formula">Relative unit labour cost = relative wage ÷ relative productivity</p>
<ul><li>Below 1, the country is competitive. Wages 30 times lower with productivity 40 times lower gives 1.33: not competitive</li>
<li><b>Clusters</b> exist thanks to specialised suppliers, labour pooling and knowledge spillovers</li>
<li><b>Learning curve:</b> cost falls with cumulative output, not current output</li>
<li><b>Jobs:</b> France lost 2.2 million industrial jobs from 1980 to 2017, but only 10–15% because of offshoring</li></ul>

<h2>5. Protectionism</h2>
<p class="formula">Price with a tariff = world price × (1 + t)</p>
<ul><li><b>Tariff, small country:</b> consumers lose areas 1 + 2 + 3 + 4 of the graph. Producers gain 1, the state gains 3. The net loss is 2 + 4, called deadweight loss: exchanges that no longer happen and production that costs more than importing</li>
<li><b>Quota:</b> similar effect on the price, but the state collects nothing. The rent goes to licence holders, unless licences are auctioned</li>
<li><b>Other barriers:</b> standards, public procurement, subsidies, anti-dumping duties</li>
<li><b>Three arguments for protection:</b> infant industries (if temporary), preventing a foreign monopoly, employment (in the short term)</li>
<li><b>Why it survives:</b> gains are concentrated, losses are spread out. US sugar: producers gain $1–2 million each, each American loses $8.33 a year</li>
<li><b>US tariffs:</b> struck down by the Supreme Court in February 2026 (IEEPA), replaced by a 10% tariff, then by Section 301 duties in July 2026</li></ul>

<h2>6. Structural power</h2>
<p class="def">Susan Strange (<i>States and Markets</i>, 1988): the ability to shape the structures and rules that others must live in.</p>
<div class="scroll"><table><tr><th>Structure</th><th>US</th><th>China</th></tr>
<tr><td><b>Knowledge</b></td><td>37 of the top 100 universities</td><td>16, but more in the top 1,000 (234 vs 187)</td></tr>
<tr><td><b>Production</b></td><td>141 firms in the Global 500</td><td>122 (Greater China)</td></tr>
<tr><td><b>Finance</b></td><td>Dollar in 89% of currency trades</td><td>CIPS and Belt and Road, still far behind</td></tr>
<tr><td><b>Security</b></td><td>Military protection, alliances</td><td>No figure in the lecture</td></tr></table></div>
<p>The structures support each other: knowledge attracts talent, talent creates innovation, innovation builds powerful firms.</p>

<h2>7. FDI and R&D</h2>
<p class="def">FDI: buying assets abroad in order to create, develop or control a business.</p>
<ul><li>Two-thirds of world trade is linked to multinationals, and almost one-third takes place inside their own groups</li>
<li><b>FDI in 2025:</b> 55% to developing economies, 45% to developed ones. The US is first ($277bn). Africa falls by 26%</li>
<li><b>Share of corporate R&D in 2024:</b> US 47%, EU 16.2%, China 16.1%, Japan 7.8%. China had only 3% in 2013</li>
<li><b>Sectors:</b> the US invests in software (41%), the EU and Japan in cars (35% and 31%). They are “prisoners of their industrial models”</li>
<li><b>AI:</b> China leads on players (64%) and patents (76%), the US on venture capital (53%)</li></ul>

<h2>Ten figures to know by heart</h2>
<div class="scroll"><table>
<tr><td><b>$35 trillion</b></td><td>World trade in 2025, a record</td></tr>
<tr><td><b>1.9% vs 3.0%</b></td><td>Goods trade and GDP growth, 2026 forecast: slowbalization</td></tr>
<tr><td><b>$1.6 trillion</b></td><td>World FDI in 2025</td></tr>
<tr><td><b>$9.6 trillion a day</b></td><td>Currency trading</td></tr>
<tr><td><b>Two-thirds</b></td><td>World trade linked to multinationals</td></tr>
<tr><td><b>25.6% and 16.5%</b></td><td>US and China in world GDP</td></tr>
<tr><td><b>89%</b></td><td>Currency trades that use the dollar</td></tr>
<tr><td><b>141 vs 122</b></td><td>US and Greater China firms in the Global 500</td></tr>
<tr><td><b>47%</b></td><td>US share of corporate R&D</td></tr>
<tr><td><b>10–15%</b></td><td>French industrial job losses due to offshoring</td></tr></table></div>

<h2>How to answer an open question</h2>
<ol><li><b>Define</b> the key term in one sentence</li><li><b>Answer</b> the question straight away</li><li><b>Argue</b> with two or three points, each with a figure or an example</li><li><b>Add a limit:</b> who loses, what could change, what the figure does not show</li><li><b>Conclude</b> in one or two sentences</li></ol>

<h2>Five mistakes to avoid</h2>
<ul><li>“Globalization is over.” Trade hit a record in 2025</li><li>“Low wages make a country competitive.” Only if productivity is not even lower</li><li>“The consumer loss is the net loss.” Part of it goes to producers and the state</li><li>“Structural power means being rich.” It means setting the rules</li><li>“The EU and China are equal in R&D.” Same amount, different sectors</li></ul>`;

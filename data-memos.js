// Topics and memos. <em class="add"> marks anything that is not in the lecture slides.
const TOPICS = [
{ id:'glob', n:1, name:'Globalization', src:'Lecture 1', line:'Definition, waves, drivers, critics',
 memo:`
<p class="lead">Globalization is not ending. It is being reorganized into blocs, with more tariffs and shorter supply chains.</p>
<h2>Definition to learn</h2>
<p class="def">Globalization is the process of growing interdependence between economies, societies and cultures, driven by cross-border flows.</p>
<p>The six flows: goods, services, capital, people, data, ideas.</p>
<h2>Four dimensions, one constraint</h2>
<ul><li><b>Economic:</b> trade, foreign direct investment (FDI), financial flows</li><li><b>Political:</b> institutions such as the WTO, IMF and UN, and trade agreements</li><li><b>Cultural:</b> brands, media and values. Homogenization versus “glocalization”</li><li><b>Technological and digital:</b> networks, platforms, data, AI</li></ul>
<p>Sustainability cuts across all four: it sets the environmental, social and governance limits.</p>
<h2>The waves</h2>
<div class="scroll"><table><tr><th>Period</th><th>Phase</th><th>What marks it</th></tr>
<tr><td>Before 1800</td><td>Silk roads and empires</td><td>Long-distance trade in luxury goods</td></tr>
<tr><td>1870–1914</td><td>First globalization</td><td>Steamships, telegraph, gold standard</td></tr>
<tr><td>1914–1945</td><td>Deglobalization</td><td>Wars, 1929 crisis, protectionism</td></tr>
<tr><td>1945–1990</td><td>Bretton Woods order</td><td>IMF, World Bank, GATT (1947)</td></tr>
<tr><td>1990–2008</td><td>Hyper-globalization</td><td>WTO (1995), China joins (2001), Internet</td></tr>
<tr><td>2008–today</td><td>Slowbalization, fragmentation</td><td>Crises, COVID-19, wars, tariffs</td></tr></table></div>
<h2>Four drivers</h2>
<ul><li><b>Technology:</b> containers (1956) cut shipping costs, then Internet and AI</li><li><b>Trade liberalization:</b> GATT rounds, WTO, regional agreements</li><li><b>Financial globalization:</b> the “3 D” of the 1980s</li><li><b>Multinational firms:</b> FDI and global value chains</li></ul>
<h2>The smile curve</h2>
<svg viewBox="0 0 640 250" class="fig" role="img" aria-label="Smile curve: value added is high for R&D and after-sales, and lowest for assembly"><path d="M50 50 C170 235 470 235 590 50" class="ln"/><circle cx="50" cy="50" r="6"/><circle cx="320" cy="189" r="6"/><circle cx="590" cy="50" r="6"/><text x="62" y="40">High value</text><text x="578" y="40" text-anchor="end">High value</text><text x="320" y="172" text-anchor="middle">Low value</text><g class="ax"><text x="50" y="235" text-anchor="middle">R&amp;D</text><text x="140" y="235" text-anchor="middle">Design</text><text x="320" y="235" text-anchor="middle">Assembly</text><text x="480" y="235" text-anchor="middle">Marketing</text><text x="590" y="235" text-anchor="middle">After-sales</text></g></svg>
<p>Value sits at both ends: research, design, brand and services, mostly in advanced economies. Labour-intensive assembly in the middle captures little. Examples: the iPad, designed in the US and mainly assembled in China, or fashion, designed in Paris and sewn in Cambodia.</p>
<h2>Benefits and criticisms</h2>
<div class="two"><div><h3>Benefits</h3><ul><li>Growth and larger markets</li><li>Technology transfer</li><li>Less poverty in emerging economies</li><li>More choice, lower prices</li></ul></div><div><h3>Criticisms</h3><ul><li>Inequality within countries</li><li>Poor labour conditions</li><li>Environmental damage</li><li>Dependence, exposed by COVID-19</li></ul></div></div>
<p><b>Who contests it:</b> workers and unions (US Rust Belt), environmentalists (Greenpeace), alter-globalization (Seattle 1999), nationalists and protectionists (Brexit, “America First”).</p>
<h2>Under pressure, 2020–2026</h2>
<ul><li><b>2020</b> COVID-19: supply shocks</li><li><b>2022</b> War in Ukraine: energy and food prices, sanctions</li><li><b>2025</b> US tariff surge</li><li><b>Feb 2026</b> The US Supreme Court strikes down the IEEPA tariffs. A temporary 10% tariff follows</li><li><b>Jul 2026</b> Section 301 tariffs of 10–12.5% on about 60 economies</li></ul>
<p><b>How firms respond:</b> reshoring (back home), nearshoring (closer to markets), friend-shoring (allied countries), “China + 1”, higher inventories and dual sourcing.</p>
<h2>Figures worth knowing</h2>
<ul><li><b>$35 trillion:</b> world trade in 2025, a record (+7.5%)</li><li><b>4.6% → 1.9%:</b> growth in goods trade volume, 2025 → 2026 forecast</li><li><b>3.0%:</b> world GDP growth forecast for 2026. Trade grows slower than GDP, a sign of slowbalization</li></ul>
<p class="trap"><b>Trap.</b> Do not write “globalization is over”. Trade hit a record in 2025. Its growth is slowing and its geography is changing.</p>`},

{ id:'actors', n:2, name:'Key actors', src:'Lecture 2, part I', line:'Firms, states, organizations, NGOs',
 memo:`
<p class="lead">No single actor runs globalization. Firms drive it, states set or break the rules, organizations referee, and NGOs put pressure on everyone.</p>
<h2>Four families</h2>
<ul><li><b>Multinational corporations (MNCs):</b> invest, produce and sell across borders</li><li><b>Governments:</b> open or close borders, regulate, subsidize, sanction</li><li><b>International organizations:</b> rules, finance, coordination</li><li><b>NGOs and civil society:</b> labour rights, environment, human rights</li></ul>
<h2>Multinational corporations</h2>
<p class="def">A firm that owns and controls production, marketing or distribution in several countries, through foreign direct investment (FDI).</p>
<p>About two-thirds of world trade is linked to MNCs, and roughly one-third takes place between affiliates of the same group.</p>
<div class="two"><div><h3>They bring</h3><ul><li>Jobs, with higher wages than local firms</li><li>Technology and know-how</li><li>Infrastructure and supplier networks</li><li>Access to export markets</li></ul></div><div><h3>They cost</h3><ul><li>Poor labour conditions (Rana Plaza, 2013: 1,134 deaths)</li><li>Environmental damage</li><li>Tax optimization, profit shifting</li><li>Dependence on decisions taken abroad</li></ul></div></div>
<p><b>FDI in 2025:</b> $1.6 trillion (+6%). The top 20 hosts receive more than 80%. The US is first with $277bn.</p>
<h2>Governments: from facilitators to protectors</h2>
<p><b>For forty years they mostly opened up:</b> trade liberalization, deregulation, privatization. Case: India in 1991, with the “LPG” reforms (Liberalization, Privatization, Globalization), became the hub of IT outsourcing.</p>
<p><b>Now they act as strategists:</b></p>
<ul><li>Industrial policy: CHIPS Act, Inflation Reduction Act, EU Chips Act</li><li>Tariffs</li><li>Sanctions and export controls: Russia, advanced chips to China</li><li>Investment screening: CFIUS in the US</li></ul>
<h2>The “3 D” of financial globalization</h2>
<ul><li><b>Deregulation:</b> controls on rates and capital flows are removed</li><li><b>Disintermediation:</b> firms raise money directly on markets, not through banks</li><li><b>Decompartmentalization:</b> barriers between banking, insurance and markets fall</li></ul>
<h2>International organizations</h2>
<div class="scroll"><table><tr><th></th><th>Role</th><th>Criticism</th></tr><tr><td><b>WTO</b>, 1995, 166 members</td><td>Trade rules, disputes</td><td>Favours rich countries</td></tr><tr><td><b>IMF</b>, 1944, 191 members</td><td>Monetary stability, crisis loans</td><td>Austerity conditions</td></tr><tr><td><b>World Bank</b>, 1944, 189 members</td><td>Long-term development finance</td><td>Social and environmental impacts</td></tr></table></div>
<p><b>Multilateralism under stress:</b> the WTO Appellate Body has been blocked since 2019, and in January 2026 the US withdrew from 66 international organizations. Smaller groups of countries (“plurilaterals”) step in.</p>
<p><b>Regional agreements:</b> EU, USMCA, RCEP (15 economies, the largest by GDP), AfCFTA, EU–Mercosur.</p>
<h2>NGOs and the UN</h2>
<p>Greenpeace, Oxfam and Amnesty “name and shame”. The UN set 17 Sustainable Development Goals (2015–2030). Firms answer with CSR and ESG policies (example: Patagonia), with a risk of greenwashing.</p>
<h2>Who had power in the gigafactory role-play?</h2>
<ul><li><b>Outside options:</b> the actor who can walk away has the most leverage</li><li><b>Rules and money</b> limit the deal</li><li><b>Coalitions</b> give weak actors power: union + NGO</li></ul>
<p class="trap"><b>Trap.</b> The IMF and the World Bank are not the same. The IMF helps with monetary crises. The World Bank finances long-term development.</p>`},

{ id:'econ', n:3, name:'International economics', src:'Lecture 2, part II', line:'GDP, balances, gains from trade',
 memo:`
<p class="lead">Trade makes countries richer overall, but it changes who earns what inside each country.</p>
<h2>What it studies</h2>
<p class="def">International economics analyzes exchanges of goods and services, and flows of capital and money, between economic agents that belong to different countries.</p>
<ul><li><b>International trade:</b> real transactions. Who sells what to whom? Free trade or protection?</li><li><b>International money and finance:</b> exchange rates, capital markets, policy coordination</li></ul>
<p>The <b>balance of payments</b> links them: it records every transaction between residents and the rest of the world.</p>
<h2>GDP</h2>
<p class="def">The total value of final goods and services produced in an economy over a period.</p>
<p class="formula">Y = C + I + G + (X − M)</p>
<p>Three approaches give the same result: production (sum of value added), expenditure (the formula) and income (wages + rents + interest + profits).</p>
<p><b>Why “− M”?</b> C, I and G already include imported goods. Y counts only domestic production, so imports are taken out.</p>
<h2>Four gains from trade</h2>
<ul><li><b>Access:</b> Norway imports oranges it could hardly grow</li><li><b>Specialization:</b> each country produces what it is relatively best at</li><li><b>Scale:</b> larger markets make firms more efficient</li><li><b>Time and risk:</b> borrowing, lending and diversifying across borders</li></ul>
<h2>Winners and losers</h2>
<p>In France, skilled workers and capital win (aeronautics, pharma, luxury). Low-skilled workers in textiles or basic manufacturing lose. The country as a whole gains.</p>
<h2>Three explanations of trade</h2>
<ul><li><b>Labour productivity:</b> Ricardo</li><li><b>Economies of scale:</b> Krugman</li><li><b>Factor endowments:</b> Heckscher-Ohlin</li></ul>
<h2>Is a trade deficit bad news?</h2>
<div class="two"><div><h3>A problem</h3><ul><li>Lost industrial jobs</li><li>Growing foreign debt</li><li>Dependence</li></ul></div><div><h3>Not a problem</h3><ul><li>Mirror of capital inflows</li><li>Consumers gain from cheap imports</li><li>Can go with a strong currency</li></ul></div></div>
<p>The US has a persistent deficit, financed by foreigners buying US assets thanks to the dollar. China had a record surplus of about $1.2 trillion in 2025 despite US tariffs.</p>
<h2>Reading the big numbers</h2>
<ul><li><b>World GDP:</b> $126 trillion (2026 forecast)</li><li><b>Trade:</b> $35 trillion, about 28% of GDP</li><li><b>FDI:</b> $1.6 trillion</li><li><b>Currency trading:</b> $9.6 trillion <b>a day</b>. Four days equal about one year of world trade</li><li><b>Shares of world GDP:</b> US 25.6%, China 16.5%, euro area 15.4%</li></ul>
<p class="trap"><b>Trap.</b> You cannot add trade to GDP. Trade counts gross sales, GDP counts value added, so you would double count. That is why trade can exceed 300% of GDP in Singapore.</p>`},

{ id:'theory', n:4, name:'Trade theories', src:'Lecture 3', line:'Ricardo, scale, Heckscher-Ohlin',
 memo:`
<p class="lead">Three theories answer one question: where does a country's advantage come from? Productivity, size, or the resources it has.</p>
<h2>A. Ricardo: relative productivity</h2>
<ul><li><b>Absolute advantage</b> (Adam Smith, 1776): a country exports what it makes with less labour than others</li><li><b>Comparative advantage</b> (David Ricardo, 1817): even the least productive country gains from trade, through opportunity cost</li></ul>
<p class="def">A country specialises in goods where its relative productivity is higher than its relative wage.</p>
<p class="formula">Unit labour cost = wage ÷ output per worker</p>
<p class="formula">Relative ULC = relative wage ÷ relative productivity</p>
<p>Below 1, the country is competitive. A low wage helps only if productivity is not even lower.</p>
<p><b>Case: China and Germany, 1995.</b> China was less productive in every sector, but its gap was smallest in clothing (19.7% of German productivity, against 5.2% overall). It produced 8 times more clothing than Germany.</p>
<p><b>Chain of comparative advantage:</b> rank goods by relative productivity. The relative wage draws the line. The country exports every good above it. If its wages rise, it loses the goods just above the line.</p>
<p><b>Today:</b> China's share of world clothing exports is falling (27.3% in 2025) while Vietnam grows, and China moves upstream into textiles.</p>
<h2>B. Economies of scale: size</h2>
<p>Unit cost falls as output rises, so each country makes fewer goods on a larger scale, without losing variety.</p>
<div class="scroll"><table><tr><th></th><th>External economies</th><th>Internal economies</th></tr><tr><td>Cost depends on</td><td>Size of the industry in one place</td><td>Size of the firm</td></tr><tr><td>Market</td><td>Many small firms, competitive</td><td>Few large firms, imperfect competition</td></tr><tr><td>Examples</td><td>Silicon Valley, Sophia Antipolis, Bangalore</td><td>Airbus, Boeing, TSMC</td></tr></table></div>
<p><b>Three forces behind clusters:</b> specialised suppliers, labour pooling, knowledge spillovers.</p>
<p><b>History matters:</b> an established cluster can keep its lead even if another country could produce more cheaply, because a new entrant starts alone, at a high cost.</p>
<p><b>Learning curve:</b> cost falls with <b>cumulative</b> output. Solar modules: −26% in price for every doubling. Batteries: $108/kWh in 2025, 93% below 2010.</p>
<p><b>Vernon's product life cycle (1966):</b> 1. New: made and exported by the innovator. 2. Maturing: foreign subsidiaries produce. 3. Standardised: made where costs are lowest, and the innovator imports.</p>
<h2>C. Heckscher-Ohlin: resources</h2>
<p class="def">A country exports goods that use its abundant factors intensively, and imports goods that use its scarce factors intensively.</p>
<p><b>France's share of the world's factors:</b> physical capital 3.6%, highly skilled labour 1.5%, arable land 1.3%, low-skilled labour 0.5%.</p>
<div class="two"><div><h3>It fits</h3><ul><li>Aeronautics: +€32.6bn in 2025</li><li>Pharma: surplus</li><li>Clothing: deficit</li></ul></div><div><h3>It does not fit</h3><ul><li>Cosmetics and wine rest on brands and terroir</li><li>Agri-food only +€0.2bn despite abundant land</li><li>Cars in deficit despite abundant capital</li></ul></div></div>
<h2>Trade and jobs</h2>
<p><b>Stolper-Samuelson logic:</b> in developed countries, owners of capital and skills gain and low-skilled workers lose. In developing countries it is the reverse. Trade tends to narrow gaps between countries and widen them within.</p>
<p><b>France, 1980–2017:</b> 2.2 million industrial jobs lost, but only 10–15% due to offshoring. The rest: productivity gains, demand shifting to services, low-wage import competition, financialisation of firms.</p>
<p class="trap"><b>Trap.</b> Economies of scale depend on how much you produce <b>now</b>. The learning curve depends on everything you have produced <b>so far</b>.</p>`},

{ id:'protect', n:5, name:'Protectionism', src:'Lecture 4, chapter 5', line:'Surplus, tariffs, quotas',
 memo:`
<p class="lead">A tariff or a quota helps domestic producers, but consumers lose more than everyone else gains. For a small country, the total is negative.</p>
<h2>Social surplus</h2>
<ul><li><b>Consumer surplus:</b> what buyers were willing to pay above the price</li><li><b>Producer surplus:</b> what sellers receive above their marginal cost</li><li><b>Social surplus:</b> the sum. It is largest at the market equilibrium</li></ul>
<p class="def">Pareto-optimal: nobody can improve their situation without damaging someone else's.</p>
<p>Efficient does not mean fair. One person owning everything can be Pareto-optimal. Choosing between such situations is political.</p>
<p><b>Price controls</b> create a deadweight loss. A minimum price set too high gives excess supply. A maximum price set too low gives shortages, queues and black markets.</p>
<h2>Instruments</h2>
<p class="formula">P = P* × (1 + t)</p>
<p>An <b>ad valorem</b> tariff is a percentage of the value. A <b>specific</b> tariff is a fixed amount per unit.</p>
<p><b>Non-tariff measures:</b></p>
<ul><li>Import quotas: US sugar</li><li>Administrative measures: standards, licences, EU carbon charge (CBAM)</li><li>Public procurement: EU bars Chinese firms from large medical-device tenders (2025)</li><li>Export subsidies, which allow dumping</li><li>Anti-dumping and anti-subsidy duties: 7.8% to 35.3% on Chinese electric cars, on top of 10%</li></ul>
<h2>Effects of a tariff, small country</h2>
<p>“Small” means the country takes the world price as given. The domestic price rises from PW to PW(1 + t). Domestic production rises, consumption falls, imports shrink.</p>
<div id="sim"></div>
<ul><li><b>Area 1:</b> goes to domestic producers</li><li><b>Area 3:</b> goes to the state as tax</li><li><b>Areas 2 and 4:</b> lost for everyone, the deadweight loss</li></ul>
<p class="formula">Net effect = 1 + 3 − (1 + 2 + 3 + 4) = −(2 + 4)</p>
<h2>Effects of a quota</h2>
<p>A quota fixes the <b>quantity</b>, a tariff fixes the <b>price increase</b>. The domestic price also rises, with the same kind of losses. The difference: the state collects nothing. The <b>quota rent</b> goes to the holders of import licences, which creates a risk of corruption. The fix is to auction the licences.</p>
<p class="note">On the lecture's quota graph there are five areas: 1 = firms' profit, 3 and 4 = quota rent, 2 and 5 = deadweight loss. On the tariff graph there are four. Name what each area means, not only its number.</p>
<p><b>US sugar:</b> consumers lose $2.5bn ($8.33 each a year), producers gain $1.8bn ($1–2 million each), net loss $0.7bn. Gains are concentrated and losses are spread out, so producers lobby and consumers do not. These are orders of magnitude, not current data.</p>
<h2>Three arguments for protection</h2>
<ol><li><b>Infant industries:</b> time to learn before facing competition. It must be temporary. Example: EU battery factories</li><li><b>Preventing a foreign monopoly</b> created by predatory dumping. Example: Airbus against Boeing</li><li><b>Employment:</b> saves jobs now, but slows growth and job creation later</li></ol>
<p><b>Purchasing power in France:</b> goods from offshoring countries save a household an estimated €100–300 a month (CEPII, 2013).</p>
<h2>US tariffs, 2025–2026</h2>
<ul><li><b>2025:</b> tariffs under emergency law (IEEPA)</li><li><b>20 Feb 2026:</b> struck down by the Supreme Court, 6–3</li><li><b>24 Feb 2026:</b> 10% global tariff, Section 122, limited to 150 days</li><li><b>24 Jul 2026:</b> Section 301 duties of 10–12.5% on about 60 economies</li></ul>
<p>Duties collected went from 2.3% of imports (January 2025) to 7.1% (August 2026).</p>
<p class="trap"><b>Trap.</b> The consumer loss is not the net loss. Part of it goes to producers and the state. Only the deadweight loss disappears.</p>`},

{ id:'power', n:6, name:'Structural power', src:'Lecture 4, chapter 6', line:'Susan Strange, US and China',
 memo:`
<p class="lead">The US still leads on finance and on top-level knowledge. China is catching up fast, and already leads on some measures.</p>
<h2>Susan Strange (1923–1998)</h2>
<p class="def">Structural power is the ability to shape the structures others must live in: to develop, legitimise, enforce and control the rules of the game of globalization.</p>
<p>Book: <i>States and Markets</i> (1988). <b>Four structures:</b></p>
<ul><li><b>Knowledge:</b> universities, research, patents, AI</li><li><b>Production:</b> multinationals and value chains</li><li><b>Finance:</b> currencies, capital markets, the dollar</li><li><b>Security:</b> military protection, alliances</li></ul>
<h2>Knowledge</h2>
<div class="scroll"><table><tr><th>Measure</th><th>US</th><th>China</th></tr><tr><td>Universities in the top 100 (2026)</td><td>37</td><td>16</td></tr><tr><td>Universities in the top 1,000</td><td>187</td><td>234</td></tr><tr><td>Innovation clusters in the top 100</td><td>22</td><td>24</td></tr><tr><td>Global Innovation Index 2025</td><td>3rd</td><td>10th, first time in the top 10</td></tr></table></div>
<p><b>Brain drain and brain gain:</b> the US attracts scientists from everywhere. The countries they leave lose the most costly human capital they trained.</p>
<p><b>Silicon Valley:</b> about a third of US venture capital. Success factors: university knowledge transfer, major multinationals, start-ups, venture capital.</p>
<h2>Production</h2>
<ul><li>Fortune Global 500, 2026: <b>141</b> US companies, <b>122</b> from Greater China</li><li>By revenue: Amazon $717bn, Walmart $713bn, State Grid (China) $555bn</li><li>Alphabet is the most profitable: $132bn</li></ul>
<h2>Finance</h2>
<ul><li>The dollar is on one side of <b>89%</b> of currency trades. Euro 28.9%, yen 16.8%</li><li>London handles 38% of currency trading</li><li>The US uses this for soft power, and to coerce through financial sanctions</li><li>China's answer: the Belt and Road Initiative, and CIPS, its payment system, as an alternative to SWIFT</li></ul>
<p class="note">Currency shares add up to 200%, because every trade involves two currencies.</p>
<h2>How the structures link</h2>
<p>Knowledge comes first. It attracts talent, which feeds innovation, which builds powerful companies. Production power is the result of past investment in knowledge.</p>
<p class="trap"><b>Trap.</b> Structural power is not simply being rich or strong. It is setting the rules that others have to follow.</p>`},

{ id:'mnc', n:7, name:'FDI and R&D', src:'Lecture 5', line:'Multinationals, investment, innovation',
 memo:`
<p class="lead">Multinationals organise most of world trade, and their power depends on R&D. The US leads by far, China has caught up with the EU, and Japan has fallen back.</p>
<h2>Foreign direct investment (FDI)</h2>
<p class="def">FDI is the purchase of assets abroad in order to create, develop or control a business located outside the national territory.</p>
<p>It is recorded in the financial account of the balance of payments, but it differs from other financial flows: it is part of a firm's production and internationalization strategy. <span class="add">A portfolio investor buys shares for the return, without wanting control.</span></p>
<h2>The weight of multinationals</h2>
<ul><li><b>83,000</b> multinationals, with about <b>850,000</b> foreign subsidiaries (UNCTAD estimates)</li><li><b>Two-thirds</b> of international trade is linked to their activities</li><li><b>Almost one-third</b> is internal: goods and services exchanged between subsidiaries of the same group</li></ul>
<h2>Where FDI went in 2025</h2>
<p>World total: <b>$1,624bn</b> (+6%).</p>
<div class="scroll"><table><tr><th>Region</th><th>Inflows</th><th>Change vs 2024</th></tr>
<tr><td><b>Developed economies</b></td><td>$723bn (45%)</td><td>+11%</td></tr>
<tr><td>North America</td><td>$344bn</td><td>−2%</td></tr>
<tr><td>Europe</td><td>$285bn</td><td>+39%</td></tr>
<tr><td><b>Developing economies</b></td><td>$901bn (55%)</td><td>+2%</td></tr>
<tr><td>Asia</td><td>$644bn</td><td>+3%</td></tr>
<tr><td>Latin America and Caribbean</td><td>$188bn</td><td>+14%</td></tr>
<tr><td>Africa</td><td>$70bn</td><td>−26%</td></tr></table></div>
<ul><li><b>Top hosts:</b> US $277bn, Singapore $151bn, Hong Kong $116bn, China $105bn, Brazil $77bn</li><li><b>Europe:</b> UK $75bn (21st to 6th), Germany $74bn (18th to 7th), France $22bn (10th to 17th)</li><li>South-East Asia has overtaken East Asia</li><li>Europe's +39% comes partly from financial centres and investment hubs, so it is not all new factories</li></ul>
<h2>Why R&D means power</h2>
<p>A multinational's power depends on its ability to keep investing in research and development. Where R&D is done, and in which sectors, shows which countries control the activities with high added value. This links Susan Strange's knowledge and production structures.</p>
<h2>Who invests: share of corporate R&D</h2>
<div class="scroll"><table><tr><th></th><th>2013</th><th>2019</th><th>2024</th></tr>
<tr><td><b>US</b></td><td>35.1%</td><td>38.0%</td><td><b>47%</b> (€680.8bn)</td></tr>
<tr><td><b>EU</b></td><td>29.4%</td><td>25.3%</td><td><b>16.2%</b> (€233.7bn)</td></tr>
<tr><td><b>China</b></td><td>3.0%</td><td>11.7%</td><td><b>16.1%</b> (€233.2bn)</td></tr>
<tr><td><b>Japan</b></td><td>18.9%</td><td>13.3%</td><td><b>7.8%</b> (€112.4bn)</td></tr></table></div>
<p class="note">Read the trend, not the decimals. The sample is the top 2,000 companies in 2013 and 2024, but 2,500 in 2019. The EU still includes the UK in 2013 and 2019, not in 2024. With the UK, the EU would be near 19% in 2024: still a clear fall.</p>
<ul><li><b>Total in 2024:</b> €1,446bn for the top 2,000 companies, against €538bn in 2013</li><li><b>Number of companies:</b> US 674, China 525, Japan 192, Germany 109, France 53</li><li><b>Inside the EU:</b> Germany €114.6bn, about half of the total, then France €46.4bn and Sweden €17.4bn</li></ul>
<h2>In which sectors, 2024</h2>
<div class="scroll"><table><tr><th>Share of own R&D</th><th>US</th><th>China</th><th>EU</th><th>Japan</th></tr>
<tr><td>ICT software</td><td><b>41%</b></td><td>17%</td><td>7%</td><td>9%</td></tr>
<tr><td>ICT hardware</td><td>21%</td><td><b>27%</b></td><td>14%</td><td>18%</td></tr>
<tr><td>Health</td><td>23%</td><td>5%</td><td>20%</td><td>16%</td></tr>
<tr><td>Automotive</td><td>5%</td><td>13%</td><td><b>35%</b></td><td><b>31%</b></td></tr></table></div>
<p>These four sectors make up 80% of the R&D of the top 2,000 companies. The lecture's reading: the EU and Japan are “prisoners of their industrial models”, while China follows the American model, based on information and communication technologies.</p>
<h2>The geography of AI, 2009–2024</h2>
<div class="scroll"><table><tr><th></th><th>China</th><th>US</th><th>EU</th></tr>
<tr><td>AI players (319,000)</td><td><b>64%</b></td><td>13%</td><td>6%</td></tr>
<tr><td>AI patents (226,000)</td><td><b>76%</b></td><td>11%</td><td>3%</td></tr>
<tr><td>AI venture capital (€74bn)</td><td>20%</td><td><b>53%</b></td><td>7%</td></tr></table></div>
<p>China leads in numbers, the US leads in money. <span class="add">Patents differ in quality, so a high count does not prove technological leadership.</span></p>
<p class="note">The slide on AI research contradicts itself: the chart on the left shows 82,000 Chinese players with research activity, the one on the right about 2,000 (1%). Avoid these figures in the test and use the table above.</p>
<h2>Conclusion to remember</h2>
<ul><li>The West still dominates, but mainly thanks to the US</li><li>The gap between the US and the EU is about <b>what</b> they research, even more than <b>how much</b></li><li>Asia is rising, but Japan falls while China climbs. They also differ in their sectors</li></ul>
<p class="trap"><b>Trap.</b> “The EU and China invest the same, so they are equal.” The amounts are the same (16.2% and 16.1%), but not the sectors: cars first in the EU, ICT first in China.</p>`}
];

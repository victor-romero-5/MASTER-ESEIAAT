// Teoría por tema (HTML). Resumen de las presentaciones del curso.
window.TEORIA = {
neu: `
<h2>ATA 36 · Sistema neumático del A320</h2>
<p class="lead">Lleva aire desde las fuentes (motores, APU, equipo de tierra) hasta los usuarios. Para el examen lo que más cuenta es saber <b>qué válvula hace qué</b>, <b>con qué cifra</b> y <b>quién la manda cerrar</b>.</p>

<div class="cheat">
  <h3>Chuleta de cifras</h3>
  <table>
    <tr><th>Elemento</th><th>Valor</th><th>Qué significa</th></tr>
    <tr><td>HPV</td><td><b>36 ± 4 psi</b> (2,48 bar)</td><td>Presión que regula aguas abajo. Cierra del todo si la 5ª etapa supera 36 psi.</td></tr>
    <tr><td>PRV</td><td><b>44 ± 4 psi</b> (3,03 bar)</td><td>Presión que regula aguas abajo. Empieza a abrir con &gt; 8 psi aguas arriba.</td></tr>
    <tr><td>RPT → BMC</td><td><b>57 psi</b></td><td>Sobrepresión tras la PRV: el BMC cierra la PRV.</td></tr>
    <tr><td>OPV</td><td><b>73,8 – 89,9 psi</b></td><td>Válvula de sobrepresión antes del precooler (última barrera).</td></tr>
    <tr><td>TCT / FAV</td><td><b>200 ± 15 °C</b></td><td>Temperatura a la salida del precooler (regulación normal).</td></tr>
    <tr><td>TLT</td><td><b>235 – 245 °C</b></td><td>La varilla dilata: limita el flujo por sobretemperatura.</td></tr>
    <tr><td>Sensor T → BMC</td><td><b>257 °C</b></td><td>Sobretemperatura tras el precooler: el BMC cierra la PRV.</td></tr>
    <tr><td>APU bleed</td><td><b>≤ 20.000 ft</b></td><td>El APU sangra en tierra y en vuelo hasta esa altitud.</td></tr>
    <tr><td>Motor (etapas altas)</td><td>50–410 psi · 180–540 °C</td><td>De ralentí a crucero.</td></tr>
  </table>
</div>

<h3>1. Usuarios y fuentes</h3>
<ul>
<li><b>Usuarios genéricos:</b> acondicionamiento de cabina (presurización y temperatura), arranque de motores (equipo de tierra, APU u otro motor), antihielo (motor, alas, estabilizador vertical), presurización de sistemas (depósitos de hidráulico y agua potable) y fuerza motriz (reversas y ADPs).</li>
<li><b>Usuarios del A320:</b> aire acondicionado, antihielo de ala, presurización del depósito de agua potable, presurización de los depósitos de hidráulico, arranque de motor y calefacción de la bodega <b>posterior</b>.</li>
<li><b>Fuentes:</b> los <b>motores</b> (fuente principal), el <b>APU</b> (turbina que da energía eléctrica y potencia neumática: auxiliar en vuelo, arranque, mantenimiento y acondicionamiento en tierra) y el <b>equipo de tierra</b> (solo en tierra).</li>
</ul>

<h3>2. Cadena de sangrado de un motor</h3>
<svg class="diag" viewBox="0 0 760 250" role="img" aria-label="Esquema del sangrado de motor">
 <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="currentColor"/></marker></defs>
 <g font-size="13" fill="currentColor" stroke="currentColor">
  <rect x="10" y="30" width="110" height="44" rx="6" fill="none"/><text x="65" y="50" text-anchor="middle" stroke="none">5ª etapa (IP)</text><text x="65" y="66" text-anchor="middle" stroke="none" font-size="11">normal</text>
  <rect x="10" y="150" width="110" height="44" rx="6" fill="none"/><text x="65" y="170" text-anchor="middle" stroke="none">9ª etapa (HP)</text><text x="65" y="186" text-anchor="middle" stroke="none" font-size="11">ralentí</text>
  <rect x="150" y="30" width="90" height="44" rx="6" class="v"/><text x="195" y="50" text-anchor="middle" stroke="none">IPCV</text><text x="195" y="66" text-anchor="middle" stroke="none" font-size="11">antirretorno</text>
  <rect x="150" y="150" width="90" height="44" rx="6" class="v"/><text x="195" y="170" text-anchor="middle" stroke="none">HPV</text><text x="195" y="186" text-anchor="middle" stroke="none" font-size="11">36 psi</text>
  <rect x="290" y="90" width="90" height="44" rx="6" class="v"/><text x="335" y="110" text-anchor="middle" stroke="none">PRV</text><text x="335" y="126" text-anchor="middle" stroke="none" font-size="11">44 psi</text>
  <rect x="410" y="90" width="90" height="44" rx="6" class="v"/><text x="455" y="110" text-anchor="middle" stroke="none">OPV</text><text x="455" y="126" text-anchor="middle" stroke="none" font-size="11">73,8–89,9</text>
  <rect x="530" y="90" width="100" height="44" rx="6" fill="none"/><text x="580" y="110" text-anchor="middle" stroke="none">Precooler</text><text x="580" y="126" text-anchor="middle" stroke="none" font-size="11">200 ± 15 °C</text>
  <rect x="660" y="90" width="90" height="44" rx="6" fill="none"/><text x="705" y="116" text-anchor="middle" stroke="none">Usuarios</text>
  <rect x="530" y="190" width="100" height="40" rx="6" class="v"/><text x="580" y="208" text-anchor="middle" stroke="none">FAV ← TCT</text><text x="580" y="223" text-anchor="middle" stroke="none" font-size="11">aire de FAN</text>
  <rect x="290" y="10" width="90" height="40" rx="6" class="c"/><text x="335" y="35" text-anchor="middle" stroke="none">TLT</text>
  <path d="M120 52 H150 M240 52 H265 V112 H290 M120 172 H150 M240 172 H265 V112 M380 112 H410 M500 112 H530 M630 112 H660 M580 190 V134 M335 50 V90" fill="none" marker-end="url(#ar)"/>
  <text x="455" y="160" text-anchor="middle" stroke="none" font-size="11">RPT 57 psi → BMC</text>
  <text x="755" y="160" text-anchor="end" stroke="none" font-size="11">Sensor 257 °C → BMC</text>
 </g>
</svg>
<ul>
<li>En condiciones normales se sangra de la <b>5ª etapa</b> del compresor de alta (intermedia) a través de la <b>IP check valve</b>. Con el motor al <b>ralentí</b>, se sangra de la <b>9ª etapa</b> a través de la <b>HPV</b>.</li>
<li>Los dos conductos se unen en uno que alimenta a la <b>PRV</b>. Después viene la <b>OPV</b> y luego el <b>precooler</b>, que se enfría con aire del <b>FAN</b> regulado por la <b>FAV</b> (controlada por el <b>TCT</b>).</li>
</ul>

<h3>3. Válvulas una a una</h3>
<div class="cards">
<div class="card"><h4>HPV · High Pressure Valve</h4><ul>
<li>Toma aire de la <b>9ª etapa</b>. Cuando está abierta regula <b>36 ± 4 psi aguas abajo</b>.</li>
<li>Está cargada por muelle a <b>cerrar</b> y tiene actuador <b>neumático</b>.</li>
<li>Si la <b>5ª etapa supera 36 psi</b> (2,48 bar), su regulador la <b>cierra totalmente</b>.</li>
<li>Su cámara de apertura se alimenta desde la cámara de apertura de la <b>PRV</b>, así que <b>si la PRV cierra, la HPV cierra</b> (bleed OFF, fuego, flujo inverso, APU BLEED…).</li>
<li>Puede estar abierta a la vez que la PRV (ralentí).</li></ul></div>
<div class="card"><h4>IPCV · IP check valve</h4><ul>
<li>Antirretorno pasiva de la <b>5ª etapa</b>.</li>
<li>Impide el flujo inverso del conducto <b>HP hacia el IP</b> cuando la HPV está abierta.</li>
<li>Abre por diferencia de presión al subir el régimen; el BMC no la controla.</li></ul></div>
<div class="card"><h4>PRV · Pressure Regulating Valve</h4><ul>
<li>Regula <b>44 ± 4 psi aguas abajo</b> (3,03 bar). Empieza a abrir con &gt; 8 psi aguas arriba.</li>
<li>Está cargada por muelle a <b>cerrar</b>, con actuador <b>neumático</b>, y la <b>controla neumáticamente el TLT</b>.</li>
<li>Una reguladora no puede dar más presión de la que recibe: con solo la HPV (36 psi), la PRV no llega a 44.</li></ul></div>
<div class="card"><h4>TLT · termostato-solenoide limitador de temperatura</h4><ul>
<li>Energizar su solenoide = <b>cierre eléctrico de la PRV</b>.</li>
<li><b>Manual:</b> ENG BLEED en OFF o pulsador cortaincendios del motor <b>respectivo</b>.</li>
<li><b>Automático (BMC):</b> ① sobrepresión tras la PRV de <b>57 psi</b> (RPT) ② sobretemperatura tras el precooler de <b>257 °C</b> ③ pérdidas (lazos detectores) ④ secuencia de arranque de ese motor (starter valve abierta) ⑤ selección de APU BLEED (válvula de APU abierta).</li>
<li><b>Flujo inverso:</b> detecta un valor <b>mínimo</b> de presión diferencial entre un punto <b>antes de la PRV</b> y otro <b>detrás del precooler</b>, abre <b>neumáticamente</b> su válvula interna y cierra la PRV (sin el BMC).</li>
<li><b>Limitación por temperatura:</b> la varilla dilata entre <b>235 y 245 °C</b>.</li></ul></div>
<div class="card"><h4>OPV · Over Pressure Valve</h4><ul>
<li>Está <b>después de la PRV</b> y controla la presión que llega al <b>precooler</b>.</li>
<li>Actúa a <b>73,8 – 89,9 psi</b>: es la última barrera si falla la regulación.</li></ul></div>
<div class="card"><h4>TCT + FAV + precooler</h4><ul>
<li>El <b>TCT</b> mantiene <b>200 ± 15 °C a la salida</b> del precooler.</li>
<li>Su sonda es un tubo con una varilla soldada en el extremo <b>inferior</b> que <b>cierra</b> la válvula de ventilación. A ≥ 200 °C dilata, <b>abre la ventilación</b>, el muelle <b>abre la reductora</b> y llega presión a la FAV.</li>
<li>La <b>FAV</b> es de mariposa, cargada por muelle a <b>cerrar</b>, y <b>abre con la presión del TCT</b> (cámara de apertura).</li>
<li>La temperatura del sensor la controlan <b>TCT, FAV, línea sensora y precooler exclusivamente</b>; el BMC solo la vigila.</li></ul></div>
</div>

<h3>4. BMC y detección de pérdidas</h3>
<ul>
<li>Hay <b>dos BMC</b> (Bleed Monitoring Computer). Supervisan el sangrado de su motor, <b>cortan</b> el sangrado si hay fallo e informan a cabina (ECAM, a demanda o automáticamente).</li>
<li>Reciben por <b>señales eléctricas</b>: pulsadores de sangrado, X-BLEED, cortafuegos de APU y motores, posición de las válvulas, transmisores de presión y sensores de temperatura. También reciben datos de otros computadores y están <b>comunicados entre sí</b>.</li>
<li>Los <b>lazos detectores de pérdidas</b> van paralelos a los conductos. Ante una pérdida, el BMC aísla la zona <b>cerrando</b> la válvula de sangrado.</li>
</ul>

<h3>5. APU, X-BLEED y grupo de tierra</h3>
<ul>
<li>El <b>APU tiene prioridad</b>: con APU BLEED en ON se abre la válvula del APU y se <b>cierran automáticamente</b> las de motor.</li>
<li>El APU descarga en el <b>lado izquierdo (1)</b> del conducto transversal, en tierra y en vuelo <b>hasta 20.000 ft</b>. Tiene una válvula de corte (APU BLEED VALVE, con actuador neumático y controlada por solenoide) y una <b>antirretorno</b>.</li>
<li><b>X-BLEED cerrada:</b> cada motor alimenta su pack, y el <b>motor 1</b> también la calefacción de la bodega trasera.</li>
<li><b>AUTO:</b> tiene la <b>misma posición que la válvula del APU</b> (solo abre si se sangra del APU), con el <b>motor eléctrico nº 1</b>. No abre si hay pérdidas o se han operado los cortafuegos de motor. Si se detectan pérdidas durante un arranque, sigue abierta hasta que <b>termina la secuencia</b>.</li>
<li><b>SHUT / OPEN:</b> mueve la válvula el <b>motor eléctrico nº 2</b>. Son posiciones fijas e independientes del APU.</li>
<li><b>Grupo de tierra:</b> conector con <b>antirretorno</b>, accesible por un registro en la parte <b>inferior izquierda</b> del fuselaje. Alimenta el lado 1.</li>
</ul>

<h3>6. Usuarios concretos</h3>
<ul>
<li><b>Antihielo de ala:</b> una válvula deja pasar aire de motor/APU al borde de ataque. Lo modula <b>eléctricamente</b> un controlador de antihielo. Usa una tubería agujereada que "baña" el borde de ataque y <b>tubos telescópicos</b> con acoples flexibles para los slats. Tiene sensores de sobrepresión y sobretemperatura.</li>
<li><b>Antihielo de motor:</b> válvulas en la <b>carcasa del fan</b> que llevan aire al <b>capot del fan</b>. Un interruptor de presión confirma la activación.</li>
<li><b>Arranque:</b> el aire mueve un <b>motor de arranque neumático</b> de la caja de accesorios (con la starter valve abierta). El combustible se inyecta al alcanzar las revoluciones de encendido. Durante el arranque, la PRV de ese motor está cerrada.</li>
<li><b>Depósitos hidráulicos:</b> se presurizan con aire de sangrado <b>regulado</b>.</li>
</ul>

<h3>7. Flujo inverso: las 4 medidas</h3>
<ol><li>IP check valve (antirretorno de la etapa intermedia).</li><li>Antirretorno del sangrado de APU.</li><li>Antirretorno del conector de tierra.</li><li>Cierre neumático de la PRV por el TLT (y, con ella, de la HPV).</li></ol>

<div class="tip"><b>Trampas típicas:</b> TCT ↔ TLT · 36 ↔ 44 · 5ª ↔ 9ª · antes ↔ después (RPT tras la PRV, sensor de T tras el precooler, OPV antes del precooler) · muelle a cerrar (HPV, PRV y FAV) · AUTO = motor eléctrico nº 1, manual = nº 2 · APU y tierra al lado izquierdo · motor 1 → bodega trasera · el flujo inverso se cierra neumáticamente, sin el BMC.</div>
`,
hid: `<h2>ATA 29 · Sistema hidráulico</h2><p class="lead">La teoría de este tema la prepararemos en la siguiente iteración. De momento, en el test están todas las preguntas de exámenes anteriores, ya corregidas.</p>`,
ele: `
<h2>ATA 24 · Potencia eléctrica del A320</h2>
<p class="lead">Da al avión corriente alterna (115 V / 400 Hz) y continua (28 V) para el resto de sistemas. Para el examen cuenta sobre todo <b>qué fuente alimenta qué barra</b>, <b>en qué caso entra cada respaldo</b> y <b>las cifras</b>.</p>

<div class="cheat">
  <h3>Chuleta de cifras</h3>
  <table>
    <tr><th>Elemento</th><th>Valor</th><th>Qué significa</th></tr>
    <tr><td>AC del avión</td><td><b>115 V · 400 Hz</b></td><td>Con la CSD se consiguen los 400 Hz constantes.</td></tr>
    <tr><td>Generadores principales (IDG)</td><td><b>12000 rpm</b></td><td>Velocidad constante gracias a la CSD.</td></tr>
    <tr><td>Generador del APU</td><td><b>24000 rpm</b></td><td>Arrastrado directamente por el APU, sin CSD.</td></tr>
    <tr><td>Aceite de la IDG</td><td><b>≈ 5 l</b> · repostado ≤ <b>40 psi</b></td><td>Circuito autocontenido (salvo el radiador aceite-combustible). Nivel por visor.</td></tr>
    <tr><td>TR (TR 1, TR 2, TR ESS)</td><td><b>171 °C</b> · <b>I &lt; 1 A</b></td><td>La lógica interna abre su contactor.</td></tr>
    <tr><td>Salida de un TR</td><td>200 A continuo · 300 A 5 min · 500 A 30 s · 1000 A 1 s</td><td>Tensión: 30,2 V sin carga y 27,5 V a 200 A.</td></tr>
    <tr><td>RAT automática</td><td><b>&gt; 100 kt</b> + AC BUS 1 y 2 OFF</td><td>ADIRS 1 <i>o</i> ADIRS 2 por encima de 100 kt.</td></tr>
    <tr><td>Baterías en tierra</td><td><b>&lt; 100 kt</b></td><td>Se reconectan para alimentar la DC BAT BUS en emergencia.</td></tr>
    <tr><td>Inversor estático</td><td>Batería 1 → AC monofásica 115 V 400 Hz</td><td>Alimenta los CRT durante la extensión de la RAT (≈ 10 s).</td></tr>
  </table>
</div>

<h3>1. Estructura del sistema</h3>
<ul>
<li><b>AC:</b> principal (2 IDG), auxiliar (generador del APU), emergencia (CSM/G movido por la RAT a través del azul) y exterior (GPU por EXT PWR).</li>
<li><b>DC:</b> principal (TR 1 y TR 2), baterías (2, con su BCL) y emergencia (TR ESS).</li>
<li>Cada generador tiene su <b>GCU</b> y su contactor de línea <b>GLC</b>. La potencia exterior la supervisa la <b>GPCU</b>.</li>
</ul>

<h3>2. Barras: quién alimenta a quién</h3>
<table class="buses">
<tr><th>Barra</th><th>Código</th><th>Normal</th><th>Respaldo</th></tr>
<tr><td>AC BUS 1</td><td>1XP</td><td>GEN 1</td><td>APU GEN, o GEN 2 por bus tie (deslastrando galleys)</td></tr>
<tr><td>AC BUS 2</td><td>2XP</td><td>GEN 2</td><td>APU GEN, o GEN 1 por bus tie</td></tr>
<tr><td>AC ESS BUS</td><td>4XP</td><td>AC BUS 1 (red 1)</td><td>CSM/G; inversor estático (extensión de la RAT, tren abajo en emergencia)</td></tr>
<tr><td>AC SHED ESS</td><td>8XP</td><td>AC ESS (red 1)</td><td>Se deslastra en ciertas emergencias</td></tr>
<tr><td>AC STAT INV</td><td>901XP</td><td>Inversor estático (batería 1)</td><td>—</td></tr>
<tr><td>DC BUS 1</td><td>1PP</td><td>TR 1</td><td>DC BUS 2 por los DC TIE</td></tr>
<tr><td>DC BAT BUS</td><td>3PP</td><td>TR 1</td><td>DC BUS 2 por los DC TIE; baterías</td></tr>
<tr><td>DC ESS / DC ESS SHED</td><td>4PP / 8PP</td><td>TR 1 (vía DC BAT BUS)</td><td>TR ESS; baterías</td></tr>
<tr><td>DC BUS 2</td><td>2PP</td><td>TR 2</td><td>DC BAT BUS por los DC TIE</td></tr>
<tr><td>HOT BUS 1 / 2</td><td>701PP / 702PP</td><td>Batería 1 / 2 (siempre conectadas)</td><td>—</td></tr>
</table>
<p class="muted small">XP = alterna · PP = continua. <b>Red 1</b> = AC BUS 1 + AC ESS + AC SHED ESS. <b>Red 2</b> = solo AC BUS 2.</p>

<h3>3. AC principal: IDG</h3>
<div class="cards">
<div class="card"><h4>IDG = generador + CSD</h4><ul>
<li>El motor gira a rpm variables (N2 → caja de accesorios). La <b>CSD</b> las convierte en rpm <b>constantes</b> (12000 rpm) para tener <b>400 Hz</b>.</li>
<li>Las dos IDG <b>NO operan en paralelo</b>: hay dos redes.</li>
<li>Cada una tiene su <b>GCU</b>, que va en el compartimento eléctrico-electrónico tras la cúpula del radar. Las GCU son <b>intercambiables</b>.</li>
<li>Si falla un generador, entra el <b>APU GEN</b>, o el otro generador alimenta su red (deslastrando <b>galleys</b>).</li></ul></div>
<div class="card"><h4>Desconexión de la IDG</h4><ul>
<li>Con el pulsador <b>IDG bajo guarda</b>: desconexión <b>mecánica</b> de la caja de accesorios por fallo mecánico.</li>
<li>Solo se reconecta <b>en tierra y con el motor parado</b>.</li></ul></div>
<div class="card"><h4>Refrigeración de la IDG</h4><ul>
<li>Se refrigera con <b>aceite</b>, mediante un radiador <b>aceite-combustible</b> junto a la IDG. El circuito es autocontenido salvo el radiador y lleva unos <b>5 l</b>.</li>
<li>Recorrido: la <b>bomba de recuperación</b> lleva el aceite por el filtro al radiador; vuelve a la IDG, pasa por el <b>deaireador</b> y la <b>bomba de carga</b> lo presuriza contra una válvula de alivio.</li>
<li>Tiene bulbos de temperatura de aceite de entrada y de salida, y una válvula by-pass de los radiadores.</li>
<li>El nivel se ve por un <b>visor</b>; el repostado de aceite está limitado a <b>40 psi</b>.</li></ul></div>
</div>

<h3>4. AC auxiliar: generador del APU</h3>
<ul>
<li>Se usa en vuelo si falla uno o los dos generadores principales, y en tierra si no hay fuente exterior. <b>En tierra, EXT PWR tiene prioridad sobre el GLC del APU.</b></li>
<li>Va montado en el cárter de accesorios del APU y lo arrastra <b>directamente</b> a <b>24000 rpm</b>, <b>sin CSD</b>.</li>
<li>Se refrigera con el <b>aceite del cárter de accesorios del APU</b> (circuito común).</li>
<li>Su sensor de temperatura informa a la <b>ECB</b>. Con temperatura alta, la ECB <b>para el APU</b> y, con él, el generador.</li>
<li>Puede alimentar <b>las dos redes</b> con los <b>GLC principales abiertos</b> y los <b>BTC cerrados</b>.</li>
</ul>

<h3>5. AC de emergencia: RAT y CSM/G</h3>
<ul>
<li>Entra si fallan <b>los dos</b> generadores principales y el del APU <b>no está disponible</b>.</li>
<li>La <b>RAT</b> presuriza el sistema <b>azul</b>, que mueve el motor hidráulico de velocidad constante del <b>CSM/G</b>. El CSM/G alimenta las barras <b>esenciales</b> y lo controla su propia GCU.</li>
<li><b>Despliegue de la RAT:</b> ① automático: (ADIRS 1 <i>o</i> ADIRS 2 &gt; 100 kt) <i>y</i> AC BUS 1 OFF <i>y</i> AC BUS 2 OFF ② manual eléctrico: <b>MAN ON</b> (bajo guarda) del panel EMER ELEC PWR ③ manual hidráulico: <b>RAT MAN ON</b> del panel HYD.</li>
<li><b>FAULT roja RAT &amp; EMER GEN:</b> el generador no está disponible.</li>
<li><b>EMER GEN TEST</b> (bajo guarda): prueba el generador <b>inhibiendo</b> la RAT y presurizando el motor hidráulico con la <b>electrobomba azul</b>.</li>
</ul>

<h3>6. AC exterior</h3>
<ul>
<li>El GPU se conecta por <b>EXT PWR</b>, en la parte <b>delantera</b> del avión. Puede energizar toda la red o solo el servicio en tierra.</li>
<li>La <b>GPCU</b> energiza los circuitos y protege la red, prueba el sistema y se autosupervisa, y tiene función BITE.</li>
<li><b>NOT IN USE</b> (blanca): el GPU no está conectado y se puede retirar la manguera. <b>AVAIL</b> (verde): conectado y con voltaje correcto. <b>LIGHT TEST</b> comprueba las luces.</li>
</ul>

<h3>7. DC principal: TR</h3>
<ul>
<li><b>TR 1</b> (desde AC BUS 1) → DC BUS 1, DC BAT BUS, DC ESS BUS y DC SHED ESS BUS. <b>TR 2</b> (desde AC BUS 2) → DC BUS 2.</li>
<li><b>Fallo del TR 1:</b> la DC BUS 1 y la DC BAT BUS pasan a la DC BUS 2 por los <b>DC BUS TIE</b>, y la DC ESS al <b>TR ESS</b> (alimentado desde la AC BUS 1).</li>
<li>Los tres TR son <b>iguales e intercambiables</b>. Cada uno abre su propio contactor por <b>171 °C</b> o por <b>I &lt; 1 A</b>. Funcionan en cuanto reciben 115 V y 400 Hz.</li>
</ul>

<h3>8. Baterías y BCL</h3>
<ul>
<li>Hay <b>2 baterías</b>, cargadas en vuelo. El <b>BCL</b> las desconecta cuando están cargadas y las reconecta cuando necesitan carga, o en tierra a <b>&lt; 100 kt</b> en emergencia para alimentar la DC BAT BUS.</li>
<li>Cada batería está <b>siempre conectada</b> a su HOT BUS (1 → 701PP, 2 → 702PP).</li>
<li><b>Usos:</b> arranque del APU (en tierra y en vuelo) y energizar las barras esenciales AC/DC en emergencia (durante la extensión de la RAT y con el tren extendido, cuando el CSM/G ya no está disponible).</li>
<li><b>Función principal del BCL:</b> controlar el <b>contactor de batería</b>. <b>Auxiliares:</b> avisos FAULT de RAT &amp; EMER GEN, <b>inhibir el arranque del APU</b> (extensión de la RAT y tren en emergencia) y avisos FAULT BAT. Además envía los datos de las baterías al ECAM.</li>
<li>Se controlan con los pulsadores <b>BAT 1/2</b>, que llevan al lado una indicación de <b>voltaje</b>.</li>
</ul>

<h3>9. DC de emergencia: TR ESS</h3>
<ul>
<li>Se alimenta con 115 V / 400 Hz desde el <b>CSM/G</b> o, en ciertos fallos, desde la <b>AC BUS 1 o 2</b>. Abre su contactor a <b>171 °C</b>.</li>
<li><b>Se energiza con:</b> pérdida del TR 1, del TR 2, de ambos, del contactor <b>ESS DC TIE</b>, y siempre que el <b>CSM/G</b> esté disponible.</li>
</ul>

<h3>10. Inversor estático</h3>
<ul>
<li>Convierte la DC de la <b>batería 1</b> en AC <b>monofásica</b> de 115 V / 400 Hz (barra AC STAT INV, 901XP).</li>
<li><b>Usos:</b> arranque del APU (bomba de combustible), arranque de motor con baterías (encendido), <b>extensión de la RAT (≈ 10 s)</b> para los CRT, en tierra solo con batería (pulsadores) y en emergencia <b>con el tren extendido</b>, cuando energiza la <b>4XP (AC ESS)</b> en lugar del CSM/G.</li>
</ul>

<h3>11. Servicio en tierra</h3>
<ul>
<li>Con el GPU se puede energizar la red de servicio en tierra <b>sin pasar por las AC BUS 1/2</b>, gracias a una derivación <b>aguas arriba</b> del contactor de potencia externa.</li>
<li>El interruptor <b>GRND SERVICE</b>, en el techo de la entrada <b>delantera</b> de la cabina de pasaje, energiza solo AC GRND FLT / DC GRND FLT.</li>
<li><b>Repostado:</b> al abrir la compuerta, las barras de repostado se energizan con 28 V DC desde la barra de servicio en tierra, o desde la <b>HOT BUS 701PP</b> (batería 1) si no hay energía a bordo.</li>
</ul>

<h3>12. Control e indicación</h3>
<ul>
<li><b>GEN</b> (cada generador, a través de su GCU) · <b>IDG</b> bajo guarda (desconexión mecánica) · <b>BUS TIE</b> (alimentación cruzada automática) · <b>BAT 1/2</b> (BCL y voltaje) · <b>GALLEY</b> · <b>MAN ON</b> (RAT) · <b>EMER GEN TEST</b>.</li>
<li>Hay <b>dos EGIU</b>: la <b>1</b> gestiona GEN 1 y GPCU, y la <b>2</b> GEN 2 y APU GEN. Envían la información al ECAM a través de los <b>SDAC 1 y 2</b>.</li>
</ul>

<div class="tip"><b>Trampas típicas:</b> 12000 (IDG) ↔ 24000 rpm (APU) · la CSD es solo de las IDG · las IDG NO van en paralelo · red 1 = AC BUS 1 + AC ESS + AC SHED ESS · TR 1 alimenta 4 barras DC, el TR 2 solo una · fallo del TR 1 → DC BUS 1 y DC BAT por los DC TIE desde la DC BUS 2, DC ESS desde el TR ESS · 171 °C e I &lt; 1 A · RAT automática: AMBAS AC BUS y &gt; 100 kt · la RAT presuriza el azul · inversor = batería 1, monofásico · EXT PWR tiene prioridad sobre el APU en tierra · GPCU (exterior) ↔ GCU (generadores) ↔ ECB (APU) · NOT IN USE blanca y AVAIL verde · EGIU 1 = GEN 1 + GPCU.</div>
`
};

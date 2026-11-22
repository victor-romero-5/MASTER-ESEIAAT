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
ele: `<h2>ATA 24 · Potencia eléctrica</h2><p class="lead">Este tema aún no se ha dado. Las preguntas de exámenes anteriores ya están en el test (marcadas para revisar). La teoría se añadirá cuando tengamos las diapositivas.</p>`
};

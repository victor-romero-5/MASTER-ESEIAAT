// ATA 36 NEUMÁTICO — preguntas nuevas estilo examen (parte 1)
// Generalidades, usuarios, fuentes, sangrado HP/IP, HPV, IPCV
window.BANK = window.BANK || [];
(function () {
  const V = true, F = false;
  function Q(s, a, q, e) { window.BANK.push({ t: 'neu', s: s, a: a, q: q, e: e, o: '' }); }

  // ───── Generalidades y usuarios ─────
  const G = 'Generalidades y usuarios';
  Q(G, V, 'El sistema neumático tiene por misión llevar aire desde alguna de las fuentes del avión (o conectadas a él) hacia los distintos usuarios.', 'Es la definición de la introducción del tema.');
  Q(G, V, 'Entre los usuarios genéricos del sistema neumático están el acondicionamiento de cabina, el arranque de motores, el antihielo y la presurización de sistemas.', 'Son los cuatro usuarios que cita la introducción, más la "fuerza motriz" (reversas y ADPs).');
  Q(G, V, 'El acondicionamiento de cabina con aire neumático incluye tanto la presurización del avión como la regulación de temperatura en cabina.', 'La teoría divide el acondicionamiento de cabina en presurización y regulación de temperatura.');
  Q(G, V, 'De forma genérica, el aire neumático puede usarse como fuerza motriz para actuar las reversas y para alimentar hidráulico mediante ADPs.', 'Fuerza motriz: actuación de reversas y ADPs (Air Driven Pumps).');
  Q(G, F, 'De forma genérica, el aire neumático puede usarse como fuerza motriz para actuar el tren de aterrizaje y alimentar hidráulico mediante EDPs.', 'Falso. La teoría cita reversas y ADPs (bombas accionadas por aire). Las EDP las mueve el motor mecánicamente, no el aire.');
  Q(G, V, 'De forma genérica, el sistema neumático presuriza los depósitos de hidráulico y el de agua potable.', 'Presurización de distintos sistemas: depósitos de hidráulico y agua potable.');
  Q(G, F, 'De forma genérica, el sistema neumático presuriza los depósitos de combustible y de agua potable.', 'Falso. Los que se presurizan son los depósitos de hidráulico y el de agua potable; el combustible no aparece.');
  Q(G, V, 'De forma genérica, el antihielo neumático protege motor, alas y estabilizador vertical.', 'Es la lista de la introducción genérica. En el A320 en concreto el usuario es el antihielo de ala (y el de motor, de forma propia de cada motor).');
  Q(G, V, 'En el A320 son usuarios del sistema neumático el aire acondicionado, el antihielo de ala, la presurización del depósito de agua potable y de los depósitos de hidráulico, el arranque de motor y la calefacción de la bodega posterior.', 'Es la lista de usuarios del A320 de la teoría.');
  Q(G, F, 'En el A320 son usuarios del sistema neumático el aire acondicionado, el antihielo de ala, la presurización de los depósitos de combustible, el arranque de motor y la calefacción de la bodega posterior.', 'Falso: depósitos de combustible no. Se presurizan los de hidráulico y el de agua potable.');
  Q(G, F, 'En el A320, la calefacción de la bodega delantera es usuario del sistema neumático.', 'Falso: es la bodega POSTERIOR (trasera), y la alimenta el motor 1.');
  Q(G, V, 'En el A320, la calefacción de la bodega posterior es usuario del sistema neumático.', 'Verdadero. Cuando la X-BLEED está cerrada, el motor 1 alimenta además la calefacción de la bodega trasera.');
  Q(G, F, 'El acondicionamiento de cabina no es un usuario del sistema neumático, ya que se alimenta con aire de impacto (RAM AIR).', 'Falso. El aire acondicionado (packs) es el principal usuario del sistema neumático.');
  Q(G, V, 'Según la teoría, el aire de sangrado regulado también puede accionar bombas que acompañan a las EDP y ACP en algunas fases del vuelo.', 'Así aparece en el apartado de presurización del sistema hidráulico (ADPs de apoyo a EDP y ACP).');

  // ───── Fuentes suministradoras ─────
  const S = 'Fuentes de aire';
  Q(S, V, 'Las fuentes suministradoras de aire neumático son los motores, el APU y el equipo de tierra.', 'Son las tres fuentes que cita la teoría.');
  Q(S, V, 'Los motores son la fuente principal de aire a presión y temperatura elevadas.', 'Verdadero. El APU y el equipo de tierra son fuentes auxiliares.');
  Q(S, F, 'El APU es la fuente principal de aire a presión y temperatura elevadas en vuelo.', 'Falso. La fuente principal son los motores. El APU es auxiliar: en vuelo, para arranque, mantenimiento y acondicionamiento en tierra.');
  Q(S, V, 'En etapas altas de compresión del motor se obtienen presiones entre 50 y 410 psi, entre ralentí y crucero.', 'Valores de la teoría: 50–410 psi y 180–540 °C (ralentí → crucero).');
  Q(S, F, 'En etapas altas de compresión del motor se obtienen presiones entre 36 y 44 psi, entre ralentí y crucero.', 'Falso. 36 y 44 psi son las presiones reguladas por la HPV y la PRV. El sangrado bruto está entre 50 y 410 psi.');
  Q(S, V, 'En etapas altas de compresión del motor se obtienen temperaturas entre 180 °C y 540 °C, entre ralentí y crucero.', 'Correcto: 180–540 °C.');
  Q(S, F, 'En etapas altas de compresión del motor se obtienen temperaturas entre 200 °C y 257 °C, entre ralentí y crucero.', 'Falso. 200 °C es la consigna del TCT y 257 °C el umbral de sobretemperatura del BMC. El aire de sangrado sale a 180–540 °C.');
  Q(S, F, 'En etapas altas de compresión se obtienen 410 psi al ralentí y 50 psi en crucero.', 'Falso: está invertido. 50 psi a ralentí y 410 psi en crucero.');
  Q(S, V, 'El APU es una turbina concebida para proporcionar energía eléctrica y potencia neumática.', 'Verdadero: es generador eléctrico y fuente neumática auxiliar.');
  Q(S, F, 'El APU es una turbina concebida únicamente para proporcionar potencia neumática.', 'Falso: también proporciona energía eléctrica.');
  Q(S, V, 'El APU se usa como fuente auxiliar en vuelo, para arranque de motores, tareas de mantenimiento y acondicionamiento de cabina en tierra.', 'Son los usos que cita la teoría.');
  Q(S, V, 'El equipo de tierra proporciona potencia neumática en tierra durante tareas de mantenimiento.', 'Verdadero.');
  Q(S, F, 'El equipo neumático de tierra puede proporcionar aire en vuelo como respaldo del APU.', 'Falso. El equipo de tierra solo actúa en tierra.');

  // ───── Sangrado: etapas HP / IP ─────
  const B = 'Sangrado de motor (HP/IP)';
  Q(B, V, 'El aire se sangra de una etapa de alta o intermedia del compresor en función del régimen del motor.', 'Es el principio general del sangrado.');
  Q(B, V, 'Con el motor al ralentí, el aire se obtiene de una etapa de alta presión a través de la válvula de sangrado HP.', 'Al ralentí, la etapa intermedia no da presión suficiente y se recurre a la etapa de alta a través de la HPV.');
  Q(B, F, 'Con el motor al ralentí, el aire se obtiene de la etapa intermedia a través de la válvula antirretorno.', 'Falso. Al ralentí se sangra de la etapa de ALTA (9ª) a través de la HPV. La etapa intermedia con antirretorno se usa a regímenes mayores.');
  Q(B, V, 'Para regímenes mayores que el ralentí, el sangrado se hace desde una etapa intermedia a través de una válvula antirretorno.', 'Verdadero: es la IP check valve.');
  Q(B, F, 'Para regímenes mayores que el ralentí, el sangrado se hace desde una etapa de alta a través de la válvula de sangrado HP.', 'Falso. A alto régimen la HPV está cerrada y se sangra por la etapa intermedia a través de la antirretorno.');
  Q(B, V, 'En el A320, en condiciones normales, el sangrado de motor proviene de la 5ª etapa del compresor de alta.', 'Verdadero: la 5ª etapa es la etapa "intermedia" (IP).');
  Q(B, F, 'En el A320, en condiciones normales, el sangrado de motor proviene de la 9ª etapa del compresor de alta.', 'Falso. La 9ª etapa solo se usa con el motor al ralentí, a través de la HPV. En condiciones normales se sangra de la 5ª.');
  Q(B, V, 'En el A320, con el motor al ralentí, el aire proviene de la 9ª etapa a través de la HPV.', 'Correcto.');
  Q(B, F, 'En el A320, con el motor al ralentí, el aire proviene de la 5ª etapa a través de la HPV.', 'Falso: la HPV toma aire de la 9ª etapa. La 5ª etapa entra a través de la IP check valve.');
  Q(B, F, 'En el A320, con el motor al ralentí, el aire proviene de la 9ª etapa a través de la IP check valve.', 'Falso: la 9ª etapa pasa por la HPV. La IP check valve es la de la 5ª etapa.');
  Q(B, V, 'También se puede sangrar de la etapa de alta presión al activar determinados modos de operación del sistema, no solo al ralentí.', 'La teoría genérica dice "con el motor al ralentí o al activar determinados modos de operación".');
  Q(B, V, 'Los conductos del sangrado HP y del sangrado IP se unen en uno solo que alimenta a la PRV.', 'Verdadero: HPV e IPCV descargan en un conducto común aguas arriba de la PRV.');
  Q(B, F, 'Los conductos del sangrado HP y del sangrado IP alimentan cada uno a una PRV distinta.', 'Falso. Hay una única PRV por motor, alimentada por el conducto común HP + IP.');
  Q(B, V, 'En el esquema genérico, una válvula reductora de presión regula el aire sangrado antes de enviarlo al sistema de aire acondicionado.', 'Verdadero: en el A320 es la PRV.');
  Q(B, V, 'En el esquema genérico, el aire sangrado puede enfriarse en un precooler con aire de fan que pasa a través de la Fan Valve.', 'Verdadero.');
  Q(B, F, 'En el esquema genérico, el aire sangrado se enfría en un precooler con aire de impacto exterior (RAM AIR).', 'Falso. El precooler usa aire de descarga del FAN, regulado por la FAV.');
  Q(B, V, 'Una válvula típica de regulación de presión está controlada eléctricamente y actuada neumáticamente.', 'Verdadero.');
  Q(B, F, 'Una válvula típica de regulación de presión está controlada neumáticamente y actuada eléctricamente.', 'Falso: está al revés. Se CONTROLA eléctricamente y se ACTÚA neumáticamente.');
  Q(B, V, 'Las funciones de una válvula típica de regulación de presión son activar/desactivar el sangrado, regular la presión con una mariposa y proteger frente a alta temperatura y flujo inverso.', 'Son las tres funciones de la teoría.');
  Q(B, F, 'Una válvula típica de regulación de presión protege el sistema frente a sobrepresión y baja temperatura.', 'Falso. Protege frente a ALTA temperatura y FLUJO INVERSO.');
  Q(B, V, 'Las señales discretas y de presión que llegan al controlador de presión de sangrado se gestionan mediante su BIT (Built-In Test) para determinar la posición correcta de la mariposa.', 'Verdadero.');

  // ───── HPV ─────
  const H = 'HPV';
  Q(H, V, 'La HPV, cuando está abierta, regula la presión aguas abajo a 36 psi.', 'Verdadero: 36 ± 4 psi (2,48 bar ≈ 35,96 psig).');
  Q(H, F, 'La HPV, cuando está abierta, regula la presión aguas abajo a 44 psi.', 'Falso: 44 psi es la PRV. La HPV regula 36 psi.');
  Q(H, F, 'La HPV, cuando está abierta, regula la presión aguas arriba a 36 psi.', 'Falso por "aguas arriba". Regula la presión DETRÁS de ella (aguas abajo).');
  Q(H, V, 'La HPV regula 36 ± 4 psi.', 'Verdadero. La tolerancia de la HPV es ±4 psi (la misma cifra que la PRV, ±4 sobre 44).');
  Q(H, F, 'La HPV regula 36 ± 15 psi.', 'Falso. ±15 es la tolerancia de temperatura del TCT (200 ± 15 °C). La HPV regula 36 ± 4 psi.');
  Q(H, V, 'La HPV está cargada por muelle a cerrar.', 'Verdadero.');
  Q(H, F, 'La HPV está cargada por muelle a abrir.', 'Falso: muelle a CERRAR.');
  Q(H, V, 'La HPV es operada por un actuador neumático.', 'Verdadero.');
  Q(H, F, 'La HPV es operada por un actuador eléctrico controlado por el BMC.', 'Falso. La HPV es una válvula de actuador neumático; no tiene actuador eléctrico propio.');
  Q(H, V, 'Su sistema regulador interno va cerrando la mariposa de la HPV para evitar que se superen los 36 psi.', 'Así regula la presión.');
  Q(H, V, 'Cuando la 5ª etapa supera 36 psi, el regulador de la HPV lo detecta y cierra totalmente la mariposa.', 'Verdadero. A partir de ahí el sangrado se hace por la IP check valve.');
  Q(H, F, 'Cuando la 5ª etapa supera 36 psi, el regulador de la HPV lo detecta y abre totalmente la mariposa.', 'Falso: la CIERRA totalmente.');
  Q(H, F, 'Cuando la 9ª etapa supera 36 psi, la HPV cierra totalmente.', 'Falso. Lo que provoca el cierre total es que la 5ª etapa (IP) supere 36 psi. La 9ª etapa casi siempre supera 36 psi; precisamente por eso la HPV tiene que regular.');
  Q(H, V, 'En el esquema de la HPV, con la presión HP ≤ 2,48 bar relativos (35,96 psig) la HPV regula abierta.', 'Verdadero. 2,48 bar ≈ 36 psi.');
  Q(H, V, 'Cuando la presión IP es mayor de 2,48 bar relativos (35,96 psig), la HPV se cierra y el sangrado pasa por la IP check valve.', 'Verdadero.');
  Q(H, F, 'Cuando la presión IP es mayor de 3,03 bar relativos, la HPV se cierra.', 'Falso. El umbral de la HPV es 2,48 bar (≈36 psi). 3,03 bar (≈44 psi) es la presión regulada de la PRV.');
  Q(H, V, 'La cámara de apertura de la HPV se alimenta desde la cámara de apertura del actuador de la PRV.', 'Verdadero. Por eso, si la PRV cierra, la HPV también cierra.');
  Q(H, V, 'Si la PRV se cierra, la HPV también se cierra.', 'Verdadero: la HPV depende de la presión de apertura de la PRV.');
  Q(H, F, 'Si la PRV se cierra, la HPV permanece abierta porque está situada aguas arriba de la PRV.', 'Falso. Aunque esté aguas arriba, la HPV se abre con la presión de la cámara de apertura de la PRV.');
  Q(H, F, 'La HPV se cierra cuando la PRV se abre.', 'Falso. Con la PRV abierta la HPV puede estar abierta (a ralentí). Cierra cuando la PRV CIERRA.');
  Q(H, V, 'Al poner ENG BLEED en OFF, se cierran tanto la PRV como la HPV de ese motor.', 'Verdadero. OFF energiza el solenoide del TLT, que cierra la PRV, y con ella cierra la HPV.');
  Q(H, F, 'Al poner ENG BLEED en OFF se cierra la PRV, pero la HPV sigue regulando 36 psi aguas abajo.', 'Falso. La HPV se queda sin presión de apertura y cierra.');
  Q(H, V, 'Al seleccionar APU BLEED en ON (con la válvula de APU abierta), las HPV de motor quedan cerradas.', 'Verdadero. La señal de APU BLEED abierta cierra las PRV de motor y, con ellas, las HPV.');
  Q(H, V, 'La HPV puede estar abierta a la vez que la PRV.', 'Verdadero: es la situación normal a ralentí.');
  Q(H, F, 'La HPV y la PRV nunca pueden estar abiertas simultáneamente.', 'Falso. A ralentí ambas están abiertas: la HPV regula 36 psi y la PRV deja pasar ese aire.');
  Q(H, V, 'A régimen de crucero la HPV está normalmente cerrada.', 'Verdadero. La 5ª etapa da más de 36 psi y la HPV cierra.');
  Q(H, F, 'A régimen de crucero la HPV está normalmente abierta, regulando 36 psi.', 'Falso. A regímenes altos la 5ª etapa supera 36 psi y la HPV está cerrada.');
  Q(H, V, 'La HPV cierra por flujo inverso de forma indirecta, a través del cierre de la PRV.', 'Verdadero. El TLT cierra la PRV y la HPV la sigue.');
  Q(H, F, 'La HPV tiene un sensor de temperatura propio que la cierra a 257 °C.', 'Falso. 257 °C es la sobretemperatura detectada por el sensor tras el precooler; el BMC cierra entonces la PRV (y, con ella, la HPV).');

  // ───── IP check valve ─────
  const I = 'IP check valve';
  Q(I, V, 'La IP check valve (IPCV) es una válvula antirretorno que impide el flujo inverso del conducto HP al conducto IP.', 'Verdadero. Cuando la HPV está abierta, la IPCV evita que el aire de la 9ª etapa vuelva hacia la 5ª.');
  Q(I, F, 'La IP check valve impide el flujo inverso del conducto IP hacia el conducto HP.', 'Falso: protege la etapa IP del aire de HP, no al revés.');
  Q(I, V, 'La IP check valve está situada en el sangrado de la 5ª etapa.', 'Verdadero.');
  Q(I, F, 'La IP check valve está situada en el sangrado de la 9ª etapa.', 'Falso: en la 9ª etapa está la HPV.');
  Q(I, V, 'Cuando la HPV está abierta y regula 36 psi, la IP check valve está cerrada si la 5ª etapa da menos presión.', 'Verdadero: la IPCV solo abre si la presión de la 5ª etapa supera la del conducto común.');
  Q(I, V, 'La IP check valve no tiene control eléctrico: abre y cierra solo por diferencia de presión.', 'Verdadero: es una antirretorno pasiva.');
  Q(I, F, 'La IP check valve la abre el BMC cuando el motor sale del ralentí.', 'Falso. Es pasiva; el BMC no la controla.');
  Q(I, V, 'Al subir el régimen del motor, la IP check valve abre y la HPV cierra.', 'Verdadero: es la transición normal del sangrado HP al IP.');
  Q(I, F, 'Al subir el régimen del motor, la IP check valve cierra y la HPV abre.', 'Falso: es al revés.');
})();

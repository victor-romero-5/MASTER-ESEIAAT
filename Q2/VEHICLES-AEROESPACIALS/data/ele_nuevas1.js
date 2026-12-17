// ATA 24 POTENCIA ELÉCTRICA — preguntas nuevas estilo examen (parte 1)
// Generalidades, AC principal (IDG, CSD, GCU, GLC), refrigeración IDG, AC auxiliar (APU)
window.BANK = window.BANK || [];
(function () {
  const V = true, F = false;
  function Q(s, a, q, e) { window.BANK.push({ t: 'ele', s: s, a: a, q: q, e: e, o: '' }); }

  // ───── Generalidades ─────
  const G = 'Generalidades';
  Q(G, V, 'El sistema de potencia eléctrica tiene por misión abastecer al avión de corriente alterna y continua para el funcionamiento del resto de sistemas.', 'Es la definición de la introducción.');
  Q(G, V, 'El sistema de AC se divide en AC principal, AC auxiliar, AC de emergencia y AC exterior.', 'Verdadero: son los cuatro grupos de alterna.');
  Q(G, V, 'El sistema de DC se divide en DC principal, DC de baterías y DC de emergencia.', 'Verdadero: son los tres grupos de continua.');
  Q(G, F, 'El sistema de DC se divide en DC principal, DC auxiliar, DC de emergencia y DC exterior.', 'Falso. Esa división (principal, auxiliar, emergencia, exterior) es la de la AC. La DC se divide en principal, baterías y emergencia.');
  Q(G, F, 'El sistema de AC se divide en AC principal, AC de baterías y AC de emergencia.', 'Falso: "baterías" es un grupo de la DC. La AC se divide en principal, auxiliar, emergencia y exterior.');
  Q(G, V, 'En condiciones normales de vuelo, el suministro lo proporcionan dos generadores integrados (IDG), arrastrados cada uno por su motor.', 'Verdadero.');
  Q(G, F, 'En condiciones normales de vuelo, el suministro lo proporcionan el generador del APU y una IDG.', 'Falso: en vuelo normal alimentan las dos IDG. El APU solo sustituye a una IDG que haya fallado.');
  Q(G, V, 'En caso de fallo de una IDG, un generador auxiliar conducido por el APU la sustituye.', 'Verdadero.');
  Q(G, V, 'En un fallo mayor, un generador de emergencia arrastrado por un motor hidráulico de velocidad constante alimenta la red esencial para gobernar el avión.', 'Verdadero: es el CSM/G.');
  Q(G, F, 'En un fallo mayor, un generador de emergencia arrastrado directamente por las palas de la RAT alimenta la red esencial.', 'Falso. La RAT presuriza el sistema azul, y es un MOTOR HIDRÁULICO de velocidad constante el que arrastra el generador de emergencia (CSM/G).');
  Q(G, F, 'En un fallo mayor, el generador de emergencia alimenta toda la red del avión, incluidas las AC BUS 1 y 2.', 'Falso: solo alimenta la red ESENCIAL, la necesaria para gobernar el avión.');
  Q(G, V, 'En tierra, una unidad de potencia de tierra (GPU) puede alimentar los sistemas a través del panel EXT PWR.', 'Verdadero.');
  Q(G, V, 'En tierra, el generador del APU puede funcionar como fuente de potencia independiente.', 'Verdadero.');
  Q(G, V, 'Dos transformadores-rectificadores (TR) alimentan la red de corriente continua.', 'Verdadero: TR 1 y TR 2. Hay además un tercero, el TR ESS, de emergencia.');
  Q(G, F, 'Tres transformadores-rectificadores (TR 1, TR 2 y TR 3) alimentan la red de continua principal.', 'Falso: la continua principal la dan dos TR. El tercero es el TR ESS, de emergencia.');
  Q(G, V, 'El sistema se completa con dos baterías, cada una con su limitador de carga, y un TR de emergencia denominado TR ESS.', 'Verdadero.');
  Q(G, F, 'El sistema dispone de una única batería con su limitador de carga y un TR de emergencia.', 'Falso: hay DOS baterías, cada una con su BCL.');
  Q(G, V, 'La corriente alterna del avión es de 115 V y 400 Hz.', 'Verdadero: es la tensión y la frecuencia con las que trabajan los TR y el inversor estático.');
  Q(G, F, 'La corriente alterna del avión es de 230 V y 50 Hz.', 'Falso: 115 V y 400 Hz.');
  Q(G, F, 'La corriente alterna del avión es de 115 V y 60 Hz.', 'Falso: la frecuencia es de 400 Hz.');

  // ───── AC principal ─────
  const P = 'AC principal (IDG)';
  Q(P, V, 'La corriente alterna principal la suministran las dos IDG, y cada IDG alimenta su propia red de distribución.', 'Verdadero.');
  Q(P, V, 'Las dos IDG no operan en paralelo, por lo que hay dos redes eléctricas principales.', 'Verdadero. Es una frase que la teoría remarca en mayúsculas: NO OPERAN EN PARALELO.');
  Q(P, F, 'Las dos IDG operan en paralelo sobre una red eléctrica principal común.', 'Falso: no operan en paralelo; hay dos redes separadas.');
  Q(P, V, 'La red eléctrica 1 consiste en AC BUS 1, AC ESSENTIAL BUS y AC SHED ESS BUS.', 'Verdadero.');
  Q(P, F, 'La red eléctrica 2 consiste en AC BUS 2, AC ESSENTIAL BUS y AC SHED ESS BUS.', 'Falso: las barras esenciales (AC ESS y AC SHED ESS) están en la red 1. La red 2 es solo la AC BUS 2.');
  Q(P, V, 'La red eléctrica 2 consiste únicamente en la AC BUS 2.', 'Verdadero.');
  Q(P, V, 'En condiciones normales, la AC ESS BUS se alimenta desde la AC BUS 1.', 'Verdadero: la AC ESS y la AC SHED ESS son parte de la red 1.');
  Q(P, F, 'En condiciones normales, la AC ESS BUS se alimenta desde la AC BUS 2.', 'Falso: se alimenta desde la AC BUS 1 (red 1).');
  Q(P, V, 'Las IDG van conectadas a sus barras a través de sus contactores de línea (GLC).', 'Verdadero: GLC = Generator Line Contactor.');
  Q(P, V, 'Cada IDG está controlada por su respectiva GCU (Generator Control Unit).', 'Verdadero.');
  Q(P, F, 'Las dos IDG están controladas por una única GCU común.', 'Falso: cada IDG tiene su propia GCU.');
  Q(P, V, 'Si falla un generador de motor, automáticamente lo sustituye el generador del APU, o su red se alimenta desde el otro generador.', 'Verdadero.');
  Q(P, V, 'Para que un generador alimente la red del otro, debe dejar de alimentar parte de la carga de galleys.', 'Verdadero: hay que deslastrar carga (galleys) para no sobrecargarlo.');
  Q(P, F, 'Para que un generador alimente la red del otro, debe dejar de alimentar las barras esenciales.', 'Falso: lo que se deslastra es parte de la carga de GALLEYS, no las barras esenciales.');
  Q(P, V, 'Las GCU van en el compartimento eléctrico-electrónico, en el bastidor situado tras la cúpula del radar.', 'Verdadero.');
  Q(P, F, 'Las GCU van montadas sobre la propia IDG, en la góndola del motor.', 'Falso: están en el compartimento eléctrico-electrónico, tras la cúpula del radar.');
  Q(P, V, 'Las GCU son intercambiables entre sí.', 'Verdadero.');
  Q(P, F, 'Las GCU no son intercambiables, porque cada una está calibrada para su IDG.', 'Falso: la teoría dice que SON intercambiables.');
  Q(P, V, 'La IDG es el conjunto formado por el generador y la unidad de velocidad constante (CSD).', 'Verdadero: IDG = Integrated Drive Generator.');
  Q(P, F, 'La IDG es el conjunto formado por el generador y el transformador-rectificador.', 'Falso: es el generador más la CSD (Constant Speed Drive).');
  Q(P, V, 'La CSD es necesaria para conseguir la frecuencia constante de 400 Hz.', 'Verdadero.');
  Q(P, F, 'La CSD es necesaria para conseguir la tensión constante de 115 V.', 'Falso: la CSD asegura la FRECUENCIA constante (400 Hz) dando un giro constante al generador. La tensión la regula la GCU.');
  Q(P, V, 'El motor gira a revoluciones variables según el régimen, y la CSD transforma esas revoluciones variables (N2) en revoluciones constantes para el generador.', 'Verdadero.');
  Q(P, F, 'La CSD recibe el movimiento del fan (N1) del motor.', 'Falso: lo recibe de la caja de accesorios, movida por el N2.');
  Q(P, V, 'La CSD recibe el movimiento de la caja de accesorios, movida por el N2 del motor.', 'Verdadero.');
  Q(P, V, 'Los generadores principales giran a 12000 rpm.', 'Verdadero.');
  Q(P, F, 'Los generadores principales giran a 24000 rpm.', 'Falso: 24000 rpm es el generador del APU. Los principales giran a 12000 rpm.');
  Q(P, F, 'Los generadores principales giran a revoluciones variables, según el N2.', 'Falso: gracias a la CSD giran a velocidad CONSTANTE (12000 rpm).');
  Q(P, V, 'Si se produce un fallo mecánico en la IDG, la tripulación puede desconectarla de la caja de accesorios.', 'Verdadero: con el pulsador IDG bajo guarda.');
  Q(P, V, 'Una IDG desconectada solo se puede reconectar en tierra y con el motor parado.', 'Verdadero.');
  Q(P, F, 'Una IDG desconectada se puede reconectar en vuelo desde el panel ELEC, una vez resuelto el fallo.', 'Falso: solo en tierra y con el motor parado.');
  Q(P, F, 'Una IDG desconectada se puede reconectar en tierra con el motor al ralentí.', 'Falso: hace falta el motor PARADO.');
  Q(P, V, 'La desconexión de la IDG es mecánica: separa la IDG de la caja de accesorios.', 'Verdadero.');
  Q(P, F, 'La desconexión de la IDG es eléctrica: abre el GLC de ese generador.', 'Falso. Abrir el GLC lo hace el pulsador GEN/GCU. El pulsador IDG desconecta MECÁNICAMENTE la IDG de la caja de accesorios.');
  Q(P, V, 'El pulsador IDG del panel ELEC está bajo guarda.', 'Verdadero: es una acción irreversible en vuelo.');

  // ───── Refrigeración IDG ─────
  const R = 'Refrigeración IDG';
  Q(R, V, 'Las IDG están refrigeradas por aceite.', 'Verdadero.');
  Q(R, V, 'Para refrigerar la IDG hay un radiador de tipo aceite-combustible situado próximo a la IDG.', 'Verdadero.');
  Q(R, F, 'Para refrigerar la IDG hay un radiador de tipo aceite-aire situado en el pilón.', 'Falso: es un radiador ACEITE-COMBUSTIBLE situado próximo a la IDG.');
  Q(R, V, 'El sistema de refrigeración de la IDG es autocontenido en la IDG, salvo el radiador.', 'Verdadero.');
  Q(R, F, 'El sistema de refrigeración de la IDG comparte el aceite con el sistema de lubricación del motor.', 'Falso: es autocontenido en la IDG (salvo el radiador). Quien comparte aceite es el generador del APU, con el cárter de accesorios del APU.');
  Q(R, V, 'El sistema de refrigeración de la IDG utiliza unos 5 litros de aceite.', 'Verdadero.');
  Q(R, F, 'El sistema de refrigeración de la IDG utiliza unos 15 litros de aceite.', 'Falso: unos 5 litros.');
  Q(R, V, 'Una bomba de recuperación hace pasar el aceite caliente por un filtro y lo impulsa al radiador.', 'Verdadero.');
  Q(R, F, 'Una bomba de carga hace pasar el aceite caliente por un filtro y lo impulsa al radiador.', 'Falso: hacia el radiador lo impulsa la bomba de RECUPERACIÓN (scavenge). La bomba de carga está después del deaireador.');
  Q(R, V, 'Tras el radiador, el aceite vuelve a la IDG, pasa por el deaireador y llega a una bomba de carga que lo presuriza contra una válvula de alivio.', 'Verdadero: es el recorrido completo del aceite.');
  Q(R, F, 'Tras el radiador, el aceite pasa directamente a la bomba de recuperación sin pasar por el deaireador.', 'Falso: después del radiador va al deaireador y a la bomba de carga.');
  Q(R, V, 'El nivel de aceite de la IDG se verifica a través de un visor.', 'Verdadero (sight glass).');
  Q(R, F, 'El nivel de aceite de la IDG se verifica con una varilla calibrada.', 'Falso: con un visor.');
  Q(R, V, 'La presión de repostado de aceite de la IDG está limitada a 40 psi.', 'Verdadero.');
  Q(R, F, 'La presión de repostado de aceite de la IDG está limitada a 50 psi.', 'Falso: 40 psi (50 psi es la presurización de los depósitos hidráulicos).');
  Q(R, V, 'En el esquema de la IDG hay dos bulbos de temperatura: OIL IN TEMP y OIL OUT TEMP.', 'Verdadero.');
  Q(R, V, 'En el esquema de la IDG aparece una válvula by-pass de los radiadores (coolers by-pass valve).', 'Verdadero.');
  Q(R, V, 'El combustible es el fluido frío del radiador aceite-combustible de la IDG.', 'Verdadero: el combustible enfría el aceite y luego sigue hacia el motor.');
  Q(R, F, 'El aceite de la IDG enfría al combustible antes de que llegue al motor; por eso la refrigeración se controla con un bulbo de temperatura de combustible.', 'Falso: lo que se controla es la temperatura del ACEITE, con los bulbos de entrada y salida de aceite.');

  // ───── AC auxiliar (APU) ─────
  const A = 'AC auxiliar (APU)';
  Q(A, V, 'La corriente alterna auxiliar la proporciona el generador del APU.', 'Verdadero.');
  Q(A, V, 'El generador del APU se usa en vuelo cuando falla uno o los dos generadores principales, y en tierra cuando no hay fuente exterior de alimentación.', 'Verdadero.');
  Q(A, F, 'El generador del APU se usa en tierra aunque haya fuente exterior conectada, porque tiene prioridad sobre el EXT PWR.', 'Falso: en tierra el EXT PWR tiene prioridad sobre el cierre del GLC del APU.');
  Q(A, V, 'El generador del APU está en el compartimento del APU, montado en su cárter de accesorios.', 'Verdadero.');
  Q(A, V, 'A diferencia de los principales, el generador del APU está arrastrado directamente por el APU.', 'Verdadero: no necesita CSD, porque el APU gira a velocidad constante.');
  Q(A, F, 'Al igual que los principales, el generador del APU incorpora una CSD.', 'Falso: lo arrastra directamente el APU, sin CSD.');
  Q(A, V, 'El APU hace girar a su generador a 24000 rpm.', 'Verdadero.');
  Q(A, F, 'El APU hace girar a su generador a 12000 rpm.', 'Falso: 12000 rpm son los principales; el del APU gira a 24000 rpm.');
  Q(A, V, 'El generador del APU se refrigera con aceite del cárter de accesorios del APU, ya que su circuito de refrigeración es común.', 'Verdadero.');
  Q(A, F, 'El generador del APU tiene un circuito de refrigeración autocontenido de unos 5 litros de aceite, como la IDG.', 'Falso: comparte el aceite del cárter de accesorios del APU.');
  Q(A, V, 'El generador del APU tiene un sensor de temperatura que informa a la ECB.', 'Verdadero.');
  Q(A, V, 'Si el sensor de temperatura del generador del APU detecta un valor elevado, la ECB para el APU y, en consecuencia, el generador.', 'Verdadero.');
  Q(A, F, 'Si el sensor de temperatura del generador del APU detecta un valor elevado, la GCU abre el GLC del APU pero el APU sigue en marcha.', 'Falso: informa a la ECB, que PARA el APU (y con él, el generador).');
  Q(A, F, 'El sensor de temperatura del generador del APU informa a la GPCU.', 'Falso: informa a la ECB (Electronic Control Box del APU). La GPCU es la de potencia exterior.');
  Q(A, V, 'Desde el generador del APU se pueden alimentar las dos redes, siempre que los GLC de los generadores principales estén abiertos.', 'Verdadero.');
  Q(A, V, 'Para que el generador del APU alimente las dos redes, los BTC (contactores bus tie) deben estar cerrados.', 'Verdadero.');
  Q(A, F, 'Para que el generador del APU alimente las dos redes, los BTC deben estar abiertos.', 'Falso: deben estar CERRADOS para unir el APU a ambas barras.');
  Q(A, F, 'El generador del APU puede alimentar las dos redes con los GLC de los principales cerrados, operando en paralelo con ellos.', 'Falso: los GLC principales deben estar ABIERTOS. Los generadores nunca operan en paralelo.');
  Q(A, V, 'Cuando el generador del APU alimenta las dos redes, el resto de la distribución no sufre ninguna alteración.', 'Verdadero.');
})();

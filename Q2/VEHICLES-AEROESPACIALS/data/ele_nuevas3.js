// ATA 24 POTENCIA ELÉCTRICA — preguntas nuevas estilo examen (parte 3)
// Baterías y BCL, DC emergencia (TR ESS), inversor estático, servicio en tierra,
// control e indicación, barras y escenarios
window.BANK = window.BANK || [];
(function () {
  const V = true, F = false;
  function Q(s, a, q, e) { window.BANK.push({ t: 'ele', s: s, a: a, q: q, e: e, o: '' }); }

  // ───── Baterías y BCL ─────
  const B = 'Baterías y BCL';
  Q(B, V, 'El avión tiene dos baterías, que van completamente cargadas durante el vuelo.', 'Verdadero.');
  Q(B, V, 'Los limitadores de carga (BCL) desconectan las baterías cuando están cargadas.', 'Verdadero.');
  Q(B, F, 'Los BCL mantienen las baterías permanentemente conectadas a la DC BAT BUS durante todo el vuelo.', 'Falso: las DESCONECTAN cuando están cargadas y las reconectan cuando hace falta.');
  Q(B, V, 'La reconexión de una batería es automática cuando está descargada y necesita recarga.', 'Verdadero.');
  Q(B, V, 'Las baterías también se reconectan automáticamente para alimentar la DC BAT BUS en tierra con velocidad inferior a 100 kt, en configuración de emergencia.', 'Verdadero.');
  Q(B, F, 'Las baterías se reconectan automáticamente para alimentar la DC BAT BUS en vuelo con velocidad superior a 100 kt, en configuración de emergencia.', 'Falso: el caso de la teoría es con el avión en TIERRA y velocidad INFERIOR a 100 kt.');
  Q(B, V, 'Cada batería tiene su propia barra caliente (HOT BUS 1 y HOT BUS 2), a la que está permanentemente conectada.', 'Verdadero.');
  Q(B, F, 'Las dos baterías comparten una única barra caliente (HOT BUS).', 'Falso: cada una tiene la suya (HOT BUS 1 y HOT BUS 2).');
  Q(B, F, 'Las HOT BUS se conectan y desconectan de las baterías a través del contactor de batería controlado por el BCL.', 'Falso: las HOT BUS están PERMANENTEMENTE conectadas a su batería. Lo que el BCL conecta y desconecta es la batería a la DC BAT BUS.');
  Q(B, V, 'Uno de los usos principales de las baterías es el arranque del APU, en vuelo y en tierra.', 'Verdadero.');
  Q(B, F, 'Las baterías solo permiten arrancar el APU en tierra.', 'Falso: también en vuelo.');
  Q(B, V, 'Las baterías energizan las barras esenciales AC/DC en configuración de emergencia, durante la extensión de la RAT.', 'Verdadero.');
  Q(B, V, 'Las baterías energizan las barras esenciales cuando el generador de emergencia no está disponible, es decir, cuando se extiende el tren en configuración de emergencia.', 'Verdadero.');
  Q(B, V, 'La función principal del BCL es controlar el contactor de batería.', 'Verdadero.');
  Q(B, F, 'La función principal del BCL es controlar el contactor del T/R ESS.', 'Falso: controla el contactor de BATERÍA. El T/R ESS controla su propio contactor.');
  Q(B, V, 'El BCL tiene tres funciones auxiliares: avisos FAULT de RAT y EMER GEN, inhibir el arranque del APU en emergencia y avisos FAULT BAT.', 'Verdadero.');
  Q(B, V, 'En configuración de emergencia, el BCL inhibe el arranque del APU durante la extensión de la RAT y cuando se extiende el tren.', 'Verdadero: así se protege la carga de las baterías.');
  Q(B, F, 'En configuración de emergencia, el BCL inhibe el arranque de los motores durante la extensión de la RAT.', 'Falso: lo que inhibe es el arranque del APU.');
  Q(B, V, 'El BCL transmite los parámetros y avisos de la batería a las pantallas ECAM.', 'Verdadero.');
  Q(B, V, 'El funcionamiento de los BCL se controla con los pulsadores BAT 1 y BAT 2 del panel ELEC.', 'Verdadero.');
  Q(B, V, 'Con los pulsadores BAT 1/2 pulsados (AUTO), los BCL controlan la conexión y desconexión de las baterías a la red DC.', 'Verdadero.');
  Q(B, V, 'Junto a los pulsadores BAT 1/2 hay una indicación del voltaje de cada batería.', 'Verdadero.');
  Q(B, F, 'Junto a los pulsadores BAT 1/2 hay una indicación de la corriente de carga de cada batería.', 'Falso: lo que se indica junto a ellos es el VOLTAJE.');
  Q(B, V, 'La batería 1 está conectada a la HOT BUS 1 (701PP) y la batería 2 a la HOT BUS 2 (702PP).', 'Verdadero.');

  // ───── DC emergencia ─────
  const S = 'DC emergencia (TR ESS)';
  Q(S, V, 'La continua de emergencia la genera el T/R ESS y se transmite a través de su contactor.', 'Verdadero.');
  Q(S, V, 'El T/R ESS controla su contactor con un circuito lógico interno y lo abre en caso de sobretemperatura (171 °C).', 'Verdadero.');
  Q(S, F, 'El T/R ESS abre su contactor en caso de sobretemperatura de 200 °C.', 'Falso: 171 °C, igual que los TR principales.');
  Q(S, V, 'El T/R ESS se alimenta con 115 V AC y 400 Hz desde el generador de emergencia (CSM/G) o, en ciertos fallos, desde la AC BUS 1 o 2.', 'Verdadero.');
  Q(S, F, 'El T/R ESS se alimenta exclusivamente desde el generador de emergencia.', 'Falso: también desde las barras normales AC BUS 1 o 2 en determinados fallos.');
  Q(S, F, 'El T/R ESS se alimenta desde la batería 1 a través del inversor estático.', 'Falso: el inversor estático da AC a la AC ESS / AC STAT INV, no alimenta el T/R ESS.');
  Q(S, V, 'Igual que los TR principales, el T/R ESS empieza a funcionar en cuanto se energiza.', 'Verdadero.');
  Q(S, V, 'El T/R ESS se energiza por la pérdida del T/R 1.', 'Verdadero.');
  Q(S, V, 'El T/R ESS se energiza por la pérdida del T/R 2.', 'Verdadero.');
  Q(S, V, 'El T/R ESS se energiza por la pérdida de ambos T/R.', 'Verdadero.');
  Q(S, V, 'El T/R ESS se energiza por la pérdida del contactor ESS DC TIE.', 'Verdadero.');
  Q(S, V, 'El T/R ESS se energiza siempre que esté disponible el generador de emergencia (CSM/G).', 'Verdadero.');
  Q(S, V, 'Hay cinco casos de energización del T/R ESS: pérdida del TR 1, del TR 2, de ambos, del contactor ESS DC TIE, y CSM/G disponible.', 'Verdadero.');
  Q(S, F, 'El T/R ESS solo se energiza cuando se pierden ambos T/R principales.', 'Falso: también con la pérdida de uno solo, la del ESS DC TIE o con el CSM/G disponible.');
  Q(S, F, 'El T/R ESS funciona permanentemente en vuelo normal, en paralelo con el T/R 1.', 'Falso: en vuelo normal la DC ESS se alimenta del T/R 1 a través de la DC BAT BUS; el T/R ESS solo se energiza en los casos de fallo.');
  Q(S, V, 'En emergencia con el CSM/G, el T/R ESS alimenta la DC ESS BUS y la DC ESS SHED BUS.', 'Verdadero según el esquema de DC emergencia.');

  // ───── Inversor estático ─────
  const I = 'Inversor estático';
  Q(I, V, 'El inversor estático transforma la DC de la batería 1 en corriente alterna monofásica de 115 V y 400 Hz.', 'Verdadero.');
  Q(I, F, 'El inversor estático transforma la DC de la batería 2 en corriente alterna monofásica de 115 V y 400 Hz.', 'Falso: de la batería 1.');
  Q(I, F, 'El inversor estático transforma la DC de la batería 1 en corriente alterna trifásica de 115 V y 400 Hz.', 'Falso: es MONOFÁSICA.');
  Q(I, F, 'El inversor estático transforma la AC de la AC BUS 1 en continua de 28 V.', 'Falso: eso lo hace un TR. El inversor hace lo contrario: de DC (batería 1) a AC.');
  Q(I, V, 'El inversor estático se usa en el arranque del APU, para alimentar la bomba de combustible.', 'Verdadero.');
  Q(I, V, 'El inversor estático se usa en el arranque de motor con baterías, para el sistema de encendido.', 'Verdadero.');
  Q(I, V, 'Durante la extensión de la RAT (unos 10 s), el inversor estático alimenta los CRT.', 'Verdadero.');
  Q(I, F, 'Durante la extensión de la RAT (unos 60 s), el inversor estático alimenta los CRT.', 'Falso: son unos 10 s.');
  Q(I, V, 'En tierra, con el avión energizado solo por batería, el inversor estático da la alimentación para los pulsadores e interruptores.', 'Verdadero ("alimentación pb interruptor").');
  Q(I, V, 'En configuración de emergencia con el tren extendido, el inversor estático energiza la barra 4XP (AC ESS BUS) en lugar del CSM/G.', 'Verdadero.');
  Q(I, F, 'En configuración de emergencia con el tren extendido, el inversor estático energiza la AC BUS 1 en lugar del CSM/G.', 'Falso: energiza la 4XP = AC ESS BUS.');
  Q(I, F, 'En configuración de emergencia con el tren extendido, el CSM/G sigue alimentando la AC ESS BUS y el inversor estático queda desconectado.', 'Falso: con el tren extendido es el inversor estático el que energiza la AC ESS BUS en lugar del CSM/G.');
  Q(I, V, 'La salida del inversor estático alimenta la barra AC STAT INV (901XP).', 'Verdadero según el esquema.');

  // ───── Servicio en tierra ─────
  const T = 'Servicio en tierra';
  Q(T, V, 'En tierra, con un GPU conectado, se puede energizar la red de servicio en tierra sin usar las barras principales AC BUS 1 o 2.', 'Verdadero.');
  Q(T, V, 'Se puede energizar la red de servicio en tierra gracias a una derivación aguas arriba del contactor de potencia externa.', 'Verdadero.');
  Q(T, F, 'La red de servicio en tierra se alimenta desde una derivación aguas abajo de la AC BUS 2.', 'Falso: la derivación está AGUAS ARRIBA del contactor de potencia externa, sin pasar por las AC BUS.');
  Q(T, V, 'Si solo se necesita el servicio en tierra, se pueden energizar únicamente las barras AC GRND FLT / DC GRND FLT con el interruptor GRND SERVICE.', 'Verdadero.');
  Q(T, V, 'El interruptor GRND SERVICE está en la zona de entrada delantera (cabina de pasaje), en el techo.', 'Verdadero.');
  Q(T, F, 'El interruptor GRND SERVICE está en el panel ELEC de sobrecabeza de la cabina de pilotos.', 'Falso: está en el área de entrada DELANTERA, en el techo de la cabina de pasaje.');
  Q(T, V, 'Una de las aplicaciones más importantes del servicio en tierra es el repostado de combustible.', 'Verdadero.');
  Q(T, V, 'En cuanto se abre la compuerta de repostado, las barras de repostado se energizan con 28 V DC desde la barra de servicio en tierra.', 'Verdadero: es el primero de los dos caminos.');
  Q(T, V, 'Si no hay ninguna energía a bordo, las barras de repostado se energizan desde la HOT BUS (701PP), directamente desde la batería 1.', 'Verdadero: es el segundo camino.');
  Q(T, F, 'Si no hay ninguna energía a bordo, las barras de repostado se energizan desde la HOT BUS 2 (702PP), directamente desde la batería 2.', 'Falso: desde la HOT BUS 1 (701PP), batería 1.');
  Q(T, F, 'El repostado de combustible solo es posible con el GPU conectado o el APU en marcha.', 'Falso: también desde la batería 1 (HOT BUS 701PP) si no hay energía a bordo.');
  Q(T, V, 'En el esquema de servicio en tierra, el EXT PWR alimenta las barras AC GRD/FLT y, a través del TR 2, la DC GRD/FLT.', 'Verdadero según el esquema coloreado de servicio en tierra.');

  // ───── Control e indicación ─────
  const C = 'Control e indicación';
  Q(C, V, 'Cada generador se controla con un pulsador GEN del panel ELEC de sobrecabeza, a través de su GCU.', 'Verdadero.');
  Q(C, V, 'Los pulsadores IDG bajo guarda permiten desconectar mecánicamente la IDG de la caja de accesorios en caso de fallo mecánico.', 'Verdadero.');
  Q(C, V, 'El interruptor BUS TIE permite la alimentación cruzada, o desde cualquiera de las otras dos fuentes, a las barras principales de forma automática en caso de fallo.', 'Verdadero.');
  Q(C, F, 'El interruptor BUS TIE solo permite la alimentación cruzada de forma manual.', 'Falso: en AUTO la hace de forma automática en caso de fallo.');
  Q(C, V, 'El pulsador GALLEY permite la alimentación a los galleys.', 'Verdadero.');
  Q(C, V, 'El despliegue manual de la RAT se hace con el interruptor bajo guarda MAN ON del panel de emergencia.', 'Verdadero.');
  Q(C, V, 'Hay dos EGIU en el avión: una gestiona la información del GEN 1 y la GPCU, y la otra la del GEN 2 y el APU GEN.', 'Verdadero.');
  Q(C, F, 'Hay dos EGIU: una gestiona la información del GEN 1 y el APU GEN, y la otra la del GEN 2 y la GPCU.', 'Falso: está cruzado. EGIU 1: GEN 1 + GPCU. EGIU 2: GEN 2 + APU GEN.');
  Q(C, V, 'La información de las EGIU se envía al ECAM a través de los SDAC 1 y 2.', 'Verdadero.');
  Q(C, F, 'La información de las EGIU se envía al ECAM a través de las GCU.', 'Falso: a través de los SDAC 1 y 2.');
  Q(C, V, 'En la página ELEC del ECAM se ven, entre otros, las baterías, los TR, el EMER GEN y los generadores con su carga, voltaje y frecuencia.', 'Verdadero según la figura del DU ECAM lower.');
  Q(C, V, 'Desde la MCDU (SYSTEM REPORT/TEST → ELEC) se puede acceder a GPCU, GCU EMER, BAT CH LIM 1/2 y TR 1/2/3.', 'Verdadero según la figura de la MCDU.');

  // ───── Barras ─────
  const N = 'Barras y nomenclatura';
  Q(N, V, 'La AC BUS 1 es la 1XP y la AC BUS 2 es la 2XP.', 'Verdadero.');
  Q(N, V, 'La AC ESS BUS es la 4XP y la AC SHED ESS es la 8XP.', 'Verdadero.');
  Q(N, F, 'La AC ESS BUS es la 8XP y la AC SHED ESS es la 4XP.', 'Falso: está cruzado. AC ESS = 4XP, AC SHED ESS = 8XP.');
  Q(N, V, 'Las barras de continua se identifican con "PP": DC BUS 1 = 1PP, DC BUS 2 = 2PP, DC BAT BUS = 3PP.', 'Verdadero.');
  Q(N, V, 'La DC ESS BUS es la 4PP y la DC ESS SHED es la 8PP.', 'Verdadero.');
  Q(N, V, 'Las HOT BUS 1 y 2 son la 701PP y la 702PP.', 'Verdadero.');
  Q(N, V, 'La barra AC STAT INV es la 901XP.', 'Verdadero.');
  Q(N, V, 'XP identifica barras de alterna y PP barras de continua.', 'Verdadero.');
  Q(N, F, 'PP identifica barras de alterna y XP barras de continua.', 'Falso: XP = alterna (AC) y PP = continua (DC).');
  Q(N, V, 'Las barras "SHED" son las que se deslastran (se desconectan) en ciertas configuraciones de emergencia para reducir carga.', 'Verdadero.');

  // ───── Escenarios ─────
  const E = 'Escenarios';
  Q(E, V, 'Vuelo normal: GEN 1 alimenta AC BUS 1, AC ESS y AC SHED ESS; GEN 2 alimenta AC BUS 2.', 'Verdadero.');
  Q(E, V, 'Vuelo normal: el TR 1 alimenta DC BUS 1, DC BAT BUS, DC ESS y DC ESS SHED; el TR 2, la DC BUS 2.', 'Verdadero.');
  Q(E, V, 'Fallo del GEN 1 en vuelo con el APU disponible: el generador del APU sustituye automáticamente al GEN 1.', 'Verdadero.');
  Q(E, V, 'Fallo del GEN 1 en vuelo sin APU: la red 1 se alimenta desde el GEN 2 a través de los bus tie, deslastrando parte de los galleys.', 'Verdadero.');
  Q(E, F, 'Fallo del GEN 1 en vuelo sin APU: la RAT se despliega automáticamente.', 'Falso: la RAT solo se despliega automáticamente si se pierden AMBAS AC BUS. Con el GEN 2 vivo, este alimenta las dos redes.');
  Q(E, V, 'Fallo de ambos generadores principales en vuelo a más de 100 kt y sin APU: la RAT se extiende automáticamente.', 'Verdadero.');
  Q(E, V, 'Fallo del TR 2 en vuelo: la DC BUS 2 se alimenta desde la DC BAT BUS a través del DC TIE, y se energiza el T/R ESS.', 'Verdadero: la pérdida del TR 2 es uno de los casos de energización del T/R ESS.');
  Q(E, V, 'Mientras la RAT se extiende tras un fallo eléctrico total, las barras esenciales se alimentan de las baterías y el inversor estático.', 'Verdadero.');
  Q(E, V, 'Una vez extendida la RAT, el CSM/G alimenta la AC ESS y, a través del T/R ESS, la DC ESS.', 'Verdadero.');
  Q(E, V, 'Al extender el tren en configuración de emergencia, el CSM/G deja de estar disponible y las barras esenciales pasan a las baterías.', 'Verdadero.');
  Q(E, F, 'Al extender el tren en configuración de emergencia, se puede arrancar el APU con las baterías para recuperar AC.', 'Falso: el BCL inhibe el arranque del APU cuando se extiende el tren en emergencia.');
  Q(E, V, 'En tierra, con el GPU conectado (AVAIL) y el APU en marcha, alimenta el GPU, porque el EXT PWR tiene prioridad sobre el GLC del APU.', 'Verdadero.');
  Q(E, V, 'En tierra, con el APU como única fuente, su generador alimenta ambas redes con los GLC principales abiertos y los BTC cerrados.', 'Verdadero.');
  Q(E, V, 'Fallo mecánico de la IDG 2 en crucero: la tripulación la desconecta y el avión aterriza con esa IDG desconectada; se reconecta en tierra con el motor parado.', 'Verdadero.');
  Q(E, F, 'Fallo mecánico de la IDG 2 en crucero: se desconecta y se reconecta en el descenso, para tener los dos generadores en la aproximación.', 'Falso: solo se puede reconectar en tierra y con el motor parado.');
  Q(E, V, 'Sobretemperatura del generador del APU en tierra: la ECB para el APU y se pierde el generador del APU.', 'Verdadero.');
  Q(E, V, 'Repostado con el avión totalmente apagado: al abrir la compuerta, la batería 1 alimenta las barras de repostado a través de la HOT BUS 701PP.', 'Verdadero.');
})();

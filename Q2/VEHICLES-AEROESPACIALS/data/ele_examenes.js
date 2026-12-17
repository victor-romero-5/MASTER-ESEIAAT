// ATA 24 POTENCIA ELÉCTRICA — preguntas de exámenes anteriores convertidas a V/F.
// Revisadas con la teoría del curso (presentación "Potencia Eléctrica").
window.BANK = window.BANK || [];
(function () {
  const V = true, F = false;
  function Q(s, a, q, e, o) { window.BANK.push({ t: 'ele', s: s, a: a, q: q, e: e, o: o }); }

  let o = 'Final jun-2021 / ene-2022';
  Q('RAT y emergencia', V, 'La RAT se despliega automáticamente (lógica eléctrica) si se pierden ambas barras AC principales y la velocidad es superior a 100 kt.', 'Verdadero. En el esquema lógico: (ADIRS1 > 100 kt O ADIRS2 > 100 kt) Y AC BUS 1 OFF Y AC BUS 2 OFF → se energizan los solenoides de extensión de la RAT.', o);
  Q('RAT y emergencia', V, 'La RAT se puede desplegar manualmente desde el panel EMER ELEC PWR (lógica eléctrica manual).', 'Verdadero: con el interruptor bajo guarda MAN ON del panel de emergencia eléctrica.', o);
  Q('RAT y emergencia', V, 'La RAT se puede desplegar manualmente con el pulsador RAT MAN ON del panel de hidráulico (lógica hidráulica manual).', 'Verdadero. Son tres lógicas: eléctrica automática, eléctrica manual (EMER ELEC PWR MAN ON) e hidráulica manual (RAT MAN ON).', o);

  o = 'Final ene-2021 · P4';
  Q('Baterías y BCL', F, 'La función principal de los BCL es desplegar la RAT en una situación de emergencia.', 'Falso. La función principal del BCL es controlar el contactor de batería. Sus tres funciones auxiliares son: avisos FAULT de RAT & EMER GEN, inhibir el arranque del APU (durante la extensión de la RAT y del tren en emergencia) y avisos FAULT BAT.', o + 'a');
  Q('Baterías y BCL', V, 'Los BCL permiten alimentar las barras esenciales de continua y el inversor estático cuando se produce una situación de emergencia.', 'Verdadero. Al controlar el contactor de batería, el BCL conecta las baterías a la red DC. En emergencia, las baterías energizan las barras esenciales AC/DC (la AC ESS, a través del inversor estático).', o + 'b');
  Q('Baterías y BCL', V, 'Los BCL controlan los avisos FAULT de RAT & EMER GEN y los avisos FAULT de las baterías.', 'Verdadero: son dos de sus tres funciones auxiliares, según la teoría.', o + 'c');
  Q('Baterías y BCL', F, 'Los BCL permiten el arranque del APU durante la extensión de la RAT y cuando se extiende el tren en emergencia eléctrica.', 'Falso: en esas situaciones el BCL INHIBE el arranque del APU.', o + 'd');

  o = 'Final jun-2021 · P4';
  Q('Distribución', F, 'La red de distribución 1 de AC está constituida por la AC BUS 1, el TR 1 y la DC BUS 1.', 'Falso. La red AC 1 la forman AC BUS 1, AC ESS BUS y AC SHED ESS BUS. El TR 1 y la DC BUS 1 son de continua.', o + 'a');
  Q('Distribución', F, 'La red de distribución 1 de AC está constituida por la AC BUS 1, la DC BUS y la DC BAT BUS.', 'Falso: mezcla barras de continua.', o + 'b');
  Q('Distribución', V, 'La red de distribución 1 de AC está constituida por la AC BUS 1, la AC ESS BUS y la AC SHED ESS BUS.', 'Verdadero (respuesta correcta). La red 2 es solo la AC BUS 2.', o + 'c');
  Q('Distribución', F, 'Si falla el GEN 1, la red de distribución 1 de AC pasa a ser la AC BUS 2, la AC ESS BUS y la AC SHED ESS BUS.', 'Falso. Si falla un generador, lo sustituye automáticamente el del APU, o su red se alimenta desde el otro generador (que deja de alimentar parte de los galleys). La red 1 sigue siendo la misma; lo que cambia es la fuente.', o + 'd');

  o = 'Final jun-2021 · P5 (desarrollo)';
  Q('RAT y emergencia', V, 'En un fallo eléctrico total a FL220 (sin generadores ni APU), la RAT se despliega automáticamente, presuriza el azul y mueve el motor hidráulico del generador de emergencia (CSM/G).', 'Verdadero. La tripulación comprueba la extensión (o la hace manualmente con MAN ON) y aplica el procedimiento de emergencia.', o);
  Q('RAT y emergencia', V, 'Durante la extensión de la RAT, las baterías alimentan las barras esenciales y el inversor estático alimenta las pantallas (CRT) durante unos 10 s.', 'Verdadero. El inversor estático se usa durante la extensión de la RAT (10 s) para alimentar los CRT.', o);
  Q('RAT y emergencia', V, 'En aproximación final en configuración de emergencia, al extender el tren el CSM/G deja de estar disponible y las baterías (con el inversor estático para la AC ESS BUS) alimentan las barras esenciales.', 'Verdadero. Con el tren extendido en emergencia, el inversor estático energiza la 4XP (AC ESS BUS) en lugar del CSM/G.', o);
  Q('RAT y emergencia', F, 'En aproximación final con fallo eléctrico total, conviene arrancar el APU con las baterías para conectar su generador.', 'Falso: el BCL inhibe el arranque del APU durante la extensión de la RAT y cuando se extiende el tren en configuración de emergencia.', o);

  o = 'Final ene-2022 · P3';
  Q('AC principal (IDG)', F, 'La corriente alterna principal la generan las IDG de motor, el generador del APU y el CSM/G.', 'Falso. La AC principal la dan solo las dos IDG. El APU da la AC auxiliar y el CSM/G la de emergencia.', o + 'i');
  Q('AC principal (IDG)', F, 'La corriente alterna principal se entrega en paralelo por las dos IDG de motor.', 'Falso: las IDG NO OPERAN EN PARALELO. Cada una alimenta su red, así que hay dos redes principales.', o + 'ii');
  Q('AC principal (IDG)', V, 'La corriente alterna principal solo se genera con los motores en marcha.', 'Verdadero: cada IDG la arrastra su motor a través de la caja de accesorios.', o + 'iii');
  Q('AC principal (IDG)', F, 'Los GLC asociados a las IDG se controlan mediante un circuito lógico interno de cada IDG.', 'Falso: cada generador y su GLC los controla su GCU (Generator Control Unit), un computador externo a la IDG. Los que sí tienen lógica interna para abrir su contactor son los TR.', o + 'iv');

  o = 'Final ene-2022 · P4';
  Q('Refrigeración IDG', F, 'El sistema de refrigeración de aceite de la IDG se activa cuando la temperatura del bulbo de entrada de combustible a la IDG supera un valor determinado.', 'Falso: no hay ningún bulbo de combustible. El combustible solo es el fluido frío del radiador aceite/combustible; los bulbos (de entrada y de salida) miden la temperatura del ACEITE.', o + 'i');
  Q('Refrigeración IDG', F, 'La entrada de aceite caliente al radiador se produce cuando el bulbo de temperatura de entrada a la IDG da la orden de cerrar la válvula by-pass del radiador.', 'Falso. En el esquema, los bulbos OIL IN TEMP y OIL OUT TEMP son sensores de indicación; la válvula by-pass del radiador (coolers by-pass valve) es otro componente del circuito. Además, el aceite caliente es el que SALE de la IDG.', o + 'ii');
  Q('Refrigeración IDG', F, 'Al arrancar el motor, la válvula by-pass del radiador de la IDG permanece cerrada hasta que el aceite alcanza la temperatura que necesita refrigeración.', 'Falso: con el aceite frío, el by-pass está ABIERTO (el aceite no pasa por el radiador). Se cierra cuando el aceite necesita refrigeración.', o + 'iii');
  Q('Refrigeración IDG', F, 'El sistema de refrigeración de aceite de la IDG se activa cuando la temperatura del bulbo de entrada de aceite a la IDG supera un valor determinado.', 'Falso según las soluciones de examen: el aceite que hay que refrigerar es el que sale caliente de la IDG. La bomba de recuperación lo hace pasar por el filtro y lo impulsa al radiador.', o + 'iv');

  o = 'Final ene-2022 · P5';
  Q('AC auxiliar (APU)', F, 'El generador del APU dispone de un radiador aceite/combustible dedicado para su refrigeración.', 'Falso: se refrigera con aceite del cárter de accesorios del APU, porque su circuito de refrigeración es común.', o + 'i');
  Q('AC auxiliar (APU)', F, 'El generador del APU se mantiene en marcha al parar el APU.', 'Falso: el generador lo arrastra directamente el APU; si el APU se para, el generador también.', o + 'ii');
  Q('AC auxiliar (APU)', V, 'El sensor de alta temperatura del generador del APU informa a la ECB en caso de sobretemperatura.', 'Verdadero. La ECB pararía el APU y, en consecuencia, el generador.', o + 'iii');
  Q('AC auxiliar (APU)', F, 'Los 400 Hz de la corriente auxiliar se consiguen mediante una CSD que transforma las rpm variables del APU en rpm constantes.', 'Falso. El generador del APU está arrastrado directamente por el APU (24000 rpm), sin CSD. La CSD es de las IDG.', o + 'iv');
})();

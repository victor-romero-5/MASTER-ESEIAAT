// ATA 24 POTENCIA ELÉCTRICA — preguntas nuevas estilo examen (parte 2)
// AC emergencia (RAT, CSM/G), AC exterior (GPU, GPCU), DC principal (TR)
window.BANK = window.BANK || [];
(function () {
  const V = true, F = false;
  function Q(s, a, q, e) { window.BANK.push({ t: 'ele', s: s, a: a, q: q, e: e, o: '' }); }

  // ───── AC emergencia ─────
  const E = 'RAT y emergencia';
  Q(E, V, 'La AC de emergencia se activa cuando fallan ambos generadores principales y el generador del APU no está disponible.', 'Verdadero.');
  Q(E, F, 'La AC de emergencia se activa cuando falla uno de los generadores principales.', 'Falso: hace falta que fallen LOS DOS y que tampoco esté disponible el del APU.');
  Q(E, F, 'La AC de emergencia se activa cuando fallan ambos generadores principales, aunque el generador del APU esté disponible.', 'Falso: si el APU está disponible, alimenta él las redes y no hace falta la emergencia.');
  Q(E, V, 'En emergencia, la RAT se extiende automáticamente para presurizar el sistema hidráulico azul y poner en marcha el motor hidráulico que arrastra el generador de emergencia.', 'Verdadero.');
  Q(E, F, 'En emergencia, la RAT presuriza el sistema hidráulico verde para mover el generador de emergencia.', 'Falso: presuriza el AZUL.');
  Q(E, F, 'En emergencia, la RAT presuriza el sistema hidráulico amarillo para mover el generador de emergencia.', 'Falso: presuriza el AZUL.');
  Q(E, V, 'CSM/G significa motor/generador de velocidad constante (Constant Speed Motor/Generator).', 'Verdadero: es el generador de emergencia, movido por un motor hidráulico de velocidad constante.');
  Q(E, V, 'Igual que los principales y el del APU, una GCU controla los parámetros del CSM/G.', 'Verdadero.');
  Q(E, F, 'El CSM/G no tiene unidad de control propia: lo controla directamente el BCL.', 'Falso: lo controla una GCU (la GCU de emergencia, CSM/G control unit).');
  Q(E, V, 'La lógica eléctrica automática de la RAT requiere más de 100 kt (ADIRS 1 o ADIRS 2) y la pérdida de AC BUS 1 y AC BUS 2.', 'Verdadero, según el esquema lógico.');
  Q(E, F, 'La lógica eléctrica automática de la RAT requiere más de 100 kt y la pérdida de AC BUS 1 o AC BUS 2.', 'Falso: hace falta perder AMBAS barras (AC BUS 1 Y AC BUS 2), no una de ellas.');
  Q(E, F, 'La lógica eléctrica automática de la RAT requiere menos de 100 kt y la pérdida de ambas AC BUS.', 'Falso: más de 100 kt (en tierra, parado, no tendría sentido desplegarla).');
  Q(E, F, 'La lógica automática de la RAT necesita que tanto el ADIRS 1 como el ADIRS 2 indiquen más de 100 kt.', 'Falso: es una puerta OR: basta con uno de los dos.');
  Q(E, V, 'La RAT se puede desplegar manualmente con el interruptor bajo guarda MAN ON del panel de emergencia eléctrica (EMER ELEC PWR).', 'Verdadero.');
  Q(E, V, 'Además de por el panel eléctrico, la RAT se puede desplegar con el pulsador RAT MAN ON del panel hidráulico.', 'Verdadero.');
  Q(E, V, 'La luz FAULT roja del anunciador RAT & EMER GEN indica que el generador de emergencia no está disponible.', 'Verdadero.');
  Q(E, F, 'La luz FAULT del anunciador RAT & EMER GEN es ámbar e indica que la RAT está desplegada.', 'Falso: es ROJA e indica que el generador NO está disponible.');
  Q(E, V, 'El pulsador EMER GEN TEST (bajo guarda) permite probar el generador de emergencia.', 'Verdadero.');
  Q(E, V, 'Durante el EMER GEN TEST se inhibe la extensión de la RAT y el motor hidráulico se presuriza desde la electrobomba del sistema azul.', 'Verdadero.');
  Q(E, F, 'Durante el EMER GEN TEST se extiende la RAT para comprobar que el generador recibe presión hidráulica.', 'Falso: la extensión de la RAT se INHIBE; la presión la da la electrobomba azul.');
  Q(E, F, 'Durante el EMER GEN TEST, el motor hidráulico del CSM/G se presuriza con la bomba EDP del sistema verde.', 'Falso: se presuriza desde la electrobomba del sistema AZUL.');
  Q(E, V, 'El panel EMER ELEC PWR contiene el EMER GEN TEST, el GEN 1 LINE, el indicador RAT & EMER GEN y el MAN ON.', 'Verdadero según la figura del panel 21VU.');
  Q(E, V, 'El generador de emergencia alimenta la AC ESS BUS a través del contactor de emergencia (EMER LINE CNTR).', 'Verdadero según el esquema de AC emergencia.');
  Q(E, F, 'El generador de emergencia alimenta la AC BUS 1 a través del BUS TIE CNTR 1.', 'Falso: alimenta las barras esenciales (AC ESS) a través del EMER LINE CNTR.');
  Q(E, V, 'En configuración de emergencia con el CSM/G en marcha, las barras AC ESS y AC SHED ESS quedan alimentadas por el generador de emergencia.', 'Verdadero, según el esquema de AC emergencia.');

  // ───── AC exterior ─────
  const X = 'AC exterior y tierra';
  Q(X, V, 'La alimentación con un GPU se hace por la conexión EXT PWR, situada en la parte delantera del avión.', 'Verdadero.');
  Q(X, F, 'La conexión EXT PWR está situada en la parte trasera del avión, junto al APU.', 'Falso: en la parte DELANTERA.');
  Q(X, V, 'A través de la conexión EXT PWR se puede energizar toda la red del avión o solo la parte de servicio en tierra.', 'Verdadero.');
  Q(X, V, 'La GPCU (Ground Power Control Unit) supervisa los parámetros de la alimentación exterior.', 'Verdadero.');
  Q(X, F, 'La GCU del APU supervisa los parámetros de la alimentación exterior.', 'Falso: la supervisa la GPCU.');
  Q(X, V, 'Las funciones de la GPCU son energizar los circuitos del avión y proteger la red, probar el sistema y autosupervisarse, y la función BITE.', 'Verdadero.');
  Q(X, V, 'La luz blanca NOT IN USE indica que el GPU no está conectado y se puede retirar la manguera.', 'Verdadero.');
  Q(X, F, 'La luz verde NOT IN USE indica que el GPU está conectado pero no se está usando.', 'Falso: NOT IN USE es BLANCA e indica que el GPU NO está conectado (se puede retirar la manguera).');
  Q(X, V, 'La luz verde AVAIL indica que el GPU está conectado y el voltaje es correcto.', 'Verdadero.');
  Q(X, F, 'La luz blanca AVAIL indica que el GPU está conectado y el voltaje es correcto.', 'Falso: AVAIL es VERDE. La blanca es NOT IN USE.');
  Q(X, F, 'La luz AVAIL se enciende en cuanto se conecta el GPU, aunque el voltaje no sea correcto.', 'Falso: indica conexión Y voltaje correcto.');
  Q(X, V, 'Con el interruptor LIGHT TEST se puede comprobar que las luces del panel de potencia exterior funcionan.', 'Verdadero.');
  Q(X, V, 'En tierra, la alimentación por EXT PWR tiene prioridad sobre el cierre del contactor GLC del APU.', 'Verdadero.');
  Q(X, F, 'En tierra, el cierre del GLC del APU tiene prioridad sobre la alimentación por EXT PWR.', 'Falso: la prioridad es del EXT PWR.');

  // ───── DC principal ─────
  const D = 'DC principal (TR)';
  Q(D, V, 'La corriente continua principal se obtiene con dos T/R.', 'Verdadero.');
  Q(D, V, 'El T/R 1 se alimenta de la AC BUS 1 a través de su contactor.', 'Verdadero.');
  Q(D, F, 'El T/R 1 se alimenta de la AC ESS BUS a través de su contactor.', 'Falso: de la AC BUS 1.');
  Q(D, V, 'El T/R 1 alimenta las barras DC BUS 1, DC BATTERY BUS, DC ESS BUS y DC SHED ESS BUS.', 'Verdadero: son las cuatro barras de continua del T/R 1.');
  Q(D, F, 'El T/R 1 alimenta solo la DC BUS 1.', 'Falso: alimenta DC BUS 1, DC BAT BUS, DC ESS BUS y DC SHED ESS BUS.');
  Q(D, F, 'El T/R 2 alimenta las barras DC BUS 2, DC BATTERY BUS y DC ESS BUS.', 'Falso: el T/R 2 solo alimenta la DC BUS 2. La DC BAT BUS y la DC ESS dependen normalmente del T/R 1.');
  Q(D, V, 'El T/R 2, alimentado por la AC BUS 2, suministra la barra DC BUS 2.', 'Verdadero.');
  Q(D, F, 'El T/R 2 está alimentado por la AC BUS 1.', 'Falso: por la AC BUS 2.');
  Q(D, V, 'Si falla el T/R 1, la DC BUS 1 y la DC BAT BUS se alimentan desde la DC BUS 2 a través de los contactores DC BUS TIE.', 'Verdadero.');
  Q(D, F, 'Si falla el T/R 1, la DC BUS 1 y la DC BAT BUS se alimentan desde el T/R ESS.', 'Falso: se alimentan desde la DC BUS 2 a través de los DC BUS TIE. El T/R ESS se encarga de la DC ESS BUS.');
  Q(D, V, 'Si falla el T/R 1, la DC ESS BUS se alimenta desde el T/R ESS, que a su vez está alimentado desde la AC BUS 1.', 'Verdadero.');
  Q(D, F, 'Si falla el T/R 1, la DC ESS BUS se alimenta desde la DC BUS 2 a través de los DC BUS TIE.', 'Falso: la DC ESS pasa al T/R ESS (alimentado por la AC BUS 1).');
  Q(D, F, 'Si falla el T/R 1, el T/R ESS se alimenta desde el generador de emergencia.', 'Falso: en ese caso (fallo de T/R con generadores normales), el T/R ESS se alimenta desde la AC BUS 1.');
  Q(D, V, 'Los T/R, incluido el T/R ESS, son iguales e intercambiables entre sí.', 'Verdadero.');
  Q(D, F, 'El T/R ESS es distinto de los T/R principales y no es intercambiable con ellos.', 'Falso: los tres son iguales e intercambiables.');
  Q(D, V, 'Cada T/R controla su contactor mediante un sistema lógico interno.', 'Verdadero.');
  Q(D, F, 'Los contactores de los T/R los controla la GCU del generador correspondiente.', 'Falso: cada T/R controla su propio contactor con su lógica interna.');
  Q(D, V, 'La lógica interna del T/R abre su contactor si hay sobretemperatura en el T/R (171 °C) o si no hay corriente de salida (I < 1 A).', 'Verdadero.');
  Q(D, F, 'La lógica interna del T/R abre su contactor si la temperatura del T/R supera los 257 °C.', 'Falso: 171 °C (257 °C es la sobretemperatura del sangrado neumático).');
  Q(D, F, 'La lógica interna del T/R abre su contactor si la corriente de salida supera 1 A.', 'Falso: lo abre si NO hay corriente de salida (I < 1 A).');
  Q(D, F, 'La lógica interna del T/R abre su contactor si la corriente de salida supera los 200 A.', 'Falso. 200 A es su capacidad continua; el contactor se abre por sobretemperatura (171 °C) o por falta de corriente (I < 1 A).');
  Q(D, V, 'Los T/R empiezan a funcionar en cuanto se energizan con 115 V y 400 Hz.', 'Verdadero.');
  Q(D, V, 'Un T/R puede dar 200 A en operación continua.', 'Verdadero.');
  Q(D, V, 'Un T/R puede dar 300 A durante 5 minutos como máximo.', 'Verdadero.');
  Q(D, F, 'Un T/R puede dar 300 A durante 30 segundos como máximo.', 'Falso: 300 A durante 5 minutos. 30 s corresponden a 500 A.');
  Q(D, V, 'Un T/R puede dar 500 A durante 30 segundos como máximo.', 'Verdadero.');
  Q(D, F, 'Un T/R puede dar 500 A durante 5 minutos como máximo.', 'Falso: 500 A durante 30 s. 5 minutos corresponden a 300 A.');
  Q(D, V, 'Un T/R puede dar 1000 A durante 1 segundo como máximo.', 'Verdadero.');
  Q(D, F, 'Un T/R puede dar 1000 A durante 30 segundos como máximo.', 'Falso: 1000 A solo durante 1 s.');
  Q(D, V, 'El voltaje de un T/R es de 30,2 V sin carga y 27,5 V a 200 A.', 'Verdadero.');
  Q(D, F, 'El voltaje de un T/R es de 27,5 V sin carga y 30,2 V a 200 A.', 'Falso: está al revés. Sin carga da más tensión (30,2 V) y con 200 A cae a 27,5 V.');
  Q(D, F, 'El voltaje de un T/R es de 28 V constantes, independientemente de la carga.', 'Falso: baja de 30,2 V sin carga a 27,5 V a 200 A.');
  Q(D, V, 'La DC BUS 1 y la DC BUS 2 están unidas a la DC BAT BUS a través de los contactores DC TIE CNTR 1 y 2.', 'Verdadero según el esquema.');
})();

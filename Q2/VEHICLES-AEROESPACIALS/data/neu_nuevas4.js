// ATA 36 NEUMÁTICO — preguntas nuevas estilo examen (parte 4)
// Cifras cruzadas, "quién hace qué", panel y trampas de una palabra
window.BANK = window.BANK || [];
(function () {
  const V = true, F = false;
  function Q(s, a, q, e) { window.BANK.push({ t: 'neu', s: s, a: a, q: q, e: e, o: '' }); }

  const N = 'Cifras clave';
  Q(N, V, '2,48 bar relativos equivalen aproximadamente a 36 psi.', 'Verdadero: 2,48 × 14,5 ≈ 35,96 psig. Es la presión de la HPV.');
  Q(N, V, '3,03 bar relativos equivalen aproximadamente a 44 psi.', 'Verdadero: 3,03 × 14,5 ≈ 43,94 psig. Es la presión de la PRV.');
  Q(N, F, '2,48 bar relativos equivalen aproximadamente a 44 psi.', 'Falso: 2,48 bar ≈ 36 psi (HPV). 44 psi ≈ 3,03 bar (PRV).');
  Q(N, V, 'La presión de la PRV se expresa también como 3,03 ± 0,12 bar relativos (43,94 ± 1,74 psig).', 'Verdadero, según el esquema de la PRV.');
  Q(N, V, 'Ordenadas de menor a mayor, las presiones de referencia son: HPV 36, PRV 44, RPT 57 y OPV 73,8–89,9 psi.', 'Verdadero. Es la "escalera" de presiones del sistema.');
  Q(N, F, 'Ordenadas de menor a mayor, las presiones de referencia son: PRV 36, HPV 44, RPT 57 y OPV 73,8–89,9 psi.', 'Falso: la HPV es 36 y la PRV 44.');
  Q(N, F, 'Ordenadas de menor a mayor, las presiones de referencia son: HPV 36, PRV 44, OPV 57 y RPT 73,8–89,9 psi.', 'Falso: 57 psi es el umbral del RPT/BMC y 73,8–89,9 psi el de la OPV.');
  Q(N, V, 'Ordenadas de menor a mayor, las temperaturas de referencia son: TCT 200 ± 15 °C, TLT 235–245 °C y BMC 257 °C.', 'Verdadero.');
  Q(N, F, 'Ordenadas de menor a mayor, las temperaturas de referencia son: TLT 200 ± 15 °C, TCT 235–245 °C y BMC 257 °C.', 'Falso: el TCT es el de 200 °C y el TLT el de 235–245 °C.');
  Q(N, F, 'Ordenadas de menor a mayor, las temperaturas de referencia son: TCT 200 ± 15 °C, BMC 235–245 °C y TLT 257 °C.', 'Falso: el TLT actúa a 235–245 °C y el BMC a 257 °C.');
  Q(N, V, 'El límite de altitud para el sangrado de APU es 20.000 ft.', 'Verdadero.');
  Q(N, V, 'La PRV empieza a abrir con algo más de 8 psi aguas arriba.', 'Verdadero (esquema de la PRV: PRESS > 8 psi).');
  Q(N, F, 'La HPV regula a la salida de la 5ª etapa.', 'Falso: la HPV toma aire de la 9ª etapa y regula la presión aguas abajo de ella misma.');

  const W = 'Quién hace qué';
  Q(W, V, 'El TCT controla la FAV, y el TLT controla la PRV.', 'Verdadero: es la pareja que más se confunde.');
  Q(W, F, 'El TLT controla la FAV, y el TCT controla la PRV.', 'Falso: está cruzado. TCT → FAV y TLT → PRV.');
  Q(W, V, 'El BMC actúa sobre la PRV a través del solenoide del TLT, pero no actúa sobre la FAV.', 'Verdadero: la FAV es puramente neumática (TCT).');
  Q(W, V, 'El RPT informa al BMC de la presión regulada; el sensor de temperatura tras el precooler informa al BMC de la temperatura.', 'Verdadero.');
  Q(W, F, 'El RPT informa al TCT de la presión regulada para que module la FAV.', 'Falso: el RPT informa al BMC; el TCT solo responde a la temperatura.');
  Q(W, V, 'La X-BLEED la mueven motores eléctricos; la APU BLEED VALVE, un actuador neumático controlado por solenoide.', 'Verdadero.');
  Q(W, V, 'HPV, PRV y FAV son válvulas cargadas por muelle a cerrar.', 'Verdadero: las tres se cierran solas si les falta presión de apertura.');
  Q(W, F, 'HPV y PRV están cargadas por muelle a cerrar, pero la FAV está cargada por muelle a abrir.', 'Falso: la FAV también está cargada a CERRAR.');
  Q(W, V, 'Si falla el suministro de aire de control, la HPV, la PRV y la FAV tienden a quedarse cerradas.', 'Verdadero: todas tienen muelle a cerrar (fail-safe cerrado).');
  Q(W, V, 'La IPCV, la antirretorno del APU y la del conector de tierra son las tres válvulas antirretorno del sistema.', 'Verdadero: son las tres que cita la teoría.');
  Q(W, F, 'La HPV es una válvula antirretorno que evita el flujo inverso hacia la 9ª etapa.', 'Falso. La HPV es reguladora (36 psi). La antirretorno del sistema motor es la IPCV.');
  Q(W, V, 'Los lazos detectores de pérdidas informan al BMC; el BMC cierra la válvula de sangrado e informa al ECAM.', 'Verdadero.');

  const R = 'Trampas de una palabra';
  Q(R, V, 'La PRV regula la presión DETRÁS de ella.', 'Verdadero: aguas abajo.');
  Q(R, F, 'La PRV regula la presión DELANTE de ella.', 'Falso: regula la presión detrás (aguas abajo).');
  Q(R, V, 'El sensor de sobretemperatura de 257 °C está a continuación del PRECOOLER.', 'Verdadero.');
  Q(R, F, 'El sensor de sobretemperatura de 257 °C está a continuación de la PRV.', 'Falso: a continuación de la PRV está el RPT (presión, 57 psi). La temperatura se mide tras el precooler.');
  Q(R, V, 'El transmisor de sobrepresión de 57 psi está a continuación de la PRV.', 'Verdadero.');
  Q(R, F, 'El transmisor de sobrepresión de 57 psi está a continuación del PRECOOLER.', 'Falso: está a continuación de la PRV.');
  Q(R, V, 'Con APU BLEED en ON, las válvulas de sangrado de motor se cierran AUTOMÁTICAMENTE.', 'Verdadero.');
  Q(R, F, 'Con APU BLEED en ON, la tripulación debe cerrar MANUALMENTE las válvulas de sangrado de motor.', 'Falso: se cierran automáticamente.');
  Q(R, V, 'El APU y el grupo de tierra alimentan el lado IZQUIERDO del conducto transversal.', 'Verdadero.');
  Q(R, V, 'El cierre por flujo inverso de la PRV es NEUMÁTICO.', 'Verdadero: lo hace el TLT.');
  Q(R, F, 'El cierre por flujo inverso de la PRV es ELÉCTRICO.', 'Falso: es neumático.');
  Q(R, V, 'En AUTO, la X-BLEED tiene la MISMA posición que la válvula de sangrado del APU.', 'Verdadero.');
  Q(R, F, 'En AUTO, la X-BLEED tiene la posición CONTRARIA a la de la válvula de sangrado del APU.', 'Falso: la misma.');
  Q(R, V, 'La sonda del TCT se ABRE (ventila) cuando la temperatura es igual o mayor de 200 °C.', 'Verdadero.');
  Q(R, F, 'La sonda del TCT se CIERRA cuando la temperatura es igual o mayor de 200 °C.', 'Falso: al dilatarse, la varilla ABRE la válvula de ventilación.');
  Q(R, V, 'La HPV se alimenta de la 9ª etapa; la IPCV, de la 5ª.', 'Verdadero.');
  Q(R, F, 'La HPV se alimenta de la 5ª etapa; la IPCV, de la 9ª.', 'Falso: está cruzado.');
  Q(R, V, 'Es el motor 1 el que alimenta la calefacción de la bodega trasera.', 'Verdadero.');
  Q(R, V, 'La conexión de tierra está en la parte inferior IZQUIERDA del fuselaje.', 'Verdadero.');
  Q(R, V, 'El cierre por fuego actúa sobre la PRV del motor RESPECTIVO.', 'Verdadero.');
  Q(R, V, 'Los BMC reciben la información mediante señales ELÉCTRICAS.', 'Verdadero.');
  Q(R, F, 'Los BMC aíslan una zona con pérdidas ABRIENDO la válvula de sangrado correspondiente.', 'Falso: la aíslan CERRANDO la válvula de sangrado.');

  const PN = 'Panel y ECAM';
  Q(PN, V, 'En el panel de sobrecabeza AIR COND hay pulsadores ENG 1 BLEED, ENG 2 BLEED y APU BLEED, y el selector rotativo X-BLEED.', 'Verdadero: es lo que aparece en la foto del panel.');
  Q(PN, F, 'El selector X-BLEED es un pulsador ON/OFF igual que el de APU BLEED.', 'Falso: es un selector rotativo de tres posiciones (SHUT / AUTO / OPEN).');
  Q(PN, V, 'La página BLEED del ECAM muestra, entre otras cosas, las válvulas IP y HP de cada motor, la X-BLEED, el APU, el GND y la RAM AIR.', 'Verdadero según la imagen de la página BLEED.');
  Q(PN, V, 'Los BMC pueden mostrar el estado del sistema en el ECAM a demanda o de forma automática ante un fallo.', 'Verdadero.');
})();

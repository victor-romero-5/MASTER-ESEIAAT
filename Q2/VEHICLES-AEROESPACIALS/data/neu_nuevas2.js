// ATA 36 NEUMÁTICO — preguntas nuevas estilo examen (parte 2)
// PRV, TLT, OPV, Precooler / FAV / TCT
window.BANK = window.BANK || [];
(function () {
  const V = true, F = false;
  function Q(s, a, q, e) { window.BANK.push({ t: 'neu', s: s, a: a, q: q, e: e, o: '' }); }

  // ───── PRV ─────
  const P = 'PRV';
  Q(P, V, 'La PRV, cuando está abierta, regula la presión aguas abajo a 44 psi.', 'Verdadero: 44 ± 4 psi (3,03 ± 0,12 bar ≈ 43,94 ± 1,74 psig).');
  Q(P, F, 'La PRV, cuando está abierta, regula la presión aguas abajo a 36 psi.', 'Falso: 36 psi es la HPV. La PRV regula 44 psi.');
  Q(P, F, 'La PRV, cuando está abierta, regula la presión aguas abajo a 57 psi.', 'Falso. 57 psi es el umbral de sobrepresión (RPT) a partir del cual el BMC cierra la PRV.');
  Q(P, V, 'La PRV regula 44 ± 4 psi.', 'Verdadero.');
  Q(P, V, 'La PRV está cargada por muelle a cerrar.', 'Verdadero.');
  Q(P, F, 'La PRV está cargada por muelle a abrir.', 'Falso: muelle a CERRAR (como la HPV y la FAV).');
  Q(P, V, 'La PRV es operada por un actuador neumático.', 'Verdadero.');
  Q(P, V, 'La PRV está controlada neumáticamente por un termostato-solenoide limitador de temperatura (TLT).', 'Verdadero. Es la frase literal de la teoría.');
  Q(P, F, 'La PRV está controlada neumáticamente por el termostato de control de temperatura (TCT).', 'Falso. La PRV la controla el TLT. El TCT controla la FAV.');
  Q(P, F, 'La PRV está controlada eléctricamente por el TCT.', 'Falso dos veces: la controla el TLT, y lo hace neumáticamente.');
  Q(P, V, 'La PRV también recibe el nombre de válvula reguladora de presión de sangrado (Bleed Pressure Regulating Valve).', 'Verdadero.');
  Q(P, V, 'La PRV se alimenta del conducto común en el que confluyen el sangrado HP (HPV) y el IP (IPCV).', 'Verdadero.');
  Q(P, V, 'En el esquema de la PRV, la válvula comienza a abrir con una presión aguas arriba superior a unos 8 psi.', 'Verdadero. En el esquema aparece "PRESS > 8 psi" para la apertura de la PRV.');
  Q(P, F, 'En el esquema de la PRV, la válvula comienza a abrir con una presión aguas arriba superior a 44 psi.', 'Falso. Abre con algo más de 8 psi aguas arriba; 44 psi es lo que regula aguas abajo.');
  Q(P, V, 'Para que la PRV entregue sus 44 psi de referencia, la presión aguas arriba debe ser superior a esos 44 psi.', 'Verdadero. Una reguladora solo puede reducir presión, no aumentarla.');
  Q(P, F, 'Con solo la HPV abierta regulando 36 psi, la PRV puede entregar 44 psi aguas abajo.', 'Falso. Una reguladora no eleva la presión. Con 36 psi aguas arriba, la PRV entrega como mucho esos 36 psi.');
  Q(P, V, 'El cierre eléctrico de la PRV se consigue energizando el solenoide del TLT.', 'Verdadero.');
  Q(P, V, 'La presión regulada por la PRV se envía también a la cámara "E" de la HPV.', 'Verdadero. Por eso la HPV sigue a la PRV.');
  Q(P, V, 'La PRV cierra al colocar el pulsador ENG BLEED del motor correspondiente en OFF.', 'Verdadero: es el cierre manual.');
  Q(P, V, 'La PRV cierra al activar el pulsador cortaincendios (fire pushbutton) del motor respectivo.', 'Verdadero: es el otro cierre manual.');
  Q(P, F, 'La PRV cierra al activar el pulsador cortaincendios del motor opuesto.', 'Falso: cierra la PRV del motor RESPECTIVO, no la del opuesto.');
  Q(P, V, 'La PRV cierra automáticamente durante la secuencia de arranque del motor correspondiente.', 'Verdadero. Señal: starter valve abierta.');
  Q(P, F, 'La PRV cierra automáticamente durante la secuencia de arranque del motor opuesto.', 'Falso. El BMC cierra la PRV del motor que se está arrancando (su starter valve está abierta).');
  Q(P, V, 'La PRV cierra automáticamente al seleccionar el sangrado de APU (señal de APU bleed valve abierta).', 'Verdadero: el APU tiene prioridad.');
  Q(P, V, 'La PRV cierra automáticamente por sobrepresión de 57 psi detectada por el RPT aguas abajo de la PRV.', 'Verdadero.');
  Q(P, F, 'La PRV cierra automáticamente por sobrepresión de 57 psi detectada por el RPT aguas arriba de la PRV.', 'Falso: el RPT está a continuación (aguas ABAJO) de la PRV.');
  Q(P, V, 'La PRV cierra automáticamente por sobretemperatura de 257 °C a continuación del precooler.', 'Verdadero.');
  Q(P, F, 'La PRV cierra automáticamente por sobretemperatura de 257 °C antes del precooler.', 'Falso: el sensor está a continuación (DESPUÉS) del precooler.');
  Q(P, V, 'La PRV cierra automáticamente si los lazos detectores detectan pérdidas de neumático en los conductos.', 'Verdadero.');
  Q(P, V, 'La PRV cierra neumáticamente por flujo inverso, sin intervención del BMC.', 'Verdadero: lo hace el TLT abriendo su válvula interna.');
  Q(P, F, 'La PRV solo puede cerrarse de forma manual desde el panel de sangrado.', 'Falso. También hay cierre automático (BMC) y cierre por flujo inverso (TLT).');
  Q(P, V, 'El cierre automático de la PRV por sobrepresión, sobretemperatura, fugas, arranque o APU BLEED lo ordena el BMC.', 'Verdadero. El BMC energiza el solenoide del TLT.');
  Q(P, F, 'El cierre automático de la PRV por sobrepresión, sobretemperatura, fugas, arranque o APU BLEED lo ordena el ECAM.', 'Falso: lo ordena el BMC. El ECAM solo presenta la información.');
  Q(P, V, 'Después de la PRV se encuentra la válvula de sobrepresión (OPV).', 'Verdadero. El orden es HPV/IPCV → PRV → OPV → precooler.');
  Q(P, F, 'Antes de la PRV se encuentra la válvula de sobrepresión (OPV).', 'Falso: la OPV está DESPUÉS de la PRV.');
  Q(P, V, 'El orden del sangrado de motor es: HPV/IPCV, PRV, OPV y precooler.', 'Verdadero.');
  Q(P, F, 'El orden del sangrado de motor es: HPV/IPCV, OPV, PRV y precooler.', 'Falso: la PRV va antes que la OPV.');
  Q(P, F, 'El orden del sangrado de motor es: HPV/IPCV, PRV, precooler y OPV.', 'Falso: la OPV está antes del precooler (controla la presión que llega a él).');

  // ───── TLT ─────
  const T = 'TLT';
  Q(T, V, 'TLT significa termostato-solenoide limitador de temperatura.', 'Verdadero (Temperature Limitation Thermostat).');
  Q(T, F, 'TLT significa termostato de control de temperatura.', 'Falso: ese es el TCT, que controla la FAV.');
  Q(T, V, 'Energizar el solenoide del TLT equivale a cerrar eléctricamente la PRV.', 'Verdadero.');
  Q(T, V, 'El solenoide del TLT se energiza de forma manual (ENG BLEED OFF o pulsador de fuego) o automática (BMC).', 'Verdadero: son los dos modos.');
  Q(T, F, 'El solenoide del TLT solo se energiza de forma automática a través del BMC.', 'Falso: también de forma manual.');
  Q(T, V, 'El cierre automático de la PRV a través del TLT lo ordena el BMC en cinco casos: sobrepresión, sobretemperatura, pérdidas, arranque del motor y selección de APU BLEED.', 'Verdadero.');
  Q(T, F, 'El cierre automático de la PRV a través del TLT lo ordena el BMC en cuatro casos: sobrepresión, sobretemperatura, pérdidas y arranque del motor; la selección de APU no la cierra.', 'Falso: la selección de APU BLEED (válvula de APU abierta) también cierra la PRV.');
  Q(T, V, 'El TLT detecta flujo inverso con un valor mínimo de presión diferencial entre un punto antes de la PRV y otro detrás del precooler.', 'Verdadero.');
  Q(T, F, 'El TLT detecta flujo inverso con un valor mínimo de presión diferencial entre un punto antes de la HPV y otro detrás de la PRV.', 'Falso. Los puntos son antes de la PRV y detrás del PRECOOLER.');
  Q(T, F, 'El TLT detecta flujo inverso con un valor máximo de presión diferencial entre un punto antes de la PRV y otro detrás del precooler.', 'Falso por "máximo": es un valor MÍNIMO de presión diferencial.');
  Q(T, V, 'Ante flujo inverso, el TLT abre neumáticamente su válvula interna y se cierra la PRV.', 'Verdadero.');
  Q(T, F, 'Ante flujo inverso, el TLT cierra neumáticamente su válvula interna y se abre la PRV.', 'Falso: está todo al revés. El TLT ABRE su válvula interna y la PRV se CIERRA.');
  Q(T, F, 'Ante flujo inverso, el BMC energiza el solenoide del TLT y se cierra la PRV.', 'Falso. El cierre por flujo inverso es neumático y propio del TLT, sin el BMC.');
  Q(T, V, 'La varilla del TLT dilata entre 235 °C y 245 °C, limitando el flujo por sobretemperatura.', 'Verdadero: es la limitación de flujo por sobretemperatura (cierre parcial de la PRV).');
  Q(T, F, 'La varilla del TLT dilata entre 185 °C y 215 °C, limitando el flujo por sobretemperatura.', 'Falso. 185–215 °C es el rango del TCT (200 ± 15 °C). El TLT actúa entre 235 °C y 245 °C.');
  Q(T, F, 'La varilla del TLT dilata a partir de 257 °C.', 'Falso. 257 °C es la sobretemperatura con la que el BMC cierra la PRV. El TLT limita antes, entre 235 °C y 245 °C.');
  Q(T, V, 'Hay tres niveles de protección térmica: el TCT/FAV regula a 200 °C, el TLT limita el flujo a 235–245 °C y el BMC cierra la PRV a 257 °C.', 'Verdadero: es la escalera de temperaturas del sistema.');
  Q(T, V, 'Al TLT le llega una línea de presión desde aguas arriba de la PRV, la misma línea sensora que va al TPT.', 'Verdadero según el esquema: presión tomada antes de la PRV, desde la misma línea sensora que el TPT.');
  Q(T, V, 'En el cierre por flujo inverso, un ligero desplazamiento del diafragma del TLT permite que el aire de detrás del precooler empuje la válvula solenoide.', 'Verdadero (texto de la figura "cierre de la PRV por flujo inverso").');

  // ───── OPV ─────
  const O = 'OPV';
  Q(O, V, 'La OPV (válvula de sobrepresión) controla la presión que llega al precooler.', 'Verdadero.');
  Q(O, F, 'La OPV controla la presión que llega a la PRV.', 'Falso: la OPV está DESPUÉS de la PRV y controla la que llega al PRECOOLER.');
  Q(O, V, 'La OPV actúa en el rango de 73,8 a 89,9 psi.', 'Verdadero: es la protección si la PRV falla y deja pasar demasiada presión.');
  Q(O, F, 'La OPV actúa en el rango de 44 a 57 psi.', 'Falso. 44 es la regulación de la PRV y 57 el umbral del RPT. La OPV actúa a 73,8–89,9 psi.');
  Q(O, F, 'La OPV actúa en el rango de 36 a 44 psi.', 'Falso. Esos son los valores regulados de la HPV y la PRV.');
  Q(O, V, 'La OPV es la última barrera de presión: actúa si, a pesar de la PRV y del cierre por 57 psi, la presión sigue subiendo.', 'Verdadero: su umbral (73,8–89,9 psi) está por encima de los 57 psi del RPT.');
  Q(O, V, 'La OPV es una válvula de mariposa con actuador neumático y microswitch de posición.', 'Verdadero según la figura (regulator assembly, closing chamber, microswitch, pneumatic actuator, butterfly).');

  // ───── Precooler / FAV / TCT ─────
  const C = 'Precooler, FAV y TCT';
  Q(C, V, 'En el precooler, el aire de sangrado se enfría con aire de descarga del FAN.', 'Verdadero.');
  Q(C, F, 'En el precooler, el aire de sangrado se enfría con aire de impacto (RAM AIR).', 'Falso: se enfría con aire del FAN.');
  Q(C, V, 'El aire de fan que pasa por el precooler lo regula la FAV, controlada por el TCT.', 'Verdadero.');
  Q(C, F, 'El aire de fan que pasa por el precooler lo regula la FAV, controlada por el TLT.', 'Falso: la FAV la controla el TCT. El TLT controla la PRV.');
  Q(C, F, 'El aire de fan que pasa por el precooler lo regula la FAV, controlada por el BMC.', 'Falso. La FAV es puramente neumática y la controla el TCT.');
  Q(C, V, 'El aire del fan, después de enfriar en el precooler, se descarga al exterior (overboard).', 'Verdadero según el esquema del precooler.');
  Q(C, V, 'El TCT tiene la misión de mantener la temperatura del sangrado a la salida del precooler en 200 ± 15 °C.', 'Verdadero.');
  Q(C, F, 'El TCT tiene la misión de mantener la temperatura del sangrado a la entrada del precooler en 200 ± 15 °C.', 'Falso: la regula a la SALIDA del precooler.');
  Q(C, F, 'El TCT tiene la misión de mantener la temperatura del sangrado a la salida del precooler en 200 ± 4 °C.', 'Falso: la tolerancia es ±15 °C (±4 es de presión, en la HPV y la PRV).');
  Q(C, F, 'El TCT tiene la misión de mantener la temperatura del sangrado a la salida del precooler en 257 ± 15 °C.', 'Falso: 200 ± 15 °C. 257 °C es la sobretemperatura del BMC.');
  Q(C, V, 'El TCT se compone principalmente de un conjunto sensor con una sonda en el conducto de sangrado y una válvula reductora con una línea de señal hacia la FAV.', 'Verdadero.');
  Q(C, V, 'La sonda del TCT es un tubo con una varilla interna soldada en su extremo inferior que cierra la salida de la válvula de ventilación.', 'Verdadero.');
  Q(C, F, 'La sonda del TCT es un tubo con una varilla interna soldada en su extremo superior que abre la salida de la válvula de ventilación.', 'Falso: soldada en el extremo INFERIOR y, en reposo, CIERRA la salida de ventilación.');
  Q(C, V, 'Cuando la sonda del TCT detecta 200 °C o más, dilata, arrastra su varilla y abre la válvula de ventilación.', 'Verdadero.');
  Q(C, V, 'Al abrirse la ventilación del TCT, la acción del muelle abre la válvula reductora y deja pasar aire a presión regulada hacia la FAV.', 'Verdadero.');
  Q(C, F, 'Al abrirse la ventilación del TCT, la acción del muelle cierra la válvula reductora y deja de enviar aire hacia la FAV.', 'Falso: el muelle ABRE la reductora y SÍ se envía aire hacia la FAV.');
  Q(C, V, 'La apertura de la válvula reductora del TCT depende de la cantidad de aire que se ventila al exterior por la dilatación de la sonda.', 'Verdadero: a más temperatura, más ventilación, más apertura y más presión a la FAV.');
  Q(C, V, 'La posición de la mariposa de la FAV depende de la cantidad de aire a presión regulada que deja pasar la reductora del TCT.', 'Verdadero.');
  Q(C, V, 'La FAV es una válvula de tipo mariposa cargada por muelle a cerrar.', 'Verdadero.');
  Q(C, F, 'La FAV es una válvula de tipo mariposa cargada por muelle a abrir.', 'Falso: muelle a CERRAR. Abre por la presión del TCT.');
  Q(C, V, 'La FAV abre por la presión de aire que envía el TCT a través de la línea sensora.', 'Verdadero.');
  Q(C, F, 'La FAV abre por una señal eléctrica que le envía el BMC.', 'Falso. Es neumática: abre con la presión del TCT.');
  Q(C, V, 'Cuando la temperatura del sangrado sobrepasa 200 °C, el TCT envía presión a la cámara de apertura del actuador de la FAV, vence el muelle y abre la mariposa.', 'Verdadero.');
  Q(C, F, 'Cuando la temperatura del sangrado sobrepasa 200 °C, el TCT envía presión a la cámara de cierre de la FAV.', 'Falso: a la cámara de APERTURA.');
  Q(C, F, 'Cuando la temperatura del sangrado baja de 200 °C, la FAV se abre para dejar pasar más aire de fan.', 'Falso. Por debajo de 200 °C el TCT no envía presión y la FAV tiende a cerrar.');
  Q(C, V, 'La temperatura leída por el sensor de temperatura está controlada por el TCT, la FAV, la línea sensora y el precooler exclusivamente.', 'Verdadero. Es una frase literal de la teoría (fíjate en el "exclusivamente").');
  Q(C, F, 'La temperatura leída por el sensor de temperatura está controlada por el BMC, la FAV, la línea sensora y el precooler.', 'Falso: el BMC no controla esa temperatura; solo la vigila. La controlan TCT, FAV, línea sensora y precooler exclusivamente.');
  Q(C, F, 'La temperatura leída por el sensor de temperatura está controlada por el TLT, la FAV, la línea sensora y el precooler exclusivamente.', 'Falso: es el TCT, no el TLT.');
  Q(C, V, 'Si la sonda del TCT está cerrada (aire por debajo de 200 °C), la FAV está cerrada por la acción de su muelle.', 'Verdadero.');
  Q(C, F, 'La FAV se abre completamente cuando se detecta flujo inverso.', 'Falso. La FAV solo responde a la presión de señal del TCT (temperatura); el flujo inverso lo gestiona el TLT cerrando la PRV.');
  Q(C, F, 'La FAV se cierra cuando el RPT detecta 57 psi.', 'Falso. 57 psi provoca el cierre de la PRV por el BMC; la FAV no interviene.');
  Q(C, V, 'Si fallara la FAV en posición cerrada, la temperatura tras el precooler subiría y acabaría actuando primero el TLT (235–245 °C) y después el BMC (257 °C).', 'Verdadero: es la escalera de protecciones térmicas.');
  Q(C, V, 'El precooler es un intercambiador de calor aire-aire.', 'Verdadero: aire caliente de sangrado contra aire frío del fan.');
  Q(C, F, 'El precooler es un intercambiador de calor aire-combustible.', 'Falso: es aire-aire (sangrado y aire del fan).');
})();

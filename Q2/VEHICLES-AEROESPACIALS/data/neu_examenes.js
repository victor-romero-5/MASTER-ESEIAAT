// ATA 36 NEUMÁTICO — preguntas de exámenes anteriores convertidas a Verdadero/Falso.
// Cada opción del examen original es una afirmación independiente. Las respuestas están
// revisadas contra la teoría (las soluciones de los PDF de compañeros tenían errores).
window.BANK = window.BANK || [];
(function () {
  const V = true, F = false;
  function Q(s, a, q, e, o) { window.BANK.push({ t: 'neu', s: s, a: a, q: q, e: e, o: o }); }

  // ───────── Cuestionario de sistemas 2020 (nov-2020) · P1 ─────────
  const o1 = 'Cuestionario nov-2020 · P1';
  Q('Selector X-BLEED', V,
    'Con el selector X-BLEED en AUTO, sangrado de APU seleccionado y sin fallos en el sistema, es posible arrancar los dos motores del A320 con aire del APU.',
    'Respuesta correcta del examen: c) SÍ. En AUTO la válvula de alimentación cruzada adopta la misma posición que la válvula de sangrado del APU: al abrir la APU BLEED, los BMC abren la X-BLEED (motor eléctrico nº 1). El APU descarga en el lado izquierdo (1) del conducto transversal y, con la X-BLEED abierta, el aire llega también al lado 2, así que se pueden arrancar ambos motores.', o1 + 'c');
  Q('Selector X-BLEED', F,
    'No es posible arrancar los dos motores con sangrado de APU y X-BLEED en AUTO, dado que la válvula de alimentación cruzada siempre sigue a la válvula de APU.',
    'Falso. Que siga a la válvula de APU es justo lo que permite el arranque: si la APU BLEED abre, la X-BLEED abre también y el aire del APU llega a los dos motores.', o1 + 'a');
  Q('Arranque de motor', F,
    'El arranque de los motores del A320 se debe hacer obligatoriamente con un grupo neumático externo.',
    'Falso. El aire para el motor de arranque neumático puede venir del APU, de otro motor (a través de la X-BLEED) o del carro/grupo de tierra.', o1 + 'b');
  Q('Selector X-BLEED', F,
    'Para arrancar los motores con aire del APU, el selector X-BLEED siempre debe mantenerse en OPEN.',
    'Falso. OPEN solo sirve para abrir la X-BLEED de forma manual. En AUTO ya se abre sola cuando se abre la válvula de sangrado del APU.', o1 + 'd');

  // ───────── Cuestionario nov-2020 · P2 (marcar falsas) ─────────
  const o2 = 'Cuestionario nov-2020 · P2';
  Q('HPV', F,
    'La válvula de sangrado HPV abre cuando la presión de salida de la 5ª etapa alcanza y supera los 44 psi.',
    'Falso. Es al revés: cuando la presión de la etapa intermedia (5ª) supera ~36 psi (2,48 bar = 35,96 psig), la HPV se cierra del todo y el sangrado pasa a hacerse por la IP check valve. 44 psi es la presión que regula la PRV, no la HPV.', o2 + 'a');
  Q('HPV', F,
    'La válvula de sangrado HPV abre cuando la presión de salida de la 5ª etapa alcanza y supera los 36 psi.',
    'Falso. Con la 5ª etapa por encima de 36 psi la HPV CIERRA totalmente (su regulador detecta que ya se supera su presión de regulación). La HPV solo trabaja abierta cuando la etapa intermedia no da suficiente presión (ralentí).', o2 + 'b');
  Q('HPV', V,
    'La HPV cierra cuando se detecta flujo inverso.',
    'Verdadero. Ante flujo inverso el TLT cierra neumáticamente la PRV. La cámara de apertura de la HPV se alimenta desde la cámara de apertura del actuador de la PRV, así que al cerrarse la PRV también se cierra la HPV.', o2 + 'c');
  Q('HPV', F,
    'Cuando se sangra aire con el motor al ralentí y la presión en la 5ª etapa es inferior a 44 psi, la HPV siempre estará cerrada.',
    'Falso. Si la 5ª etapa está por debajo de ~36 psi, la HPV está abierta (con la PRV abierta) y regula 36 psi aguas abajo. Solo está cerrada si la 5ª etapa supera 36 psi, así que el "siempre" con 44 psi es falso.', o2 + 'd');

  // ───────── Cuestionario nov-2020 · P3 (marcar correctas) ─────────
  const o3 = 'Cuestionario nov-2020 · P3';
  Q('TCT / FAV / Precooler', F,
    'La sonda termostática del TCT se cerrará después de que el sensor de temperatura CTS informe al BMC de que se han alcanzado 257 °C.',
    'Falso. El TCT es un dispositivo neumático autónomo: su sonda dilata y ABRE la válvula de ventilación cuando el aire a la salida del precooler llega a ≥200 °C. Los 257 °C son el umbral de sobretemperatura con el que el BMC energiza el solenoide del TLT y cierra la PRV; no tienen nada que ver con el TCT.', o3 + 'a');
  Q('TCT / FAV / Precooler', F,
    'La sonda termostática del TCT permanecerá abierta cuando el transmisor de presión regulada RPT informe al BMC de que se han alcanzado 57 psi.',
    'Falso. El TCT solo responde a la temperatura (≥200 °C), no a la presión ni a órdenes del BMC. Los 57 psi del RPT (sobrepresión tras la PRV) hacen que el BMC cierre la PRV a través del solenoide del TLT.', o3 + 'b');
  Q('TCT / FAV / Precooler', F,
    'La válvula de aire de fan (FAV) se mantiene siempre abierta cuando la sonda termostática del TCT se cierra.',
    'Falso. La FAV está cargada por muelle a cerrar y solo abre con la presión de señal que le envía el TCT. Si la sonda está cerrada (T < 200 °C), no llega presión y la FAV está cerrada.', o3 + 'c');
  Q('TCT / FAV / Precooler', F,
    'Cuando se produce flujo inverso, la válvula de aire de fan (FAV) se abre completamente.',
    'Falso. El flujo inverso lo gestiona el TLT, que cierra la PRV. La FAV depende exclusivamente de la presión de señal del TCT (temperatura de salida del precooler): la temperatura está controlada por TCT, FAV, línea sensora y precooler exclusivamente.', o3 + 'd');

  // ───────── Parcial abril-2021 · P1 (marcar la falsa) ─────────
  const o4 = 'Parcial abr-2021 · P1';
  Q('Escenarios', V,
    'X-BLEED en SHUT y sangrado de APU seleccionado: el antihielo del plano derecho está alimentado en vuelo de crucero siempre que la presión de sangrado del APU sea superior a 44 psi.',
    'Verdadero. Con la X-BLEED cerrada, el lado derecho queda aislado del APU (que descarga en el lado izquierdo) y lo alimenta el motor 2. La afirmación solo dice que el plano derecho está "alimentado", no por quién, así que se cumple.', o4 + 'a');
  Q('Escenarios', V,
    'X-BLEED en OPEN y sangrado de APU seleccionado: el antihielo del plano derecho está alimentado por el motor #1 en vuelo de crucero siempre que la presión de sangrado del APU sea inferior a 44 psi.',
    'Verdadero (lógica del examen). Si el APU no llega a 44 psi (la presión regulada por la PRV), las PRV de motor no se ven empujadas por un flujo inverso y siguen sangrando. Con la X-BLEED abierta, el motor 1 puede alimentar el lado derecho.', o4 + 'b');
  Q('Escenarios', V,
    'X-BLEED en OPEN y sangrado de APU seleccionado: el antihielo del plano derecho está alimentado por el APU en vuelo de crucero siempre que la presión del APU sea superior a 44 psi.',
    'Verdadero según la lógica del examen: el APU tiene prioridad. Si su presión supera los 44 psi que regula la PRV, el TLT detecta flujo inverso y cierra las PRV de motor; con la X-BLEED abierta, el APU alimenta los dos lados. ⚠️ Ojo: la teoría dice que el APU solo sangra hasta 20.000 ft. Si en el examen cambian el contexto ("por encima de 20.000 ft"), la respuesta cambia.', o4 + 'c');
  Q('Escenarios', V,
    'X-BLEED en AUTO y sangrado de APU seleccionado: el antihielo del plano derecho está alimentado por el motor #1 en vuelo de crucero siempre que la presión de sangrado del APU sea inferior a 44 psi.',
    'Verdadero (lógica del examen). En AUTO la X-BLEED copia la posición de la válvula de APU (abierta), así que es equivalente a OPEN. Con el APU por debajo de 44 psi, el motor 1 sigue sangrando y puede alimentar el plano derecho.', o4 + 'd');
  Q('Escenarios', F,
    'X-BLEED en AUTO y sangrado de APU seleccionado: el antihielo del plano derecho está alimentado por el motor #1 en vuelo de crucero siempre que la presión de sangrado del APU sea superior a 44 psi.',
    'FALSA. Esta es la respuesta correcta del examen (e). En AUTO la X-BLEED está abierta (sigue al APU). Si el APU da más de 44 psi, tiene prioridad: las PRV de motor cierran por flujo inverso y quien alimenta es el APU, no el motor 1. Fíjate en que solo cambia "superior/inferior" respecto a la opción d.', o4 + 'e');

  // ───────── Parcial abril-2021 · P2 (desarrollo → V/F) ─────────
  const o5 = 'Parcial abr-2021 · P2 (desarrollo)';
  Q('Flujo inverso', V,
    'Las medidas del A320 contra el flujo inverso incluyen la válvula antirretorno del sangrado de etapa intermedia (IPCV), la antirretorno del sangrado de APU, la antirretorno del conector de tierra y el cierre de la PRV por el TLT.',
    'Verdadero. Son exactamente las cuatro medidas que hay que citar en la pregunta de desarrollo "explique qué es el flujo inverso y cómo se evita".', o5);
  Q('Flujo inverso', F,
    'El TLT detecta el flujo inverso midiendo la presión diferencial entre un punto antes de la PRV y otro detrás del precooler, y cierra la PRV eléctricamente a través del BMC.',
    'Falso por "eléctricamente a través del BMC". El TLT detecta un valor mínimo de presión diferencial y actúa NEUMÁTICAMENTE: abre su válvula interna y se cierra la PRV (cierre por flujo inverso), sin intervención del BMC.', o5);
  Q('Flujo inverso', V,
    'El flujo inverso es un flujo de aire en sentido contrario al de diseño, que aparece cuando la presión aguas abajo de una válvula supera a la presión aguas arriba.',
    'Verdadero. Es la definición que se espera en la pregunta de desarrollo. Ejemplo típico: el APU, con más presión, empujando hacia la PRV de motor.', o5);

  // ───────── Parcial abril-2021 · P3 (marcar correctas) ─────────
  const o6 = 'Parcial abr-2021 · P3';
  Q('HPV', F,
    'La HPV cierra cuando abre la PRV.',
    'Falso. La HPV cierra cuando CIERRA la PRV: la cámara de apertura de la HPV se alimenta desde la cámara de apertura de la PRV. Con la PRV abierta, la HPV puede estar abierta (a ralentí) a la vez.', o6 + 'a');
  Q('HPV', V,
    'La HPV cierra cuando se produce flujo inverso.',
    'Verdadero (es la respuesta correcta del examen). Flujo inverso → el TLT cierra la PRV → se pierde la presión de apertura que la PRV envía a la HPV → la HPV cierra.', o6 + 'b');
  Q('HPV', F,
    'La HPV, cargada por muelle a abrir, cierra cuando la presión aumenta por encima de 80,5 psi.',
    'Falso por dos motivos: la HPV está cargada por muelle a CERRAR, y regula 36 ± 4 psi (cierra del todo cuando la 5ª etapa supera esa presión). 80,5 psi no es ningún umbral de la HPV; el de la OPV es 73,8–89,9 psi.', o6 + 'c');
  Q('HPV', F,
    'La HPV solo cierra cuando abre el sangrado de la válvula intermedia (check).',
    'Falso por el "solo". La HPV también cierra cuando se cierra la PRV (bleed OFF, fuego, sobrepresión, sobretemperatura, fuga, arranque, APU BLEED, flujo inverso…).', o6 + 'd');

  // ───────── Parcial abril-2021 · P4 (marcar falsas) ─────────
  const o7 = 'Parcial abr-2021 · P4';
  Q('PRV', F,
    'La presión de referencia de la PRV se consigue siempre que se selecciona el sangrado de motor, sin sangrado de APU y con la X-BLEED en AUTO.',
    'Falso por el "siempre". Aun con ENG BLEED en ON la PRV puede estar cerrada (sobrepresión de 57 psi, sobretemperatura de 257 °C, fuga, arranque, pulsador de fuego, flujo inverso) o no tener presión suficiente aguas arriba para dar 44 psi.', o7 + 'a');
  Q('HPV', F,
    'La presión de referencia de la HPV a bajo ralentí se puede conseguir sin seleccionar el sangrado de motor (sin APU y X-BLEED en AUTO), ya que la HPV se encuentra antes de la PRV.',
    'Falso. Aunque físicamente esté antes, la HPV se abre con la presión de la cámara de apertura de la PRV. Si ENG BLEED está en OFF, la PRV está cerrada y la HPV también.', o7 + 'b');
  Q('HPV', V,
    'La presión de referencia de la HPV a bajo ralentí solo se consigue si se selecciona el sangrado de motor (sin APU y X-BLEED en AUTO).',
    'Verdadero. Para que la HPV abra y regule sus 36 psi hace falta que la PRV esté abierta, es decir, ENG BLEED seleccionado (y sin APU BLEED abierta, que cerraría la PRV).', o7 + 'c');
  Q('HPV', F,
    'La presión de referencia de la HPV a bajo ralentí se puede conseguir tanto si se selecciona como si no el sangrado de motor, ya que en la 9ª etapa del compresor de alta se alcanza antes la presión nominal de 36 psi.',
    'Falso. Que la 9ª etapa dé presión de sobra no basta: sin ENG BLEED la PRV está cerrada y la HPV (que depende de ella) también.', o7 + 'd');
  Q('PRV', F,
    'La presión de referencia de la PRV se consigue solo si se consigue la presión de referencia de la HPV.',
    'Falso. La PRV regula 44 psi y la HPV solo entrega 36 psi: con la HPV regulando, la PRV no puede llegar a 44. La PRV alcanza su referencia cuando la etapa intermedia (5ª) le da presión suficiente (≈45 psi o más aguas arriba). Como eso es más de 36 psi, en ese caso la HPV está CERRADA. (Las soluciones de compañeros marcaban esta como cierta: es un error.)', o7 + 'e');
})();

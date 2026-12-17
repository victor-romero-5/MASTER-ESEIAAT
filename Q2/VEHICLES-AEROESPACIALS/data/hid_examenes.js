// ATA 29 HIDRÁULICO — preguntas de exámenes anteriores (V/F)
// Revisadas con la teoría disponible. Las marcadas con ⚠️ tienen matices que conviene
// confirmar cuando estudiemos el tema a fondo.
window.BANK = window.BANK || [];
(function () {
  const V = true, F = false;
  function H(s, a, q, e, o) { window.BANK.push({ t: 'hid', s: s, a: a, q: q, e: e, o: o }); }

  // ═════════════ HIDRÁULICO ═════════════
  let o = 'Cuestionario nov-2020 · P4';
  H('Usuarios', V, 'El sistema hidráulico verde alimenta la dirección de la rueda del tren de morro.', 'Verdadero según la diapositiva de usuarios del curso: el verde alimenta nose wheel steering, tren de aterrizaje, frenos normales, reversa del motor 1, etc. (En el examen había que marcar las FALSAS, así que esta no se marcaba.)', o + 'a');
  H('Depósitos', F, 'Cada depósito de hidráulico se llena desde su correspondiente panel de servicio.', 'Falso: todos los depósitos se llenan desde el panel de servicio del sistema VERDE.', o + 'b');
  H('RAT', V, 'Solo el sistema hidráulico azul se puede presurizar con la RAT.', 'Verdadero: la RAT presuriza el sistema azul (emergencia).', o + 'c');
  H('PTU', V, 'La transferencia entre los sistemas amarillo y verde ocurre con la PTU en AUTO al detectarse una diferencia de presión de al menos 500 psi, salvo en el arranque de motores o al operar las puertas de bodega.', 'Verdadero en lo esencial: la PTU actúa en automático con ΔP = 500 psi y se inhibe al operar las puertas de bodega. ⚠️ Matiz: la PTU transfiere POTENCIA hidráulica, no fluido. Si en el examen pone "transferencia de fluido" de forma explícita, sería falsa.', o + 'd');

  o = 'Cuestionario nov-2020 · P5';
  H('PTU', F, 'Al armar la PTU se cierra la válvula medidora de pérdidas del sistema hidráulico verde.', 'Falso. Las válvulas medidoras de pérdidas solo se cierran en la prueba de medición de pérdidas (y la amarilla, al operar las puertas de bodega). Armar la PTU no las cierra.', o + 'a');
  H('PTU', F, 'El lado de la PTU correspondiente al sistema verde se inhibe si, estando armada, se cierra la válvula medidora de pérdidas.', 'Falso. La válvula medidora de pérdidas solo aísla al grupo de usuarios de mandos de vuelo primarios; no inhibe la PTU. ⚠️ Revísalo con el esquema del sistema verde.', o + 'b');
  H('Frenos', V, 'Cuando se detecta en vuelo una presión del sistema verde inferior a 1450 psi, no es posible alimentar el sistema de frenos normal.', 'Verdadero (criterio del curso): el presostato del colector HP del verde (1450 psi) informa a ELAC, SEC, FAC, BSCU y ECAM, y el BSCU pasa a frenada alternativa (amarillo). ⚠️ La PTU podría volver a presurizar el verde; las soluciones de compañeros lo daban como falso por ese motivo.', o + 'c');
  H('PTU', V, 'Cuando en vuelo la presión del verde es 800 psi menor que la del amarillo y la PTU está armada, el depósito del sistema verde alimenta el colector de alta presión.', 'Verdadero. ΔP > 500 psi, así que la PTU actúa: el lado amarillo mueve el motor y el lado verde bombea fluido del propio depósito VERDE al colector HP verde (no hay trasvase de fluido entre sistemas).', o + 'd');

  o = 'Final ene-2021 · P1';
  H('Bomba eléctrica azul', V, 'Con ELEC PUMP en AUTO y potencia eléctrica, la bomba eléctrica azul se pone en marcha con un motor en marcha.', 'Verdadero: funciona desde que arranca el primer motor hasta que se apaga el último.', o);
  H('Bomba eléctrica azul', V, 'Con ELEC PUMP en AUTO y potencia eléctrica, la bomba eléctrica azul se pone en marcha con el amortiguador del NLG extendido y potencia eléctrica del APU.', 'Verdadero: es una de las condiciones de la puerta OR.', o);
  H('Bomba eléctrica azul', V, 'Con ELEC PUMP en AUTO, la bomba eléctrica azul se pone en marcha al pulsar BLUE PUMP OVRD en ON.', 'Verdadero (se usa sobre todo en mantenimiento).', o);
  H('Bomba eléctrica azul', V, 'La bomba eléctrica azul también funciona al pulsar EMER GEN TEST, para probar el generador de emergencia.', 'Verdadero: es la cuarta posibilidad que se pide en el examen.', o);
  H('Bomba eléctrica azul', F, 'Con ELEC PUMP en AUTO, la bomba eléctrica azul se pone en marcha con el amortiguador del NLG comprimido y potencia eléctrica del APU.', 'Falso: la condición es NLG EXTENDIDO (no comprimido) más potencia del APU.', o);
  H('Bomba eléctrica azul', F, 'La bomba eléctrica azul solo se pone en marcha cuando los dos motores están en marcha.', 'Falso: basta con UN motor en marcha.', o);

  o = 'Final ene-2021 · P2';
  H('Depósitos', F, 'Los depósitos de hidráulico solo se pueden presurizar en tierra.', 'Falso. Fuentes de presurización: 8ª etapa del compresor de alta del motor 1 (normal), sistema neumático si se pierde el motor 1, y suministro de tierra.', o + 'a · también Final ene-2022 · P2a');
  H('Depósitos', V, 'La presurización de los depósitos de hidráulico es a 50 psi siempre.', 'Verdadero: cada depósito se presuriza a 50 psi (3,5 bar), sea cual sea la fuente, y si falla la presurización es estanco y mantiene la presión.', o + 'b');
  H('Depósitos', V, 'El separador de agua elimina la condensación de vapor de agua procedente del aire de presurización.', 'Verdadero.', o + 'c');
  H('Depósitos', F, 'Todos los depósitos tienen un presostato de aviso por baja presión a 22 psi.', 'Falso: verde y amarillo avisan a 22 psi, pero el AZUL avisa a 30 psi.', o + 'd');

  o = 'Final ene-2022 · P2';
  H('Depósitos', F, 'La presurización de los depósitos de hidráulico es con aire a 50 psi solo en crucero.', 'Falso por el "solo en crucero": son 50 psi siempre, también en tierra.', o + 'b');
  H('Depósitos', F, 'Si falla la presurización con aire de la 8ª etapa del compresor de baja del motor #1, los depósitos quedan presurizados a 36 psi con el motor al ralentí.', 'Falso dos veces: es la 8ª etapa del compresor de ALTA, y si falla la presurización el depósito es estanco y conserva los 50 psi (no baja a 36 psi).', o + 'c');
  H('Depósitos', F, 'Todos los depósitos tienen un sistema de aviso por baja presión de aire si esta cae repentinamente a 22 psi.', 'Falso: el umbral del azul es 30 psi, no 22. ⚠️ Un compañero argumentaba que, si cae a 22 psi, los tres avisan (el azul ya lo habría hecho a 30). La lectura más segura es que se pregunta por el umbral, y entonces es falsa.', o + 'd');

  o = 'Final jun-2021 · P1';
  H('Frenos', F, 'La válvula selectora de frenada alternativa se comparte en los colectores de PTU de los sistemas amarillo y verde.', 'Falso: en el colector PTU del verde está la válvula selectora de frenada NORMAL. La frenada alternativa es del amarillo.', o + 'a');
  H('Sistema amarillo', F, 'La bomba eléctrica del sistema amarillo se pone en marcha únicamente desde la cabina de pilotos.', 'Falso: también se pone en marcha al accionar el mando de las puertas de bodega (y entonces se inhibe la PTU, se cierra la válvula medidora de pérdidas y se avisa al SFCC2).', o + 'b');
  H('Sistema amarillo', V, 'La bomba manual del sistema amarillo solo sirve para abrir las compuertas de bodega.', 'Verdadero: sirve para actuar las puertas de bodega sin potencia eléctrica en el avión.', o + 'c');
  H('Sistema amarillo', F, 'La válvula medidora de pérdidas del sistema amarillo se cierra cuando se operan las puertas de bodega, tanto con bomba manual como con bomba eléctrica.', 'Falso según la teoría: la válvula medidora de pérdidas actúa automáticamente al operar las puertas con la bomba ELÉCTRICA. ⚠️ Los compañeros la daban como cierta; la diapositiva solo cita la bomba eléctrica.', o + 'd');

  o = 'Final jun-2021 · P3';
  H('Pérdidas internas', F, 'Si en la comprobación de pérdidas internas del verde se miden 10 l/min, no hay que tomar ninguna acción porque es correcto.', 'Falso: 10 l/min supera el máximo admisible del sistema verde, así que hay que localizar el grupo de usuarios defectuoso.', o + 'a');
  H('Pérdidas internas', F, 'Si en el verde se miden 10 l/min de pérdidas internas, hay que hacer la comprobación total de pérdidas en los tres sistemas G, Y y B.', 'Falso: el problema está en el verde; no implica a los otros sistemas.', o + 'b');
  H('Pérdidas internas', F, 'Si en el verde se miden 10 l/min de pérdidas internas, hay que comprobar solo los sistemas G e Y porque están conectados por la PTU.', 'Falso: la PTU no transfiere fluido, así que no tiene relación con las pérdidas del verde.', o + 'c');
  H('Pérdidas internas', V, 'Si en el verde se miden 10 l/min de pérdidas internas, la única opción es que alguna parte del sistema verde (central, empenaje, plano izquierdo o plano derecho) tenga pérdidas internas superiores a su máximo.', 'Verdadero: se comprueba el sistema por grupos (ala derecha, ala izquierda, cola, sección central) para encontrar el que falla.', o + 'd');

  o = 'Parcial abr-2021 · P5 (desarrollo)';
  H('Acumuladores', V, 'El acumulador de cada sistema ayuda a mantener la presión constante, cubriendo demandas transitorias y absorbiendo picos de presión.', 'Verdadero: es la función que se pide explicar con el gráfico presión-tiempo.', o);
  H('Acumuladores', V, 'El acumulador del sistema verde está precargado con nitrógeno a 1885 psi a 20 °C y tiene 1 litro.', 'Verdadero según la diapositiva del sistema verde.', o);
  H('Acumuladores', F, 'El acumulador del sistema verde está precargado con nitrógeno a 3000 psi.', 'Falso: la precarga es de 1885 psi a 20 °C. 3000 psi es la presión del sistema.', o);

})();

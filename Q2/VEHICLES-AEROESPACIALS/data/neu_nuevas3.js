// ATA 36 NEUMÁTICO — preguntas nuevas estilo examen (parte 3)
// BMC y pérdidas, APU, X-BLEED, tierra, usuarios (antihielo, arranque), escenarios
window.BANK = window.BANK || [];
(function () {
  const V = true, F = false;
  function Q(s, a, q, e) { window.BANK.push({ t: 'neu', s: s, a: a, q: q, e: e, o: '' }); }

  // ───── BMC y detección de pérdidas ─────
  const M = 'BMC y detección de pérdidas';
  Q(M, V, 'En el A320 hay dos computadores BMC (Bleed Monitoring Computer).', 'Verdadero: BMC 1 y BMC 2, uno por motor.');
  Q(M, F, 'En el A320 hay un único BMC que supervisa el sangrado de ambos motores.', 'Falso: hay dos BMC.');
  Q(M, V, 'Los BMC supervisan el sangrado de su motor, cortan el sangrado si detectan un fallo y dan la información a la cabina.', 'Verdadero: son sus tres funciones.');
  Q(M, V, 'BMC significa Bleed Monitoring Computer.', 'Verdadero.');
  Q(M, F, 'BMC significa Bleed Management Controller.', 'Falso: Bleed MONITORING COMPUTER.');
  Q(M, V, 'Los BMC reciben, mediante señales eléctricas, la posición de los pulsadores de sangrado, de la X-BLEED, de los interruptores cortafuegos de APU y motores y de las válvulas de sangrado, además de los transmisores de presión y los sensores de temperatura.', 'Verdadero.');
  Q(M, F, 'Los BMC reciben sus informaciones únicamente mediante señales neumáticas.', 'Falso: las reciben mediante señales ELÉCTRICAS.');
  Q(M, V, 'Los BMC reciben también información de otros computadores y están comunicados entre sí.', 'Verdadero.');
  Q(M, F, 'Los BMC trabajan de forma totalmente independiente y no están comunicados entre sí.', 'Falso: están comunicados entre sí.');
  Q(M, V, 'Los BMC envían señales al ECAM para presentar el estado del sistema a demanda o automáticamente en caso de fallo.', 'Verdadero.');
  Q(M, F, 'Los BMC envían el estado del sistema al ECAM únicamente a demanda de la tripulación.', 'Falso: también automáticamente en caso de fallos.');
  Q(M, V, 'Los lazos detectores de pérdidas de neumático van situados paralelos a los conductos.', 'Verdadero.');
  Q(M, V, 'Si los lazos detectores informan de una pérdida, los BMC aíslan la zona cerrando la válvula de sangrado correspondiente.', 'Verdadero: así se evita dañar otros componentes.');
  Q(M, F, 'Si los lazos detectores informan de una pérdida, los BMC abren la X-BLEED para repartir el caudal y reducir la presión en la zona afectada.', 'Falso. Aíslan la zona cerrando la válvula de sangrado, y en AUTO tampoco abren la X-BLEED si hay pérdidas.');
  Q(M, F, 'Los lazos detectores de pérdidas informan directamente al ECAM, que cierra la válvula de sangrado.', 'Falso. Informan a los BMC, que son quienes cierran la válvula; el ECAM solo presenta.');
  Q(M, V, 'El transmisor RPT (Regulated Pressure Transmitter) mide la presión regulada a continuación de la PRV.', 'Verdadero. Con 57 psi, el BMC cierra la PRV.');
  Q(M, F, 'El transmisor RPT mide la presión del sangrado de la 9ª etapa antes de la HPV.', 'Falso. Mide la presión REGULADA, después de la PRV.');
  Q(M, V, 'El sensor de temperatura que vigila el BMC está a continuación del precooler y dispara el cierre de la PRV a 257 °C.', 'Verdadero.');
  Q(M, F, 'El BMC cierra la PRV por sobretemperatura cuando el aire tras el precooler alcanza 200 °C.', 'Falso: 200 °C es la regulación normal del TCT. El BMC cierra a 257 °C.');
  Q(M, F, 'El BMC cierra la PRV por sobrepresión cuando la presión regulada alcanza 44 psi.', 'Falso: 44 psi es la presión normal regulada. El cierre es a 57 psi.');
  Q(M, V, 'El BMC actúa sobre la PRV energizando el solenoide del TLT.', 'Verdadero.');

  // ───── APU ─────
  const A = 'Sangrado de APU';
  Q(A, V, 'El sistema neumático del A320 está diseñado para que el sangrado del APU tenga prioridad sobre el de los motores.', 'Verdadero.');
  Q(A, F, 'El sistema neumático del A320 está diseñado para que el sangrado de los motores tenga prioridad sobre el del APU.', 'Falso: la prioridad es del APU.');
  Q(A, V, 'Al seleccionar APU BLEED en ON se abre la válvula de sangrado del APU y se cierran automáticamente las válvulas de sangrado de motor.', 'Verdadero: así el APU puede alimentar todos los sistemas.');
  Q(A, F, 'Al seleccionar APU BLEED en ON se abre la válvula de sangrado del APU y las válvulas de sangrado de motor siguen abiertas en paralelo.', 'Falso: se cierran automáticamente (señal de APU bleed valve abierta al BMC).');
  Q(A, V, 'El APU suministra aire de sangrado directamente al lado izquierdo (lado 1) del conducto transversal.', 'Verdadero.');
  Q(A, F, 'El APU suministra aire de sangrado directamente al lado derecho (lado 2) del conducto transversal.', 'Falso: al lado IZQUIERDO (1), igual que el grupo de tierra.');
  Q(A, V, 'El APU puede suministrar aire de sangrado en tierra y en vuelo hasta 20.000 ft de altitud del avión.', 'Verdadero.');
  Q(A, F, 'El APU puede suministrar aire de sangrado en tierra y en vuelo hasta 25.000 ft.', 'Falso: hasta 20.000 ft.');
  Q(A, F, 'El APU solo puede suministrar aire de sangrado en tierra.', 'Falso: también en vuelo, hasta 20.000 ft.');
  Q(A, V, 'El sangrado del APU se controla con una válvula de corte (APU BLEED VALVE) y una válvula antirretorno que evita el flujo inverso hacia el APU.', 'Verdadero.');
  Q(A, F, 'El sangrado del APU se controla con una válvula reguladora de presión a 44 psi y una válvula antirretorno.', 'Falso. La teoría habla de una válvula de CORTE (APU BLEED VALVE) más una antirretorno.');
  Q(A, V, 'La APU BLEED VALVE es operada por actuador neumático y controlada por solenoide.', 'Verdadero.');
  Q(A, F, 'La APU BLEED VALVE es operada por motor eléctrico y controlada por el BMC.', 'Falso: actuador NEUMÁTICO controlado por SOLENOIDE. (Los motores eléctricos son de la X-BLEED.)');
  Q(A, V, 'La antirretorno del APU evita que el aire de los motores o del grupo de tierra entre hacia el APU.', 'Verdadero: es una de las medidas contra flujo inverso.');

  // ───── X-BLEED ─────
  const X = 'Selector X-BLEED';
  Q(X, V, 'La válvula de alimentación cruzada (X-BLEED), situada en el conducto transversal, separa los dos lados y permite alimentar todos los usuarios desde una sola fuente.', 'Verdadero.');
  Q(X, V, 'Con la X-BLEED cerrada, cada motor alimenta su propio pack.', 'Verdadero.');
  Q(X, F, 'Con la X-BLEED cerrada, el motor 1 alimenta los dos packs.', 'Falso: con la X-BLEED cerrada cada motor alimenta SU pack.');
  Q(X, V, 'Con la X-BLEED cerrada, el motor 1 alimenta además la calefacción de la bodega trasera.', 'Verdadero.');
  Q(X, F, 'Con la X-BLEED cerrada, el motor 2 alimenta además la calefacción de la bodega trasera.', 'Falso: es el motor 1.');
  Q(X, V, 'El selector X-BLEED tiene tres posiciones: SHUT, AUTO y OPEN.', 'Verdadero.');
  Q(X, V, 'Con el selector en AUTO, la posición de la X-BLEED siempre coincide con la de la válvula de sangrado del APU.', 'Verdadero: solo abre si se sangra del APU.');
  Q(X, F, 'Con el selector en AUTO, la posición de la X-BLEED siempre coincide con la de las válvulas de sangrado de motor.', 'Falso: coincide con la de la válvula de sangrado del APU.');
  Q(X, F, 'Con el selector en AUTO, la X-BLEED abre siempre que haya diferencia de presión entre los dos lados del conducto.', 'Falso. En AUTO sigue a la APU BLEED VALVE; no responde a diferencias de presión.');
  Q(X, V, 'En AUTO, la X-BLEED solo abre si se sangra del APU.', 'Verdadero.');
  Q(X, V, 'En AUTO, cuando cualquiera de los BMC recibe la señal de APU bleed valve abierta (sin pérdidas ni cortafuegos de motor operados), mandan operar el motor eléctrico nº 1 y la X-BLEED se abre.', 'Verdadero.');
  Q(X, F, 'En AUTO, la apertura de la X-BLEED la realiza el motor eléctrico nº 2.', 'Falso: en AUTO actúa el motor eléctrico nº 1. El nº 2 es para SHUT/OPEN manual.');
  Q(X, V, 'Con el selector en SHUT u OPEN, se manda operar el motor eléctrico nº 2 para cerrar o abrir la X-BLEED.', 'Verdadero: es la operación manual.');
  Q(X, F, 'Con el selector en SHUT u OPEN, se manda operar el motor eléctrico nº 1 para cerrar o abrir la X-BLEED.', 'Falso: en manual es el motor eléctrico nº 2.');
  Q(X, V, 'Las posiciones SHUT y OPEN son fijas e independientes de la posición de la válvula de sangrado del APU.', 'Verdadero.');
  Q(X, F, 'En OPEN, la X-BLEED se cierra automáticamente si se cierra la válvula de sangrado del APU.', 'Falso: OPEN es fija e independiente del APU.');
  Q(X, V, 'En AUTO, si los BMC reciben la señal de APU bleed valve cerrada, mandan cerrar la X-BLEED.', 'Verdadero.');
  Q(X, V, 'En AUTO, la X-BLEED no abre si se detectan pérdidas de aire en los conductos neumáticos.', 'Verdadero: una de las condiciones de apertura es que no haya pérdidas.');
  Q(X, V, 'En AUTO, la X-BLEED no abre si se han operado los interruptores cortafuegos de los motores 1/2.', 'Verdadero.');
  Q(X, F, 'En AUTO, la X-BLEED abre aunque se hayan operado los interruptores cortafuegos de los motores, para garantizar el suministro.', 'Falso: los cortafuegos operados impiden la apertura en AUTO.');
  Q(X, V, 'En AUTO, si se detectan pérdidas durante la secuencia de arranque de un motor, la X-BLEED permanece abierta y se cierra al terminar la secuencia.', 'Verdadero: es la excepción para no abortar el arranque.');
  Q(X, F, 'En AUTO, si se detectan pérdidas durante la secuencia de arranque de un motor, la X-BLEED se cierra inmediatamente.', 'Falso: permanece abierta hasta terminar la secuencia de arranque.');
  Q(X, F, 'En AUTO, si se detectan pérdidas durante la secuencia de arranque, la X-BLEED permanece abierta hasta que la tripulación la cierre manualmente.', 'Falso: se cierra sola al terminar la secuencia de arranque.');
  Q(X, V, 'La X-BLEED es una válvula con dos motores eléctricos: uno para la operación automática y otro para la manual.', 'Verdadero: nº 1 en AUTO, nº 2 en SHUT/OPEN.');
  Q(X, F, 'La X-BLEED es una válvula de actuador neumático controlada por solenoide, igual que la APU BLEED VALVE.', 'Falso: la X-BLEED la mueven motores eléctricos.');
  Q(X, V, 'En OPEN, un solo motor puede alimentar a los usuarios de ambos lados.', 'Verdadero: es la función de la alimentación cruzada.');
  Q(X, V, 'En el ECAM BLEED, la X-BLEED aparece en el conducto transversal entre los lados 1 y 2.', 'Verdadero.');

  // ───── Grupo de tierra ─────
  const GT = 'Grupo de tierra';
  Q(GT, V, 'La alimentación desde el grupo neumático de tierra se hace a través de un conector con válvula antirretorno.', 'Verdadero.');
  Q(GT, F, 'La alimentación desde el grupo neumático de tierra se hace a través de un conector con válvula reguladora de 44 psi.', 'Falso: el conector lleva una válvula ANTIRRETORNO.');
  Q(GT, V, 'La manguera del grupo neumático se conecta a través de un registro situado en la parte inferior izquierda del fuselaje.', 'Verdadero.');
  Q(GT, F, 'La manguera del grupo neumático se conecta a través de un registro situado en la parte inferior derecha del fuselaje.', 'Falso: en la parte inferior IZQUIERDA.');
  Q(GT, V, 'El grupo de tierra, al igual que el APU, alimenta el lado izquierdo (1) del conducto transversal.', 'Verdadero.');
  Q(GT, F, 'El grupo de tierra alimenta el lado derecho (2) del conducto transversal, mientras que el APU alimenta el izquierdo (1).', 'Falso: ambos alimentan el lado IZQUIERDO (1).');
  Q(GT, V, 'Para que el aire del grupo de tierra llegue al lado 2, la X-BLEED debe estar abierta.', 'Verdadero: el grupo entra por el lado 1.');

  // ───── Usuarios: antihielo, arranque, hidráulico ─────
  const U = 'Antihielo, arranque y otros usuarios';
  Q(U, V, 'Una válvula antihielo de planos deja pasar aire caliente del sangrado de motor y APU a los conductos del borde de ataque de cada plano.', 'Verdadero.');
  Q(U, V, 'El flujo de antihielo de ala puede ser modulado eléctricamente por un controlador de antihielo.', 'Verdadero.');
  Q(U, F, 'El flujo de antihielo de ala lo modula neumáticamente el TCT.', 'Falso. Lo modula ELÉCTRICAMENTE un controlador de antihielo.');
  Q(U, V, 'El conducto de antihielo de ala es una tubería agujereada para que el aire "bañe" la cara interna del borde de ataque.', 'Verdadero.');
  Q(U, V, 'Para llevar el aire caliente a los slats se usan tubos telescópicos con acoples flexibles.', 'Verdadero: los slats se mueven, así que la tubería tiene que seguirlos.');
  Q(U, F, 'Para llevar el aire caliente a los slats se usan tuberías rígidas fijas a la estructura del ala.', 'Falso: tubos TELESCÓPICOS con acoples flexibles.');
  Q(U, V, 'En el antihielo de ala, unos sensores de sobrepresión y sobretemperatura protegen la estructura y permiten que la válvula antihielo corte el suministro.', 'Verdadero.');
  Q(U, V, 'En el antihielo de motor, una o más válvulas situadas en la carcasa del fan controlan el aire caliente que va al capot del fan.', 'Verdadero.');
  Q(U, F, 'En el antihielo de motor, las válvulas están en el conducto transversal y llevan aire al borde de ataque del ala.', 'Falso: están en la CARCASA DEL FAN y alimentan el CAPOT del fan.');
  Q(U, V, 'Un interruptor de presión permite a la tripulación saber si el antihielo de motor se ha activado correctamente.', 'Verdadero.');
  Q(U, V, 'En el arranque, el aire caliente actúa sobre un motor de arranque neumático de la caja de accesorios cuando la starter valve está abierta.', 'Verdadero.');
  Q(U, F, 'En el arranque, el aire caliente actúa directamente sobre los álabes de la turbina de alta del motor.', 'Falso: actúa sobre un MOTOR DE ARRANQUE neumático en la caja de accesorios.');
  Q(U, V, 'Durante el arranque, al alcanzar unas revoluciones determinadas se inyecta combustible, una vez establecido el tiempo de ignición.', 'Verdadero.');
  Q(U, V, 'El aire para el arranque puede venir de otro motor, del APU o del carro de servicio.', 'Verdadero.');
  Q(U, V, 'Durante la secuencia de arranque de un motor, su PRV está cerrada.', 'Verdadero: la señal de starter valve abierta hace que el BMC cierre la PRV de ese motor.');
  Q(U, F, 'Durante la secuencia de arranque de un motor, su PRV está abierta para ayudar a presurizar el conducto.', 'Falso: el BMC la cierra (señal de starter valve abierta).');
  Q(U, V, 'Aire de sangrado ya regulado se usa para presurizar los depósitos de los sistemas hidráulicos.', 'Verdadero.');
  Q(U, F, 'Para presurizar los depósitos hidráulicos se usa aire de sangrado sin regular, directamente de la 9ª etapa.', 'Falso: se usa aire de sangrado REGULADO.');

  // ───── Escenarios combinados ─────
  const E = 'Escenarios';
  Q(E, V, 'ENG 1 BLEED en ON, ENG 2 BLEED en ON, APU BLEED en OFF, X-BLEED en AUTO: la X-BLEED está cerrada y cada motor alimenta su lado.', 'Verdadero. En AUTO copia la válvula del APU, que está cerrada.');
  Q(E, F, 'ENG 1 y ENG 2 BLEED en ON, APU BLEED en OFF, X-BLEED en AUTO: la X-BLEED está abierta y el motor 1 alimenta los dos packs.', 'Falso: sin APU BLEED, la X-BLEED en AUTO está cerrada.');
  Q(E, V, 'ENG 2 BLEED en OFF, ENG 1 BLEED en ON, APU BLEED en OFF y X-BLEED en OPEN: el motor 1 puede alimentar el pack 2.', 'Verdadero: con la X-BLEED abierta, el aire del lado 1 llega al lado 2.');
  Q(E, F, 'ENG 2 BLEED en OFF, ENG 1 BLEED en ON, APU BLEED en OFF y X-BLEED en AUTO: el motor 1 alimenta el pack 2.', 'Falso: en AUTO, sin APU BLEED, la X-BLEED está cerrada y el lado 2 queda sin aire.');
  Q(E, V, 'En tierra, APU BLEED en ON y X-BLEED en AUTO: el APU alimenta los dos lados del conducto transversal.', 'Verdadero: APU BLEED abierta → X-BLEED abierta (AUTO) → los dos lados.');
  Q(E, F, 'En tierra, APU BLEED en ON y X-BLEED en SHUT: el APU alimenta los dos lados del conducto transversal.', 'Falso: con la X-BLEED cerrada, el APU solo llega al lado izquierdo (1).');
  Q(E, V, 'En tierra, APU BLEED en ON y X-BLEED en SHUT: el APU alimenta el lado 1 y el lado 2 queda sin aire del APU.', 'Verdadero.');
  Q(E, V, 'En vuelo a 30.000 ft, el APU no puede suministrar aire de sangrado.', 'Verdadero: su límite es 20.000 ft.');
  Q(E, F, 'En vuelo a 18.000 ft, el APU no puede suministrar aire de sangrado.', 'Falso: hasta 20.000 ft sí puede.');
  Q(E, V, 'Si la presión aguas abajo de la PRV supera a la de aguas arriba (por ejemplo, por aire del APU), el TLT cierra la PRV por flujo inverso.', 'Verdadero.');
  Q(E, V, 'Fuego en el motor 2 y pulsador cortaincendios activado: se energiza el solenoide del TLT del motor 2 y se cierra su PRV.', 'Verdadero: es uno de los cierres manuales.');
  Q(E, F, 'Fuego en el motor 2 y pulsador cortaincendios activado: se cierra la PRV del motor 1.', 'Falso: se cierra la del motor RESPECTIVO (el 2).');
  Q(E, V, 'Motor al ralentí, ENG BLEED en ON, sin APU BLEED y sin fallos: la HPV está abierta regulando 36 psi y la IPCV, cerrada.', 'Verdadero.');
  Q(E, F, 'Motor al ralentí, ENG BLEED en OFF: la HPV está abierta regulando 36 psi.', 'Falso: con BLEED OFF la PRV está cerrada y la HPV también.');
  Q(E, V, 'Motor en crucero, ENG BLEED en ON y sin fallos: la HPV está cerrada, la IPCV abierta y la PRV regulando 44 psi.', 'Verdadero.');
  Q(E, F, 'Motor en crucero, ENG BLEED en ON y sin fallos: la HPV está abierta, la IPCV cerrada y la PRV regulando 44 psi.', 'Falso: en crucero la HPV está cerrada y la IPCV abierta.');
  Q(E, V, 'Si la PRV de un motor se queda bloqueada abierta y la presión regulada llega a 57 psi, el BMC energiza el solenoide del TLT para cerrarla.', 'Verdadero.');
  Q(E, V, 'Si, a pesar de todo, la presión sigue subiendo por encima de 73,8–89,9 psi, actúa la OPV protegiendo el precooler.', 'Verdadero: la OPV es la última barrera de presión.');
  Q(E, F, 'Aire tras el precooler a 220 °C: está dentro de la banda de regulación del TCT (200 ± 15 °C).', 'Falso: 200 + 15 = 215 °C, así que 220 °C ya está fuera de la banda del TCT. Aun así, todavía no ha llegado al TLT (235–245 °C) ni al BMC (257 °C).');
  Q(E, V, 'Aire tras el precooler a 220 °C: está fuera de la banda del TCT, pero todavía no actúan ni el TLT ni el cierre por sobretemperatura del BMC.', 'Verdadero: 220 °C > 215 °C (límite del TCT), pero < 235 °C (TLT) y < 257 °C (BMC).');
  Q(E, F, 'Aire tras el precooler a 250 °C: todavía no ha actuado ninguna protección, porque el umbral del BMC es 257 °C.', 'Falso: entre 235 y 245 °C ya actúa el TLT limitando el flujo (cierre parcial de la PRV).');
  Q(E, V, 'Aire tras el precooler a 260 °C: el BMC energiza el solenoide del TLT y cierra la PRV.', 'Verdadero: se supera el umbral de 257 °C.');
  Q(E, V, 'Pérdida de aire en un conducto detectada por los lazos: el BMC cierra la válvula de sangrado afectada y, en AUTO, la X-BLEED no abre.', 'Verdadero.');
  Q(E, V, 'Arranque del motor 2 con aire del APU (X-BLEED en AUTO): durante el arranque la PRV del motor 2 está cerrada y el aire llega al lado 2 a través de la X-BLEED.', 'Verdadero.');
  Q(E, F, 'Arranque del motor 2 con aire del APU con X-BLEED en SHUT: el aire del APU llega al motor 2 sin problema.', 'Falso: con la X-BLEED cerrada, el aire del APU se queda en el lado 1.');
  Q(E, V, 'Arranque cruzado: con el motor 1 en marcha y X-BLEED en OPEN, se puede arrancar el motor 2 con aire del motor 1.', 'Verdadero.');
})();

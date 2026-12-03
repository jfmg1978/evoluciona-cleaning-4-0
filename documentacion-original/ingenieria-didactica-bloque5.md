# Ingeniería Didáctica del Bloque 5: Seguridad Eléctrica y Uso Seguro de Dispositivos Auxiliares de Limpieza

## 1. Contextualización Didáctica y Resultados de Aprendizaje Observables

El **Bloque 5** del módulo **ECL-M07-TDI** (*«Automatización básica y robótica auxiliar aplicada a servicios de limpieza»*, dentro de la iniciativa Evoluciona Cleaning 4.0) aborda la **prevención de riesgos laborales (PRL), la seguridad eléctrica y el uso seguro** de los equipos de limpieza robotizados y sus estaciones de acoplamiento. Tras haber trabajado la identificación de componentes (Bloque 2), la puesta en marcha supervisada (Bloque 3) y la resolución de incidencias sencillas (Bloque 4), el alumnado adquiere la capacitación imprescindible para garantizar la integridad física propia y de terceros, la protección del entorno de trabajo y la preservación de los equipos contra averías de origen eléctrico o químico.

### Distinción entre Requisitos Originales del Módulo y Propuesta Didáctica

*   **Requisitos originales de la programación (Módulo ECL-M07-TDI):** Asignación total de **7,0 horas lectivas (420 minutos)** distribuidas en el documento oficial en dos sesiones contiguas: 0,5 horas al final de la Sesión 8 y 6,5 horas principales en la Sesión 9. El módulo define un Resultado de Aprendizaje (RA) marco general: *«Aplica medidas de seguridad en el uso de dispositivos eléctricos y electrónicos»*.
*   **Propuesta de ingeniería didáctica:** Se desagrega el objetivo marco en **5 Resultados de Aprendizaje (RA) observables**, estructurando la formación en torno a inspecciones visuales pre-servicio, protocolos de carga ventilada de baterías, manipulación segura de conectores e interruptores de emergencia, señalización de superficies húmedas y selección de Equipos de Protección Individual (EPI).

> **Propósito del Bloque 5:** Capacitar al personal operario de limpieza sin conocimientos previos en electricidad o robótica para identificar, evaluar y neutralizar los riesgos eléctricos, mecánicos y químicos derivados del uso de robots auxiliares y estaciones de carga (RD 1215/1997, NTP 617 y NTP 481 del INSST), aplicando estrictamente los protocolos de parada de emergencia, balizamiento de zonas mojadas y mantenimiento preventivo seguro, con la prohibición absoluta de realizar manipulaciones internas o reparaciones de componentes electrificados.

### Resultados de Aprendizaje Observables (RA)

*   **RA5.1 (Seguridad Eléctrica y Verificación Inicial):** Inspeccionar visualmente el estado del cableado de red, conectores, tomas de corriente y marcado CE de los equipos y estaciones de carga conforme al *RD 1215/1997*, identificando signos de deterioro, humedad o deformación antes de realizar la conexión a la red eléctrica.
*   **RA5.2 (Carga y Manejo Seguro de Baterías):** Aplicar las normas de seguridad técnica en estaciones de acoplamiento y puntos de recarga manual (*NTP 617 del INSST*), asegurando la adecuada ventilación, la ausencia de focos de ignición y el acoplamiento sin riesgo de chispa o cortocircuito.
*   **RA5.3 (Sistemas de Seguridad Integrados):** Comprobar y operar con precisión los dispositivos de seguridad activa y pasiva integrados en el robot (pulsador de parada de emergencia, interruptores de seguridad en empuñaduras, parada automática por desprendimiento de vacío o sobrecarga y sensores de colisión) siguiendo las instrucciones de *Kärcher* e *iRobot*.
*   **RA5.4 (Señalización y Acondicionamiento del Entorno):** Ejecutar las pautas de orden, limpieza y balizamiento preventivo (*NTP 481 del INSST*) en las áreas de limpieza en húmedo y zonas de paso, instalando señalización visual de peligro por suelo resbaladizo y delimitando los bordes de caída o escaleras.
*   **RA5.5 (Uso de EPIs y Límites de Intervención):** Seleccionar y utilizar correctamente los Equipos de Protección Individual (EPI) obligatorios (guantes impermeables/antideslizantes y calzado de seguridad con suela antideslizante) durante las tareas de llenado, purga y limpieza externa, respetando de forma rigurosa los límites de intervención permitidos al usuario.

---

## 2. Marco Conceptual: Seguridad Eléctrica, Prevención y Uso Seguro

Para garantizar una asimilación clara por parte de personas sin formación técnica previa, la fundamentación teórica se apoya en **tres pilares normativos e institucionales del INSST** y en los manuales de los fabricantes de referencia (*Kärcher KIRA B 50* e *iRobot Roomba*).

### 2.1 Marco Normativo de Prevención de Riesgos Laborales (PRL)

1.  **Real Decreto 1215/1997 (Guía Técnica del INSST):** Establece las disposiciones mínimas de seguridad y salud para la utilización de los equipos de trabajo. Exige que todo equipo eléctrico cuente con marcado CE, se utilice exclusivamente para las funciones previstas por el fabricante, disponga de dispositivos de parada de emergencia accesibles y sea sometido a comprobaciones iniciales y periódicas antes de cada turno de trabajo.
2.  **NTP 617 del INSST (Locales de Carga de Baterías):** Modela las pautas de prevención en las zonas de recarga de acumuladores eléctricos. Destaca los riesgos de choque eléctrico, sobrecalentamiento, incendios por cortocircuito y proyección de sustancias corrosivas, estableciendo la necesidad de espacios secos, bien ventilados y libres de materiales inflamables.
3.  **NTP 481 del INSST (Orden y Limpieza en Lugares de Trabajo):** Regula el acondicionamiento preventivo de los espacios para evitar caídas, tropiezos y golpes. Obliga a señalizar y delimitar las zonas donde el fregado robotizado deje películas de agua sobre el suelo mediante franjas de seguridad y paneles de advertencia.

### 2.2 Riesgos Eléctricos y Verificación de Conexiones (Clase I y Grado IPX3)

El trabajo con robots de limpieza húmeda (fregadoras industriales) implica la coexistencia de **alta tensión de red (230 V CA) y fluidos conductores (agua y detergente)**.

*   **Clase de Protección I y Toma a Tierra:** Como se especifica en el *Manual de la Kärcher KIRA B 50*, los cargadores integrados deben conectarse exclusivamente a enchufes e instalaciones dotadas de toma de tierra de protección conforme a la norma *IEC 60825-1 / IEC 60364-1*. Queda prohibido el uso de adaptadores sin tierra o bases múltiples sin protección.
*   **Grado de Protección IPX3:** El chasis de la máquina está protegido contra agua de lluvia o salpicaduras en un ángulo de hasta 60° respecto a la vertical. No obstante, **está estrictamente prohibido limpiar el robot o la estación de acoplamiento con mangueras o hidrolimpiadoras de alta presión**, ya que el agua a presión penetra en las juntas arruinando el aislamiento eléctrico.
*   **Inspección Previa del Cableado:** Antes de enchufar el conector IEC al puerto de carga o a la red, el operario debe verificar que la cubierta del cable no presente aplastamientos, peladuras ni marcas de quemadura. Nunca debe manipularse el cable o el enchufe con las manos húmedas o sobre un suelo mojado.

### 2.3 Manejo Seguro y Carga de Baterías (LiFePO4 y Ion-Litio)

Las baterías acumuladoras almacenan una elevada densidad energética en corriente continua (25,6 V / 160 Ah en *KIRA B 50* y 14,4 V en *iRobot Roomba*).

*   **Prevención de Cortocircuitos y Sobrecalentamiento:** Un cortocircuito entre los bornes de la batería puede provocar la descarga instantánea de cientos de amperios, originando un arco eléctrico, chispas e incendio. Queda prohibido depositar herramientas metálicas (llaves, destornilladores) sobre la carcasa del robot o las baterías.
*   **Carga Ventilada y Superficies Secas:** Siguiendo la *NTP 617 del INSST*, el proceso de carga (ya sea autónomo en *Docking Station* o manual por cable) debe realizarse en un área seca, limpia y con ventilación natural o forzada suficiente para disipar el calor generado. Durante la carga, el robot permanece inoperativo por seguridad lógica interna.
*   **Baterías Dañadas o Fugas de Electrolito:** Si la batería presenta deformaciones, grietas o desprende olor inusual, el operario debe abstenerse de conectarla, desconectar el cargador de la red y notificar la incidencia al Servicio Técnico. En caso de contacto accidental con fluidos internos, se lavará inmediatamente la zona con abundante agua corriente durante 15 minutos.

### 2.4 Dispositivos de Seguridad Integrados en los Robots

Los robots auxiliares incorporan subsistemas redundantes diseñados para interrumpir la marcha en milisegundos ante una situación de peligro:

```
+-----------------------------------------------------------------------------------+
|                        DISPOSITIVOS DE SEGURIDAD INTEGRADOS                       |
+-----------------------------------------------------------------------------------+
|  DISPOSITIVO DE SEGURIDAD  |  MECANISMO DE ACCIÓN  |  EFECTO EN EL ROBOT           |
+----------------------------+-----------------------+------------------------------+
| Pulsador Parada Emergencia | Seta roja rearmable   | Detención inmediata de       |
| (Kärcher KIRA B 50)        | por giro (mecánico).  | tracción, cepillos y vacío.  |
+----------------------------+-----------------------+------------------------------+
| Interruptores de Seguridad | Mandos de contacto en | Si se sueltan en modo manual,|
| (Empuñaduras de control)   | el manillar principal.| el robot frena al instante.  |
+----------------------------+-----------------------+------------------------------+
| Parada por Caída de Vacío  | Sensor inductivo en   | Apaga la turbina si el nivel |
| / Flotador de Depósito     | el depósito suelto.   | de agua sucia llega al límite|
+----------------------------+-----------------------+------------------------------+
| Sensores Láser / LiDAR     | Emisión Clase 1       | Detectan obstáculos móviles  |
| y Ultrasonidos             | (Inofensiva vista).   | y frenan a 10 cm del objeto. |
+----------------------------+-----------------------+------------------------------+
```

### 2.5 Acondicionamiento del Entorno, Balizamiento y EPIs Obligatorios

*   **Señalización de Peligro por Suelo Mojado (*NTP 481*):** Durante las rutinas de fregado autónomo, la máquina aplica agua y detergente. Aunque el labio trasero (*squeegee*) seca el 95% de la superficie, la humedad residual representa un riesgo directo de resbalón. Es obligatorio colocar paneles triangulares de advertencia (*«Atención: Suelo Mojado»*) en los accesos al área de trabajo.
*   **Balizamiento de Zonas de Riesgo:** En áreas cercanas a escaleras, rampas con pendiente >6% o ventanales transparentes hasta el suelo, deben colocarse barreras físicas fijas o cinta de señalización con franjas amarillas y negras inclinadas a 45° (*RD 485/1997*).
*   **Equipos de Protección Individual (EPI):**
    1.  **Guantes impermeables de nitrilo/caucho:** De uso obligatorio durante la manipulación de detergentes concentrados, llenado de depósitos y purga de agua sucia.
    2.  **Calzado de seguridad antideslizante:** Con puntera reforzada y suela con grabado marcado para evitar caídas sobre pavimentos húmedos.

---

## 3. Matriz Comparativa de Riesgos y Medidas Preventivas por Categoría de Robot

| Característica / Riesgo | Robot Profesional Fregador (Kärcher KIRA B 50) | Robot Doméstico/Ofimático (iRobot Roomba Serie 600/i) | Robot Educativo / Simulador (Webots / Create 3) |
| :--- | :--- | :--- | :--- |
| **Nivel de tensión y energía** | Alimentación 230V CA para carga; batería interna LiFePO4 de 25,6V / 160Ah (alto amperaje). | Alimentación 220V CA en fuente Home Base; batería interna Ion-Litio de 14,4V. | Tensión de alimentación de ordenador (5V/12V CC) o entorno 100% simulado en software. |
| **Riesgo de agua y humedad** | Elevado: manejo de 55 L de agua limpia/sucia. Riesgo de cortocircuito por vertido accidental. | Nulo/Muy bajo: aspiración en seco exclusivamente. Riesgo al aspirar líquidos por error. | Inexistente: entorno virtual en monitor sin contacto con fluidos reales. |
| **Dispositivos de seguridad** | Pulsador seta de emergencia, interruptor de manillar, baliza LED 360°, bocina de aviso. | Parachoques mecánico con microinterruptor, sensores de desnivel por infrarrojos. | Botón virtual de 'RESET' o 'STOP' en la interfaz del simulador 3D. |
| **Riesgo de atropello/atrapamiento**| Peso de 220 kg en lleno y velocidad de 4,3 km/h. Riesgo de aplastamiento de pies o atrapamiento. | Peso ligero (3,5 kg). Riesgo de tropiezo por presencia en pasillos de paso. | Inexistente en la persona; riesgo virtual de colisión entre objetos 3D. |
| **Protección contra incendios** | Carga en zonas ventiladas conforme a NTP 617; distancia a materiales inflamables. | Carga en base fija aislada; evitar alfombras tupidas debajo de la Home Base. | Protección estándar del puesto informático (protección contra sobretensiones). |
| **EPIs requeridos para el uso** | Guantes de nitrilo, calzado antideslizante con puntera de seguridad y ropa ajustada. | Calzado cómodo cerrado de trabajo; sin requerimientos de EPIs químicos. | Sin requerimientos de EPIs de seguridad industrial. |

---

## 4. Secuencia Didáctica y Temporalización (420 minutos / 7,0 horas)

La programación del **Bloque 5** contempla una duración oficial de **7,0 horas (420 minutos)** (0,5 h al final de la Sesión 8 y 6,5 h principales en la Sesión 9). Siguiendo el criterio metodológico de los bloques anteriores, se contemplan **dos descansos pedagógicos de 15 minutos (30 minutos en total)** tras dinámicas prácticas de taller, acumulando **390 minutos de trabajo efectivo**.

> **Nota de diseño:** *La inclusión de los 30 minutos de descanso dentro de las 7,0 horas lectivas del bloque es una propuesta didáctica pendiente de confirmación por la dirección del centro.*

```
+---------------------------------------------------------------------------------------------------+
| HORARIO  | BLOQUE / ACTIVIDAD            | OBJETIVO PEDAGÓGICO                  | TIEMPO EFECTIVO |
+---------------------------------------------------------------------------------------------------+
| 08:00    | Actividad 0: Rally de Riesgos | Diagnosticar ideas previas sobre PRL  | 30 min          |
| 08:30    | Actividad 1: Seguridad Eléctrica| Inspeccionar cables, tomas y tierra  | 60 min          |
| 09:30    | Pausa / Descanso Pedagógico 1 | Descanso activo de atención          | 15 min (Pausa)  |
| 09:45    | Actividad 2: Carga de Baterías| Aplicar protocolo de carga ventilada | 75 min          |
| 11:00    | Actividad 3: Dispositivos     | Verificar setas y paradas de emergencia| 60 min        |
| 12:00    | Pausa / Descanso Pedagógico 2 | Descanso activo de atención          | 15 min (Pausa)  |
| 12:15    | Actividad 4: Balizamiento/EPIs| Instalar señales y usar EPIs         | 60 min          |
| 13:15    | Actividad 5: Auditoría PRL    | Resolver caso práctico en nave real  | 75 min          |
+---------------------------------------------------------------------------------------------------+
| TOTAL WORKSHOP (390 MINUTOS TRABAJO EFECTIVO + 30 MINUTOS PAUSAS = 420 MINUTOS TOTAL)              |
+---------------------------------------------------------------------------------------------------+
```

---

## 5. Desarrollo Práctico de cada Actividad

### Actividad 0: Diagnóstico Inicial — "Rally de Identificación de Riesgos y Mala Praxis" (30 min)

*   **Materiales:** 12 tarjetas ilustradas con escenas de uso correcto e incorrecto de equipos de limpieza (ej. operario conectando un enchufe húmedo, robot sin cartel de suelo mojado junto a escaleras, batería cargando sobre un trapo inflamable, uso de manguera a presión sobre la pantalla táctil).
*   **Pasos:**
    1. El docente organiza a los alumnos en grupos de 3 y distribuye las tarjetas.
    2. Los equipos clasifican las imágenes en dos paneles de aula: *«Práctica Segura»* o *«Riesgo Laboral / Mala Praxis»*, identificando de forma verbal el peligro detectado.
    3. Puesta en común guiada por el docente sin calificar, destacando las concepciones erróneas más frecuentes.
*   **Resultado esperado:** Reconocimiento inicial de que la electricidad y el agua requieren protocolos estrictos de separación y verificación previa.

### Actividad 1: Inspección de Seguridad Eléctrica conforme al RD 1215/1997 (60 min)

*   **Materiales:** Extractos de la *Guía Técnica del RD 1215/1997 (INSST)*, cables de red con conectores IEC, tomas de corriente Schuko con toma a tierra, multímetro básico de demostración para el docente y Ficha de Inspección Eléctrica 1.
*   **Pasos:**
    1. Exposición teórica breve (15 min): Explicación de la Clase de Protección I, la importancia de la toma de tierra y los peligros del agua en enchufes.
    2. Taller de inspección visual pre-servicio (30 min): Por Parejas, los alumnos examinan 4 muestras de cables y conectores (dos en perfecto estado, uno con cubierta aplastada y otro con clavija deformada), cumplimentando la checklist de seguridad (marcado CE, ausencia de humedad, aislamiento continuo).
    3. Síntesis y protocolo de descarte (15 min): Identificar las acciones a realizar cuando se detecte un cable defectuoso (retirar del servicio, etiquetar como "NO USAR" y reportar).
*   **Resultado esperado:** El alumnado adquiere la rutina sistemática de revisar el cableado antes de cualquier conexión eléctrica.

### Actividad 2: Protocolo de Carga Segura de Baterías conforme a la NTP 617 (75 min)

*   **Materiales:** Extracto de la *NTP 617 del INSST*, infografía de la estación de acoplamiento (*Kärcher KIRA B 50*) y base de carga (*iRobot Home Base*), carteles de prohibición de fumar/fuego e indicadores de ventilación. Ficha 2.
*   **Pasos:**
    1. Exposición teórica (20 min): Explicación del comportamiento de las baterías LiFePO4 y Ion-Litio, disipación de calor, riesgos de cortocircuito por objetos metálicos e importancia de la ventilación en zonas de recarga.
    2. Simulación de acondicionamiento del punto de carga (35 min): En subgrupos, los alumnos diseñan sobre el plano del taller el *«Rincón de Carga Seguro»*, ubicando la base sobre superficie seca, delimitando 1 metro libre perimetral, colocando la señalización de prohibición de fuego y verificando la rejilla de ventilación.
    3. Práctica de conexión/desconexión (20 min): Ejecutar la secuencia segura: conectar primero el cable al puerto del robot, luego enchufar a la red; para desconectar, desenchufar primero la red y luego el puerto del robot.
*   **Resultado esperado:** Interiorización de la secuencia correcta de recarga sin generar arcos eléctricos ni acumulación térmica.

### Actividad 3: Verificación Práctica de Dispositivos de Seguridad Integrados (60 min)

*   **Materiales:** Robot profesional (*Kärcher KIRA B 50*) o sustituto didáctico con pulsador seta de emergencia rearmable, interruptores de seguridad en empuñaduras y manual de usuario. Ficha 3.
*   **Pasos:**
    1. Demostración técnica docente (15 min): Explicación del funcionamiento de la seta de parada de emergencia y los interruptores de hombre muerto en el manillar.
    2. Práctica guiada de rearme y comprobación (30 min): En parejas, los alumnos ejecutan el protocolo de verificación de seguridad:
        *   Presionar la seta de emergencia y verificar el bloqueo inmediato del equipo.
        *   Rearmar la seta girándola en el sentido de las agujas del reloj.
        *   Simular la liberación del manillar en modo manual comprobando que el freno electromagnético actúa en menos de 1 segundo.
    3. Puesta en común sobre fallos bloqueantes (15 min).
*   **Resultado esperado:** Operaciones fluidas de activación y rearme de paradas de emergencia sin vacilaciones.

### Actividad 4: Balizamiento, Señalización de Suelos Mojados y Uso de EPIs (60 min)

*   **Materiales:** Paneles triangulares de advertencia (*«Atención: Suelo Mojado»*), cinta de balizamiento amarilla/negra a 45°, guantes impermeables de nitrilo, calzado de seguridad con suela antideslizante y Ficha 4 (*NTP 481 / RD 485/1997*).
*   **Pasos:**
    1. Exposición teórica (15 min): Importancia de la NTP 481 en la prevención de resbalones y selección de EPIs químicos/mecánicos para el operario.
    2. Ejercicio de balizamiento en taller (30 min): Los alumnos delimitan una zona de fregado simulada, colocando paneles de advertencia en los dos extremos del pasillo y asegurando que las zonas con riesgo de caída (escaleras adyacentes) queden cerradas por cinta amarilla/negra.
    3. Prueba de equipamiento de EPIs (15 min): Ajuste correcto de guantes de nitrilo y comprobación del agarre del calzado de seguridad.
*   **Resultado esperado:** Montaje completo de un entorno de trabajo protegido y señalizado según la normativa del INSST.

### Actividad 5: Caso Práctico Integrador — "Auditoría de Seguridad en la Planta Logística" (75 min)

*   **Materiales:** Plano simplificado y memoria descriptiva del supuesto ficticio *"Planta Logística del Henares"*, con zonas de carga de baterías, pasillos de fregado, accesos a muelles y rampas del 8%. Ficha de Auditoría PRL.
*   **Pasos:**
    1. Presentación del caso ficticio (10 min): La planta logística va a incorporar dos robots fregadores *KIRA B 50*. El alumnado debe diseñar la auditoría de seguridad preventiva.
    2. Trabajo en equipo (45 min): Los alumnos responden a la ficha resolviendo:
        *   Identificación de 3 puntos de riesgo eléctrico o mecánico en la nave.
        *   Diseño del protocolo de carga de baterías cumpliendo la NTP 617.
        *   Pautas de balizamiento de la rampa del 8% (que supera el límite autónomo del 6%).
        *   Selección de EPIs y delimitación de tareas prohibidas para el operario.
    3. Evaluación y autoevaluación con rúbrica (20 min).
*   **Resultado esperado:** Solución integral de prevención de riesgos argumentada en la normativa técnica oficial.

---

## 6. Alternativas Didácticas sin Robot Físico (Simuladores 3D y Recursos Virtuales)

Para centros educativos que no dispongan del robot profesional en el aula, las prácticas de seguridad se adaptan mediante entornos virtuales y simulación:

*   **Simulador Webots (Cyberbotics):** Recreación de escenarios de limpieza 3D donde se simula la activación remota de la parada de emergencia, la pérdida de señal de batería y la delimitación de *«Zonas Prohibidas»* virtuales (*Keep-out zones*) alrededor de barreras o zonas peligrosas.
*   **iRobot Create 3 Gazebo Stack:** Simulación de la respuesta del robot ante colisiones mecánicas (*bumper*) y pérdida de contacto con la base de carga, analizando los códigos de estado transmitidos por software.
*   **Láminas de Inspección Visual de Conectores e Infografías Interactivas:** Análisis de imágenes en alta resolución para la detección de microfisuras en aislantes, desgaste de contactos y montajes de estaciones de acoplamiento.

---

## 7. Errores Habituales del Alumnado sin Conocimientos Previos

```
+-----------------------------------------------------------------------------------+
|                        MATRIZ DE ERRORES HABITUALES Y CORRECCIÓN                  |
+-----------------------------------------------------------------------------------+
| CONCEPCIÓN ERRÓNEA / ERROR           | RIESGO REAL EN EL TALLER  | CORRECCIÓN PEDAGÓGICA |
+--------------------------------------+---------------------------+-----------------------+
| "Como el robot trabaja a batería, no | La carga a 230V puede     | Explicar la Clase I e |
| hay riesgo de descarga eléctrica."   | causar choque grave si el | exigir inspección de  |
|                                      | cable o toma fallan.      | aislamiento previa.   |
+--------------------------------------+---------------------------+-----------------------+
| "Para limpiar el robot por fuera,    | El agua a presión entra   | Demostrar el grado    |
| se le puede dar con la manguera."    | en la electrónica (IPX3). | IPX3: limpiar solo    |
|                                      |                           | con paño húmedo.      |
+--------------------------------------+---------------------------+-----------------------+
| "El robot seca solo, no hace falta   | La humedad residual crea  | Exigir paneles de     |
| poner carteles de suelo mojado."     | riesgo de resbalón (PRL). | «Suelo Mojado» según  |
|                                      |                           | la NTP 481 siempre.   |
+--------------------------------------+---------------------------+-----------------------+
| "Si el robot no enciende, se destornilla| Riesgo de electrocución | Reitera la prohibición|
| la tapa para ver si un cable saltó." | o anulación de garantía.  | de manipulación interna|
|                                      |                           | (Servicio Técnico).   |
+--------------------------------------+---------------------------+-----------------------+
```

---

## 8. Rúbrica de Evaluación del Bloque 5 (Cuatro Niveles de Desempeño)

| Criterio Observable | Nivel 1: Inicial / Necesita Apoyo | Nivel 2: En Desarrollo | Nivel 3: Competente | Nivel 4: Avanzado / Autónomo |
| :--- | :--- | :--- | :--- | :--- |
| **1. Verificación de Seguridad Eléctrica** *(RA5.1)* | Ignora la revisión de cables o intenta conectar conectores húmedos/dañados. | Revisa visualmente el cable pero no identifica el marcado CE o la toma de tierra. | Inspecciona el cableado, tomas y marcado CE según el RD 1215/1997 antes de conectar. | Argumenta los criterios de aislamiento y Clase I, aplicando protocolos de descarte de cables. |
| **2. Protocolo de Carga de Baterías** *(RA5.2)* | Carga el equipo en zonas húmedas o acumula materiales inflamables sobre la base. | Aplica la secuencia de carga pero olvida verificar la ventilación del espacio (*NTP 617*). | Acondiciona el punto de carga en zona seca y ventilada, ejecutando la conexión segura. | Diseña rincones de carga óptimos conforme a la NTP 617, previniendo cortocircuitos y fuego. |
| **3. Operación de Dispositivos de Seguridad** *(RA5.3)* | Desconoce la función de la seta de emergencia o no sabe rearmarla tras su activación. | Opera la seta de emergencia pero vacila al comprobar los interruptores de hombre muerto. | Comprueba y rearma la parada de emergencia e interruptores de seguridad según el manual. | Evalúa la respuesta de los sistemas de seguridad pasivos y activos ante fallos bloqueantes. |
| **4. Señalización y Balizamiento del Entorno** *(RA5.4)* | Omite la señalización de suelos mojados o permite el paso cerca de escaleras. | Coloca carteles de suelo mojado pero no delimita zonas de riesgo con cinta de balizamiento. | Baliza áreas de trabajo y coloca paneles de advertencia conforme a la NTP 481. | Optimiza la señalización preventiva en entornos complejos ( rampas, ventanales, pasillos). |
| **5. Uso de EPIs y Mantenimiento Seguro** *(RA5.5)* | Manipula productos químicos sin guantes o pretende realizar reparaciones internas. | Utiliza EPIs básicos pero vacila al delimitar las tareas prohibidas al operario. | Emplea guantes de nitrilo y calzado antideslizante, respetando los límites de usuario. | Justifica la selección de EPIs e interioriza la prohibición de manipulación interna. |

---

## 9. Materiales a Producir para EduSDK y Decisiones Pendientes

### Materiales para la Plataforma EduSDK

1.  **Guión Docente del Bloque 5:** Manual de organización de taller con pautas de prevención y soluciones del supuesto integrador.
2.  **Unidad Didáctica Ilustrada de Seguridad y PRL:** Texto redactado en lenguaje claro con infografías sobre marcado CE, Clase I, NTP 617 y NTP 481.
3.  **Cuadernillo de Fichas de Trabajo (Fichas 0 a 5):** Plantillas de inspección eléctrica, checklists de carga de baterías y auditoría de seguridad.
4.  **Set de Carteles Didácticos de Aula:** Réplicas de señales de advertencia (*Suelo Mojado*, *Prohibido Fumar*, *Riesgo Eléctrico*).

### Decisiones Pendientes de Validación Docente

*   **Validación de descansos pedagógicos:** Confirmación por la dirección académica de la inclusión de los 30 minutos de descanso dentro de las 7,0 horas lectivas oficiales.
*   **Disponibilidad de taller electrificado:** Confirmación de que el aula de formación cuenta con bases de enchufe con toma de tierra verificada e interruptor diferencial de alta sensibilidad (30 mA) para las prácticas.

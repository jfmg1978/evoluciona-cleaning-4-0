# Ingeniería Didáctica del Bloque 2: Identificación de Componentes de Dispositivos Auxiliares de Limpieza

## 1. Contextualización Didáctica y Resultados de Aprendizaje Observables

El **Bloque 2** del módulo **ECL-M07-TDI** (*«Automatización básica y robótica auxiliar aplicada a servicios de limpieza»*, perteneciente a la iniciativa Evoluciona Cleaning 4.0) profundiza en el reconocimiento físico, estructural y funcional de los componentes que integran los robots auxiliares de limpieza. Esta unidad didáctica se sitúa inmediatamente después del Bloque 1, en el cual el alumnado comprendió el papel del robot como un equipo de trabajo en esquema de tareas en paralelo y la imperativa necesidad de supervisión humana.

### Distinción entre Requisitos Originales del Módulo y Propuesta Didáctica

*   **Requisitos originales de la programación (Módulo ECL-M07-TDI):** Asignación total de **7,0 horas lectivas (420 minutos)** desglosadas en la programación oficial en dos sesiones contiguas: 0,5 horas al final de la Sesión 2 y 6,5 horas en la Sesión 3. El módulo establece un Resultado de Aprendizaje (RA) marco general: *«Identifica componentes básicos de dispositivos auxiliares»*.
*   **Propuesta de ingeniería didáctica:** Para garantizar una evaluación objetiva y un aprendizaje progresivo en el taller, se propone desagregar el objetivo marco en **5 Resultados de Aprendizaje (RA) observables**, estructurando las actividades en torno a la exploración física, la simulación virtual y el mantenimiento preventivo de primer nivel.

> **Propósito del Bloque 2:** Capacitar al personal operario sin conocimientos previos para identificar, localizar y describir la función de los subsistemas externos e interactivos de un robot auxiliar de limpieza (sensores, actuadores, baterías, tracción, depósitos e interfaces de comunicación), ejecutando exclusivamente las tareas de mantenimiento preventivo de primer nivel autorizadas por los manuales de los fabricantes, sin realizar ninguna manipulación interna de componentes ni asumir funciones de reparación técnica.

### Resultados de Aprendizaje Observables (RA)

*   **RA2.1 (Sensores y Percepción):** Identificar visualmente y clasificar los tipos de sensores presentes en robots profesionales y domésticos (LiDAR/láser, ultrasonidos, sensores de desnivel, parachoques e infrarrojos), explicando su función operativa en la prevención de colisiones y caídas.
*   **RA2.2 (Actuadores y Tracción):** Describir los actuadores mecánicos y elementos de desplazamiento (motores de ruedas motrices, ruedas locas, cabezales de cepillos cilíndricos/rotativos y turbinas de aspiración), relacionando cada componente con el método de limpieza seco o húmedo.
*   **RA2.3 (Alimentación Energética y Carga):** Explicar el funcionamiento de la batería integrada y la estación de acoplamiento, ejecutando la secuencia de conexión/desconexión y recarga segura conforme a las pautas de prevención de riesgos eléctricos e instrucciones del fabricante.
*   **RA2.4 (Depósitos e Interfaz de Avisos):** Reconocer la función y manejo de los depósitos de fluidos y residuos (agua limpia, agua sucia, suciedad gruesa y detergente), e interpretar los avisos ópticos, acústicos y alertas en pantalla táctil o indicadores LED.
*   **RA2.5 (Mantenimiento Básico Permitido):** Ejecutar las operaciones de conservación de primer nivel autorizadas para el personal operario (limpieza de sensores con paño seco/húmedo, vaciado y enjuague de depósitos, e inspección/cambio de filtros y cepillos desgastados), empleando listas de comprobación según el modelo de equipo.

---

## 2. Marco Conceptual: Componentes de Dispositivos Auxiliares de Limpieza

Para facilitar la asimilación del contenido por parte de personas sin conocimientos previos de tecnología o robótica, las explicaciones teóricas utilizan **analogías funcionales intuitivas**. Se establece que un robot auxiliar de limpieza funciona como un organismo mecánico donde cada componente cumple un rol equivalente a los sentidos, músculos o pulmones humanos.

### 2.1 Sensores (Los "Sentidos" del Robot)

Los sensores son dispositivos electrónicos encargados de percibir el entorno y transformar los estímulos físicos en señales eléctricas para que la unidad de control tome decisiones de navegación segura.

*   **Sensores ópticos y escáneres LiDAR (Láser):** Funcionan como la "vista a larga distancia" del robot. Como se documenta en el *Manual de Usuario de la Kärcher KIRA B 50*, los escáneres láser emiten ráfagas de luz invisible de Clase 1 (seguras para la vista humana según IEC 60825-1:2014) en un rango de 360°, midiendo el tiempo que tarda la luz en rebotar contra paredes u objetos. Permiten construir mapas del espacio y mantener distancias de trabajo de hasta 10 cm con las paredes.
*   **Sensores de ultrasonidos:** Actúan como un "ecolocalizador" (similar al radar de los murciélagos). Emiten ráfagas de sonido inaudibles que rebotan en objetos transparentes o reflectantes (como mamparas de cristal o escaparates) que el láser podría atravesar, garantizando que el equipo reduzca la velocidad antes de aproximarse.
*   **Sensores de desnivel (*Cliff Sensors*):** Ubicados en la parte inferior del chasis (ampliamente detallados en las *Guías del Usuario de iRobot Roomba*). Emiten haces infrarrojos hacia el suelo. Si el suelo "desaparece" (por ejemplo, al llegar a una escalera o hueco de ascensor), el sensor no recibe el rebote y ordena la detención inmediata del robot.
*   **Sensores de impacto o parachoques (*Bumper*):** Corresponden al "sentido del tacto". Consisten en una carcasa frontal basculante equipada con microinterruptores. Ante un obstáculo no detectado ópticamente (como la pata fina de una silla), la carcasa se desplaza ligeramente y activa el freno de emergencia o el cambio de trayectoria.
*   **Sensores de nivel de líquido y flotadores:** Situados en los depósitos de agua limpia y agua sucia de las fregadoras industriales (Kärcher KIRA B 50). Detectan cuando el depósito de agua sucia está lleno mediante un flotador o sensor inductivo, deteniendo automáticamente la turbina de aspiración para evitar que el agua penetre en el motor eléctrico.

### 2.2 Actuadores y Tracción (Los "Músculos y Extremidades")

Los actuadores son los motores y componentes electromecánicos encargados de ejecutar las acciones físicas de movimiento y limpieza.

*   **Motores de tracción y ruedas:** Proporcionan la tracción y dirección. En equipos industriales como la *Kärcher KIRA B 50*, el sistema cuenta con dos ruedas traseras motrices de gran diámetro (200 mm) con recubrimiento de poliuretano de alta adherencia y una rueda delantera direccional (100 mm). En robots domésticos u ofimáticos (*iRobot Roomba*), constan de dos ruedas laterales con suspensión articulada e independiente y una rueda loca (*caster*) frontal.
*   **Cabezal de cepillos:** Constituye el actuador de frotado. Puede albergar cepillos cilíndricos de rotación contrapuesta (ideales para barrer y fregar suelos estructurados) o discos planos de pulido. Asimismo, incluyen cepillos laterales integrados que giran para arrastrar la suciedad desde los rodapiés hacia el canal central de succión.
*   **Turbina de aspiración y labio de secado:** La turbina crea una depresión de vacío (entre 10,1 y 13,2 kPa en equipos profesionales) que succiona el aire y el agua sucia del suelo. En las fregadoras, el labio trasero de aspiración (*squeegee*), fabricado en goma de poliuretano o silicona, recoge el agua sobre el suelo para que la manguera la traslade al depósito de recuperación.

### 2.3 Sistema de Alimentación Energética y Carga (El "Corazón Eléctrico")

El sistema energético provee la corriente continua necesaria para poner en marcha los motores y sistemas lógicos del robot.

*   **Baterías de Litio (LiFePO4 / Li-Ion):** Los equipos profesionales como la *Kärcher KIRA B 50* integran baterías de fosfato de hierro y litio (LiFePO4) de 25,6 V y 160 Ah, proporcionando una autonomía de 3,5 horas de trabajo continuo. Los robots domésticos utilizan paquetes compactos de Ion-Litio de 14,4 V.
*   **Estación de acoplamiento (*Docking Station*) y Carga Manual:** La estación de acoplamiento automática permite al robot guiarse mediante un código de posición visual (código QR o barra fija instalada a 66 cm de altura) para aparcar de forma autónoma, recargar la batería, vaciar el depósito de agua sucia y rellenar agua limpia. En ausencia de estación, la recarga se realiza conectando el cable con conector IEC directamente al puerto de carga del equipo (*Kärcher KIRA B 50* / *iRobot Home Base*).
*   **Seguridad Eléctrica:** Siguiendo la *NTP 617 del INSST*, el proceso de carga debe realizarse en superficies secas, verificando que los cables no presenten peladuras ni deformaciones. Queda estrictamente prohibida la manipulación de los bornes internos o el desmontaje de la carcasa de las baterías.

### 2.4 Depósitos y Sistema Hidráulico/Aspiración (Los "Pulmones y Fluidos")

Exclusivos de los equipos de fregado o combinado.

*   **Depósito de agua limpia (fresca):** Almacena el agua clara utilizada para el fregado (capacidad de 55 litros en *KIRA B 50*). Incorpora un filtro de red para evitar la entrada de cal o impurezas a la barra de distribución.
*   **Depósito de agua sucia (recuperación):** Recibe el agua succionada del suelo. Incluye un tamiz protector de turbina para filtrar espumas y un filtro de pelusas.
*   **Depósito de suciedad gruesa:** Pequeño cajetín extractible (2 litros en *KIRA B 50*) situado en el cabezal de cepillos para retener grava, trozos de papel o residuos sólidos antes de la aspiración del agua.
*   **Depósito de detergente:** Contenedor independiente (5 litros) con sistema de dosificación automática (Dose) programable entre el 0% y el 3%.

### 2.5 Interfaz de Usuario y Sistema de Avisos (La "Voz y Rostro" del Robot)

Permite la interacción entre la persona operaria y la máquina.

*   **Pantalla táctil y menús:** Presente en equipos profesionales. Permite seleccionar perfiles de usuario (*Operador* o *Supervisor*), iniciar rutas programadas, ajustar la cantidad de agua y consultar tutoriales animados de mantenimiento.
*   **Indicadores luminosos y códigos de colores:** Luces LED perimetrales o de advertencia omnidireccional. Indican el estado operativo (Verde: funcionando correctamente; Amarillo/Naranja: advertencia o maniobra; Rojo: parada de emergencia o fallo bloqueante).
*   **Avisos acústicos y bocina:** Pitidos de aviso en marcha atrás, alarmas por atasco de cepillos y bocina configurable en cruces o salidas de pasillos.

### 2.6 Mantenimiento Básico Permitido al Usuario vs. Reparaciones Prohibidas

Siguiendo las directrices del *RD 1215/1997 (INSST)* y los manuales oficiales de *Kärcher* e *iRobot*, se acota estrictamente la intervención del personal operario de limpieza:

```
+-----------------------------------------------------------------------------------+
|                        LÍMITES DE INTERVENCIÓN DEL PERSONAL                       |
+-----------------------------------------------------------------------------------+
|  PERMITIDO AL OPERARIO (Primer Nivel)   |  PROHIBIDO AL OPERARIO (Servicio Técnico)|
+-----------------------------------------+-----------------------------------------+
| - Limpieza externa de ventanas ópticas  | - Desmontaje del chasis o carcasa del  |
|   y sensores con paño de microfibra.    |   equipo.                               |
| - Vaciado, purga y lavado de depósitos. | - Manipulación de baterías o celdas     |
| - Limpieza y cambio de filtros externos.|   electrónicas internas.                |
| - Extracción y limpieza de cepillos y   | - Modificación de circuitos eléctricos  |
|   labios de goma de aspiración.         |   o sustitución de motores.             |
| - Recarga de agua/detergente y cable.   | - Alteración de sensores de seguridad.  |
+-----------------------------------------------------------------------------------+
```

---

## 3. Matriz Comparativa de Componentes por Categoría de Robot

En la siguiente tabla se analizan las diferencias constructivas y funcionales entre las tres categorías de robots auxiliares estudiadas en el módulo:

| Característica / Componente | Robot Profesional Fregador (Kärcher KIRA B 50) | Robot Doméstico/Ofimático (iRobot Roomba Serie 600/i) | Robot Educativo / Simulador (Webots / Create 3) |
| :--- | :--- | :--- | :--- |
| **Entorno de aplicación** | Grandes superficies (hospitales, aeropuertos, centros comerciales, naves). | Oficinas, despachos, viviendas y zonas residenciales reducidas. | Aulas de formación, entornos virtuales 3D y simulación en ordenador. |
| **Tipo de limpieza** | Fregado y aspirado en húmedo continuo con secado inmediato. | Aspiración en seco de polvo y residuos sólidos ligeros. | Simulación virtual de trayectorias (sin capacidad física de limpieza). |
| **Sensores principales** | LiDAR 360°, escáneres láser de pendientes, ultrasonidos, sensores de nivel y cámara 3D. | Sensores infrarrojos de desnivel (*cliff*), parachoques mecánico e IR de acoplamiento. | Sensores virtuales emulados en software (bumper, distancia, odometría). |
| **Actuadores y Tracción** | 2 ruedas motrices industriales (Ø200mm) + 1 direccional, cepillos cilíndricos y turbina 630W. | 2 ruedas motrices con suspensión articulada + 1 rueda loca, cepillos extractores. | Motores virtuales de tracción diferencial y emisores de luz LED simular. |
| **Batería y Autonomía** | Batería LiFePO4 25.6V / 160Ah (3,5 h autonomía; 8 h tiempo de carga). | Batería Li-Ion compacta 14.4V (1,5 - 2 h autonomía; 3 h tiempo de carga). | Batería virtual emulada mediante temporizador de software. |
| **Depósitos y Agua** | 55 L agua limpia / 55 L agua sucia + 2 L suciedad gruesa + 5 L detergente. | Depósito seco único de 0,4 - 0,6 L para residuos de polvo con filtro plano. | Sin depósitos físicos ni almacenamiento de fluidos. |
| **Avisos e Interfaz** | Pantalla táctil a color de 7", baliza omnidireccional LED y avisos por voz/pantalla. | Aro luminoso LED de estado, códigos de sonido parpadeante e indicaciones por voz. | Consola de texto, interfaz gráfica en monitor y representaciones 3D. |
| **Mantenimiento diario** | Purga de agua sucia, lavado de depósito, limpieza de sensores y sustitución de labios. | Vaciado de depósito seco, sacudido de filtro y desenredo de pelos en cepillos. | Reinicio de la escena virtual, guardado de código y limpieza de teclado/pantalla. |

---

## 4. Secuencia Didáctica y Temporalización (420 minutos / 7,0 horas)

La programación del **Bloque 2** contempla una duración total de **7,0 horas (420 minutos)**. Siguiendo el criterio metodológico del Bloque 1, se plantean **dos descansos pedagógicos de 15 minutos (30 minutos en total)** tras bloques de trabajo práctico intenso, acumulando **390 minutos de trabajo efectivo en aula/taller**.

> **Nota de diseño:** *La inclusión de los 30 minutos de descanso dentro del cómputo de las 7,0 horas lectivas del bloque es una propuesta didáctica pendiente de confirmación por la dirección de estudios.*

```
+---------------------------------------------------------------------------------------------------+
| HORARIO  | BLOQUE / ACTIVIDAD            | OBJETIVO PEDAGÓGICO                  | TIEMPO EFECTIVO |
+---------------------------------------------------------------------------------------------------+
| 08:00    | Actividad 0: Rally Diagnóstico | Identificar ideas previas sobre piezas| 30 min          |
| 08:30    | Actividad 1: Sensores y Ojos   | Mapeo visual y funcional de sensores  | 90 min          |
| 10:00    | PAUSA / DESCANSO PEDAGÓGICO 1 | Pausa activa e hibridación             | (15 min)        |
| 10:15    | Actividad 2: Energía y Tracción| Seguridad eléctrica, carga y ruedas   | 90 min          |
| 11:45    | Actividad 3: Depósitos y Avisos| Hidráulica, vaciado e interfaz        | 75 min          |
| 13:00    | PAUSA / DESCANSO PEDAGÓGICO 2 | Pausa activa e hibridación             | (15 min)        |
| 13:15    | Actividad 4: Mantenimiento 1º N | Práctica de sustitución de consumibles| 60 min          |
| 14:15    | Actividad 5: Caso Integrador   | Evaluación de componentes y rúbrica   | 45 min          |
+---------------------------------------------------------------------------------------------------+
| TOTAL TIEMPO LECTIVO: 420 MINUTOS (7,0 HORAS) | TRABAJO EFECTIVO: 390 MINUTOS + 30 MIN DESCANSOS  |
+---------------------------------------------------------------------------------------------------+
```

### Detalle de las Actividades Aprendizaje

*   **Actividad 0: Diagnóstico inicial — "Rally de anatomía de máquinas" (30 min)**
    *   *Objetivo:* Evaluar los conocimientos previos del alumnado identificando piezas físicas reales o imágenes despiezadas de equipos de limpieza.
    *   *Tarea:* En parejas, los estudiantes reciben un juego de 10 tarjetas con imágenes de componentes (filtro, rueda, cámara, cepillo, batería, pantalla) y deben ubicarlas sobre la silueta de un robot sobre papel continuo.
    *   *Recursos:* Tarjetas visuales de componentes, siluetas impresas y rotuladores.
    *   *Evidencia:* Ficha de registro diagnóstico inicial.
*   **Actividad 1: Mapeo interactivo — "Los sentidos del robot: Sensores y Actuadores" (90 min)**
    *   *Objetivo:* Reconocer físicamente los sensores y actuadores en equipos reales (*KIRA B 50* / *Roomba*) o mediante el simulador 3D *Webots*.
    *   *Tarea:* Localizar las ventanas del escáner LiDAR, los sensores de desnivel y el parachoques. Simular en *Webots* la respuesta del robot al tapar un sensor o colocar un obstáculo transparente.
    *   *Recursos:* Equipos físicos disponibles, ordenador con simulador *Webots Cloud*, Ficha Práctica 1.
    *   *Evidencia:* Hoja de cotejo de localización de sensores y respuesta motora.
*   *Pausa / Descanso pedagógico 1 (15 min)*
*   **Actividad 2: Sistema energético — "Protocolo de carga y tracción segura" (90 min)**
    *   *Objetivo:* Aplicar las normas de seguridad eléctrica (NTP 617 / RD 1215/1997) en el manejo de baterías y verificar el estado de las ruedas.
    *   *Tarea:* Inspeccionar el cable de alimentación, simular el proceso de acoplamiento a la base de carga y comprobar la ausencia de suciedad incrustada en las ruedas motrices.
    *   *Recursos:* Cables IEC, cargadores, comprobadores visuales de banda de rodadura, Ficha Práctica 2.
    *   *Evidencia:* Registro de verificación de seguridad eléctrica y tracción.
*   **Actividad 3: Sistema hidráulico e interfaz — "Depósitos, fluidos y paneles de control" (75 min)**
    *   *Objetivo:* Identificar el circuito de agua limpia/sucia, la dosificación de detergente y la lectura de avisos en la pantalla táctil o indicadores LED.
    *   *Tarea:* Extraer e inspeccionar los depósitos de recuperación y suciedad gruesa. Reconocer el significado de las alertas luminosas (Luz roja = parada de emergencia; Alerta en pantalla = depósito lleno).
    *   *Recursos:* Depósitos de equipos o láminas despiezadas, guía de símbolos Kärcher/iRobot, Ficha Práctica 3.
    *   *Evidencia:* Cuestionario práctico de interpretación de señales y manejo de depósitos.
*   *Pausa / Descanso pedagógico 2 (15 min)*
*   **Actividad 4: Práctica de conservación — "Mantenimiento básico de primer nivel" (60 min)**
    *   *Objetivo:* Ejecutar con precisión las tareas de mantenimiento rutinario autorizadas para el personal operario sin abrir la carcasa del equipo.
    *   *Tarea:* Desmontar y lavar el filtro de agua limpia, limpiar las ventanas de los sensores con paño de microfibra y desmontar los cilindros de cepillos o faldones rascadores desgastados.
    *   *Recursos:* Paños de microfibra, limpiacristales neutro, repuestos de cepillos y labios, Ficha de checklist.
    *   *Evidencia:* Lista de comprobación de mantenimiento de primer nivel cumplimentada.
*   **Actividad 5: Caso práctico integrador — "Inspección técnica pre-servicio" (45 min)**
    *   *Objetivo:* Validar la competencia global del alumnado en la identificación de componentes y preparación del equipo antes de salir a servicio.
    *   *Tarea:* Resolver un supuesto práctico donde se entrega un robot con 3 anomalías simuladas (sensor sucio, depósito de agua sucia mal encajado y labio de secado invertido). El alumno debe identificarlas y corregirlas usando la rúbrica.
    *   *Recursos:* Equipo preparado con anomalías ficticias seguras o caso simulado, Rúbrica de evaluación.
    *   *Evidencia:* Ficha de resolución de inspección pre-servicio + Evaluación con rúbrica.

---

## 5. Fichas de Trabajos Prácticos y Alternativas sin Robot Físico

### Práctica 1: Mapeo de Sensores y Actuadores
*   **Materiales:** Robot profesional (*Kärcher KIRA B 50*), robot doméstico (*Roomba*) o acceso a *Webots Cloud*, paños de microfibra y Ficha de trabajo 2.1.
*   **Pasos:**
    1. Identificar visualmente la ubicación de los escáneres láser frontales/traseros y las ventanas de infrarrojos.
    2. Comprobar el estado de limpieza de los cristales protectores de los sensores.
    3. Inspeccionar el juego mecánico del parachoques frontal presionándolo suavemente con la mano.
    4. Girar manualmente las ruedas motrices (con el equipo apagado y freno desbloqueado) para verificar que no existan hilos ni plásticos enredados en el eje.
*   **Resultado esperado:** Reconocimiento sin errores de la ubicación de los 5 tipos de sensores principales y verificación de la libertad de movimiento de los actuadores.
*   **Criterio de comprobación:** El alumno señala sobre el equipo o simulador la ubicación exacta de cada sensor en menos de 3 minutos, explicando qué fallo ocurriría si se cubre con polvo.

### Práctica 2: Protocolo de Carga Segura y Verificación de Tracción
*   **Materiales:** Base de carga / cargador manual, cable de red IEC, comprobador visual de aislamiento y Ficha de trabajo 2.2.
*   **Pasos:**
    1. Inspeccionar visualmente el cable de alimentación en busca de cortes, grietas o deformaciones (cumplimiento *RD 1215/1997*).
    2. Limpiar los contactos de carga metálicos del robot y de la base utilizando un paño seco (nunca húmedo ni con limpia-metales).
    3. Conectar el cargador a la toma de corriente garantizando que la zona esté ventilada y libre de agua en el suelo (*NTP 617*).
    4. Verificar en la pantalla o en el aro LED que el símbolo de batería en carga se active correctamente.
*   **Resultado esperado:** Ejecución de una secuencia de recarga 100% segura sin exposición a riesgos eléctricos.
*   **Criterio de comprobación:** Comprobar que el alumnado desconecta la corriente antes de manipular el puerto de acoplamiento y que no utiliza agua cerca de los conectores.

### Práctica 3: Mantenimiento de Primer Nivel de Depósitos y Consumibles
*   **Materiales:** Depósitos de agua limpia/sucia, tamiz protector de turbina, repuestos de cepillos cilíndricos y labios de aspiración de goma.
*   **Pasos:**
    1. Retirar el filtro de partículas de suciedad gruesa del depósito de agua sucia y enjuagarlo bajo el grifo.
    2. Desmontar el tamiz protector de la turbina de aspiración girándolo en sentido antihorario (*Manual KIRA B 50*).
    3. Pulsar la tecla de desbloqueo del cabezal de cepillos, extraer el cilindro desgastado y colocar uno nuevo centrando el conector.
    4. Aflojar los tornillos de mariposa del labio de aspiración, extraer la tira de goma, girarla para aprovechar el borde no desgastado y volver a fijarla.
*   **Resultado esperado:** Sustitución de consumibles y limpieza de filtros sin forzar ningún mecanismo.
*   **Criterio de comprobación:** Comprobación del encaje correcto de las piezas sin holguras ni fuga de fluidos.

### 5.4 Alternativas Didácticas sin Robot Físico

En centros de formación que no dispongan de fregadoras robotizadas profesionales o robots domésticos en el aula, las prácticas se llevarán a cabo mediante las siguientes herramientas alternativas:

1.  **Simulador 3D Abierto Webots (Cyberbotics Ltd.):** Utilizando la plataforma web gratuita [webots.cloud](https://webots.cloud/), el alumnado puede interactuar con modelos emulados (*iRobot Create 3*, *Pioneer*, *TIAGo*). Permite visualizar en pantalla 3D los rayos del láser LiDAR, activar sensores de distancia y observar cómo el robot detiene sus ruedas al detectar un obstáculo virtual.
2.  **iRobot Create® 3 Simulator (iRobot Education):** Entorno de simulación virtual sobre navegador que expone los mismos componentes que el robot físico (sensores parachoques, aro luminoso LED, ruedas con encoder y respuesta de la base de carga).
3.  **Láminas Técnicas de Despiece Infográfico:** Uso de pósteres impresos en gran formato con el despiece explosionado de la fregadora *Kärcher KIRA B 50* e *iRobot Roomba*, donde cada componente lleva una etiqueta adhesiva reutilizable con velcro que el alumnado debe colocar correctamente.
4.  **Manuales Interactivos con Animaciones:** Proyección de las animaciones oficiales integradas en la pantalla táctil de Kärcher donde se muestra paso a paso la extracción de cepillos y filtros.

---

## 6. Errores Habituales del Alumnado y Orientaciones de Corrección

Durante la manipulación e identificación de componentes, el alumnado sin experiencia previa suele incurrir en una serie de errores recurrentes. A continuación se detallan las pautas de prevención y corrección para el equipo docente:

```
+---------------------------------------------------------------------------------------------------+
| ERROR HABITUAL DEL ALUMNADO             | CAUSA O CONCEPCIÓN ERRÓNEA    | ORIENTACIÓN DE CORRECCIÓN DOCENTE|
+---------------------------------------------------------------------------------------------------+
| 1. Intentar desmontar la carcasa        | Creencia de que el mantenimiento | Recordar el límite del RD 1215/97:|
|    protectora para ver la batería.       | incluye reparar circuitos.     | el operario solo realiza manteni-|
|                                         |                               | miento externo de primer nivel.   |
| 2. Limpiar las ventanas de los sensores | Uso de estropajos o productos | Demostrar que el estropajo raya  |
|    con estropajos abrasivos o detergente| agresivos que rayan el plástico| la óptica del láser. Usar solo   |
|    ácido.                               | protector.                    | paño de microfibra y limpiacristales|
| 3. Aplicar agua a presión o manguera    | Asumir que al ser una fregadora| Explicar que la electrónica superior|
|    sobre la pantalla y la parte superior| toda la máquina se puede mojar| solo resiste goteo leve (IPX3).   |
|    del robot.                           | libremente.                   | Usar paño levemente humedecido.   |
| 4. Tocarlos contactos metálicos de carga| Desconocimiento de riesgos     | Enseñar que la grasa de las manos |
|    con las manos sucias de grasa/agua.  | eléctricos o de corrosión.    | aisla los contactos y el agua puede|
|                                         |                               | causar cortocircuitos.            |
| 5. Confundir sensores ópticos con       | Temor a la violación de la    | Aclarar que los escáneres láser y |
|    cámaras de grabación de imagen.     | privacidad o vigilancia.      | ultrasonidos solo miden distancias|
|                                         |                               | sin grabar imágenes de personas.  |
+---------------------------------------------------------------------------------------------------+
```

---

## 7. Sistema de Evaluación: Rúbrica Matriz de 4 Niveles

La evaluación del Bloque 2 se realizará mediante observación directa de las prácticas de taller y la revisión de las fichas de trabajo, aplicando la siguiente matriz de rúbrica cualitativa:

| Criterio Evaluable | Nivel 1: Inicial / Necesita Apoyo | Nivel 2: En Desarrollo | Nivel 3: Competente | Nivel 4: Avanzado / Autónomo |
| :--- | :--- | :--- | :--- | :--- |
| **1. Identificación de Sensores y Actuadores** *(RA2.1 y RA2.2)* | Confunde los tipos de sensores o desconoce la función de los motores y cepillos. | Identifica sensores básicos (parachoques), pero le cuesta ubicar el LiDAR o explicar los actuadores. | Localiza y explica correctamente todos los sensores y actuadores en equipos reales o simuladores. | Justifica con precisión la respuesta del robot ante la obstrucción o fallo de cada sensor y actuador. |
| **2. Carga y Seguridad Eléctrica** *(RA2.3)* | Manipula cables de forma insegura o desconoce los riesgos de la estación de carga. | Realiza la conexión de carga pero olvida verificar previamente el estado del cable o contactos. | Ejecuta la secuencia de recarga de forma 100% segura siguiendo las normas del INSST y del manual. | Muestra autonomía completa en la verificación de seguridad eléctrica y resuelve dudas de sus compañeros/as. |
| **3. Manejo de Depósitos e Interfaz** *(RA2.4)* | Confunde los depósitos de agua limpia y sucia o desconoce el significado de los avisos LED. | Extrae los depósitos correctamente pero requiere ayuda para interpretar las alertas de la pantalla. | Extrae, vacía e interpreta las señales ópticas/acústicas y avisos de la pantalla según el manual. | Identifica anomalías en el flujo de fluidos a partir de los avisos del panel con rapidez y precisión. |
| **4. Mantenimiento Básico de 1º Nivel** *(RA2.5)* | Intenta reparaciones no permitidas o realiza la limpieza con materiales abrasivos. | Ejecuta el mantenimiento básico pero olvida consultar el checklist del fabricante. | Limpia sensores, filtros y sustituye cepillos/labios desgastados aplicando la lista de cotejo. | Ejecuta el mantenimiento de primer nivel con acabado profesional, fundamentando cada paso en el manual. |

---

## 8. Inventario de Recursos y Materiales a Producir para EduSDK

Para la ejecución del Bloque 2 en la plataforma EduSDK y en las aulas de taller, se elaborarán los siguientes materiales didácticos de soporte:

1.  **Guión Docente del Bloque 2:** Documento metodológico con la guía minuto a minuto de las 7,0 horas, pautas de dinamización de talleres y soluciones de las actividades.
2.  **Unidad Didáctica Ilustrada (Texto Teórico en Lenguaje Claro):** Manual del estudiante con tipografía de fácil lectura, esquemas conceptuales en color y fotografías de componentes etiquetadas.
3.  **Cuadernillo de Fichas Prácticas (Fichas 2.1 a 2.5):** Plantillas de trabajo impresas y rellenables para el registro de la localización de sensores, protocolos de carga y listas de cotejo de mantenimiento.
4.  **Set de Láminas de Despiece Explosionado:** Pósteres en formato A2 con el esquema de componentes de la fregadora *Kärcher KIRA B 50* y del robot *iRobot Roomba*, preparados con velcro para dinámicas de montaje visual.
5.  **Entorno Virtual de Simulación Webots:** Configuración de acceso directo a escenas 3D prediseñadas en *Webots Cloud* para aulas con equipos informáticos.
6.  **Instrumentos de Evaluación:** Plantilla Excel/AppSheet con la matriz de rúbrica de 4 niveles para la calificación en tiempo real por parte del equipo formador.

---

## 9. Decisiones Pendientes de Validación Docente y Coordinación Académica

Para el cierre definitivo de los materiales de aula del Bloque 2, se señalan los siguientes aspectos organizativos que requieren la aprobación formal de la dirección del centro o coordinación pedagógica:

1.  **Cómputo y distribución de descansos:** Confirmar si las dos pausas pedagógicas de 15 minutos (30 minutos en total) están formalmente incluidas dentro de las 7,0 horas asignadas al Bloque 2 en el calendario del módulo.
2.  **Disponibilidad de equipamiento físico en taller:** Validar si el centro dispone de al menos un robot profesional (fregadora tipo Kärcher) o robot doméstico operativo para las prácticas de mantenimiento de primer nivel, o si se aplicará el modelo 100% basado en simuladores 3D (*Webots*) e infografías despiezadas.
3.  **Licencias informáticas y conectividad:** Confirmar el acceso a internet en las aulas de informática para el uso fluido de la plataforma *Webots Cloud* e *iRobot Create 3 Simulator*.

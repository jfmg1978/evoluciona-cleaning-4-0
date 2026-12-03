# Ingeniería Didáctica del Bloque 3: Puesta en Marcha Supervisada de Equipos o Simuladores

## 1. Contextualización Didáctica y Resultados de Aprendizaje Observables

El **Bloque 3** del módulo **ECL-M07-TDI** (*«Automatización básica y robótica auxiliar aplicada a servicios de limpieza»*, dentro de la iniciativa Evoluciona Cleaning 4.0) aborda los procedimientos operativos de **puesta en marcha supervisada, selección de rutas, delimitación de áreas de trabajo y control de seguridad durante el servicio**. Esta unidad didáctica se sitúa a continuación del Bloque 1 (usos, límites y supervisión) y del Bloque 2 (identificación de componentes físicos y mantenimiento preventivo de primer nivel).

### Distinción entre Requisitos Originales del Módulo y Propuesta Didáctica

*   **Requisitos originales de la programación (Módulo ECL-M07-TDI):** Asignación total de **7,0 horas lectivas (420 minutos)** desglosadas en la programación oficial en dos sesiones contiguas: 0,5 horas al final de la Sesión 4 y 6,5 horas en la Sesión 5. Los contenidos normativos abarcan: *Puesta en marcha supervisada de dispositivos básicos o simuladores* y *Programación elemental de recorridos o rutinas sencillas mediante simulación*. Los Resultados de Aprendizaje (RA) marco establecidos son: *«Realiza pruebas supervisadas de uso o simulación»* y *«Comprende la función de la automatización como apoyo al servicio»*.
*   **Propuesta de ingeniería didáctica:** Para posibilitar una ejecución práctica rigurosa y objetivamente evaluable, se desagrega el objetivo marco en **5 Resultados de Aprendizaje (RA) observables**, articulando prácticas presenciales con equipos físicos y alternativas simuladas en entornos 3D gratuitos (**Webots** e **iRobot Create 3 Simulator**).

> **Propósito del Bloque 3:** Capacitar al personal operario sin conocimientos previos en robótica para ejecutar de forma autónoma y segura la secuencia completa de puesta en marcha de un robot auxiliar de limpieza (verificación pre-servicio, encendido, selección de programa/ruta, delimitación de zonas de exclusión y supervisión operativa), así como simular recorridos elementales en entornos virtuales 3D, reaccionando adecuadamente ante situaciones de parada de emergencia o pausa, conforme a las instrucciones del manual del fabricante y las normas de prevención de riesgos laborales.

### Resultados de Aprendizaje Observables (RA)

*   **RA3.1 (Verificación Pre-Servicio y Protocolo de Inicio):** Ejecutar la lista de comprobaciones previas al arranque (estado de carga de batería, nivel de depósitos, limpieza de ventanas ópticas y ausencia de bloqueos mecánicos), aplicando la secuencia de encendido seguro del fabricante.
*   **RA3.2 (Selección de Rutas y Programación Elemental):** Cargar o seleccionar la ruta de limpieza programada mediante código de posición QR, pantalla táctil o interfaz gráfica, e iniciar el ciclo de trabajo de acuerdo con el tipo de espacio (pasillo, sala abierta o área delimitada).
*   **RA3.3 (Delimitación de Entorno y Zonas de Exclusión):** Configurar y posicionar barreras de seguridad físicas (vallas, balizamiento, señales de suelo mojado) o virtuales (*Virtual Wall*, paredes invisibles o polígonos de exclusión en pantalla) para aislar puntos de riesgo (escaleras, cristales, zonas con cables o paso de peatones).
*   **RA3.4 (Control Operativo y Parada de Emergencia):** Manejar los mandos lógicos de control durante la marcha (pausa, reanudación, bocina en cruces) y accionar de forma inmediata y certera la parada de emergencia ante un riesgo imprevisto o anomalía en el recorrido.
*   **RA3.5 (Puesta en Marcha Simulada en Entornos 3D):** Configurar y poner en marcha rutinas sencillas de navegación y evasión de obstáculos en un simulador robótico 3D gratuito (Webots / Create 3 Simulator), reproduciendo la lógica de control sin necesidad de contar con una máquina física.

---

## 2. Marco Conceptual: Puesta en Marcha Supervisada y Programación Elemental

Para personas sin conocimientos previos de informática o cibernética, la puesta en marcha de un robot auxiliar de limpieza se explica mediante la **analogía del protocolo de aviación**: antes de despegar, un piloto realiza una comprobación en lista de chequeo (*checklist*), revisa la ruta asignada, comprueba las condiciones del espacio aéreo y mantiene las manos preparadas para intervenir si surge una turbulencia.

### 2.1 Verificación Inicial Pre-Servicio (*Checklist* de Arranque)

La puesta en marcha nunca empieza pulsando el botón de inicio, sino mediante una inspección visual y funcional de seguridad respaldada en la *Guía Técnica de Equipos de Trabajo del INSST (RD 1215/1997)* y los manuales del fabricante:

1.  **Comprobación de Energía:** Verificar que la batería LiFePO4 (*Kärcher KIRA B 50*) o Li-Ion (*iRobot Roomba*) cuenta con nivel de carga suficiente (>80%) para completar la sección programada.
2.  **Estado de Fluidos y Filtros (Equipos Húmedos):** Confirmar que el depósito de agua limpia está lleno, el depósito de agua sucia está vacío y purgado, y el flotador de la turbina de aspiración se mueve libremente.
3.  **Inspección Óptica:** Limpiar las ventanas de los sensores LiDAR 360°, ultrasonidos y cámaras con paño seco de microfibra. La presencia de huellas o polvo causa falsa detección de obstáculos o cancelación de ruta (*Manual KIRA B 50*).
4.  **Desbloqueos Mecánicos:** Inspeccionar visualmente cepillos cilíndricos y ruedas motrices para descartar hilos, cintas de embalar o plásticos enredados. Verificar que los interruptores de parada de emergencia estén desbloqueados (rearmados).

### 2.2 Selección de Rutas y Métodos de Programación

Existen tres metodologías principales para indicar al robot el trabajo que debe realizar:

*   **Identificación por Código de Posición (QR / Código Visual):** Utilizado por robots profesionales (*Kärcher KIRA B 50*). El equipo se posiciona manualmente a 1 metro de distancia y +/-30° de ángulo frente a una placa QR fijada en la pared a 66 cm de altura. El robot lee la placa con sus cámaras, reconoce su ubicación exacta en el edificio y despliega en la pantalla táctil las rutas asignadas a esa zona.
*   **Selección de Mapa Guardado o Botón Directo:** En robots domésticos/ofimáticos (*iRobot Roomba*), la puesta en marcha se realiza pulsando el botón físico *CLEAN* o seleccionando una habitación en la aplicación móvil asociada.
*   **Programación por Demarcación de Perímetro (*Smart Fill*):** Función avanzada para grandes superficies abiertas (*Manual KIRA B 50*). La persona operaria guía manualmente la máquina alrededor del contorno exterior del área a limpiar. Al cerrar el bucle y pulsar "Guardar *Smart Fill*", el robot calcula automáticamente la trayectoria óptima en espiral o meandro para cubrir todo el interior diáfano de forma autónoma.

### 2.3 Delimitación de Espacios y Zonas de Exclusión

El correcto aislamiento de los puntos de peligro es la garantía clave de la seguridad operativa:

*   **Barreras Físicas:** Obligatorias según la *NTP 481 del INSST* para proteger huecos de escalera, rampas con pendiente superior al 6%, puertas abiertas hacia el exterior o escaleras mecánicas. Consisten en vallas móviles, señalización de suelo mojado o conos.
*   **Dispositivos de Pared Virtual (*Virtual Wall* / Modo Halo):** Emisores de haz infrarrojo (*iRobot*) que proyectan un muro invisible de hasta 3 metros que el robot no puede atravesar, o una zona de protección circular de 60 cm para proteger elementos frágiles (p. ej., jarrones o pie de monitores).
*   **Zonas Prohibidas Digitales (*No-Go Zones*):** Polígonos de exclusión trazados directamente sobre el mapa en la pantalla táctil (*KIRA B 50*). Permiten bloquear zonas de mesas, alfombras o cables sin colocar objetos en el suelo.

### 2.4 Control Operativo en Servicio: Pausa, Reanudación y Parada de Emergencia

Durante el servicio, la persona operaria mantiene el control sobre el estado del robot:

*   **Accionamiento de Pausa/Reanudación:** Permite detener temporalmente el avance del robot (para apartar un obstáculo imprevisto o atender a un usuario). En equipos profesionales, la pausa se activa tocando la pantalla o soltando los interruptores de empuñadura; tras introducir el PIN de usuario, el robot reanuda el trabajo exactamente en el punto donde se detuvo.
*   **Pulsador de Parada de Emergencia (*E-Stop*):** Seta roja de golpe en la parte superior del chasis. Su pulsación corta inmediatamente la alimentación de los motores de tracción, cepillos y turbina. Se utiliza de forma prioritaria ante riesgo de atropello, derramamiento masivo de líquidos o desorientación del equipo. Para reiniciar el servicio es obligatorio girar el pulsador para rearmarlo y realizar una comprobación inicial antes de reanudar.

### 2.5 Entornos Virtuales y Simuladores Gratuitos (Webots / Create 3)

Cuando el centro formativo o la empresa no dispone de unidades físicas suficientes para todo el alumnado, se utilizan **simuladores robóticos 3D de código abierto**:

*   **Webots (Cyberbotics):** Software de simulación 3D multi-plataforma (compatible con Windows, Linux, macOS y ejecutable vía navegador web en *webots.cloud*). Permite cargar escenarios virtuales (apartamentos, hospitales, fábricas) y robots equipados con sensores de distancia, parachoques y cámaras. El alumnado practica el encendido, la configuración de parámetros y la verificación de colisiones sin riesgo de dañar maquinaria real.
*   **iRobot Create 3 Simulator (ROS 2 / Gazebo):** Entorno virtual oficial desarrollado por *iRobot Education*. Emula con precisión milimétrica la arquitectura de sensores, parachoques y la base de carga de la plataforma Create 3, permitiendo ejercitar rutinas de navegación y retorno a base.

---

## 3. Matriz Comparativa de Puesta en Marcha por Categoría de Robot

| Procedimiento / Fase | Robot Profesional Fregador (Kärcher KIRA B 50) | Robot Doméstico/Ofimático (iRobot Roomba Serie 600/i) | Robot Educativo / Simulador Virtual (Webots / Create 3) |
| :--- | :--- | :--- | :--- |
| **Comprobación Previa** | Revisar agua limpia, purgar agua sucia, limpiar sensores LiDAR/cámaras, verificar freno. | Vaciar depósito seco, limpiar cepillos y verificar contactos de carga *Home Base*. | Iniciar software, cargar mundo virtual 3D (*.wbt*) y verificar nodos de sensores emulados. |
| **Punto de Arranque** | Posicionamiento frente a Placa de Código de Posición (QR) a 1 m de distancia y +/-30°. | Ubicación en la estación de carga *Home Base* o centro de la habitación a limpiar. | Posicionamiento del avatar robótico en el origen de coordenadas del escenario 3D. |
| **Selección de Servicio** | Selección de ruta en pantalla táctil de 7" tras inicio de sesión con PIN de *Operador/Supervisor*. | Pulsación del botón físico *CLEAN* o selección de habitación desde la app móvil. | Ejecución del controlador virtual (*controller*) desde el menú de la interfaz gráfica 3D. |
| **Delimitación de Zona** | Trazado de polígonos de exclusión en pantalla táctil + barreras físicas en escaleras. | Colocación de torres infrarrojas *Virtual Wall* o modo *Halo* en zonas delicadas. | Inserción de obstáculos 3D (paredes, cajas, muebles) desde la librería de activos (*asset library*). |
| **Parada de Emergencia** | Pulsación de la seta roja física *E-Stop* (corte total de tracción y limpieza). | Pulsación prolongada del botón *CLEAN* o elevación manual del robot del suelo. | Clic en el botón *Pause/Stop* de la barra de herramientas del simulador en pantalla. |
| **Supervisión** | Seguimiento por mapa en vivo en pantalla + luz baliza LED + tareas manuales en paralelo. | Avisos acústicos de error parpadeante (*Error 1*, *Error 5*) + supervisión periódica. | Visualización en tiempo real de la trayectoria en la ventana de renderizado 3D OpenGL. |

---

## 4. Secuencia Didáctica y Temporalización (420 minutos / 7,0 horas)

La programación oficial asigna **7,0 horas lectivas (420 minutos)** al Bloque 3. Se estructuran **dos descansos pedagógicos de 15 minutos (30 minutos en total)** tras sesiones prácticas, acumulando **390 minutos de trabajo efectivo en aula/taller**.

> **Nota de diseño:** *La inclusión de 30 minutos de descanso dentro de las 7,0 horas asignadas es una propuesta didáctica pendiente de confirmación por la coordinación académica.*

```
+---------------------------------------------------------------------------------------------------+
| HORARIO  | BLOQUE / ACTIVIDAD            | OBJETIVO PEDAGÓGICO                  | TIEMPO EFECTIVO |
+---------------------------------------------------------------------------------------------------+
| 08:00    | Actividad 0: Rally Diagnóstico| El semáforo de arranque seguro       | 30 min          |
| 08:30    | Actividad 1: Práctica Física  | Inspección pre-servicio y encendido  | 60 min          |
| 09:30    | PAUSA / DESCANSO PEDAGÓGICO 1 | Descanso activo de atención          | (15 min)        |
| 09:45    | Actividad 2: Práctica Delim.  | Paredes virtuales y barreras de zona | 75 min          |
| 11:00    | Actividad 3: Práctica Virtual | Simulador 3D Webots / Create 3       | 60 min          |
| 12:00    | PAUSA / DESCANSO PEDAGÓGICO 2 | Descanso activo de atención          | (15 min)        |
| 12:15    | Actividad 4: Control Seguridad| Manejo de Pausa, E-Stop y avisos     | 60 min          |
| 13:15    | Actividad 5: Caso Integrador  | Plan de arranque en Aeropuerto (T2)  | 75 min          |
+---------------------------------------------------------------------------------------------------+
| CÓMPUTO TOTAL: 390 min de trabajo práctico efectivo + 30 min de descanso = 420 min (7,0 horas)    |
+---------------------------------------------------------------------------------------------------+
```

### Tabla Resumen de la Secuencia Didáctica (390 minutos efectivos)

| Bloque / Tiempo | Objetivo pedagógico | Tarea del alumnado | Recursos y materiales | Evidencia evaluable |
| :--- | :--- | :--- | :--- | :--- |
| **Actividad 0**<br>(30 min)<br>*(08:00 - 08:30)* | **Diagnóstico inicial:** Identificar la secuencia lógica de puesta en marcha. | Ordenar tarjetas de pasos de arranque (comprobación, código QR, barreras, inicio). | Set de tarjetas de secuencia "Arranque Seguro". | Ficha de registro del orden lógico inicial. |
| **Actividad 1**<br>(60 min)<br>*(08:30 - 09:30)* | **Protocolo pre-servicio:** Ejecutar la inspección inicial física según fabricante. | Realizar la *checklist* pre-servicio sobre robot real o lámina técnica y encender el equipo. | Robot KÄRCHER KIRA B 50 / Roomba, *Checklist* Ficha 1. | Hoja de cotejo pre-servicio cumplimentada. |
| **Pausa**<br>(15 min)<br>*(09:30 - 09:45)* | *Descanso pedagógico 1* | *Pausa activa y descanso de atención.* | *(Propuesta pendiente de confirmación)* | — |
| **Actividad 2**<br>(75 min)<br>*(09:45 - 11:00)* | **Delimitación de zonas:** Configurar barreras físicas y paredes virtuales. | Instalar paredes virtuales (*Virtual Wall*) y señalar puntos de riesgo en taller o plano. | Torres *Virtual Wall*, vallas de plástico, Ficha 2. | Mapa de zonificación y barreras verificado. |
| **Actividad 3**<br>(60 min)<br>*(11:00 - 12:00)* | **Simulación 3D:** Ejecutar puesta en marcha virtual en simulador gratuito. | Cargar escenario en Webots / Create 3 Simulator y lanzar rutina evitando obstáculos. | Ordenadores de aula, Webots 3D / webots.cloud, Ficha 3. | Captura / Registro de ruta simulada con éxito. |
| **Pausa**<br>(15 min)<br>*(12:00 - 12:15)* | *Descanso pedagógico 2* | *Pausa activa y descanso de atención.* | *(Propuesta pendiente de confirmación)* | — |
| **Actividad 4**<br>(60 min)<br>*(12:15 - 13:15)* | **Control de seguridad:** Reaccionar ante emergencias y gestionar pausas. | Simular interrupciones en ruta, uso del botón de pausa y accionar parada de emergencia *E-Stop*. | Botones *E-Stop*, tarjetas de alerta, Ficha 4. | Práctica de reacción en tiempo de parada. |
| **Actividad 5**<br>(75 min)<br>*(13:15 - 14:30)* | **Caso integrador:** Planificar la puesta en marcha supervisada en una instalación. | Resolver el supuesto práctico "Terminal 2 Aeropuerto", definiendo secuencia, QR y supervisión. | Plano Terminal 2, especificaciones de servicio, Ficha 5. | Informe de decisión de arranque + Rúbrica. |

---

## 5. Desarrollo Práctico de cada Actividad

### Actividad 0: Diagnóstico Inicial — "El Semáforo de Arranque Seguro" (30 min)

*   **Materiales:** 10 tarjetas ilustradas con pasos desordenados (p. ej., *Pulsar botón de marcha*, *Llenar agua limpia*, *Colocar señal de suelo mojado*, *Escanear código QR*, *Verificar que la batería está cargada*, *Instalar valla en escalera*).
*   **Pasos:**
    1. Organización en parejas. El docente entrega el mazo de tarjetas sin ordenar.
    2. Las parejas clasifican las tarjetas en tres columnas: *«Antes de encender»*, *«Al poner en marcha»* y *«Durante el servicio»*.
    3. Puesta en común proyectando las respuestas para detectar concepciones erróneas (p. ej., intentar arrancar el robot antes de revisar si el suelo tiene cables o líquido).
*   **Resultado esperado:** Reconocimiento de que la puesta en marcha consta de fases obligatorias de preparación previa a la activación de los motores.

### Actividad 1: Inspección Pre-Servicio y Arranque Según Fabricante (60 min)

*   **Materiales:** Robot profesional (*Kärcher KIRA B 50*) o doméstico (*iRobot Roomba*), o en su defecto láminas fotográficas de alta resolución. Ficha 1 (*Checklist* de arranque).
*   **Pasos:**
    1. Exposición del docente (15 min): Explicación del checklist pre-servicio según los manuales oficiales (*KIRA B 50* e *iRobot*).
    2. Trabajo práctico guiado (30 min): En grupos de 3 alumnos, realizar la inspección física del equipo disponible:
        *   Verificar indicador de carga de batería.
        *   Inspeccionar estado visual de depósitos y filtros.
        *   Limpiar las ventanas de sensores con paño seco.
        *   Comprobar que no hay hilos encepados en los rodillos.
        *   Ejecutar la secuencia de encendido (girar paro de emergencia + pulsar botón de inicio + inicio de sesión de usuario).
    3. Puesta en común y registro en la Ficha 1 (15 min).
*   **Resultado esperado:** Ejecución metódica de las verificaciones iniciales antes de cualquier orden de movimiento.

### Actividad 2: Delimitación de Zonas y Paredes Virtuales (75 min)

*   **Materiales:** Torres emisoras *Virtual Wall* (*iRobot*), vallas de plástico ligeras, cinta de balizamiento, tarjetas fijas de suelo mojado. Ficha 2.
*   **Pasos:**
    1. Demostración técnica (20 min): Funcionamiento del emulador de pared virtual (*Virtual Wall*) proyectando haz de infrarrojos de 3 metros y modo *Halo* protector.
    2. Ejercicio de campo en el aula/taller (40 min): Los alumnos delimitan tres escenarios de riesgo reales preparados en el aula:
        *   *Escenario A:* Acceso a un tramo de escaleras (colocación de valla física + comprobación de sensor de desnivel).
        *   *Escenario B:* Ventanal de cristal a nivel de suelo (configuración de distancia de seguridad de 1,5 m según manual *KIRA B 50*).
        *   *Escenario C:* Área de paso de peatones (colocación de señalización de suelo mojado según *NTP 481*).
    3. Evaluación de la eficacia del vallado (15 min).
*   **Resultado esperado:** Configuración correcta de límites espaciales combinando elementos físicos y barreras invisibles.

### Actividad 3: Puesta en Marcha en Simulador 3D Webots (60 min)

*   **Materiales:** Ordenadores de aula con conexión a *webots.cloud* o software **Webots** preinstalado. Ficha 3 de navegación virtual.
*   **Pasos:**
    1. Explicación del entorno Webots (15 min): Presentación de la ventana de mundo 3D, el árbol de nodos de componentes y los controles de simulación (*Start*, *Pause*, *Reset*).
    2. Práctica guiada en ordenador (35 min):
        *   Cargar el escenario virtual "Apartamento / Oficina Diáfana" (*complete_apartment.wbt*).
        *   Seleccionar un robot móvil de dos ruedas (emulador *e-puck* o *TurtleBot3*).
        *   Iniciar la simulación y observar la lectura de los sensores de distancia infrarrojos/láser al aproximarse a las paredes virtuales.
        *   Modificar la posición de una caja/obstáculo en el escenario 3D y verificar cómo el robot adapta su trayectoria autónoma sin colisionar.
    3. Registro de evidencias (10 min): Capturar pantalla con el recorrido completado y adjuntar a la Ficha 3.
*   **Resultado esperado:** Puesta en marcha exitosa de un ciclo de navegación virtual en simulador 3D libre de colisiones.

### Actividad 4: Control de Seguridad: Pausa, Reanudación y *E-Stop* (60 min)

*   **Materiales:** Simulador de panel de control o robot físico con seta de emergencia *E-Stop*. Ficha 4.
*   **Pasos:**
    1. Explicación de seguridad (15 min): Diferencia entre pausa operativa (mantiene mapa y estado) y parada de emergencia *E-Stop* (corte de potencia inmediato).
    2. Dinámica de simulación de emergencias (30 min): En parejas, un alumno actúa como "operario" y otro como "incidencia":
        *   *Simulación 1 (Obstáculo temporal):* Se atraviesa una caja en la ruta -> El alumno acciona la *Pausa*, retira la caja y pulsa *Reanudar*.
        *   *Simulación 2 (Riesgo inminente):* Se simula un derrame masivo -> El alumno pulsa inmediatamente la seta roja *E-Stop*.
        *   *Simulación 3 (Rearme):* Realizar el procedimiento de desclave giratorio del *E-Stop*, rearme en pantalla y prueba de frenos.
    3. Puesta en común de tiempos de reacción (15 min).
*   **Resultado esperado:** Adquisición del reflejo de parada de emergencia inmediata y reanudación segura.

### Actividad 5: Caso Práctico Integrador — "Puesta en Marcha en la Terminal 2 del Aeropuerto" (75 min)

*   **Materiales:** Enunciado del supuesto didáctico ficticio "Terminal 2 - Área de Embarque" y plano de la instalación. Ficha 5 final.
*   **Pasos:**
    1. Presentación del supuesto ficticio (10 min) (véase detalle en el epígrafe 6).
    2. Trabajo en parejas (45 min): Resolver la secuencia completa de puesta en marcha supervisada:
        *   Elaborar la *checklist* de verificación pre-servicio adecuada al espacio.
        *   Ubicar el Código de Posición (QR) idóneo en el plano.
        *   Identificar 3 puntos de riesgo (escalera mecánica, ventanal a pista, zona de asientos) y definir las barreras requeridas.
        *   Establecer la pauta de supervisión del operario mientras realiza tareas en paralelo.
    3. Puesta en común y autoevaluación mediante rúbrica (20 min).
*   **Resultado esperado:** Plan de puesta en marcha técnicamente argumentado y alineado con los manuales oficiales.

---

## 6. Supuesto Didáctico Ficticio de Decisión Operativa

### Ficha del Supuesto Didáctico Ficticio: "Terminal 2 - Área de Embarque"

> **Aviso didáctico:** *Este supuesto es una recreación pedagógica ficticia diseñada para ejercitar la toma de decisiones operativas de puesta en marcha en el aula.*

#### 1. Condiciones de la Instalación (Terminal 2 - Área de Embarque)
*   **Pasillo Central de Embarque:** Hall de 60 metros de longitud y 5 metros de ancho, suelo de granito pulido de alto tránsito.
*   **Puertas de Embarque 1 a 4:** Zonas de espera diáfanas con bancadas de asientos fijas al suelo.
*   **Puntos Críticos de Riesgo:** Una embocadura de escalera mecánica de bajada a recogida de equipajes, un ventanal de cristal de 12 metros hasta el suelo orientado a la pista de aterrizaje y una puerta automática de embarque con flujo constante de pasajeros.

#### 2. Especificaciones del Robot Auxiliar Disponible (Modelo Ficticio "AeroClean-50")
*   **Tipo:** Robot fregador-aspirador industrial autónomo para interiores.
*   **Equipamiento:** Escáner LiDAR 360°, sensores ultrasónicos, parachoques frontal y seta de emergencia *E-Stop*.
*   **Puesta en Marcha:** Requiere lectura de Código de Posición (QR) colocado en pared a 66 cm de altura. Dispone de pantalla táctil para selección de rutas e interfaz de pausa/reanudación mediante PIN.
*   **Límites del Equipo:** Distancia mínima de seguridad a bordes de caída: 1,5 metros (*Manual KIRA B 50*). No apto para paso por puertas automáticas en modo autónomo. Prohibido limpiar en zonas de evacuación de emergencia.

#### 3. Cuestionario de Resolución para el Alumnado

1.  **Secuencia de Verificación Pre-Servicio:** Indica los 4 pasos de comprobación obligatorios que debes realizar en el "AeroClean-50" antes de iniciar la marcha en la Terminal 2.
2.  **Ubicación del Código de Posición (QR):** Señala en qué lugar del plano colocarías la placa QR de inicio de ruta y justifica tu elección para no entorpecer el tránsito de pasajeros.
3.  **Zonificación y Barreras de Seguridad:** Explica qué tipo de barreras (físicas o virtuales) instalarás en la escalera mecánica, en el ventanal de cristal y en la puerta automática.
4.  **Supervisión en Marcha y Emergencias:** Durante la limpieza del pasillo central, ¿qué tareas manuales realizará el operario en paralelo y cómo actuará si un pasajero tropieza cerca del robot?

#### 4. Criterios de Corrección para el Docente (Soluciones Razonadas Válidas)

*   **Verificación pre-servicio:** Comprobar carga de batería (>80%), verificar niveles de agua limpia/sucia, limpiar ventanas de sensores LiDAR/ultrasonidos con microfibra y comprobar el rearme de la seta *E-Stop*.
*   **Ubicación del Código QR:** En una columna lateral limpia y accesible del pasillo central, a 66 cm de altura, fuera del flujo directo de peatones de las puertas de embarque, manteniendo 2 metros libres alrededor para la maniobra de lectura.
*   **Zonificación y barreras:**
    *   *Escalera mecánica:* Valla física de seguridad a 1,5 m de la embocadura (cumpliendo la distancia mínima a bordes de caída del manual *KIRA B 50*).
    *   *Ventanal de cristal:* Trazado de zona prohibida (*No-Go Zone*) en pantalla o pared virtual a 1,5 m del cristal para evitar reflejos solares directos sobre los sensores.
    *   *Puerta automática:* Desactivación del modo autónomo al aproximarse a la puerta; la zona inmediata se limpia manualmente o en modo guiado.
*   **Supervisión y emergencia:** El operario realiza la limpieza manual de papeleras, pomos y desinfección de bancadas manteniendo contacto visual periódico. Ante cualquier tropiezo o riesgo, acciona inmediatamente la seta roja *E-Stop*, atiende a la persona e inspecciona el equipo antes de rearmar.

---

## 7. Alternativas Didácticas sin Robot Físico

Para garantizar la viabilidad del módulo en aulas sin disponibilidad de robots industriales o domésticos reales, se estructuran **tres alternativas didácticas virtuales**:

### 7.1 Alternativa A: Puesta en Marcha en el Simulador 3D Webots (PC / Navegador Web)

*   **Herramienta:** Software **Webots** (Cyberbotics) o acceso en línea a través de **webots.cloud** (100% gratuito y de código abierto).
*   **Dinámica Didáctica:** El alumnado abre el simulador en el ordenador del aula, carga el modelo virtual de robot móvil y ejecuta la secuencia de arranque virtual:
    1. Verificar en la consola de comandos el estado de los sensores (distancia e impacto).
    2. Hacer clic en *Play* para iniciar la ruta en el entorno 3D.
    3. Intercalar obstáculos (cajas 3D) en la trayectoria en tiempo real para observar cómo los sensores evitan la colisión.
    4. Hacer clic en *Pause* o *Stop* para simular la parada de emergencia.

### 7.2 Alternativa B: Simulador iRobot Create 3 (Gazebo / ROS 2)

*   **Herramienta:** Stack de simulación **iRobot Create 3 Simulator** (*iRobot Education*).
*   **Dinámica Didáctica:** Ejercitar mediante comandos de interfaz gráfica la puesta en marcha de la plataforma Create 3, simulando la respuesta de los sensores parachoques (*bumper*) y probando el comando de acoplamiento automático a la base de carga virtual.

### 7.3 Alternativa C: Simulación Mediante Planos Interactivos y Láminas Técnicas

*   **Herramienta:** Láminas impresas en formato A3 de paneles de control reales (*Kärcher KIRA B 50* e *iRobot Roomba*) y planos a escala.
*   **Dinámica Didáctica:** Los alumnos realizan una "simulación de rol de mesa": sobre el plano impreso, trazan con rotuladores borrables la trayectoria del robot, posicionan tarjetas de Código QR, ubican las torres *Virtual Wall* y simulan con fichas de colores la secuencia de encendido y supervisión en paralelo.

---

## 8. Errores Habituales del Alumnado y Estrategias de Corrección

```
+---------------------------------------------------------------------------------------------------+
| ERROR HABITUAL DEL ALUMNADO             | CAUSA TÉCNICA Y CONSECUENCIA       | ESTRATEGIA DE CORRECCIÓN   |
+---------------------------------------------------------------------------------------------------+
| 1. Pulsar el botón de arranque sin    | Desconocimiento de la importancia  | Exigir la firma de la      |
|    realizar la checklist previa.       | de la suciedad en sensores ópticos.| hoja de cotejo pre-servicio|
|                                        | El robot se detiene por falsa alarma.| antes de dar la clave de encendido.|
| 2. Intentar escanear el código QR a  | Incumplimiento de la distancia de  | Practicar el posicionamiento|
|    menos de 50 cm o con ángulo de 90°.| lectura óptica (requiere 1 m y 30°).| a 1 m marcando una huella  |
|                                        | El equipo no reconoce la posición. | guía en el suelo del taller.|
| 3. Colocar paredes virtuales de cara | El haz infrarrojo rebota sobre la  | Enseñar el trazado en      |
|    a superficies de cristal brillante.| superficie reflectante y se anula. | ángulo oblicuo o barreras  |
|                                        | El robot cruza la línea prohibida. | físicas opacas de plástico.|
| 4. Tirar del robot durante la pausa   | Intentar mover la máquina sin      | Explicar la acción de los  |
|    sin desbloquear los frenos.         | desacoplar el electrofreno eléctrico.| frenos electromagnéticos y |
|                                        | Riesgo de avería en motores.       | el uso de la palanca roja. |
| 5. Confundir el botón de Pausa con la | Incomprensión del circuito de      | Realizar simulacros de     |
|    seta de Parada de Emergencia E-Stop.| potencia. La pausa no corta motores| impacto priorizando la seta|
|                                        | en caso de atrapamiento inminente. | roja de golpe mecánico.   |
+---------------------------------------------------------------------------------------------------+
```

---

## 9. Rúbrica Breve de Evaluación (Cuatro Niveles)

| Criterio Observable | Nivel 1: Inicial / Necesita Apoyo | Nivel 2: En Desarrollo | Nivel 3: Competente | Nivel 4: Avanzado / Autónomo |
| :--- | :--- | :--- | :--- | :--- |
| **1. Inspección Pre-Servicio y Checklist** *(RA3.1)* | Omite la inspección inicial y enciende el equipo sin revisar batería, agua o sensores. | Realiza una revisión visual incompleta, olvidando limpiar las ventanas ópticas de los sensores. | Completa la *checklist* pre-servicio limpiando sensores y verificando niveles según el manual. | Ejecuta la verificación con rigor profesional, argumentando la prevención de fallos según el tipo de suelo. |
| **2. Selección de Ruta y Lectura QR** *(RA3.2)* | No logra posicionar el equipo frente al código QR o desconoce el menú de rutas de la pantalla. | Posiciona el robot pero requiere varios intentos de ajuste para la lectura del código de posición. | Coloca el equipo a la distancia/ángulo correctos (1 m, +/-30°), escanea el QR y selecciona la ruta. | Optimiza la selección de rutas encadenadas y justifica la elección de la zona de inicio. |
| **3. Delimitación de Zonas de Exclusión** *(RA3.3)* | Omite la colocación de barreras en zonas de riesgo (escaleras, cristales) o la realiza de forma ineficaz. | Instala paredes virtuales o vallas pero comete errores de alineación o distancia de seguridad. | Delimita correctamente los puntos de riesgo combinando vallas físicas y barreras infrarrojas. | Diseña la zonificación de seguridad anticipando interferencias de paso de peatones y luz solar. |
| **4. Control de Seguridad y Emergencias** *(RA3.4)* | Desconoce la ubicación de la seta *E-Stop* o no sabe cómo reaccionar ante una emergencia imprevista. | Acciona la pausa o el paro de emergencia con vacilación, o desconoce el protocolo de rearme. | Reacciona de forma inmediata accionando la seta *E-Stop* ante un riesgo y rearma el equipo de forma segura. | Domina los procedimientos de pausa, reanudación, *E-Stop* y desatascado manual con total solvencia. |
| **5. Manejo de Simuladores 3D** *(RA3.5)* | No consigue iniciar la simulación virtual en Webots o muestra dificultades en el entorno PC. | Carga el escenario virtual pero le cuesta ajustar obstáculos o verificar las lecturas de los sensores. | Ejecuta la puesta en marcha en el simulador 3D Webots, configurando el entorno y verificando la ruta. | Personaliza escenarios simulados en Webots, probando distintas configuraciones de barreras y sensores. |

---

## 10. Recursos y Materiales Necesarios para Aula/Taller

### 10.1 Equipamiento Físico de Taller
*   **Robots Auxiliares de Limpieza:** 1 unidad de robot fregador industrial (*Kärcher KIRA B 50* o equivalente) o 2 unidades de robot doméstico/ofimático (*iRobot Roomba*).
*   **Dispositivos de Delimitación:** 4 torres de pared virtual (*Virtual Wall*), 2 vallas plegables de plástico ligero, 1 rollo de cinta de balizamiento y 4 señales desplegables de "Atención Suelo Mojado".
*   **Placas de Código de Posición:** 4 placas impresas con código QR e ID visible para fijación en pared a 66 cm de altura.

### 10.2 Software y Recursos Digitales (Simuladores Gratuitos)
*   **Simulador Webots (Cyberbotics):** Preinstalado en los ordenadores del aula (Windows/Linux/macOS) o acceso directo al navegador web [webots.cloud](https://webots.cloud/).
*   **iRobot Create 3 Simulator:** Entorno de simulación en ROS 2 / Gazebo ([iRobot Education GitHub](https://iroboteducation.github.io/create3_docs/sim/setup/)).
*   **Cuadernillo de Fichas Prácticas (Fichas 0 a 5):** Plantillas impresas/digitales para el registro de la *checklist*, mapas de zonificación y resolución del supuesto práctico.

---

## 11. Comprobación Final de Tiempos, Coherencia y Decisiones Pendientes

### Comprobación de Tiempos Exactos (390 min efectivos / 7,0 horas lectivas)

*   Actividad 0 (Diagnóstico inicial - El semáforo de arranque): 30 min
*   Actividad 1 (Inspección pre-servicio y encendido real): 60 min
*   *Pausa / Descanso pedagógico 1:* 15 min *(Propuesta pendiente de confirmación)*
*   Actividad 2 (Delimitación de zonas y paredes virtuales): 75 min
*   Actividad 3 (Simulación 3D en Webots / Create 3): 60 min
*   *Pausa / Descanso pedagógico 2:* 15 min *(Propuesta pendiente de confirmación)*
*   Actividad 4 (Control de seguridad, Pausa y *E-Stop*): 60 min
*   Actividad 5 (Caso práctico integrador final - Aeropuerto T2): 75 min
*   **Suma total de trabajo práctico efectivo:** **390 minutos (6,5 horas).**
*   **Suma total con descansos incluidos:** **420 minutos (7,0 horas lectivas).**

### Coherencia y Rigor Técnico Citable

*   Todas las pautas de lectura QR, distancias a paredes (10 cm), giros en U (1,7 m) y distancias a bordes de caída (1,5 m) provienen del *Manual de Usuario de la Kärcher KIRA B 50*.
*   Los conceptos de *Virtual Wall* e indicadores acústicos de error están fundamentados en las *Guías de Usuario de iRobot Roomba*.
*   Las normas de señalización y balizamiento de zonas húmedas se rigen por la *NTP 481 del INSST*.
*   Las verificaciones iniciales obligatorias de seguridad cumplen la *Guía Técnica de Equipos de Trabajo (RD 1215/1997)* del *INSST*.
*   Las alternativas de simulación 3D se basan en la plataforma abierta *Webots (Cyberbotics)* e *iRobot Create 3 Simulator*.

### Decisiones Pendientes de Validación Docente

*   Queda pendiente de confirmación por la dirección académica la aprobación de la inclusión de los **30 minutos de descanso pedagógico** dentro del cómputo total de las 7,0 horas asignadas al Bloque 3 en el plan de estudios oficial.
*   Validación de la asignación del software gratuito **Webots** como entorno preferente para las aulas que no cuenten con robot industrial presencial.

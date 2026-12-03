# Ingeniería Didáctica del Bloque 7: Registro Digital de Pruebas, Incidencias y Resultados

## 1. Contextualización Didáctica y Resultados de Aprendizaje Observables

El **Bloque 7** del módulo **ECL-M07-TDI** (*«Automatización básica y robótica auxiliar aplicada a servicios de limpieza»*, perteneciente a la iniciativa Evoluciona Cleaning 4.0) constituye el cierre competencial de la unidad de automatización. Una vez que el alumnado ha aprendido a identificar componentes (Bloque 2), poner en marcha los equipos (Bloque 3), supervisar y solucionar incidencias básicas (Bloque 4), aplicar las normas de seguridad de prevención de riesgos (Bloque 5) y evaluar el rendimiento en paralelo frente a métodos manuales (Bloque 6), el Bloque 7 capacita al personal operario para registrar de forma digital todas las pruebas, comprobaciones iniciales, incidencias surgidas y resultados finales del servicio.

### Distinción entre Requisitos Originales del Módulo y Propuesta Didáctica

*   **Requisitos originales de la programación (Módulo ECL-M07-TDI):** Asignación total de **2,5 horas lectivas (150 minutos)** divididas en la programación oficial en dos bloques temporales: 0,5 horas (30 minutos) al finalizar la sesión del Bloque 6 y 2,0 horas (120 minutos) en la sesión de cierre, previa al inicio del módulo adyacente *ECL-M10-TDI («Uso básico de dispositivos: ordenador, tableta y móvil profesional»)*. El módulo establece un Resultado de Aprendizaje (RA) marco general: *«Detecta incidencias básicas de funcionamiento y realiza registros de trabajo»*.
*   **Propuesta de ingeniería didáctica:** Se plantea una estructura articulada de **5 Resultados de Aprendizaje (RA) observables**, adaptados para personas sin conocimientos previos de informática. La propuesta didáctica enseña el uso práctico de herramientas no-code y gratuitas de fácil despliegue (partes de trabajo mediante plantillas digitales en Google Sheets con el complemento *Fixeets GMAO*, formularios sencillos en *Google AppSheet* y escaneo de códigos QR desde dispositivos móviles o tabletas).

> **Propósito del Bloque 7:** Capacitar al personal operario de limpieza sin conocimientos informáticos previos para realizar la trazabilidad digital completa de la jornada de trabajo apoyada por robótica auxiliar: escanear la etiqueta QR del robot o de la instalación, verificar digitalmente la lista de chequeo pre-servicio, reportar incidencias adjuntando fotos y códigos de error oficiales del fabricante, y documentar el informe de resultados finales de la superficie limpia, garantizando la calidad y transparencia del servicio ante la empresa y el cliente.

### Resultados de Aprendizaje Observables (RA)

*   **RA7.1 (Trazabilidad e Identificación por QR):** Identificar el activo (robot de limpieza o estación de acoplamiento) y la zona de trabajo mediante el escaneo de códigos QR con la cámara de un dispositivo móvil o tableta, vinculando automáticamente el equipo al parte digital de trabajo.
*   **RA7.2 (Registro Digital Pre-Servicio y Checklist):** Cumplimentar la lista de verificación digital (*checklist*) de estado inicial del equipo (verificación de baterías, depósitos, sensores limpios y elementos de seguridad) antes de autorizar la puesta en marcha.
*   **RA7.3 (Reporte Digital de Incidencias en Tiempo Real):** Documentar y categorizar una incidencia operativa o bloqueo detectado durante la supervisión (código de error del fabricante, breve descripción en lenguaje claro, localización y fotografía adjunta) utilizando formularios digitales intuitivos.
*   **RA7.4 (Registro de Resultados e Informes de Limpieza):** Introducir los datos finales del servicio autónomo (superficie limpia completada en $m^2$, tiempo de ejecución, incidencias resueltas y tareas manuales en paralelo realizadas) a partir de los datos mostrados en la pantalla del robot o en el historial del servicio.
*   **RA7.5 (Consulta de Historial e Indicadores Básicos):** Consultar el historial digital de intervenciones del equipo en la plataforma de gestión (Fixeets GMAO en Google Sheets), interpretando indicadores sencillos de estado (disponibilidad, frecuencias de limpieza) para la mejora continua del servicio.

---

## 2. Marco Conceptual: Registro Digital de Pruebas, Incidencias y Resultados

Para lograr una asimilación intuitiva por parte del alumnado sin experiencia tecnológica, el marco teórico aborda el concepto de **trazabilidad digital** mediante la analogía de la *"Bitácora Digital del Servicio"*. Se explica que, así como en la limpieza tradicional se firmaba una Hoja de Control de Aseos en papel colgada tras la puerta, en la Limpieza 4.0 esa firma se convierte en un registro digital instantáneo y transparente accesible desde el teléfono móvil.

### 2.1 La Trazabilidad Digital en los Servicios de Limpieza 4.0 ("Del Papel a la Nube")

El registro en papel presenta limitaciones graves en entornos profesionales: se degrada con la humedad, se pierde fácilmente, no permite adjuntar pruebas visuales y requiere recopilación manual de datos. El registro digital ofrece:

*   **Inmediatez:** Los responsables del servicio y el cliente conocen en tiempo real si el robot está operando o ha sufrido un bloqueo.
*   **Transparencia y Evidencia:** Permite adjuntar fotografías del estado de las instalaciones o del componente obstruido, evitando disputas sobre la calidad del servicio.
*   **Historial de Mantenimiento:** Guarda un registro acumulativo de las revisiones de primer nivel realizadas (limpieza de sensores, cambio de filtros y cepillos), facilitando la prevención de averías graves.

### 2.2 Identificación y Escaneo de Activos mediante Códigos QR

El código QR (*Quick Response*) actúa como la "matrícula digital" de cada máquina o zona de trabajo.

*   **Códigos de Posición y Código QR del Robot:** Como se documenta en el *Manual de Usuario de la Kärcher KIRA B 50*, las rutas autónomas se inician al leer un código de posición ubicado a 66 cm de altura sobre la pared. En el plano de gestión digital (Fixeets GMAO), cada robot posee una etiqueta QR adherida al chasis.
*   **Mapeo de Puntos de Limpieza:** Al llegar a un centro comercial u hospital, la persona operaria escanea el código QR situado en la puerta o cuarto de limpieza. La aplicación móvil reconoce automáticamente la ubicación, desplegando el parte de trabajo y las listas de comprobación correspondientes a esa área.

### 2.3 Listas de Verificación Digitales (*Checklists* Pre-Servicio)

Antes de presionar el botón de inicio del robot, la persona operaria debe validar una serie de puntos críticos en el formulario digital. Siguiendo las recomendaciones del *RD 1215/1997 del INSST* y los manuales de *Kärcher* e *iRobot*, la lista digital incluye casillas de verificación de respuesta binaria (*SÍ / NO / NO PROCEDE*):

1.  **Seguridad Eléctrica y Cableado:** Cable de carga desconectado y almacenado sin daños visible (*NTP 617*).
2.  **Sensores Ópticos y Láser:** Ventanas de sensores LiDAR y ultrasonidos limpias de polvo y huellas con paño de microfibra.
3.  **Depósitos y Fluidos:** Depósito de agua limpia lleno (55 L) y depósito de agua sucia vacío y purgado (*KIRA B 50*).
4.  **Consumibles y Desgaste:** Cepillos cilíndricos y labios rascadores libres de enredos de hilos o plásticos.
5.  **Entorno y Balizamiento:** Pasillos despejados de obstáculos de menos de 15 cm de altura y señalización de suelo mojado colocada (*NTP 481*).

### 2.4 Reporte Digital de Incidencias en Tiempo Real

Cuando el robot interrumpe su marcha y emite una alerta, la persona operaria aplica el protocolo **P-V-R-E** (*Parar - Verificar - Resolver - Escalar*) y registra la anomalía en el formulario móvil. El reporte digital consta de cuatro campos obligatorios de fácil cumplimentación:

*   **Identificador de la Incidencia:** Selección mediante menú desplegable (ej. *Obstrucción de cepillo*, *Depósito de agua sucia lleno*, *Fallo de localización/mapa*, *Alerta de sensor sucio*).
*   **Código Oficial del Fabricante:** Introducción del texto o código mostrado en la pantalla (ej. *«Camino bloqueado»* en KIRA B 50 o *«Error 1: limpia sensores de desnivel»* en Roomba).
*   **Prueba Fotográfica:** Captura con la cámara del móvil de la causa visual del bloqueo (ej. una caja de cartón abandonada en el pasillo o un cordón enredado en el cepillo).
*   **Acción Tomada y Estado:** Indicación de si la incidencia fue resuelta en el acto por la persona operaria (mantenimiento de primer nivel) o si requiere escalado a la empresa de mantenimiento.

### 2.5 Registro de Resultados e Informes de Limpieza

Al finalizar el turno o la ruta programada, la persona operaria extrae los datos del informe de limpieza de la máquina y los traslada al registro digital corporativo:

*   **Datos de Rendimiento:** Superficie limpia real completada en $m^2$, tiempo total de ejecución (minutos) y porcentaje de cobertura del mapa (Grado de cumplimiento).
*   **Recursos Consumidos:** Litros de agua fresca y dosis de detergente utilizados (ej. dosificación al 1% con sistema Dose de Kärcher).
*   **Trabajo en Paralelo Asociado:** Registro de las tareas manuales o mecanizadas guiadas ejecutadas por la persona mientras el robot realizaba el fregado autónomo (ej. vaciado de papeleras, desinfección de pomos e higienización de aseos).

### 2.6 Herramientas Digitales Accesibles: Fixeets GMAO y Google AppSheet

Para garantizar que el aprendizaje sea práctico y aplicable sin coste de licencias software, la formación utiliza dos soluciones tecnológicas de acceso gratuito:

*   **Fixeets Maintenance (GMAO / CMMS en Google Sheets):** Como se documenta en la ficha técnica de *Google Workspace Marketplace*, Fixeets es una herramienta de gestión de mantenimiento asistido por ordenador que funciona directamente dentro de una hoja de cálculo de Google. Permite generar automáticamente pestañas de *Equipos*, *Intervenciones*, *Preventivos* e *Incidencias*, conectando el panel lateral del ordenador con una aplicación web móvil mediante la lectura de códigos QR.
*   **Google AppSheet (Plataforma No-Code):** Permite transformar una tabla sencilla de Google Sheets en una aplicación móvil nativa con botones grandes, captura de fotos, ubicación GPS y firma digital, ideal para operarios con nula experiencia previa en aplicaciones informáticas.

---

## 3. Matriz Comparativa de Registro Digital según la Tecnología del Equipo

En la siguiente tabla se comparan las vías de extracción y registro de datos digitales según el nivel de complejidad del equipamiento tecnológico:

| Dimensión de Registro | Robot Profesional Fregador (Kärcher KIRA B 50) | Robot Doméstico/Ofimático (iRobot Roomba Serie 600/i) | Robot Educativo / Simulador (Webots / Create 3) |
| :--- | :--- | :--- | :--- |
| **Fuente primaria de datos** | Pantalla táctil a color de 7" (Menú *Informe de limpieza*) y portal telemático Kärcher. | App móvil *iRobot Home* e indicadores acústicos/luminosos del anillo LED del equipo. | Consola de salida de texto (*stdout/console*), mapas 2D de cobertura y registros de simulación. |
| **Identificación de activo** | Código QR de posición en pared (66 cm altura) y código QR de chasis en Fixeets GMAO. | Código de barras/QR impreso en la base de carga Home Base o bajo el depósito seco. | Nombre de nodo o modelo de robot virtual en la escena 3D de Webots (*iRobot Create 3*). |
| **Formulario de inicio (Checklist)** | Confirmación digital en pantalla táctil (batería, depósitos) + Formulario móvil AppSheet. | Checklist digital simplificado en teléfono móvil o tabla de control impreso/digital. | Verificación de parámetros en panel de control del software antes del botón *Play/Run*. |
| **Captura de incidencias** | Texto descriptivo de pantalla (ej. *«Caída severa del vacío»*) + foto móvil adjunta a Fixeets. | Código de voz (ej. *«Error 5»*) + selección de icono en AppSheet con foto del atasco. | Captura de pantalla de la consola de errores (*script error*) o colisión registrada en el simulador. |
| **Datos de rendimiento exportables** | $m^2$ limpios, grado de cumplimiento (%), velocidad ($km/h$), agua consumida y mapa de ruta. | Tiempo de trabajo, historial de ciclos de limpieza finalizados y alerta de depósito lleno. | Tiempo de simulación (*simulated time*), distancia recorrida ($m$) y colisiones contadas. |
| **Almacenamiento de registro** | Hoja de cálculo en la nube (Fixeets GMAO / Google Sheets) accesible por el encargado. | Ficha de registro diario digitalizada en Google Sheets compartida en la nube. | Archivo de registro guardado en la carpeta del proyecto o captura enviada al profesor. |

---

## 4. Secuencia Didáctica y Temporalización (150 minutos / 2,5 horas lectivas)

El **Bloque 7** dispone de una carga lectiva total de **2,5 horas (150 minutos)**. Al tratarse de un bloque de menor duración estructurado como cierre del módulo, no requiere pausar la sesión con descansos largos, organizando la dinámica en 5 fases de trabajo práctico continuo en aula/taller digital.

```
+---------------------------------------------------------------------------------------------------+
| HORARIO  | BLOQUE / ACTIVIDAD            | OBJETIVO PEDAGÓGICO                  | TIEMPO EFECTIVO |
+---------------------------------------------------------------------------------------------------+
| 08:00    | Actividad 0: Diagnóstico      | Comparar el registro tradicional en   | 20 min          |
|          | "Del papel a la pantalla"     | papel frente a la trazabilidad digital|                 |
+---------------------------------------------------------------------------------------------------+
| 08:20    | Actividad 1: Escaneo QR       | Practicar la identificación de        | 30 min          |
|          | "Matrícula de activos"        | equipos y zonas mediante códigos QR   |                 |
+---------------------------------------------------------------------------------------------------+
| 08:50    | Actividad 2: Checklist        | Cumplimentar la lista de verificación | 35 min          |
|          | "Revisión inicial digital"    | pre-servicio en Fixeets GMAO/AppSheet|                 |
+---------------------------------------------------------------------------------------------------+
| 09:25    | Actividad 3: Reporte de error | Documentar una incidencia real/simulada| 35 min         |
|          | "Fotografiar la alerta"       | con foto y código de error            |                 |
+---------------------------------------------------------------------------------------------------+
| 10:00    | Actividad 4: Cierre de parte  | Trasladar resultados de $m^2$ e informe| 30 min         |
|          | "Informe de servicio final"   | final al parte digital de trabajo     |                 |
+---------------------------------------------------------------------------------------------------+
| TOTAL    | Cómputo global del Bloque 7   | Trabajo práctico efectivo en taller   | 150 min (2,5 h) |
+---------------------------------------------------------------------------------------------------+
```

---

## 5. Desarrollo Práctico de cada Actividad

### Actividad 0: Diagnóstico inicial — "Del parte en papel a la pantalla digital" (20 min)

*   **Materiales:** Hojas de control de limpieza tradicionales impresas en papel con tachaduras simuladas, frente a tabletas de aula o teléfonos móviles con una plantilla de registro digital abierta.
*   **Pasos:**
    1.  El docente entrega a la mitad del alumnado una ficha de papel borrosa donde deben anotar a mano el mantenimiento de un robot. A la otra mitad le proporciona un móvil con un formulario digital intuitivo.
    2.  Se simula una búsqueda rápida: *"Localizar la incidencia ocurrida el martes pasado a las 10:00 y verificar si se limpió el filtro"*.
    3.  Puesta en común (10 min): Discutir la velocidad de búsqueda, la legibilidad de los datos y el riesgo de pérdida del papel frente a la seguridad del registro en la nube.
*   **Resultado esperado:** Asimilación inmediata por parte del alumnado de las ventajas de la trazabilidad digital (legibilidad, inmediatez y archivo centralizado).
*   **Orientaciones de corrección:** Reasegurar al alumnado temeroso de la tecnología explicando que utilizar la aplicación móvil de limpieza es tan sencillo como enviar un mensaje fotográfico de texto.

### Actividad 1: Escaneo y trazabilidad de activos — "La matrícula QR" (30 min)

*   **Materiales:** Tarjetas impresas con códigos QR ficticios que representan diferentes activos (*Robot Fregador KIRA B 50*, *Robot Aspirador Roomba i7*, *Estación de Carga Docking*, *Cuarto de Limpieza Planta 1*). Dispositivos móviles personales o tabletas de aula con la aplicación gratuita de Fixeets GMAO o lector QR integrado.
*   **Pasos:**
    1.  Exposición del docente (10 min): Explicar cómo el escaneo del código QR identifica de forma unívoca a la máquina, evitando errores de confusión entre modelos de la misma flota.
    2.  Práctica individual o en parejas (15 min): Los alumnos recorren el aula ("Simulación de instalación"), escaneando los códigos QR pegados en las maquetas o láminas de los robots y estaciones de carga.
    3.  Verificación (5 min): Comprobar que en la pantalla del dispositivo aparece la ficha técnica del equipo asignado (nombre, ubicación, número de serie y fecha de última revisión).
*   **Resultado esperado:** Reconocimiento fluido del proceso de escaneo para abrir la ficha de trabajo del robot en menos de 10 segundos.
*   **Alternativas sin equipo físico / Simuladores:** Escaneo de códigos QR proyectados en la pantalla del aula o impresos sobre fichas en papel que abren directamente la plantilla en Google Sheets.

### Actividad 2: Cumplimentación del parte pre-servicio — "Checklist digital de seguridad" (35 min)

*   **Materiales:** Formulario digital preconfigurado en AppSheet o Fixeets GMAO (*«Control Inicial de Puesta en Marcha»*). Fichas de estado del robot.
*   **Pasos:**
    1.  Explicación guiada (10 min): Repasar las 5 casillas de verificación obligatorias (*Seguridad eléctrica, Sensores limpios, Depósitos preparados, Cepillos sin enredos y Entorno balizado*).
    2.  Ejercicio práctico (15 min): Cada alumno recibe un supuesto de estado inicial (ej. *"El robot tiene el cable desconectado pero los sensores están llenos de Polvo"*). El alumno debe marcar las casillas correspondientes en el formulario móvil y decidir si el sistema autoriza la marcha.
    3.  Evaluación conjunta (10 min): Verificar que el formulario bloquee el envío si alguna casilla de seguridad obligatoria está marcada en estado "NO conforme".
*   **Resultado esperado:** Cumplimentación rigurosa de la lista de chequeo digital en la aplicación antes de encender el robot.
*   **Orientaciones de corrección:** Corregir la tendencia a marcar "SÍ a todo" de forma automática sin verificar visualmente el estado del equipo.

### Actividad 3: Reporte de incidencias en tiempo real — "Fotografiar y clasificar el error" (35 min)

*   **Materiales:** Tarjetas de alerta que simulan pantallas de robots con códigos de error oficiales (*KIRA B 50: «El escáner láser frontal está sucio»*; *Roomba: «Error 1»*). Objetos cotidianos para simular atascos (cordón enredado en cepillo, trozo de plástico obstruyendo la boquilla de aspiración).
*   **Pasos:**
    1.  Presentación de la dinámica (5 min): Se simula una interrupción del servicio durante la supervisión.
    2.  Práctica por parejas (20 min):
        *   Un alumno simula ser el robot que se detiene y muestra la tarjeta de error.
        *   El segundo alumno actúa como operario: abre el menú *«Registrar Incidencia»* en la app móvil, selecciona el tipo de fallo, escribe el código oficial del manual, toma una foto del obstáculo simulado con la cámara de la tableta y anota la solución aplicada (ej. *"Se retira plástico del cepillo y se reanuda ruta"*).
    3.  Puesta en común (10 min): Proyectar en el panel del aula la hoja de cálculo de Google Sheets con Fixeets GMAO para observar cómo han entrado en tiempo real todas las incidencias registradas por los alumnos.
*   **Resultado esperado:** Registro completo de una incidencia operativa en la plataforma digital en menos de 3 minutos, adjuntando la evidencia fotográfica correspondiente.
*   **Alternativas virtuales:** Utilizar imágenes fijas de errores o capturas de pantalla de simulación de Webots para adjuntarlas al formulario digital.

### Actividad 4: Evaluación final e informe de servicio — "Cierre del parte de trabajo" (30 min)

*   **Materiales:** Lámina con los datos finales de la pantalla táctil de un robot tras finalizar su ruta ($2.100 m^2$ limpios en 55 minutos, 0 incidencias bloqueantes, 35 litros de agua consumidos). Formulario digital de cierre de servicio.
*   **Pasos:**
    1.  Explicación (5 min): Cómo extraer los datos numéricos de la pantalla del robot (*Menú Informe de Limpieza*) e introducirlos en el parte de cierre.
    2.  Trabajo individual (15 min): Rellenar el informe digital final incluyendo los $m^2$ trabajados, las observaciones del entorno y la lista de tareas en paralelo realizadas a mano por el operario mientras el robot fregaba el pasillo (desinfección de pomos, vaciado de papeleras).
    3.  Cierre y envío (10 min): Firmar digitalmente en la pantalla del teléfono/tableta y enviar el parte digital a la nube.
*   **Resultado esperado:** Generación de un informe digital de servicio completo, claro y profesional listo para la revisión del supervisor.

---

## 6. Errores Habituales del Alumnado y Estrategias Didácticas de Corrección

*   **Error 1: Omitir la captura fotográfica en las incidencias.**
    *   *Manifestación:* El alumnado escribe "El robot se paró" pero no adjunta la foto del obstáculo.
    *   *Corrección Didáctica:* Explicar que la fotografía es la única prueba objetiva frente al cliente de que el fallo fue provocado por un obstáculo del entorno (ej. una caja abandonada) y no por negligencia en el mantenimiento del operario.
*   **Error 2: Confundir el código de error del fabricante con opiniones personales.**
    *   *Manifestación:* Anotar "La máquina no quiere andar" en lugar del texto oficial del manual (*«Camino bloqueado»* o *«Error 5»*).
    *   *Corrección Didáctica:* Enseñar que los servicios técnicos y supervisores buscan códigos estandarizados en la base de datos para enviar recambios precisos.
*   **Error 3: Olvidar registrar las tareas manuales realizadas en paralelo.**
    *   *Manifestación:* El parte digital solo refleja los $m^2$ limpiados por el robot, invisibilizando el trabajo humano.
    *   *Corrección Didáctica:* Reforzar que el parte de trabajo digital pertenece al *servicio integrado* (persona + robot) y debe demostrar el valor añadido del trabajo especializado realizado en paralelo.
*   **Error 4: Rellenar la lista de verificación pre-servicio con el robot en marcha.**
    *   *Manifestación:* Marcar los ítems del formulario digital después de haber iniciado la ruta autónoma.
    *   *Corrección Didáctica:* Demostrar que el checklist es un filtro de seguridad laboral previo; rellenarlo a posteriori anula su función de prevención de riesgos.

---

## 7. Rúbrica de Evaluación del Bloque 7 (Cuatro Niveles de Desempeño)

La evaluación del desempeño práctico en el registro digital se realiza mediante la siguiente matriz orientativa en 4 niveles:

| Criterio Observable | Nivel 1: Inicial / Necesita Apoyo | Nivel 2: En Desarrollo | Nivel 3: Competente | Nivel 4: Avanzado / Autónomo |
| :--- | :--- | :--- | :--- | :--- |
| **1. Identificación y escaneo de activos (QR)** *(RA7.1)* | Muestra dificultades para escanear el código QR o no reconoce el activo asociado en la aplicación. | Escanea el código QR tras varios intentos pero le cuesta verificar los datos del equipo en la pantalla. | Escanea con fluidez el código QR de la máquina o zona, identificando correctamente el activo en el parte digital. | Realiza la trazabilidad por QR de forma instantánea, relacionando la ubicación del equipo con la ruta programada. |
| **2. Verificación digital pre-servicio (Checklist)** *(RA7.2)* | Omite la cumplimentación de la lista digital o marca casillas sin comprobar el estado real de la máquina. | Cumplimenta la lista digital pero olvida verificar elementos clave de seguridad (cables, sensores). | Completa rigurosamente el checklist digital pre-servicio antes del encendido, identificando no conformidades. | Justifica la importancia preventiva del checklist digital y propone correcciones inmediatas antes de autorizar la marcha. |
| **3. Reporte digital de incidencias con evidencia** *(RA7.3)* | Describe la incidencia de forma vaga, sin anotar el código oficial del manual ni adjuntar fotografía. | Registra la incidencia con código oficial pero olvida tomar la fotografía o ubicar la anomalía en el mapa. | Registra la incidencia en tiempo real indicando el código oficial del fabricante, adjuntando foto clara y solución. | Categoriza con precisión la incidencia, evalúa si es resoluble en primer nivel y elabora un reporte exhaustivo para el GMAO. |
| **4. Registro de resultados y tareas en paralelo** *(RA7.4)* | Traslada datos erróneos de $m^2$ o no registra las tareas manuales especializadas realizadas en paralelo. | Registra la superficie limpia y tiempos pero olvida detallar las intervenciones manuales de apoyo. | Introduce correctamente los $m^2$, tiempos y consumos del robot, detallando el trabajo en paralelo realizado. | Sintetiza con exactitud los indicadores del informe de limpieza, aportando observaciones operativas de valor para la empresa. |
| **5. Manejo de herramientas no-code (Sheets/Fixeets)** *(RA7.5)* | Requiere asistencia constante del docente para navegar por los menús simples de la aplicación móvil. | Navega por la aplicación con cierta lentitud pero logra enviar el formulario digital de trabajo. | Opera con soltura la aplicación móvil (Fixeets/AppSheet), enviando y consultando registros digitales en la nube. | Demuestra dominio autónomo de las herramientas digitales de registro, ayudando a otros compañeros en la app. |

---

## 8. Recursos Necesarios, Decisiones Pendientes y Conexión con Módulos Posteriores

### 8.1 Recursos y Materiales a Producir para EduSDK

 Para el despliegue del Bloque 7 en la plataforma educativa EduSDK se requieren los siguientes elementos:

1.  **Guion Docente del Bloque 7:** Guía metodológica con la secuencia de simulación de registros, claves de acceso a las plantillas demo y pautas de evaluación.
2.  **Plantilla Digital Base Fixeets GMAO en Google Sheets:** Archivo preconfigurado con pestañas de *Equipos*, *Partes de Trabajo*, *Incidencias* e *Informes de Limpieza*.
3.  **App Demo No-Code en Google AppSheet:** Formulario móvil prediseñado con botones táctiles de gran tamaño para teléfonos y tabletas.
4.  **Set de Tarjetas con Códigos QR de Prueba:** Láminas impresas con códigos QR vinculados a fichas ficticias de equipos (*KIRA B 50*, *Roomba i7*, *Docking Station*) y ubicaciones.
5.  **Cuadernillo de Fichas Digitales de Trabajo (Fichas 7.0 a 7.4):** Enlaces e instrucciones en lenguaje claro para realizar las prácticas de registro pre-servicio, reporte de errores e informe final.

### 8.2 Conexión Didáctica con Módulos Adyacentes del Programa

El **Bloque 7** conecta de forma directa con el módulo contiguo **ECL-M10-TDI** (*«Uso básico de dispositivos: ordenador, tableta y móvil profesional»*, de 4,5 horas de duración):

*   **Sinergia Pedagógica:** Las 2,5 horas del Bloque 7 sirven como puente práctico donde el alumnado utiliza el dispositivo móvil con un propósito profesional real (registrar la robótica de limpieza). Las competencias de manejo táctil, uso de cámara, teclado en pantalla y conectividad Wi-Fi/4G ejercitadas en este bloque se consolidan y profundizan inmediatamente después en el módulo M10.

### 8.3 Comprobación Final de Tiempos y Coherencia

*   **Comprobación de tiempos exactos:**
    *   Actividad 0 (Diagnóstico del registro): 20 min
    *   Actividad 1 (Escaneo y trazabilidad QR): 30 min
    *   Actividad 2 (Checklist pre-servicio en app): 35 min
    *   Actividad 3 (Reporte fotográfico de incidencia): 35 min
    *   Actividad 4 (Informe final de servicio y cierre): 30 min
    *   **Suma total exacto:** **150 minutos (2,5 horas lectivas).**
*   **Coherencia y rigor de contenidos:**
    *   Todas las pautas de registro coinciden con los manuales oficiales de *Kärcher KIRA B 50* (menús de informe y códigos de error), *iRobot Roomba*, la *NTP 481* y la *NTP 617 del INSST*.
    *   Se utilizan exclusivamente herramientas gratuitas y accesibles (*Fixeets Maintenance en Google Sheets Marketplace* y *Google AppSheet*).
    *   Se mantiene el enfoque estricto para alumnado sin conocimientos previos, excluyendo cualquier tipo de programación o desarrollo informático.

### 8.4 Decisiones Pendientes de Validación Docente

*   **Validación de Dispositivos en Aula:** Queda pendiente de confirmar por la dirección del centro formativo si el alumnado utilizará tabletas proporcionadas por el aula o sus propios dispositivos móviles personales (*BYOD - Bring Your Own Device*) para las prácticas de escaneo QR y rellenado de formularios.
*   **Aprobación de la Distribución Horaria:** Confirmar la división de las 2,5 horas del Bloque 7 (30 minutos tras el Bloque 6 + 120 minutos en la sesión final) según el calendario definitivo del curso.

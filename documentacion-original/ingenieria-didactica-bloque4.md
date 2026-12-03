# Ingeniería Didáctica del Bloque 4: Supervisión de Funcionamiento y Detección de Incidencias

## 1. Contextualización Didáctica y Resultados de Aprendizaje Observables

El **Bloque 4** del módulo **ECL-M07-TDI** (*«Automatización básica y robótica auxiliar aplicada a servicios de limpieza»*, dentro de la iniciativa Evoluciona Cleaning 4.0) capacita al alumnado para llevar a cabo la **supervisión activa del servicio autónomo** y la **detección y resolución rápida de incidencias operativas de primer nivel**. Tras haber abordado la visión general del servicio (Bloque 1), la identificación técnica de componentes (Bloque 2) y la puesta en marcha supervisada (Bloque 3), el personal operario aprende en esta unidad a mantener el flujo de trabajo continuo de los equipos, reaccionando adecuadamente ante bloqueos, alertas y anomalías sin poner en riesgo la seguridad ni manipular componentes internos.

### Distinción entre Requisitos Originales del Módulo y Propuesta Didáctica

*   **Requisitos originales de la programación (Módulo ECL-M07-TDI):** Asignación total de **7,0 horas lectivas (420 minutos)** distribuidas en la programación oficial entre dos sesiones consecutivas: 0,5 horas al final de la Sesión 6 y 6,5 horas en la Sesión 7. El programa marco fija dos Resultados de Aprendizaje (RA) generales: *«Detecta incidencias básicas de funcionamiento»* y *«Valora los límites de la tecnología y la necesidad de supervisión profesional»*.
*   **Propuesta de ingeniería didáctica:** Se desagregan los objetivos marco en **5 Resultados de Aprendizaje (RA) observables**, articulando la formación teórica y práctica en torno al diagnóstico sistemático (*Parar-Verificar-Resolver-Escalar*), la resolución de atascos externos permitidos y la gestión segura de paradas de emergencia y reanudación de rutas.

> **Propósito del Bloque 4:** Capacitar al personal operario de limpieza para supervisar el funcionamiento de robots auxiliares durante el servicio autónomo, interpretando señales ópticas, acústicas y mensajes de interfaz; diagnosticando las causas de parada o rendimiento deficiente; aplicando las medidas correctoras de primer nivel autorizadas por los manuales de los fabricantes (limpieza de ventanas de sensores, desatasco de cepillos/labios, vaciado de depósitos o reseteo de parada de emergencia) y escalando adecuadamente los fallos técnicos complejos al servicio de mantenimiento.

### Resultados de Aprendizaje Observables (RA)

*   **RA4.1 (Interpretación de Avisos y Alertas):** Decodificar los códigos de error, tonos acústicos y señales luminosas LED en pantallas táctiles o indicadores perimetrales de robots profesionales y domésticos, identificando el estado operativo y la naturaleza del fallo.
*   **RA4.2 (Diagnóstico de Incidencias de Primer Nivel):** Diagnosticar las causas externas y funcionales de parada o baja eficacia de limpieza (acumulación de suciedad en escáneres ópticos, depósitos saturados, falta de reactivos, enredos en cepillos o bloqueo de vías por obstáculos móviles).
*   **RA4.3 (Resolución Operativa de Atascos y Bloqueos):** Ejecutar con precisión y seguridad las técnicas de subsanación de primer nivel (desatasco manual de cepillos extractores/labios de goma, limpieza con paño de microfibra de lentes ópticas y purga/enjuague de depósitos) siguiendo las instrucciones de los fabricantes.
*   **RA4.4 (Gestión de Paradas de Emergencia y Reanudación):** Operar el pulsador de parada de emergencia en situaciones de riesgo o falsas alarmas, realizando la secuencia de rearme, prueba manual de frenos y reanudación de la ruta programada sin perder el mapa de navegación.
*   **RA4.5 (Protocolo de Escalado y Registro de Incidencias):** Documentar los fallos recurrentes o de origen interno/electrónico en las fichas de control de servicio o aplicaciones digitales de gestión, redactando partes de incidencia precisos para el Servicio Técnico oficial.

---

## 2. Marco Conceptual: Supervisión de Funcionamiento y Detección de Incidencias

La supervisión de un robot auxiliar de limpieza exige un **enfoque proactivo y estructurado**. El robot es una herramienta que asume el trabajo físico pesado, pero su eficacia depende de que la persona operaria detecte a tiempo los factores que interrumpen la autonomía.

### 2.1 El Protocolo de Actuación "P-V-R-E" (Parar - Verificar - Resolver - Escalar)

Para evitar acciones impulsivas que puedan dañar el equipo o causar accidentes, el alumnado interioriza la secuencia lógica de resolución de incidencias:

```
+-----------------------------------------------------------------------------------+
|                        PROTOCOLO P-V-R-E ANTE INCIDENCIAS                         |
+-----------------------------------------------------------------------------------+
| 1. PARAR (P)     | Interrumpir el avance del robot mediante pantalla o pulsador   |
|                  | de parada si representa un riesgo o está fuera de control.      |
+------------------+----------------------------------------------------------------+
| 2. VERIFICAR (V) | Leer el código de error en pantalla/LED y realizar una         |
|                  | inspección visual externa del equipo y del entorno inmediato.  |
+------------------+----------------------------------------------------------------+
| 3. RESOLVER (R)  | Aplicar la acción correctora de 1er nivel autorizada en el     |
|                  | manual (limpiar sensores, vaciar depósitos, liberar cepillos).  |
+------------------+----------------------------------------------------------------+
| 4. ESCALAR (E)   | Si el error persiste o implica componentes internos/eléctricos,|
|                  | registrar el código y avisar al Servicio Técnico especializado.|
+-----------------------------------------------------------------------------------+
```

### 2.2 Clasificación Técnica de Incidencias Operativas

Las incidencias se categorizan según su origen y el nivel de intervención requerido:

#### A. Incidencias por Factores del Entorno (Navegación e Intersistemas)
*   **Camino bloqueado o alterado:** Presencia de cajas, transpaletas o mobiliario desplazado sobre la ruta guardada. *Solución de 1er nivel:* Retirar el objeto del campo de visión de los sensores y pulsar "Reanudar ruta".
*   **Lentes de sensores sucias por polvo o salpicaduras:** Acumulación de partículas en las ventanas de los escáneres láser LiDAR (frontal, trasero o de pendientes), cámaras 3D o sensores ultrasónicos. *Manual Kärcher KIRA B 50:* Provoca avisos en pantalla como *"El escáner láser de pendientes está sucio"*. *Solución de 1er nivel:* Limpieza suave de las ópticas con paño húmedo de microfibra y limpiacristales.
*   **Superficies reflectantes o falsos bordes de caída:** Incidencia de sol directo bajo en sensores o reflejos intensos en ventanales hasta el suelo. *Solución de 1er nivel:* Reubicar el equipo mediante control manual fuera de la zona reflejada o colocar estores/barreras temporales.

#### B. Incidencias por Consumibles y Depósitos de Fluidos
*   **Saturación del depósito de agua sucia:** El flotador del tamiz protector de la turbina sube y corta la aspiración, o el sensor inductivo activa la alerta. *Manual Kärcher KIRA B 50:* Alerta *"Depósito de agua sucia lleno"*. *Solución de 1er nivel:* Drenar el agua sucia por la manguera de desagüe, enjuagar el depósito y limpiar el filtro de pelusas y el tamiz de la turbina.
*   **Agotamiento de agua limpia o detergente:** La máquina no detecta flujo hacia la barra de distribución. *Manual Kärcher KIRA B 50:* Alerta *"No hay flujo de agua fresca"*. *Solución de 1er nivel:* Recargar el depósito de 55 L con agua clara y verificar que el filtro de agua fresca no esté obstruido por cal o residuos.
*   **Llenado de la caja de suciedad gruesa:** El cajetín recolector de grava y barrido previo alcanza su capacidad. *Solución de 1er nivel:* Extracción manual del cajetín del cabezal, vaciado en contenedor de residuos y reubicación hasta el enclavamiento.

#### C. Incidencias Mecánicas en Elementos de Fregado y Secado
*   **Caída del rendimiento de secado (charcos o huellas húmedas):** Producida por la presencia de plásticos, hilos o grava atrapados entre las tiras de goma del labio de aspiración (*squeegee*), o por desajuste de la rueda distanciadora. *Solución de 1er nivel:* Retirar la barra de aspiración, lavar los labios de goma con agua y paño, eliminar obstrucciones en la manguera y ajustar las arandelas de inclinación si el desgaste es irregular.
*   **Sobrecarga del motor de cepillos:** Un cordón, cinta de embalar o cable se enreda en los cilindros de frotado o en los cepillos laterales. *Manual Kärcher KIRA B 50:* Alerta *"Motor de cepillos sobrecargado"*. *Manual iRobot Roomba:* Alerta *"Error 5: limpia los cepillos"*. *Solución de 1er nivel:* Abrir el protector de impactos, presionar la tecla de desbloqueo, retirar el cepillo y eliminar los filamentos enredados antes de reinsertar.

#### D. Incidencias de Alimentación y Seguridad Eléctrica/Mecánica
*   **Activación del pulsador de parada de emergencia:** Presión accidental o preventiva del botón de seta rojo. *Manual Kärcher KIRA B 50:* Detención inmediata de tracción y bombas. *Solución de 1er nivel:* Girar y tirar del pulsador para desenclavar, verificar que no existen peligros en el entorno, realizar la prueba de frenos (manteniendo activadas las empuñaduras de seguridad) y reanudar la sesión en pantalla táctil.
*   **Fallo de prueba de frenos:** *Manual Kärcher KIRA B 50:* Alerta *"La prueba de frenos ha fallado. Comprobar el desbloqueo manual de los frenos"*. *Solución de 1er nivel:* Comprobar que la palanca roja de desbloqueo manual de frenos situada entre las ruedas traseras esté empujada hacia la derecha (freno enclavado).

```
+-----------------------------------------------------------------------------------+
|                        LÍMITES DE INTERVENCIÓN EN INCIDENCIAS                     |
+-----------------------------------------------------------------------------------+
|  RESOLUBLE POR EL OPERARIO (1er Nivel)  |  ESCALABLE A SERVICIO TÉCNICO (2º Nivel)|
+-----------------------------------------+-----------------------------------------+
| - Limpieza de lentes ópticas de LiDAR   | - Error interno de firmware / placas    |
|   y sensores de desnivel.               |   electrónicas de control.              |
| - Desatasco de cepillos, labios de goma | - Avería en el motor de tracción o en   |
|   y mangueras de aspiración.            |   la turbina de vacío.                  |
| - Vaciado, purga y lavado de depósitos  | - Fallos de carga originados en celdas  |
|   y filtros de agua/aire.               |   internas de la batería LiFePO4.       |
| - Rearme de parada de emergencia y      | - Rotura de cables internos, conectores |
|   enclavamiento manual de frenos.       |   o deformación estructural de chasis.  |
+-----------------------------------------------------------------------------------+
```

---

## 3. Matriz Comparativa de Diagnóstico de Incidencias por Tipo de Robot

A continuación se comparan las formas de diagnóstico y resolución entre las distintas categorías de robots auxiliares:

| Dimensión de Incidencia | Robot Profesional Fregador (Kärcher KIRA B 50) | Robot Doméstico/Ofimático (iRobot Roomba Serie 600/i) | Robot Educativo / Simulador (Webots / Create 3) |
| :--- | :--- | :--- | :--- |
| **Vía de comunicación de error** | Mensaje emergente descriptivo en pantalla táctil a color de 7", baliza luminosa LED y aviso sonoro. | Parpadeo de aro luminoso (Rojo), alertas por voz (*"Error X..."*) o notificación en App iRobot Home. | Mensaje de texto en la consola de comandos de software, cuadro de diálogo o LED simulado. |
| **Incidencia por Sensores Sucios** | Mensajes específicos: *"Escáner láser frontal/trasero/pendientes sucio"*. | Aviso por voz: *"Error 1: limpia los sensores de desnivel con un paño seco"*. | Advertencia en consola de odometría o pérdida de distancia en sensor virtual de proximidad. |
| **Incidencia por Atasco de Cepillos** | Alerta: *"Motor de cepillos sobrecargado"*. Se detiene la rotación de cepillos. | Aviso por voz: *"Error 5: limpia los cepillos de extracción"* o tono de atasco mecánico. | Incremento simulado en la carga de motor o detención de giro de ruedas virtuales. |
| **Incidencia por Depósitos / Agua** | Alerta: *"Depósito de agua sucia lleno"* o *"No hay flujo de agua fresca"*. Detiene turbina. | Alerta luminosa de depósito seco/Lleno (indicador de papelera roja en pantalla). | Sin depósitos reales; emulación de indicador booleano de capacidad en interfaz. |
| **Gestión de Parada de Emergencia** | Pulsador mecánico de seta rojo. Requiere tirón/giro, prueba de frenos e inicio de sesión. | Pulsación del botón físico CLEAN durante 10 segundos para reinicio duro (*reboot*). | Botón de pausa/stop en la barra de herramientas del entorno virtual de simulación 3D. |
| **Mantenimiento autorizado de 1er Nivel** | Limpieza de cristales láser, purga/enjuague de depósitos, cambio de cepillos sin herramientas. | Vaciar depósito seco, sacudir filtro de cartucho, retirar hilos de extractores y rueda loca. | Reinicio de la escena virtual (*Reload World*), corrección de coordenadas o recarga de script. |

---

## 4. Secuencia Didáctica y Temporalización (420 minutos / 7,0 horas)

La programación oficial asigna **7,0 horas lectivas (420 minutos)** al desarrollo del Bloque 4. Siguiendo la estructura pedagógica de los bloques anteriores, se plantean **dos descansos pedagógicos de 15 minutos (30 minutos en total)** tras dinámicas de taller, acumulando **390 minutos de trabajo efectivo de enseñanza-aprendizaje**.

> **Nota de diseño:** *La inclusión de los 30 minutos de descanso dentro del cómputo de las 7,0 horas lectivas del bloque es una propuesta didáctica pendiente de confirmación por la dirección de estudios.*

```
+---------------------------------------------------------------------------------------------------+
| HORARIO  | BLOQUE / ACTIVIDAD            | OBJETIVO PEDAGÓGICO                  | TIEMPO EFECTIVO |
+---------------------------------------------------------------------------------------------------+
| 08:00    | Actividad 0: Rally Diagnóstico | Identificar avisos de error y fallos | 30 min          |
|          | de Alertas                     | intuitivos en tarjetas e interfaces. |                 |
| 08:30    | Actividad 1: Interpretación de | Decodificar códigos de error, tonos y| 60 min          |
|          | Avisos e Interfaces            | avisos en pantallas y luces LED.     |                 |
| 09:30    | PAUSA / DESCANSO PEDAGÓGICO 1  | Pausa activa de atención (15 min).   | (15 min)        |
| 09:45    | Actividad 2: Protocolo P-V-R-E | Ejercitar la secuencia lógica ante   | 75 min          |
|          | de Diagnóstico Paso a Paso     | paradas de máquinas en el taller.    |                 |
| 11:00    | Actividad 3: Taller de         | Aplicar soluciones permitidas ante   | 60 min          |
|          | Resolució de Atascos 1er Nivel| sensores sucios, depósitos y cepillos|                 |
| 12:00    | PAUSA / DESCANSO PEDAGÓGICO 2  | Pausa activa de atención (15 min).   | (15 min)        |
| 12:15    | Actividad 4: Paradas de       | Operar la seta de emergencia, prueba | 60 min          |
|          | Emergencia, Frenos y Rearme    | de frenos y reanudación de mapas.    |                 |
| 13:15    | Actividad 5: Caso Integrador y | Resolver simulaciones de averías en  | 75 min          |
|          | Registro Digital de Partes     | directo y redactar parte de escalado.|                 |
+---------------------------------------------------------------------------------------------------+
| TOTAL: 420 MINUTOS (390 MIN TRABAJO EFECTIVO + 30 MIN DESCANSOS)                                  |
+---------------------------------------------------------------------------------------------------+
```

---

## 5. Desarrollo Práctico de las Actividades de Aprendizaje

### Actividad 0: Diagnóstico inicial — "Rally de Alertas y Falsas Averías" (30 min)

*   **Materiales:** 12 tarjetas didácticas ilustradas con imágenes de pantallas táctiles mostrando errores de Kärcher KIRA B 50, aros luminosos rojos de iRobot Roomba y fotografías de situaciones reales de atasco (bolsa enganchada en cepillo, marca de agua sucia en láser, suelo encharcado a más de 1 cm).
*   **Pasos:**
    1. El docente organiza a la clase en parejas y entrega un lote de 4 tarjetas por grupo.
    2. Las parejas clasifican las tarjetas en dos paneles de aula: *«Incidencia que puedo resolver yo (Operador)»* vs. *«Incidencia que requiere avisar al Servicio Técnico»*.
    3. Puesta en común (10 min): Discusión guiada sobre las respuestas. El docente aclara conceptos erróneos comunes (p. ej., intentar desmontar la carcasa del motor cuando la máquina indica error de vacío).
*   **Resultado esperado:** Reconocimiento inicial de que la mayoría de paradas en servicio autónomo se deben a causas externas o consumibles que el operario puede subsanar sin abrir la máquina.
*   **Criterios de corrección:**
    *   Verificar que no se califiquen como "averías graves" situaciones sencillas como el depósito de agua sucia lleno o un sensor sucio por polvo.

### Actividad 1: Interpretación de Avisos e Interfaces — "Decodificando la voz del robot" (60 min)

*   **Materiales:** Extractos impresos de las tablas de fallos de los manuales oficiales (*Kärcher KIRA B 50* y *iRobot Roomba Serie 600/i*). Fichas de decodificación de señales.
*   **Pasos:**
    1. Exposición teórica (15 min) respaldada por los manuales:
        *   **Kärcher KIRA B 50:** Interpretación de alertas en pantalla táctil (iconos de advertencia en color amarillo/rojo), función de los LED de la baliza omnidireccional (Verde: servicio activo; Naranja: maniobra/advertencia; Rojo: fallo bloqueante o parada de emergencia).
        *   **iRobot Roomba:** Significados de patrones de parpadeo (aro rojo fijo vs. intermitente) y mensajes hablados (*"Error 1", "Error 5", "Error 9"*).
    2. Ejercicio práctico en parejas (30 min): Resolver la Ficha 1 traduciendo 6 códigos de error de fabricante a lenguaje sencillo de operario, indicando la causa raíz según el manual.
    3. Puesta en común (15 min).
*   **Resultado esperado:** El alumnado consulta con fluidez la sección de "Fallos con indicación en pantalla" de las guías técnicas oficiales.
*   **Criterios de corrección:** Comprobar que la respuesta cite la causa exacta documentada en el manual (p. ej., relacionar *Error 1* de Roomba con sensores de desnivel y no con baterías).

### Actividad 2: Protocolo P-V-R-E de Diagnóstico Paso a Paso (75 min)

*   **Materiales:** Tarjetas de flujo de trabajo del protocolo P-V-R-E (*Parar - Verificar - Resolver - Escalar*). Fichas de caso práctico de diagnóstico.
*   **Pasos:**
    1. Presentación del protocolo metodológico por parte del docente (15 min).
    2. Trabajo en grupos reducidos (3 personas) (40 min): Analizar 3 escenarios reales documentados:
        *   *Escenario A:* El robot profesional KIRA B 50 se detiene en mitad de un pasillo comercial emitiendo un pitido y mostrando la alerta *"Caída severa del vacío"*.
        *   *Escenario B:* El robot de suelo seco Roomba se apaga tras recorrer 2 metros emitiendo un aviso de *"Error 5"*.
        *   *Escenario C:* El robot fregador muestra la alerta *"El escáner láser de pendientes está sucio"* tras pasar por una zona con polvo de obra.
    3. Cada grupo completa la secuencia P-V-R-E para cada caso, especificando qué comprobación visual realizar y qué acción aplicar.
    4. Exposición de conclusiones (20 min).
*   **Resultado esperado:** Aplicación disciplinada de la secuencia de comprobación evitando manipular piezas a ciegas.
*   **Criterios de corrección:**
    *   En el Escenario A (*Caída de vacío*), verificar que el alumnado proponga revisar el acoplamiento de la manguera al depósito de recuperación y la junta de la tapa antes de pensar en un fallo del motor de aspiración.

### Actividad 3: Taller de Resolución de Atascos y Mantenimiento de 1er Nivel (60 min)

*   **Materiales:** Kits didácticos de mantenimiento de primer nivel (paños de microfibra, spray limpiacristales suave, cepillo de cerdas blandas para filtros, llaves de plástico para desbloqueo de cepillos, guantes de nitrilo). Componentes o maquetas didácticas (barras de aspiración con labios de goma, cepillos cilíndricos, depósitos extraíbles).
*   **Pasos:**
    1. Demostración docente (15 min): Procedimiento correcto de limpieza de ventanas ópticas de sensores con paño húmedo (sin presionar excesivamente); extracción y enjuague del tamiz de la turbina; desmontaje y lavado de la barra de distribución de agua y labios rascadores.
    2. Práctica individual o por parejas (30 min): Rotación por estaciones de trabajo:
        *   *Estación 1 (Sensores):* Limpieza de ópticas marcadas simuladamente con huellas o polvo.
        *   *Estación 2 (Mecanismos de frotado):* Extracción de cepillo cilíndrico, eliminación de filamentos y reinserción en la tapa del cojinete.
        *   *Estación 3 (Sistema hidráulico):* Extracción y enjuague del tamiz protector de turbina y del filtro de agua limpia.
    3. Autoevaluación con lista de cotejo (15 min).
*   **Resultado esperado:** Ejecución técnica correcta del mantenimiento permitido sin dañar componentes ni usar elementos abrasivos o mangueras a presión directas sobre la electrónica.
*   **Criterios de corrección:**
    *   Verificar que no se utilicen productos químicos agresivos o disolventes en las ventanas ópticas ni mangueras de alta presión sobre el chasis (prohibido explícitamente en la *NTP 617 / Manual KIRA B 50*).

### Actividad 4: Gestión de Paradas de Emergencia, Frenos y Reanudación de Rutas (60 min)

*   **Materiales:** Maqueta o simulador con pulsador de seta de emergencia, palanca de desbloqueo manual de frenos e interfaz de control táctil (o simulador de pantalla en tableta/PC).
*   **Pasos:**
    1. Explicación técnica (15 min) respaldada por el *Manual de Kärcher KIRA B 50*:
        *   Función del pulsador de parada de emergencia (corta inmediatamente tracción y funciones de limpieza).
        *   Uso de los interruptores de seguridad en las empuñaduras durante el modo manual.
        *   Comprobación y prueba obligatoria de frenos tras la liberación del botón de parada de emergencia o la detección de pendientes.
    2. Simulación práctica guiada (30 min):
        *   Paso 1: Provocar la parada de emergencia mediante el pulsador de seta.
        *   Paso 2: Comprobar el entorno y liberar el botón mediante giro/tirón.
        *   Paso 3: Verificar que la palanca de freno manual esté en posición enclavada (derecha).
        *   Paso 4: Realizar la prueba de frenos en la interfaz manteniendo apretadas las empuñaduras de seguridad.
        *   Paso 5: Reanudar la ruta autónoma en la pantalla (*"Reanudar ruta"*).
    3. Puesta en común y resolución de dudas (15 min).
*   **Resultado esperado:** Dominio del protocolo de rearme y seguridad tras una parada de emergencia sin perder la programación del mapa.
*   **Criterios de corrección:** Asegurar que el alumnado no intente empujar la máquina con el freno mecánico enclavado sin accionar la palanca de desbloqueo.

### Actividad 5: Caso Integrador de Incidencias en Servicio y Registro Digital de Partes (75 min)

*   **Materiales:** Enunciado del supuesto integrador ficticio *"Centro Comercial Plaza Mayor - Turno de Noche"*. Formularios digitales en Google Sheets / Fixeets Maintenance o AppSheet (o plantillas en papel de partes de incidencia).
*   **Pasos:**
    1. Presentación del supuesto integrador (10 min): El alumnado asume el rol de operario de limpieza de noche en el *Centro Comercial Plaza Mayor*. Durante el fregado autónomo del pasillo central, el robot fregador emite dos alertas consecutivas: *"Camino bloqueado"* y *"Tapa del depósito de agua sucia abierta u obstruida"*.
    2. Resolución individual/parejas (45 min):
        *   Identificar las acciones inmediatas a realizar en la máquina.
        *   Determinar cuál de las dos alertas puede subsanar el operario y cuál requiere escalado.
        *   Cumplimentar el *Parte Digital de Incidencia* en la herramienta digital (o plantilla impresa), registrando: Hora, Modelo de Equipo, Código de Error de Pantalla, Descripción de la Verificación Realizada, Acción Correctora Aplicada y Estado Final (*Subsanado / Derivado a Servicio Técnico*).
    3. Evaluación y puesta en común mediante rúbrica (20 min).
*   **Resultado esperado:** Integración de las habilidades de diagnóstico, resolución de primer nivel y registro digital en un flujo de trabajo realista.
*   **Criterios de corrección:** Validar que el parte redactado contenga el código exacto de error e información técnica clara para el Servicio Técnico.

---

## 6. Alternativas de Simulación Virtual y Recursos sin Robot Físico

Para garantizar la aplicabilidad del bloque en aulas o centros de formación que no dispongan de un robot industrial profesional físico, se articulan las siguientes alternativas didácticas:

```
+-----------------------------------------------------------------------------------+
|                  ALTERNATIVAS PRÁCTICAS SIN ROBOT FÍSICO                          |
+-----------------------------------------------------------------------------------+
| 1. SIMULADOR 3D WEBOTS  | Forzar en entorno virtual escenarios de fallo:          |
| (Cyberbotics / Cloud)   | obstáculos dinámicos en vía, caída de lecturas de LiDAR   |
|                         | y atascos simulados para observar la reacción.          |
+-------------------------+---------------------------------------------------------+
| 2. SIMULADOR CREATE 3   | Probar respuestas de parada ante colisión con parachoques|
| (iRobot / Gazebo)       | o pérdida de sensores de desnivel en entorno 3D.        |
+-------------------------+---------------------------------------------------------+
| 3. TALLER DE VÍDEOS DE  | Analizar fragmentos de vídeo reales de pantallas táctiles|
| PANTALLA Y MANUALES     | de KIRA B 50 e iRobot Roomba ejecutando animaciones de  |
|                         | mantenimiento y resolución de incidencias.              |
+-------------------------+---------------------------------------------------------+
| 4. ESTACIONES DE MAQUETA| Prácticas de desatasco y limpieza sobre piezas sueltas  |
| Y COMPONENTES           | (barras de aspiración, cepillos, tamices y filtros).     |
+-----------------------------------------------------------------------------------+
```

### 6.1 Práctica en Simulador Virtual Webots (Escenario "Obstáculo y Fallo de Sensor")
*   **Configuración del ejercicio:** Se carga una escena 3D en Webots (*Webots Cloud*) con un modelo de robot de suelo y sensores de proximidad/LiDAR activos.
*   **Tarea del alumnado:**
    1. Iniciar la navegación del robot en modo autónomo.
    2. Introducir mediante la interfaz gráfica un obstáculo inesperado (bloque de madera o caja) en la trayectoria del robot.
    3. Observar la reacción del software: detención, intento de rodeo o emisión de mensaje de *"Camino bloqueado"*.
    4. Simular la subsanación mediante la eliminación gráfica del obstáculo y reanudación de la ruta.

---

## 7. Errores Habituales del Alumnado y Orientaciones para el Docente

1.  **Forzar la tracción mecánica con el freno enclavado:** Intentar empujar el robot bloqueado sin accionar la palanca roja de liberación de freno. *Orientación:* Recordar que el freno electromecánico bloquea las ruedas traseras cuando la máquina no recibe corriente o está apagada.
2.  **Uso de trapos sucios o productos abrasivos en ópticas:** Limpiar las ventanas de vidrio de los láseres LiDAR con trapos con grasa o detergentes agresivos. *Orientación:* Insistir en el uso exclusivo de paños de microfibra limpios y secos o ligeramente humedecidos con limpiacristales neutro.
3.  **Reiniciar la máquina sin corregir la causa del error:** Apagar y encender repetidamente el equipo ante una alerta de *"Motor de cepillos sobrecargado"* sin retirar los cables o hilos enganchados en el eje. *Orientación:* Enseñar que el reinicio no elimina el obstáculo físico y puede quemar el motor eléctrico o la placa de control.
4.  **Uso de agua a presión directa sobre el chasis:** Intentar lavar el robot con manguera de agua a presión tras el servicio. *Orientación:* Recordar las advertencias de seguridad del *RD 1215/1997 / Manual KIRA B 50*: el agua a presión penetra en las juntas de los sensores y causa cortocircuitos irreversibles en las baterías LiFePO4.

---

## 8. Rúbrica de Evaluación del Bloque 4 (Cuatro Niveles)

| Criterio Observable | Nivel 1: Inicial / Necesita Apoyo | Nivel 2: En Desarrollo | Nivel 3: Competente | Nivel 4: Avanzado / Autónomo |
| :--- | :--- | :--- | :--- | :--- |
| **1. Interpretación de avisos y alertas** *(RA4.1)* | Desconoce el significado de las luces LED o códigos de error en pantalla táctil/voz. | Identifica el aviso genérico pero requiere ayuda para buscar el código en el manual. | Decodifica los códigos de error e indicadores de estado utilizando las guías del fabricante. | Interpreta instantáneamente la señal auditiva/visual y deduce la causa técnica subyacente. |
| **2. Diagnóstico de incidencias operativas** *(RA4.2)* | Atribuye todas las paradas a "avería del motor" sin verificar causas sencillas externas. | Identifica causas sencillas (depósito lleno) pero no revisa el estado de sensores u ópticas. | Diagnostica sistemáticamente si el fallo es por consumibles, suciedad en sensores o atascos mecánicos. | Aplica el protocolo P-V-R-E clasificando con precisión la incidencia y anticipando riesgos en el entorno. |
| **3. Resolución de atascos de 1er nivel** *(RA4.3)* | Emplea métodos inadecuados que dañan el equipo (herramientas metálicas en ópticas, agua a presión). | Realiza la limpieza de cepillos o filtros pero olvida reajustar las tapas o juntas de estanqueidad. | Ejecuta las tareas de conservación de 1er nivel (limpieza de láseres, desatasco de cepillos y purga) con seguridad. | Ejecuta el mantenimiento con destreza profesional, dejando el equipo listo para servicio sin margen de error. |
| **4. Gestión de parada de emergencia y frenos** *(RA4.4)* | Desconoce cómo rearmar la seta de emergencia o intenta forzar la máquina con frenos bloqueados. | Rearma el pulsador de emergencia pero olvida realizar la prueba de frenos o el inicio de sesión. | Realiza el rearme de la seta de emergencia, la verificación de frenos y la reanudación de la ruta programada. | Gestiona situaciones de parada de emergencia con temple, asegurando el entorno y optimizando la reanudación. |
| **5. Registro digital y partes de incidencia** *(RA4.5)* | No registra la incidencia o redacta informes vagos e imprecisos (*"el robot no funciona"*). | Cumplimenta el parte pero omite el código exacto de error o los detalles de la comprobación. | Redacta partes de incidencia completos en herramientas digitales (GMAO/AppSheet) con datos técnicos claros. | Genera reportes de incidencia impecables con fotos, códigos y diagnósticos pre-analizados para el Servicio Técnico. |

---

## 9. Recursos Necesarios y Decisiones Pendientes de Validación Docente

### Recursos Necesarios para la Impartición
*   **Documentación Técnica:** Manuales de usuario oficiales de Kärcher KIRA B 50 e iRobot Roomba (Serie 600/i). Guía Técnica del INSST (RD 1215/1997) y NTP 617 / NTP 481.
*   **Material de Taller de Mantenimiento de 1er Nivel:** Paños de microfibra, spray limpiacristales neutro, cepillos de cerdas blandas, guantes de nitrilo, recipientes de purga.
*   **Componentes de Práctica (o Maquetas):** Barras de aspiración con labios de goma, cepillos cilíndricos, depósitos de agua sucia con flotador y maquetas de pantalla táctil/seta de emergencia.
*   **Aulas de Informática / Dispositivos Móviles:** Tableta o PC con acceso a simuladores 3D (*Webots Cloud* / *iRobot Create 3*) y aplicaciones de registro digital (*Fixeets Maintenance* en Google Sheets / *AppSheet*).

### Decisiones Pendientes de Validación Docente
1.  **Cómputo de descansos en el horario oficial:** Confirmación por la dirección académica de la inclusión de los 30 minutos de descanso pedagógico (dos pausas de 15 min) dentro de las 7,0 horas lectivas asignadas al Bloque 4.
2.  **Uso de maquetas físicas vs. simuladores virtuales:** Definición de si las prácticas de desatasco se realizarán sobre componentes reales despiezados o mediante simulación digital y vídeos en aulas sin equipamiento físico.

# Estado del curso · ECL-M07-TDI

## Estado actual

- El contenido del Bloque 1 se conserva como referencia y no se ha regenerado. A petición posterior, se actualizó su cabecera compartida junto con las del resto del curso.
- Se han recibido ingenierías originales para los bloques 2–7 en `documentacion-original/`.
- [`MICROFASES.md`](MICROFASES.md) desglosa su desarrollo en entregas revisables y deja explícitos los materiales, fuentes y decisiones pendientes.
- Solo está implementada la microfase 2.1: diagnóstico inicial no calificativo del Bloque 2, dentro del Aula base existente. Está pendiente de revisión humana.
- No se ha hecho commit, push ni publicación. La carpeta del curso no contiene metadatos Git (`git status` no es aplicable).

## Qué aporta ya el EduSDK al proyecto

| Elemento | Presente y comprobado en el curso | Límite |
|---|---|---|
| Estructura | Portada/entrada, siete carpetas de bloque y, por bloque, páginas de inicio, Aula, Alumno y Recursos con datos locales. Se conserva el contrato pedagógico y las carpetas de fuentes, ingeniería, entradas e informes. | El esqueleto no significa que el contenido o todos los recursos estén desarrollados. |
| Plantillas y componentes | El proyecto consume localmente tokens y componentes CSS del patrón EduSDK, navegación común, controles de tema, progreso del curso y estructuras base de bloque. La configuración de Bloque 2 declara solo el bloque base generado; los demás tipos de recurso figuran como `NO_APLICA`. | Las plantillas editoriales de PromptPack y los generadores viven en el EduSDK externo; no son materiales del curso ni deben mostrarse al alumnado. No se activaron recursos no seleccionados. |
| Identidad del taller | Se conservan la paleta local, tipografía, favicon, pie institucional y demás recursos AUPEX / Evoluciona Cleaning 4.0. La cabecera común usa ahora `documentacion-original/Logo tandem.png`, el archivo que el usuario identificó como el logotipo que debía sustituir al anterior. El Bloque 1 sigue siendo la referencia visual. | El README declara que la paleta es una propuesta derivada y no un manual corporativo certificado. Los tokens locales usan Arial/Helvetica como tipografía de interfaz y contienen nombres de fuentes de marca, pero no se encontraron archivos tipográficos corporativos en los recursos inspeccionados. No se alteró el pie institucional ni se introdujo marca o apariencia de Circular FAB. |
| Comprobaciones existentes | El curso conserva `course-progress.js`: el Bloque 2 requiere superar el test del Bloque 1 (6/8); los bloques 3–7 siguen bloqueados. Hay informes previos del auditor EduSDK: estructura APTO, contenido PROVISIONAL y publicación NO_LISTO. | El test del Bloque 1 y su comportamiento no se han regenerado. Este trabajo no declara validación pedagógica ni aptitud para publicar. |

## Microfase 2.1 implementada

Referencia de origen: `documentacion-original/ingenieria-didactica-bloque2.md`, Actividad 0, «Rally de anatomía de máquinas» (30 min).

- El Aula presenta tres pasos: encuadre, clasificación diagnóstica de seis términos mencionados por la ingeniería y puesta en común.
- La persona puede marcar cada término como «Lo reconozco», «Tengo dudas» o «No lo conozco»; el resumen es temporal, no se puntúa ni se almacena.
- Los términos no se asignan a modelos concretos ni se presentan como afirmaciones sobre funciones.
- Se mantiene la selección de recursos existente; no se añaden test, flashcards, casos ni herramientas.
- El avance al Bloque 3 desde las vistas de Bloque 2 queda pausado mientras esta microfase espera revisión.
- El resultado y la comprobación que muestra el Aula se limitan a esta microfase; el resultado global del Bloque 2 y los RA propuestos siguen pendientes.
- La ingeniería prevé tarjetas ilustradas, silueta y ficha de registro, que no se han recibido. Por ello, esta entrega textual es una adaptación limitada y no sustituye esos materiales.
- No se completó el resultado global del Bloque 2 ni se trasladaron los RA propuestos como validados.

Archivos de implementación: `bloques/bloque2/script.js`, `bloques/bloque2/style.css`, `bloques/bloque2/data/bloque2.json`, `bloques/bloque2/data/bloque2.js` y `bloques/bloque2/inicio.html`.

## Cabecera compartida actualizada

- En las 30 páginas que usan la cabecera se reemplazó el logo anterior por `Logo tandem.png`, se quitó el texto contiguo y se enlazó el logo a Inicio.
- La navegación, el selector de tema y los bloqueos se conservaron. Se añadió `assets/css/evoluciona-header.css` para mantener la cabecera compacta y adaptar el menú a móvil.
- La portada conserva en su contenido el título completo y el código ECL-M07-TDI. Se mantienen los logotipos institucionales del pie.
- No se modificaron los contenidos de los bloques ni se añadieron funcionalidades.

## Comprobaciones ejecutadas

- `bloque2.json` parsea y coincide con los datos que publica `bloque2.js`. `node --check` pasó para `script.js`, `alumno/app.js` y `data/bloque2.js`.
- En navegador local, el Bloque 2 permanece protegido antes de aprobar el Bloque 1. Se respondieron correctamente 6/8 en el test original, se comprobó el desbloqueo y se restauró el progreso del navegador al valor previo.
- En Bloque 1 se comprobó la presentación (avance por botón y teclado), carga de 20 flashcards, filtro de 4 fáciles, giro de tarjeta y acceso al test. En la comprobación de cabecera se cargó el PNG Tándem y no hubo overflow en las vistas visitadas.
- En Bloque 2 se probó Inicio → Aula, las tres partes de 2.1, elección/cambio/reinicio de las seis etiquetas y el regreso a Inicio. No se muestran enlaces hacia Bloques 3–7 mientras 2.1 espera revisión; los enlaces opcionales de Recursos no aparecen porque siguen `NO_APLICA`.
- En 1440×900 y 390×844: sin overflow; la cuadrícula diagnóstica pasa de dos columnas a una. Se comprobó el cambio a tema oscuro. En las rutas visitadas no hubo errores JavaScript, solicitudes fallidas ni respuestas HTTP 4xx/5xx.
- Auditoría estática de las 30 páginas con cabecera: el recurso del logo y la hoja responsive existen en todas, y no queda el bloque de texto de marca eliminado. En portada se comprobó escritorio y móvil en ambos temas; en Bloque 1, escritorio en ambos temas y móvil en tema oscuro. El logo carga, la navegación vuelve a Inicio, el título/código siguen en la portada y el pie institucional carga. El Bloque 2 continúa bloqueado y no navega al activarlo.
- La validación no incluyó los demás bloques, una auditoría EduSDK nueva ni una revisión pedagógica/corporativa formal.

## Fuentes, decisiones y límites pendientes

- No están los PDF originales de programación y competencias mencionados por el proyecto.
- `fuentes/` contiene instrucciones, pero no los manuales de fabricante, referencias normativas/sectoriales, capturas, fichas o citas consultables que se requieren para comprobar las afirmaciones de las ingenierías 2–7.
- Faltan imágenes autorizadas de componentes, maquetas/equipos y sus manuales; disponibilidad del taller, simuladores, software, licencias y conectividad.
- Siguen pendientes la validación curricular de RA y evaluación, selección de recursos por bloque, modalidad práctica y decisiones concretas descritas en cada ingeniería.
- En los bloques 2–6 no se ha confirmado si los 30 min de pausas propuestas se incluyen en las 7 h.
- La discrepancia global de 44 h desglosadas y 46 h declaradas permanece sin resolver; no se ha ajustado ni redistribuido tiempo.
- Para Bloque 7 faltan decisión BYOD/dispositivos, cuentas y herramientas digitales, datos ficticios autorizados y definición de privacidad.

Consultar el detalle por bloque en [`MICROFASES.md`](MICROFASES.md). No avanzar a la microfase 2.2 hasta recibir revisión.

## Modo oscuro RETIRADO (decisión de la persona, 03/12/2026) — instrucción para cualquier agente

- El taller tiene **solo modo claro**. Se han retirado el selector «Modo oscuro», el script `assets/js/theme-toggle.js`, los estilos `[data-theme="dark"]` / `prefers-color-scheme: dark` y los estilos del botón; cada página fija `<meta name="color-scheme" content="light">`.
- **No recuperar** el selector de tema, ni estilos, ni controles, ni lógica de modo oscuro (tampoco en páginas nuevas). `tests/test_base_taller.py` lo comprueba en cada entrega.
- Validación en navegador: siempre solo en modo claro, escritorio (1440×900) y móvil (390×844); la herramienta del supervisor fuerza el esquema oscuro del sistema para detectar cualquier regresión.
- Se conservan los cambios visuales terminados: cabecera compacta, composición horizontal del logo y ampliación de logos del pie.

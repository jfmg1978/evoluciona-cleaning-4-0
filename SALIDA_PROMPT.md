# Salida de la revisión

## Realizado

- Leídas las instrucciones de revisión del proyecto, el README, el estado disponible, la estructura EduSDK, los datos de selección, la ingeniería de referencia del Bloque 1 y las ingenierías originales de los bloques 2–7.
- El contenido del Bloque 1 se conserva sin regenerar y se toma como referencia visual. Su cabecera compartida sí se actualizó a petición posterior, junto con las del resto del curso.
- Creado [`MICROFASES.md`](MICROFASES.md) con entregas pequeñas, vínculo explícito a cada ingeniería y materiales/decisiones que faltan.
- Implementada únicamente la microfase 2.1: Rally diagnóstico inicial no calificativo en el Aula base del Bloque 2. No se habilitaron recursos que constaban como `NO_APLICA`, no se completó el resultado global del bloque y no se inventaron datos de modelos.
- Actualizados [`ESTADO.md`](ESTADO.md) y esta salida con el alcance, los límites y los pendientes.

## Identidad visual

La implementación conserva la identidad AUPEX / Evoluciona Cleaning 4.0 del taller. Para la cabecera se usa `documentacion-original/Logo tandem.png`, el archivo señalado por el usuario; se quitaron los textos junto al logo y se mantuvieron la navegación, el selector de tema y los logotipos institucionales del pie. No se aplica la marca de Circular FAB ni se alteran la paleta y tipografía locales. El README advierte que la paleta es una propuesta derivada y no un manual corporativo certificado; no se encontraron archivos tipográficos corporativos en los recursos inspeccionados.

## Cabecera compartida

- Actualizadas las 30 páginas que contienen la cabecera; el logo enlaza a Inicio y el título completo/código siguen en el contenido de la portada.
- Añadida una hoja CSS responsive para conservar la cabecera compacta y adaptar el menú a móvil.
- No se modificaron contenidos del curso ni se añadieron funciones.

## Comprobaciones

- `bloque2.json` parsea y coincide con los datos expuestos por `bloque2.js`; `node --check` pasó en los scripts de Bloque 2 usados.
- En navegador local: Bloque 2 bloqueado inicialmente; el test original del Bloque 1 desbloquea con 6/8; el progreso de navegador se restauró después de la prueba.
- Presentación de Bloque 1: avance por botón y teclado. Flashcards: 20 cargadas, filtro fácil (4) y giro. Test: corregido y umbral de desbloqueo comprobado.
- Bloque 2: Inicio → Aula → Inicio, tres partes de la microfase, clasificación de seis términos, cambio de selección y reinicio; no se ofrecen enlaces a bloques 3–7 durante la revisión.
- Apariencia de la microfase comprobada a 1440×900 y 390×844: sin overflow, cuadrícula de dos columnas en escritorio y una en móvil, y cambio de tema operativo.
- Cabecera comprobada en portada en escritorio y móvil, ambos temas; en Bloque 1, escritorio en ambos temas y móvil en oscuro: logo Tándem cargado, texto lateral ausente, menú adaptable, navegación al inicio y sin overflow. La auditoría estática confirma las rutas del logo/CSS en las 30 páginas; también se comprobó que el pie institucional carga y que el Bloque 2 continúa bloqueado.
- Las páginas visitadas no registraron errores JavaScript, recursos fallidos ni respuestas HTTP 4xx/5xx.
- No se ha ejecutado una auditoría EduSDK nueva ni se declara validación pedagógica, validación corporativa formal, publicación o aprobación humana.

## Pendiente de revisión humana

1. Aceptar o corregir la microfase 2.1 antes de empezar 2.2.
2. Aportar/confirmar imágenes y silueta del diagnóstico, o aceptar la alternativa textual temporal.
3. Confirmar las decisiones y fuentes enumeradas en `MICROFASES.md`; no se continuará a mantenimiento, seguridad, puesta en marcha o registro digital práctico sin sus materiales verificables.
4. Resolver los pendientes globales del curso, incluida la discrepancia de horas.

No se ha hecho commit, push ni publicación. El directorio no es un repositorio Git, por lo que no se pudo consultar un diff/status de Git.

## Modo oscuro RETIRADO (decisión de la persona, 03/12/2026) — instrucción para cualquier agente

- El taller tiene **solo modo claro**. Se han retirado el selector «Modo oscuro», el script `assets/js/theme-toggle.js`, los estilos `[data-theme="dark"]` / `prefers-color-scheme: dark` y los estilos del botón; cada página fija `<meta name="color-scheme" content="light">`.
- **No recuperar** el selector de tema, ni estilos, ni controles, ni lógica de modo oscuro (tampoco en páginas nuevas). `tests/test_base_taller.py` lo comprueba en cada entrega.
- Validación en navegador: siempre solo en modo claro, escritorio (1440×900) y móvil (390×844); la herramienta del supervisor fuerza el esquema oscuro del sistema para detectar cualquier regresión.
- Se conservan los cambios visuales terminados: cabecera compacta, composición horizontal del logo y ampliación de logos del pie.

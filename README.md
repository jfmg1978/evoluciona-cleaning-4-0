# Robótica auxiliar aplicada a servicios de limpieza

## Finalidad y estado

Piloto externo de EduSDK, referencia **ECL-M07-TDI**. El SDK se consume desde su ruta local; este proyecto conserva el contrato y el contenido del curso, sin una copia del motor.

La estructura contiene siete bloques, pero solo el bloque 1 se reserva para el piloto didáctico. Los archivos creados por el generador son contenedores técnicos provisionales, no material validado. No se ha generado contenido con modelos ni APIs.

## Identidad visual del módulo

La identidad de este módulo se presenta como **AUPEX · Evoluciona Cleaning 4.0 · ECL-M07-TDI**. La formación se denomina **Automatización básica y robótica auxiliar aplicada a servicios de limpieza**. La paleta local combina verde oscuro, marfil, naranja y amarillo como propuesta visual derivada de las referencias del proyecto; no constituye un manual corporativo certificado.

Los recursos de producción se encuentran en `assets/branding/evoluciona/`. Se mantienen deliberadamente las clases y variables `.cf-*`/`--cf-*` como API técnica interna y el nombre externo `CircularFAB-EduSDK` en las rutas del SDK.

## Estructura de trabajo

- `contrato-pedagogico.json`: entrada canónica que consume el generador de cursos. Es provisional y contiene marcadores pendientes donde faltan decisiones pedagógicas.
- `documentacion-original/`: programación, competencias y documentos originales del curso.
- `fuentes/`: fuentes y referencias verificables aportadas por el equipo o NotebookLM.
- `bloques/bloque1/ingenieria/`: ingeniería didáctica de NotebookLM para el bloque 1. Guardar aquí el documento principal como `ingenieria.md` y sus anexos en la misma carpeta.
- `entradas-generacion/`: configuraciones JSON de bloque que se pasen a `crear_bloque.py` y otras entradas reproducibles. El contrato permanece en la raíz por convención.
- `bloques/bloqueN/`: salida estructural generada. El contenido de cada bloque se desarrolla en sus carpetas `data/` y `recursos/` según los componentes EduSDK seleccionados.
- `informes/auditoria/` y `informes/reparacion/`: informes JSON/Markdown y salidas de reparación.

## Datos confirmados y pendientes

Confirmados: título, código, destinatarios, nombres de los siete bloques y horas documentadas 6,5 + 7 + 7 + 7 + 7 + 7 + 2,5 = **44 h**. Los documentos declaran **46 h**. La diferencia de 2 h queda pendiente; no se añade ni se redistribuye tiempo. Se excluyen las 4,5 h de ECL-M10-TDI.

Pendientes: aclarar la discrepancia con la documentación original; perfil pedagógico definitivo; resultado final y criterios de éxito; modalidad y carácter de evaluación; resultados observables y comprobaciones por bloque; recursos aplicables; validación de la ingeniería de trabajo, fuentes y referencias. El contrato usa `PATHWAY_PRACTICO` como valor provisional exigido por el esquema para materializar el esqueleto. No expresa una decisión validada.

El contrato pedagógico EduSDK no define horas por unidad. Por eso el detalle horario confirmado está preservado en `contrato-pedagogico.json` bajo `extensiones`, sin alterar `duracion_minutos` (46 h declaradas).

## Formatos y flujo real

El contrato se acepta como JSON UTF-8 conforme a `contratos/contrato-pedagogico.schema.json` y además a la validación del generador. Las configuraciones de bloque son JSON con los campos que muestra `generador-bloques-base/config-ejemplo.json`. El generador de curso crea portal y bloques desde contrato; el generador de bloque acepta Markdown/JSON como fuentes de autoría externas solo en el flujo de trabajo humano, no ingiere automáticamente exportaciones de NotebookLM. Tras revisar NotebookLM, incorporar su ingeniería como Markdown y sus fuentes como PDF, HTML o Markdown (u originales conservados); traducir manualmente el contenido aprobado a los recursos EduSDK aplicables. No marques salidas vacías como validadas.

### Crear o regenerar el curso

Desde la carpeta padre de `CircularFAB-EduSDK` y `robotica_limpieza`, en PowerShell (Python local disponible):

```powershell
$sdk = (Resolve-Path .\CircularFAB-EduSDK).Path
$curso = (Resolve-Path .\robotica_limpieza).Path
$contratoTemporal = Join-Path $env:TEMP 'ECL-M07-TDI-contrato.json'
$salida = Join-Path (Get-Location) 'robotica_limpieza-regenerado'
Copy-Item "$curso\contrato-pedagogico.json" $contratoTemporal
python "$sdk\generador-curso\scripts\crear_curso.py" `
  $contratoTemporal $salida `
  --curso "Automatización básica y robótica auxiliar aplicada a servicios de limpieza" `
  --producto "AUPEX · Evoluciona Cleaning 4.0 · ECL-M07-TDI"
```

El destino debe estar vacío o no existir. Para regenerar un proyecto con contenido, conserva primero el trabajo y usa un destino nuevo vacío. El script toma el motor directamente de `CircularFAB-EduSDK`; no requiere copiarlo.

Una configuración JSON de bloque se puede pasar al generador real así:

```powershell
python "$sdk\generador-bloques-base\scripts\crear_bloque.py" `
  "$curso\entradas-generacion\bloque1.json" "$curso" `
  --contrato "$curso\contrato-pedagogico.json"
```

El generador espera que `slug`/selección y contrato sean coherentes. La entrada de estructura para el bloque 1 ya está en `entradas-generacion/bloque1.json`; habrá que actualizarla al validar contrato, recursos y resultados.

### Auditar

Auditoría de curso/bloques, local y determinista:

```powershell
python "$sdk\auditor-pedagogico\auditor_curso.py" "$curso" `
  --json "$curso\informes\auditoria\curso.json" `
  --md "$curso\informes\auditoria\curso.md"
```

La auditoría evalúa estructura, aplicabilidad y estado de contenido. Un esqueleto puede ser estructuralmente apto y seguir pendiente/provisional para contenido/publicación.

### Reparación selectiva

`reparador-selectivo.py` solo procesa bancos de preguntas JSON a partir del informe JSON del auditor especializado. No repara ingeniería didáctica ni recursos generales. Cuando exista un banco aplicable y su informe, el comando real es:

```powershell
python "$sdk\reparador-selectivo\reparador-selectivo.py" `
  "$curso\bloques\bloque1\recursos\test\test.json" `
  "$curso\informes\auditoria\test.json" `
  --output "$curso\informes\reparacion\bloque1-test"
```

Después se reaudita el banco y se revisan incidencias humanas; reparar no valida automáticamente. Ahora no hay bancos de preguntas ni reparación que ejecutar.

## Antes de generar contenido

Aportar programación y competencias originales; resolver documentalmente la diferencia de 2 h sin ajustar la carga; confirmar perfil y evaluación; verificar las fuentes; validar la ingeniería de trabajo y decidir los recursos aplicables en el contrato. Actualizar entonces la entrada de bloque y generar materiales.

## Ingeniería didáctica del bloque 1

La ingeniería recibida se preserva íntegra en [`documentacion-original/ingenieria-bloque1-original.md`](documentacion-original/ingenieria-bloque1-original.md); el archivo recibido `documentacion-original/README.md` también se conserva sin cambios. La versión revisada de trabajo está en [`bloques/bloque1/ingenieria/ingenieria.md`](bloques/bloque1/ingenieria/ingenieria.md). No está validada y no constituye materiales del curso.

La entrada JSON de estructura para el generador está en [`entradas-generacion/bloque1.json`](entradas-generacion/bloque1.json). EduSDK no ingiere ingeniería Markdown de forma automática. El contrato del curso mantiene resultados provisionales y perfil por confirmar; no ejecutar generación de materiales hasta resolver los pendientes señalados en la ingeniería.

La versión de trabajo conserva 390 minutos: 360 de actividades y 30 de descansos propuestos, cuya inclusión en las 6,5 horas sigue pendiente. Reduce el detalle técnico de las actividades 3 y 4, marca cifras/casos sin referencia concreta como pendientes y elimina del caso las capacidades inventadas del robot ficticio.



## Convenciones de evaluación y test EduSDK

### Evaluación del curso frente a test de bloque

El contrato de curso separa la evaluación general (`evaluacion.formal`, `certificacion_externa` y, si se conoce, `modalidad`) de los bancos de preguntas. El generador de bloque no interpreta `recursos.preguntas_test` como selección de recurso cuando existe contrato: el contrato manda. Para seleccionar un test de este bloque se añade al array `recursos` del contrato un recurso `{"tipo":"test","ambito":"bloque1","justificacion":"..."}`. `test`, `mini_test`, `simulacro` y `examen_final` son tipos distintos y no se activan entre sí.

El banco seleccionado se guarda en la ruta convencional `bloques/bloque1/recursos/test/test.json`. La plantilla de pregunta EduSDK requiere `id`, `tema`, `subtema`, `dificultad`, `pregunta`, cuatro `respuestas`, `respuesta_correcta`, `explicacion` y `referencia_concepto`. `respuesta_correcta` señala el índice de la respuesta correcta; `explicacion` es la justificación/feedback formativo de cada pregunta. No hay una plantilla de solucionario independiente: clave y explicación forman parte de cada ítem. El feedback debe justificar la respuesta correcta y, cuando aporte valor, aclarar la confusión tras distractores; no basta repetirla. `fuente` y `trazabilidad` son opcionales si tienen datos verificables.

### Decisión vigente para el bloque 1

El test formativo está seleccionado para `bloque1` mediante el contrato (`tipo: test`, `ambito: bloque1`) y la entrada del generador (`recursos.preguntas_test: 8`). El banco canónico está en `bloques/bloque1/recursos/test/test.json`, con clave y explicación por ítem. `evaluacion_final.activar` sigue en `false`; el test no equivale a certificación ni evaluación formal del curso.

## Pendientes del informe y del piloto

El informe actualizado está en [`informes/auditoria/curso-revision-evaluacion.md`](informes/auditoria/curso-revision-evaluacion.md) y su salida estructurada en [`informes/auditoria/curso-revision-evaluacion.json`](informes/auditoria/curso-revision-evaluacion.json). El auditor da estructura **APTO**, contenido **PROVISIONAL** y publicación **NO_LISTO**. Los siete bloques conservan la huella de scaffold en sus slides; no son contenido validado. Para bloque 1, el resultado observable y la comprobación del contrato continúan pendientes. Los recursos no seleccionados, incluido `test`, figuran como `NO_APLICA`.

- **Ejecución técnica:** el piloto previsto es documental/simulado y no necesita robot físico, modelo real ni manual de un equipo real. La configuración JSON pasa el `--dry-run` en una raíz temporal vacía. El generador no puede volver a crear `bloques/bloque1` dentro del proyecto actual porque esa carpeta ya existe; no ejecutar sobre ella. Esto no impide impartir un piloto una vez preparados y revisados sus materiales, ni editar los recursos dentro de la estructura existente.
- **Validación e impartición del contenido:** faltan los dos PDF originales de programación y competencias; las fuentes exportadas/verificables de NotebookLM; validación del resultado observable, comprobación y evaluación frente a los documentos oficiales; referencias concretas para casos y afirmaciones que se quieran conservar; y definición final de modalidad/evaluación. La auditoría marca provisional el contenido scaffold de todos los bloques.
- **Decisiones que pueden seguir provisionales durante la preparación:** test de bloque no seleccionado, examen final desactivado y uso de simulación/documentación en vez de robot físico. El perfil `PATHWAY_PRACTICO` y `evaluacion.formal: false` del contrato son valores de estructura provisionales y requieren ratificación antes de cerrar el contrato. La discrepancia global **44 h desglosadas / 46 h declaradas** y la inclusión de los descansos (30 min) dentro de las 6,5 h quedan documentadas, sin ajuste ni suposición. La discrepancia bloquea cerrar el horario global, pero no la ejecución técnica aislada del bloque 1.

## Dónde guardar los documentos recibidos

- Coloca los **dos PDF originales** —programación y competencias— en `documentacion-original/`, junto al README original preservado. Se encuentran pendientes de recepción; no hay que reemplazar ningún archivo existente.
- Coloca en `fuentes/` los documentos exportados desde NotebookLM, las referencias y los datos de procedencia/citas que permitan volver a la fuente. Mantén allí los archivos fuente exportados; la ingeniería revisada queda en `bloques/bloque1/ingenieria/ingenieria.md` y el original íntegro permanece en `documentacion-original/ingenieria-bloque1-original.md`.
- Estas carpetas son archivo de autoría del proyecto. EduSDK no ingiere PDF ni Markdown automáticamente como material del curso: se revisan y luego se incorporan manualmente a las entradas y recursos canónicos.

### Referencias concretas de EduSDK

- [`contratos/contrato-pedagogico.schema.json`](../CircularFAB-EduSDK/contratos/contrato-pedagogico.schema.json), propiedades `evaluacion`, `recursos` y `$defs.recurso`.
- [`PromptPack/00-PERFILES-PEDAGOGICOS-EDUSDK.md`](../CircularFAB-EduSDK/PromptPack/00-PERFILES-PEDAGOGICOS-EDUSDK.md), secciones sobre perfil, contrato y aplicabilidad operativa 7B.
- [`generador-bloques-base/config-ejemplo.json`](../CircularFAB-EduSDK/generador-bloques-base/config-ejemplo.json), campos `recursos.preguntas_test` y `evaluacion_final`.
- [`PromptPack/02-Codex/03-Test.md`](../CircularFAB-EduSDK/PromptPack/02-Codex/03-Test.md), «Condición de aplicabilidad» y «Contrato pedagógico».
- [`PromptPack/07-Plantillas/test-template.json`](../CircularFAB-EduSDK/PromptPack/07-Plantillas/test-template.json), esquema ilustrativo de cada pregunta; [`components/test/README.md`](../CircularFAB-EduSDK/components/test/README.md), ubicación `bloques/bloqueX/recursos/test/`.
- [`PromptPack/00-PRINCIPIOS-PEDAGOGICOS-EDUSDK.md`](../CircularFAB-EduSDK/PromptPack/00-PRINCIPIOS-PEDAGOGICOS-EDUSDK.md), apartados 7–11 sobre distractores, auditoría del banco, feedback y reauditoría.
- [`auditor-pedagogico/README.md`](../CircularFAB-EduSDK/auditor-pedagogico/README.md), reglas de `respuesta_correcta`, explicaciones/feedback y trazabilidad del banco.


## Implementación del bloque 1 (preparación de piloto)

La ingeniería de trabajo del bloque 1 se ha convertido en teoría esencial, guion docente de 390 min, cuatro fichas, rúbrica formativa y test por bloque de ocho preguntas con explicaciones en `bloques/bloque1/recursos/guion-docente.md` y `bloques/bloque1/recursos/test/test.json`. El test está seleccionado en `contrato-pedagogico.json` para `bloque1` y en `entradas-generacion/bloque1.json` (`preguntas_test: 8`); no se activa examen final ni evaluación formal del curso. El piloto se mantiene simulado, sin robot físico.

La carpeta `fuentes/` sigue sin documentos verificables: casos reales del original, fichas/manuales de fabricantes y afirmaciones de prestaciones permanecen excluidos o marcados como pendientes. Los escenarios didácticos creados se identifican como ficticios. Siguen pendientes programación y competencias oficiales, referencias de NotebookLM, discrepancia 44/46 h, inclusión de pausas y validación curricular de resultados y evaluación. La preparación de materiales no cierra esos puntos ni autoriza publicación.

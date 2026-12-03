# Plan de adaptación del módulo EduSDK

## 1. Resultado buscado

Un módulo formativo reconocido como parte de **AUPEX · Evoluciona Cleaning 4.0**, coherente en portada, navegación, bloques, presentación, flashcards, test, documentos y pantallas finales. La identidad de este taller debe configurarse a nivel de curso, conservando la capacidad de EduSDK para generar talleres de otras entidades.

La información institucional de las noticias encuadra el proyecto en formación y empleo con IA aplicada a la limpieza. Esa relación justifica una estética que combine profesionalidad, sostenibilidad y tecnología accesible; no un aspecto de laboratorio futurista.

El ZIP real ya ha sido revisado. Consulta `MAPA_PROYECTO_REAL.md`: el alcance comprende 48 archivos de ejecución con 144 coincidencias de identidad anterior. Los prefijos técnicos `cf-*`, el nombre externo `CircularFAB-EduSDK` y la documentación original se conservan.

## 2. Lectura visual de las referencias

| Elemento | Evidencia del cartel | Aplicación al módulo |
|---|---|---|
| AUPEX | Marca en cabecera | Identificación de la entidad organizadora; usar la variante del cartel o conseguir el original de esa misma variante |
| Evoluciona Cleaning 4.0 | Gran firma con escoba, entorno urbano, hojas y circuitos | Marca protagonista del proyecto; conservar unidad gráfica y proporciones |
| Verde oscuro | Títulos, naturaleza y elementos institucionales | Texto destacado, navegación y botones principales |
| Naranja y amarillo | Cabecera y palabra Cleaning | Acentos, selección y progreso; texto oscuro sobre fondos claros |
| Marfil | Fondo general | Base de lectura luminosa y cálida |
| Carro y máquina de limpieza | Imagen central | Contexto profesional, preferentemente en portada o apertura de bloque |
| Espacios públicos, sostenibilidad, innovación y empleabilidad | Cuatro pilares ilustrados | Categorías de ejemplos y apoyos visuales, si encajan en el contenido existente |
| Franja institucional | Marcas al pie | Componente independiente con composición, orden y legibilidad conservados |

El pie muestra marcas de la UE/FSE+, Gobierno de España, Ministerio de Trabajo y Economía Social/SEPE, Fondos Europeos y TándEM. La lectura del cartel no sustituye instrucciones de comunicación del proyecto. Conservar la franja completa como referencia, sin recomponerla de memoria ni asignar funciones institucionales no documentadas.

No reutilizar el círculo de teléfonos como logo o botón del curso. No convertir textos e iconos de baja resolución del cartel en interfaz: el contenido funcional debe ser HTML accesible.

## 3. Sistema visual propuesto, pendiente de contraste con manual oficial

| Token orientativo | Valor propuesto | Uso |
|---|---|---|
| `--brand-primary` | `#194D2B` | Marca y botones con texto blanco |
| `--brand-primary-hover` | `#123A20` | Hover y estados activos |
| `--brand-accent` | `#F58A00` | Destacados con texto oscuro |
| `--brand-highlight` | `#FFC928` | Progreso, etiquetas y llamada secundaria |
| `--surface-page` | `#FAF7EF` | Fondo |
| `--surface-card` | `#FFFFFF` | Tarjetas y ejercicios |
| `--text-primary` | `#173421` | Texto |
| `--text-muted` | `#4B5A4F` | Texto secundario |
| `--focus-ring` | `#174DB8` | Foco visible, separado del acento naranja |

Valores propuestos, no códigos oficiales ni mediciones exactas. Comprobar contraste sobre las combinaciones realmente usadas: objetivo 4,5:1 para texto normal y 3:1 para texto grande y componentes relevantes. Éxito, error, aviso y selección necesitan icono o texto además de color.

Tipografía: conservar los logos como imágenes. Para interfaz, proponer `Arial, Helvetica, sans-serif` como base local sin dependencias externas; si ya existe una fuente adecuada con licencia disponible, valorar conservarla. Cuerpo mínimo 16 px, preferiblemente 18 px en lectura; interlineado 1,5; títulos claros y pocas mayúsculas. Evitar imitar o identificar como exacta la fuente del logo.

Diseño: márgenes generosos, tarjetas claras, bordes suaves y un uso limitado de hojas, curvas y circuitos. Una imagen principal, sin saturar cada pantalla con el cartel completo.

## 4. Recursos y límites

- El archivo `referencias/aupex-web.png` incluye una firma conjunta con Cáceres 2031. Se conserva como evidencia de la web, pero NO debe incorporarse automáticamente al taller ni recortarse para crear una variante nueva. El cartel aportado y el cartel oficial usan variantes diferentes de AUPEX; para el proyecto se propone seguir la del cartel oficial, de forma provisional con `recortes/aupex-cartel.png`, hasta disponer de su original. No recolorear logos para producir versiones negativas.
- El lockup del proyecto recortado del cartel es provisional. Buscar un original en SVG/PDF/PNG de calidad antes de convertirlo en recurso de producción.
- Los recortes conservan fondo y elementos cercanos. No asumir transparencia ni independencia de las ilustraciones.
- La foto de la noticia es material distinto del cartel; no forma parte de su extracción.
- No eliminar institucionalidad del pie para ganar espacio. En móvil, preservar proporción y ampliar mediante enlace al recurso si la reproducción no resulta legible.
- Inventariar todas las superficies que genera el módulo: la identidad no acaba en la página inicial.

## 5. Microfases de implementación

Cada fase entrega un cambio acotado, su verificación y un resumen. Si hay autorización general para ejecutar el plan, continuar entre fases sin pedir permisos rutinarios. Detener solo la parte que dependa de información imprescindible ausente.

### M0 · Diagnóstico sin cambios

Leer `AGENTS.md`, estado Git e instrucciones del proyecto. Identificar raíz del módulo, configuración, generación, CSS, plantillas, recursos y salidas. Revisar el material exportado de NotebookLM cuando esté disponible, distinguiendo documentación y código efectivo.

Buscar marcas previas y colores tanto en archivos fuente como en plantillas, metadatos y generadores. Empezar por `rg` con Circular, CFAB, FAB, CIT, Diputación y marcas realmente detectadas, sin aplicar reemplazos globales.

Contrastar la copia actual con `MAPA_PROYECTO_REAL.md`. Confirmar las coincidencias antes de editar, el carácter idéntico de los siete temas de bloque y que el bloque 1 conserva presentación, 20 flashcards y test.

Entregable: mapa actualizado archivo → responsabilidad → cambio propuesto; estado inicial y comprobaciones existentes. No declarar archivos ni arquitectura que no se hayan visto.

### M1 · Inventario de recursos

Registrar original, URL/página, dimensiones, formato, hash y uso previsto de cada recurso. Si llega el PDF, ejecutar extracción de imágenes y renderizado de páginas: los logos vectoriales pueden no aparecer entre las imágenes incrustadas. Deduplicar por hash conservando la relación de cada aparición con su página. Marcar provisionales.

Copiar solo los seis recursos seleccionados en `MAPA_PROYECTO_REAL.md` a `assets/branding/evoluciona/`. No usar `aupex-web.png`, que contiene la candidatura Cáceres 2031. La banda institucional tendrá una única versión a color sobre superficie blanca para los dos temas.

Entregable: inventario y recursos reutilizables. Criterio: trazabilidad completa y ningún logo regenerado, deformado o presentado como vector cuando es raster.

### M2 · Perfil de marca por taller

El proyecto tiene copiados localmente `tokens.css`, `semantic-tokens.css` y `components.css`. Adaptarlos dentro de `robotica_limpieza`; no editar el SDK externo. Mantener los nombres `cf-*` para no romper la API interna. Añadir entidad, proyecto, logos, alternativas textuales, colores, pie institucional y referencias en la capa local existente; no crear una abstracción de configuración que el proyecto no vaya a consumir.

Entregable: configuración separada de contenido y tema. Criterio: el módulo de prueba carga el perfil correcto y otro taller conserva su identidad.

### M3 · Estructura visual común

Aplicar tokens y componentes de cabecera, navegación, tarjetas, botones, progreso, foco y pie. Ajustar portada con jerarquía AUPEX → proyecto → título concreto del taller. Mantener el título pedagógico existente hasta revisarlo con el usuario.

Probar primero la portada y `bloques/bloque1/inicio.html`. Ajustar `.cf-brand__logo` para una marca horizontal y el pie institucional. Los siete `bloque-theme.css` son copias idénticas: si hay que modificarlos, aplicar un cambio mecánico idéntico y verificar sus hashes; no introducir siete variantes accidentales.

Entregable: una pantalla de muestra completa con estados normal, hover, foco y deshabilitado. Criterio: legibilidad, contraste y navegación por teclado; sin estilos divergentes por accidente.

### M4 · Todas las superficies del módulo

Extender el tema a bloques, presentación, flashcards, test, feedback, modales, pantalla final y exportaciones realmente existentes. Conservar respuestas, puntuaciones y progreso.

El bloque 1 ya ofrece teoría en presentación, 20 flashcards clave y test. Conservarlo. El portal general todavía usa `PATHWAY_PRACTICO` y los bloques 2–7 son scaffold; su transformación pedagógica queda fuera de esta intervención. Cambiar únicamente la identidad de sus páginas existentes.

Actualizar además el campo `producto` en `entradas-generacion/bloque1.json` y en los pares `data/bloqueN.json` / `data/bloqueN.js`, usando `AUPEX · Evoluciona Cleaning 4.0 · ECL-M07-TDI`.

Criterio: no quedan restos visibles de la identidad anterior en el taller, incluidos títulos de pestaña, créditos, favicon o documentos generados cuando correspondan. Conservar atribuciones técnicas o legales aplicables.

### M5 · Recursos y presentación en distintos tamaños

Comprobar 360, 768 y 1440 px, con teclado y zoom al 200 %. Evitar desbordamientos y logos ilegibles. Configurar dimensiones de imágenes para prevenir saltos; cargar las secundarias de forma diferida cuando sea útil. Usar recursos locales compatibles con el funcionamiento real del taller.

Entregable: capturas comparables de portada, bloque, flashcard, test y pie. Criterio: acciones visibles, contenido legible y recursos sin errores de carga.

### M6 · Validación funcional y visual

Ejecutar las comprobaciones del repositorio apropiadas a los archivos cambiados. Verificar apertura de bloques/presentación, giro de flashcards, respuesta y reinicio del test y persistencia si existe. No inventar recuentos de pruebas ni escribir pruebas triviales solo para acompañar estilos.

Buscar restos de marca en fuentes y revisar manualmente los resultados. No exigir cero coincidencias para `cf-*` ni para las rutas reales `CircularFAB-EduSDK`. Regenerar los informes de auditoría si el SDK está disponible; no editar informes históricos a mano ni regenerar el curso completo sobre las carpetas con contenido.

Entregable: informe con comprobado, fallido y pendiente; diferencias antes/después. Criterio: sin regresiones detectadas y con limitaciones explícitas.

### M7 · Cierre reversible

Entregar resumen, lista de archivos y guía breve del perfil de marca. Preparar commit específico si forma parte de las instrucciones del repositorio o de la autorización recibida. No incluir cambios ajenos. No publicar, subir a remoto ni crear etiquetas de versión solo por ejecutar esta adaptación visual.

## 6. Uso de NotebookLM

Pedir una exportación de la ingeniería que incluya estructura, decisiones, archivos responsables, forma de construir el módulo, comprobaciones y problemas conocidos. Usarla como mapa contrastable, no como prueba de que los archivos actuales se comportan así. Registrar discrepancias con rutas concretas.

## 7. Lo que falta para ejecutar sobre el proyecto

Repositorio o carpeta actual del módulo; exportación de NotebookLM; PDF original si existe; y originales de marca o instrucciones institucionales si se dispone de ellos. La ausencia de estos materiales no impide preparar el plan, pero sí verificar su integración y extraer imágenes de un PDF.

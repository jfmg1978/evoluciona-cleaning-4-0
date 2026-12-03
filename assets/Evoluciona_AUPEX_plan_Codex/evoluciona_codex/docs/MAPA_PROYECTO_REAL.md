# Mapa del proyecto real `robotica_limpieza`

Revisión del ZIP aportado el 30/10/2026: 182 entradas, siete bloques y un sistema visual local copiado desde EduSDK. No se ha modificado el curso; este documento acota la intervención para Codex.

## Hallazgos principales

- Hay **144 coincidencias de identidad CFAB en 48 archivos de ejecución** (`html`, `css`, `js` y `json`, sin contar informes).
- `inicio.html` concentra la portada: favicon, cabecera, trama, hero y banda institucional.
- `index.html` es una redirección y también conserva el favicon CFAB.
- El bloque 1 es una implementación especial: portada del taller, presentación, 20 flashcards, test y materiales del alumnado.
- Los bloques 2–7 mantienen la plantilla general: inicio, aula, vista del alumnado, recursos y datos `json/js`.
- Los siete `bloque-theme.css` son idénticos entre sí. También coinciden los siete `style.css` y los siete `alumno/style.css`.
- Los colores CFAB se definen en `assets/edusdk-design-system/tokens/tokens.css` y se aplican mediante `semantic-tokens.css`, incluido el modo oscuro.
- `components.css` contiene la composición del hero, cabecera y pie corporativo. Sus clases `cf-*` son una API técnica interna.
- `theme-toggle.js` no contiene identidad corporativa y puede conservarse.
- `informes/auditoria/` son salidas históricas. No deben editarse a mano: se regeneran después del cambio si el auditor está disponible.
- `documentacion-original/` debe conservarse íntegra.

## Decisión técnica esencial

Conservar los prefijos `cf-` de clases y variables CSS (`.cf-brand`, `--cf-color-accent`, etc.). Aunque el nombre recuerde a CFAB, ya actúa como espacio de nombres del sistema de componentes. Renombrarlo obligaría a tocar centenares de referencias sin producir ningún cambio visible.

Sí deben cambiar todas las apariciones visibles o de contenido de:

- `Circular FAB`, `Red CIT` y `Diputación de Cáceres` cuando formen parte de la antigua atribución del curso.
- `logo-circular-fab.png`, las dos composiciones `Logos_CFAB...` y `Trama_CFab.png`.
- El valor de `producto` en las fuentes de generación y en los datos materializados.
- Comentarios de componentes que describan la marca antigua.

El nombre técnico externo `CircularFAB-EduSDK`, sus rutas y comandos se conserva mientras ese sea el nombre real del SDK. No hacer un reemplazo global de `CircularFAB` en `README.md`.

## Recursos que se incorporarán

Copiar desde este paquete a `robotica_limpieza/assets/branding/evoluciona/`:

| Recurso del paquete | Nombre de destino propuesto | Uso |
|---|---|---|
| `recortes/aupex-cartel.png` | `aupex.png` | Marca AUPEX en cabeceras; provisional hasta recibir el original de esa variante |
| `recortes/proyecto-firma-completa.png` | `evoluciona-cleaning-4-0.png` | Firma protagonista en portada |
| `recortes/proyecto-simbolo.png` | `favicon.png` | Favicon y posible símbolo compacto |
| `recortes/cabecera-proyecto.png` | `cabecera-proyecto.png` | Referencia visual o hero, si encaja sin repetir texto |
| `recortes/escena-limpieza.png` | `escena-limpieza.png` | Contexto de limpieza y robótica |
| `recortes/pie-institucional-completo.png` | `pie-institucional.png` | Franja institucional completa |

Todos son recortes raster con fondo procedentes del cartel oficial. Mantener sus proporciones. El archivo `referencias/aupex-web.png` contiene una firma conjunta con Cáceres 2031 y queda excluido de la interfaz.

Para el pie en modo oscuro, usar la misma composición institucional a color sobre una superficie blanca. No fabricar una versión blanca ni invertir los logos.

## Archivos de ejecución afectados

### Portada del curso

- `index.html`: favicon.
- `inicio.html`: `title`, favicon, cabecera, metadatos visibles, hero, trama/imagen contextual y pie institucional.
- `assets/edusdk-design-system/tokens/tokens.css`: valores de marca base.
- `assets/edusdk-design-system/tokens/semantic-tokens.css`: tema claro y oscuro.
- `assets/edusdk-design-system/components/components.css`: tamaños para logos horizontales, hero, pie y comentario corporativo.

### Bloque 1, implementación específica

- `bloques/bloque1/inicio.html`
- `bloques/bloque1/index.html`
- `bloques/bloque1/recursos/index.html`
- `bloques/bloque1/recursos/materiales-alumnado.html`
- `bloques/bloque1/recursos/flashcards/index.html`
- `bloques/bloque1/recursos/test/index.html`
- `bloques/bloque1/data/bloque1.json`
- `bloques/bloque1/data/bloque1.js`

Debe conservar la estructura ya conseguida: presentación, 20 flashcards y test. El cambio de marca no debe reintroducir un recorrido práctico dentro del bloque 1 ni alterar preguntas, respuestas, diapositivas o lógica.

### Bloques 2–7, plantilla repetida

En cada bloque:

- `inicio.html`: título, cabecera y trama.
- `index.html`: cabecera del aula.
- `alumno/index.html`: título y cabecera.
- `recursos/index.html`: título y cabecera.
- `data/bloqueN.json` y `data/bloqueN.js`: campo `producto`.

Aplicar el mismo cambio mecánico a los seis bloques y verificar después cada ruta relativa. No reformatear todo el HTML ni mezclar la intervención de marca con la finalización del contenido scaffold.

### Fuentes reproducibles y documentación

- `entradas-generacion/bloque1.json`: cambiar `producto` a `AUPEX · Evoluciona Cleaning 4.0 · ECL-M07-TDI`.
- `README.md`: actualizar el ejemplo `--producto`, la descripción de identidad y los nombres de recursos cuando corresponda; conservar las rutas `CircularFAB-EduSDK`.
- `informes/auditoria/`: regenerar; no sustituir texto a mano.

## Jerarquía textual propuesta

1. Entidad: **AUPEX**.
2. Programa: **Evoluciona Cleaning 4.0**.
3. Formación: **Automatización básica y robótica auxiliar aplicada a servicios de limpieza**.
4. Referencia: **ECL-M07-TDI**.

Valor técnico común de `producto`: `AUPEX · Evoluciona Cleaning 4.0 · ECL-M07-TDI`.

## Qué no entra en esta intervención

- Renombrar el SDK o los prefijos `cf-*`.
- Reescribir los contenidos pedagógicos.
- Resolver las 44/46 horas, las fuentes pendientes o los bloques provisionales.
- Convertir el curso completo de `PATHWAY_PRACTICO` a otro perfil. Es un cambio pedagógico distinto; el bloque 1 ya presenta la combinación solicitada de presentación, flashcards y test.
- Publicar, subir a remoto o crear una versión.

## Barrido final esperado

El barrido en archivos de ejecución debe devolver cero referencias visibles a la identidad anterior, exceptuando únicamente identificadores técnicos deliberadamente conservados y documentados. Revisar manualmente cada coincidencia restante; no imponer un `rg` vacío sobre `README.md` porque allí seguirá existiendo el nombre real `CircularFAB-EduSDK`.

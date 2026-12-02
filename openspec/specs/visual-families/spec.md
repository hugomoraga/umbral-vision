# visual-families Specification

## Purpose

Define las familias visuales estables de Umbral Vision, la gramática de variantes que cada una puede producir y el destino de los efectos existentes dentro de esa taxonomía.

## Requirements

### Requirement: Catálogo de familias estable

El sistema SHALL exponer un catálogo de familias visuales con identificadores estables. Cada familia SHALL declarar al menos una variante y una descripción de su técnica visual. Los identificadores MUST NOT cambiar entre versiones menores.

#### Scenario: Catálogo consultable

- **WHEN** un consumidor solicita el catálogo de familias
- **THEN** recibe una lista con identificadores estables, descripción y variantes declaradas por familia

#### Scenario: Familia sin variantes es inválida

- **WHEN** una familia se registra sin variantes
- **THEN** el sistema rechaza el registro e informa el error

### Requirement: Variante obligatoria por escena

Cada escena SHALL seleccionar exactamente una variante perteneciente a su familia. Si la variante no existe o no pertenece a la familia, el sistema MUST rechazar la escena o aplicar una variante por defecto declarada, sin producir un estado inconsistente.

#### Scenario: Variante inválida

- **WHEN** una escena declara una variante que no pertenece a su familia
- **THEN** el sistema aplica la variante por defecto de la familia y registra la sustitución

#### Scenario: Variante válida

- **WHEN** una escena declara una variante existente de su familia
- **THEN** el sistema la utiliza sin modificaciones

### Requirement: Variantes estructuralmente distintas

Dos variantes de la misma familia SHALL diferir en al menos un rasgo estructural de composición, no solo en color o paleta. Cada variante MUST tener una referencia visual de regresión para detectar cambios involuntarios.

#### Scenario: Diferencia entre variantes

- **WHEN** se comparan dos variantes de una misma familia con la misma seed y tiempo
- **THEN** sus imágenes de referencia de regresión son distintas y el rasgo estructural declarado difiere

### Requirement: Auditoría explícita de efectos existentes

Cada efecto existente SHALL tener una decisión de auditoría: `keep`, `merge`, `refactor` o `retire`. La decisión MUST incluir una justificación y el destino del efecto cuando no se conserva como efecto independiente.

#### Scenario: Cobertura completa de la auditoría

- **WHEN** se publica la taxonomía de familias
- **THEN** los 25 efectos existentes tienen una decisión de auditoría registrada y ninguna queda sin clasificar

### Requirement: Los efectos retirados siguen accesibles

Un efecto marcado como `retire` SHALL salir de la taxonomía principal de familias, pero MUST seguir accesible bajo la categoría **Clásicos** con su comportamiento actual. El sistema MUST NOT eliminar presets ni enlaces que referencien ese efecto.

#### Scenario: Acceso a un clásico

- **WHEN** un usuario abre un efecto retirado de la taxonomía
- **THEN** el efecto se ejecuta con su comportamiento previo y aparece bajo **Clásicos**

#### Scenario: Preset de un clásico

- **WHEN** se carga un preset que referencia un efecto retirado
- **THEN** el preset se reproduce sin errores ni pérdida de parámetros

### Requirement: Variante vortex

Fluid Fields SHALL incluir una variante `vortex` estructuralmente distinta: partículas finas distribuidas en un disco espiral, con mayor densidad aparente y estelas. La variante MUST ser seleccionable por el sampler y la UI.

#### Scenario: Generar vortex

- **WHEN** se genera o selecciona `fluidFields/vortex`
- **THEN** la geometría inicial es un disco espiral distinto de `membrane`, `torus`, `ribbon`, `smoke` y `swarm`

### Requirement: Variante lineLattice

Kinetic Geometry SHALL incluir una variante `lineLattice` implementada como
efecto GPU de líneas finas aditivas. La geometría MUST ofrecer al menos los
patrones flor de la vida, retícula geométrica y mándala, y MUST ser determinista
por seed.

#### Scenario: Generar lineLattice

- **WHEN** se genera o selecciona `kineticGeometry/lineLattice`
- **THEN** el motor dibuja segmentos finos con glow y el sampler puede generar
  escenas con esa variante

### Requirement: Variante lightning

Fractal Growth SHALL incluir una variante `lightning` implementada como efecto
GPU de ramas recursivas. La geometría MUST ser determinista por seed y el render
MUST evitar que las bifurcaciones se saturen en blanco.

#### Scenario: Generar lightning

- **WHEN** se genera o selecciona `fractalGrowth/lightning`
- **THEN** el motor dibuja un árbol de ramas eléctricas con glow y el sampler
  puede generar escenas con esa variante

### Requirement: Variante datamosh

Temporal Systems SHALL incluir una variante `datamosh` implementada sobre el
feedback de Temporal Veil. La variante MUST cuantizar la imagen en bloques,
desplazar filas y conservar un contraste alto entre negro y bloques
lila/blanco.

#### Scenario: Generar datamosh

- **WHEN** se genera o selecciona `temporalSystems/datamosh`
- **THEN** el motor muestra bandas de bloques desplazados con scanlines y el
  sampler puede generar escenas con esa variante

### Requirement: Variante bioweb

Organic Structures SHALL incluir una variante `bioweb` implementada como efecto
GPU de red celular. La variante MUST combinar al menos dos escalas de Voronoi,
bordes luminosos y filamentos, con una máscara orgánica que abra huecos negros.

#### Scenario: Generar bioweb

- **WHEN** se genera o selecciona `organicStructures/bioweb`
- **THEN** el motor muestra una red de células y filamentos y el sampler puede
  generar escenas con esa variante

### Requirement: Variante burst

Kinetic Geometry SHALL incluir una variante `burst` implementada como efecto
GPU de estallido radial. MUST combinar rayos, anillo y partículas polares con
respuesta al audio.

#### Scenario: Generar burst

- **WHEN** se genera o selecciona `kineticGeometry/burst`
- **THEN** el motor dibuja un estallido radial con núcleo brillante y el sampler
  puede generar escenas con esa variante

### Requirement: Variante arcs

Kinetic Geometry SHALL incluir una variante `arcs` implementada como efecto GPU
de arcos espirales. MUST combinar al menos dos escalas de arcos con torsión y
respuesta al audio.

#### Scenario: Generar arcs

- **WHEN** se genera o selecciona `kineticGeometry/arcs`
- **THEN** el motor dibuja arcos espirales concéntricos y el sampler puede
  generar escenas con esa variante

### Requirement: Variante nebula

Fluid Fields SHALL incluir una variante `nebula` implementada como efecto GPU
de nebulosa. MUST combinar gas fbm, filamentos y partículas/estrellas.

#### Scenario: Generar nebula

- **WHEN** se genera o selecciona `fluidFields/nebula`
- **THEN** el motor dibuja una nube difusa con estrellas y el sampler puede
  generar escenas con esa variante

### Requirement: Catálogo y pack curado Nocturne

La UI SHALL exponer sólo el catálogo Nocturne (familias y variantes del lenguaje
nuevo), manteniendo el catálogo completo en código para URLs y presets viejos.
El sistema SHALL instalar un pack curado de escenas Nocturne y archivar los
presets que no pertenezcan al estilo en `umbral-vision:presets:backup` antes de
quitarlos de la lista visible.

#### Scenario: Primer arranque del pack

- **WHEN** el usuario abre el instrumento con presets viejos
- **THEN** los presets fuera de Nocturne se archivan, se quitan de la lista y se
  instalan las escenas curadas

#### Scenario: Efecto p5 viejo por URL

- **WHEN** una URL referencia un efecto p5 fuera del catálogo Nocturne
- **THEN** el efecto sigue resolviendo y ejecutándose, aunque no aparezca en el
  selector de efectos

### Requirement: Roadmap Nocturne completo

Las variantes del roadmap (`vortex`, `lineLattice`, `lightning`, `datamosh`,
`bioweb`) y las derivadas de thumbnails (`burst`, `arcs`, `nebula`) SHALL estar
implementadas y disponibles para el sampler y la UI. No MUST quedar variantes
planificadas del roadmap.

#### Scenario: Variantes del roadmap disponibles

- **WHEN** el usuario abre el selector de variantes
- **THEN** las variantes del roadmap están disponibles y no aparecen como “próx.”

#### Scenario: Sampler elige solo implementadas

- **WHEN** el sampler genera escenas
- **THEN** solo elige variantes implementadas

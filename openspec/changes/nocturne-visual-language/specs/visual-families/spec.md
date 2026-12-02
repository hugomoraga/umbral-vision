# Spec Delta

## ADDED Requirements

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

### Requirement: Variantes Nocturne planificadas

El catálogo SHALL declarar las variantes `datamosh` y `bioweb` como planificadas, visibles en la UI pero deshabilitadas. El sampler MUST NOT generarlas hasta que se marquen como implementadas.

#### Scenario: Variante planificada en la UI

- **WHEN** el usuario abre el selector de variantes
- **THEN** las planificadas aparecen como “próx.” y no se pueden seleccionar

#### Scenario: Sampler no elige planificadas

- **WHEN** el sampler genera escenas
- **THEN** solo elige variantes implementadas

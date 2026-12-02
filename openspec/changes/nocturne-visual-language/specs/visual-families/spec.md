# Spec Delta

## ADDED Requirements

### Requirement: Variante vortex

Fluid Fields SHALL incluir una variante `vortex` estructuralmente distinta: partículas finas distribuidas en un disco espiral, con mayor densidad aparente y estelas. La variante MUST ser seleccionable por el sampler y la UI.

#### Scenario: Generar vortex

- **WHEN** se genera o selecciona `fluidFields/vortex`
- **THEN** la geometría inicial es un disco espiral distinto de `membrane`, `torus`, `ribbon`, `smoke` y `swarm`

### Requirement: Variantes Nocturne planificadas

El catálogo SHALL declarar las variantes `lineLattice`, `lightning`, `datamosh` y `bioweb` como planificadas, visibles en la UI pero deshabilitadas. El sampler MUST NOT generarlas hasta que se marquen como implementadas.

#### Scenario: Variante planificada en la UI

- **WHEN** el usuario abre el selector de variantes
- **THEN** las planificadas aparecen como “próx.” y no se pueden seleccionar

#### Scenario: Sampler no elige planificadas

- **WHEN** el sampler genera escenas
- **THEN** solo elige variantes implementadas

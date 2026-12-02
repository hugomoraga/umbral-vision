# Spec Delta

## ADDED Requirements

### Requirement: Captura automática de thumbnail

Cada escena registrada en el historial SHALL intentar capturar un thumbnail de la escena visible después de que el cambio se estabilice. La captura MUST ser de tamaño reducido, almacenarse fuera de `localStorage` y asociarse a la entrada del historial. Si la captura falla, la escena MUST conservarse sin thumbnail.

#### Scenario: Captura exitosa

- **WHEN** se aplica una escena nueva al historial
- **THEN** el sistema captura el canvas visible, lo reduce a un thumbnail y lo guarda en el almacenamiento de imágenes

#### Scenario: Captura fallida

- **WHEN** el canvas no está disponible, está tainted o el almacenamiento rechaza la imagen
- **THEN** la entrada del historial se conserva con su genoma y sin thumbnail, sin romper la reproducción

### Requirement: Hidratación de thumbnails

Al iniciar la aplicación, el sistema SHALL recuperar de forma asíncrona los thumbnails del historial persistidos. Las filas del historial MUST actualizarse cuando las imágenes estén disponibles.

#### Scenario: Recarga con thumbnails guardados

- **WHEN** el usuario recarga la aplicación y hay thumbnails en el almacenamiento
- **THEN** el historial muestra las imágenes correspondientes sin bloquear el render

#### Scenario: Thumbnail ausente

- **WHEN** una entrada del historial no tiene thumbnail persistido
- **THEN** la fila se muestra con placeholder y el resto del historial funciona normal

### Requirement: Thumbnail en el historial

Cada fila del historial SHALL mostrar el thumbnail de la escena cuando exista. El thumbnail MUST tener una relación de aspecto estable y no alterar el layout de la lista.

#### Scenario: Fila con thumbnail

- **WHEN** una entrada tiene thumbnail
- **THEN** la fila muestra la imagen junto al nombre, origen y hora de la escena

### Requirement: Captura al guardar una escena

Cuando el usuario guarda manualmente una escena, el sistema SHALL capturar el thumbnail de la escena visible y asociarlo a la entrada y al preset resultante.

#### Scenario: Guardar escena visible

- **WHEN** el usuario pulsa "Guardar escena"
- **THEN** se guarda el genoma actual y se captura su thumbnail para el historial

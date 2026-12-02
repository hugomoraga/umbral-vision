# scene-memory Specification

## Purpose

Garantiza que las escenas buenas no se pierdan: mantiene un historial de lo mostrado, permite capturarlas retroactivamente y promocionarlas a presets o packs exportables.

## Requirements

### Requirement: Historial rodante de escenas

El sistema SHALL mantener un historial de las últimas N escenas mostradas, con su genoma, momento de aparición y thumbnail. Al superar N, MUST descartar la más antigua y conservar las más recientes.

#### Scenario: Historial acotado

- **WHEN** se muestran más de N escenas
- **THEN** el historial conserva las N más recientes y descarta las anteriores sin afectar los presets guardados

#### Scenario: Historial disponible tras recargar

- **WHEN** el usuario recarga la aplicación
- **THEN** el historial reciente disponible se conserva o se informa que fue limpiado, sin errores

### Requirement: Captura retroactiva

El usuario SHALL poder guardar la escena que está viendo en el momento de la acción, no la siguiente. La captura MUST funcionar también para escenas generadas que todavía no son presets.

#### Scenario: Guardar lo visible

- **WHEN** el usuario pulsa "Guardar esta escena"
- **THEN** se guarda el genoma de la escena actualmente en pantalla, incluyendo su seed y variante

#### Scenario: Escena generada efímera

- **WHEN** el usuario guarda una escena generada que no estaba en el repertorio
- **THEN** la escena se promociona a preset sin requerir recargar ni reiniciar la reproducción

### Requirement: Promoción desde el historial

Cada entrada del historial SHALL poder convertirse en preset con nombre y favorito. La promoción MUST preservar el genoma original y registrar el origen.

#### Scenario: Promover una entrada

- **WHEN** el usuario elige una entrada del historial y la guarda
- **THEN** se crea un preset con el nombre indicado, el mismo genoma y `origin` correspondiente

### Requirement: Persistencia de thumbnails fuera de localStorage

Los thumbnails del historial SHALL almacenarse en un almacenamiento con mayor cuota que `localStorage`, con un límite de tamaño configurable. Si el almacenamiento falla o se llena, el sistema MUST seguir guardando genomas y presets sin romper la aplicación.

#### Scenario: Cuota agotada

- **WHEN** el almacenamiento de thumbnails alcanza su límite
- **THEN** se descartan los thumbnails más antiguos y los presets y genomas siguen funcionando

#### Scenario: Almacenamiento no disponible

- **WHEN** el navegador bloquea el almacenamiento de thumbnails
- **THEN** el historial conserva genomas y la aplicación muestra la escena sin thumbnail

### Requirement: Export e import de packs

El sistema SHALL exportar un pack con escenas y sus metadatos, e importarlo en otra sesión. La importación MUST evitar duplicados por identificador y MUST informar cuántas escenas se agregaron, omitieron o fallaron.

#### Scenario: Exportar un pack

- **WHEN** el usuario exporta su repertorio
- **THEN** se descarga un archivo con los genomas, nombres, linaje y metadatos necesarios para reconstruirlos

#### Scenario: Importar un pack con duplicados

- **WHEN** se importa un pack que contiene escenas ya existentes
- **THEN** las escenas duplicadas se omiten y el resumen informa cuántas se agregaron y cuántas se omitieron

### Requirement: Privacidad local por defecto

El historial, los presets y los packs SHALL almacenarse localmente por defecto. El sistema MUST NOT enviar genomas, thumbnails ni metadatos a un servidor sin una acción explícita del usuario.

#### Scenario: Sin red

- **WHEN** el usuario usa la aplicación sin conexión
- **THEN** el historial, los presets y la reproducción siguen funcionando con los datos locales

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

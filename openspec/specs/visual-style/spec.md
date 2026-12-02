# visual-style Specification

## Purpose

Define estilos visuales reproducibles que ajustan el color y el post-proceso de una escena completa, empezando por el lenguaje monocromo Nocturne.

## Requirements

### Requirement: Estilo Nocturne por escena

Una escena SHALL poder declarar un estilo visual en su `palette.mode` y en su `post`. El estilo Nocturne MUST aplicar un ramp duotono de tres paradas (sombra, medio, highlight) sobre la imagen final, junto con bloom, grano, viñeta, aberración y feedback configurables.

#### Scenario: Aplicar Nocturne

- **WHEN** una escena usa el estilo Nocturne
- **THEN** el composite aplica el ramp duotono y los parámetros de post del estilo sin alterar efecto, variante ni seed

#### Scenario: Estilo Natural

- **WHEN** una escena no declara estilo o usa `procedural`
- **THEN** el composite no aplica duotono y conserva el look original del efecto

### Requirement: Post de escena sobre post de efecto

El sistema SHALL combinar el `post` de la escena con el `getPostParams()` del efecto, dando prioridad a los valores de la escena. El resultado MUST seguir recibiendo la modulación de audio y los overrides de runtime.

#### Scenario: Escena con bloom propio

- **WHEN** la escena define `post.bloom` y el efecto define otro
- **THEN** se usa el bloom de la escena y luego se aplica la modulación de audio

### Requirement: Estilo persistente y compartible

El estilo de una escena SHALL persistir en presets, historial y URLs de compartir. Al reconstruir la escena MUST recuperarse el mismo duotono y post.

#### Scenario: Compartir una escena Nocturne

- **WHEN** el usuario comparte una escena con estilo Nocturne
- **THEN** la URL incluye `palette`/`post` y la escena reconstruida se ve igual

### Requirement: Selector de estilo

La Studio UI SHALL exponer un selector de estilo con al menos `Natural` y `Nocturne`. La preferencia MUST persistir entre sesiones y aplicarse a las escenas nuevas.

#### Scenario: Cambiar a Nocturne

- **WHEN** el usuario elige Nocturne
- **THEN** la escena activa y las nuevas escenas usan el grade Nocturne

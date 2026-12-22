# Proyecto de pruebas

Copia de `indicadores-ods-asturias` para probar cambios sin tocar la web publicada.

- Se publica en https://sadeiasturias.github.io/indicadores-ods-asturias-pruebas/ con cada cambio en la rama `develop`.
- Lee los datos ya publicados de `asturias-datos`; no los modifica.
- La pestaña de progreso lee los CSV de `data/progreso`, que genera `scripts/progreso/exportar_progreso_web.R`.

## Qué no debe pasar a la web publicada

Estos cambios son solo de pruebas:

- `_config.yml`: `baseurl`, `pruebas` y `ga_prod`.
- `_includes/header.html`: el aviso amarillo.
- `_includes/head.html`: todo el fichero.
- `LEEME-PRUEBAS.md`.

El resto de los cambios es la pestaña y se puede llevar tal cual al proyecto original.

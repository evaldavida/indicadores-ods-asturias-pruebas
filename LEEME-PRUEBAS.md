# Proyecto de pruebas

Copia de `indicadores-ods-asturias` para probar cambios sin tocar la web publicada.

- Se publica en GitHub Pages, en `https://<cuenta>.github.io/indicadores-ods-asturias-pruebas/`, con cada cambio en la rama `develop`. Funciona igual en cualquier cuenta mientras el proyecto conserve este nombre; si cambia, hay que cambiar `baseurl` en `_config.yml`.
- Lee los datos ya publicados de `asturias-datos`; no los modifica.
- La pestaña de progreso lee los CSV de `data/progreso`, que genera `scripts/progreso/exportar_progreso_web.R`.

## Qué no debe pasar a la web publicada

Estos cambios son solo de pruebas:

- `_config.yml`: `baseurl`, `pruebas` y `ga_prod`.
- `_includes/header.html`: el aviso amarillo.
- `_includes/components/header/header-default.html`: el título de texto en lugar del logotipo.
- `_includes/head.html`: todo el fichero.
- `LEEME-PRUEBAS.md`.

El resto de los cambios es la pestaña y se puede llevar tal cual al proyecto original.

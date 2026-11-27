# C.D.F.E. Amazonas — Barrio La Carretera

Sitio web informativo y 100% estático del **Club Deportivo Especializado Formativo Amazonas** (en su origen, Club Social, Cultural y Deportivo Amazonas).

## Estructura

```
index.html   → contenido y estructura
styles.css   → estilos (mobile-first, variables CSS)
script.js    → interacciones (carruseles, línea de tiempo, votación, lightbox)
img/         → escudo y fotografías
```

Librerías vía CDN: Swiper, AOS, Lucide Icons y Google Fonts (Barlow Condensed + Inter).

## Ver en local

```bash
python -m http.server 5500
```

Abrir `http://localhost:5500`.

## Agregar fotos

Copia la imagen en `img/` y duplica una diapositiva existente en `index.html` (`squad-slide` para el plantel o `gal-card` para la galería) cambiando la ruta, el `alt` y el texto. Si una foto referenciada no existe, su diapositiva se oculta automáticamente.

## Publicar con GitHub Pages

Settings → Pages → *Deploy from a branch* → rama `main`, carpeta `/ (root)`.

---
Desarrollador: **Joan Castro**

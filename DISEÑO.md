# Turkish Kebab Halal — Decisiones de Diseño

## Tecnologías
Se utilizó exclusivamente **HTML5**, **CSS3** y **JavaScript vainilla** sin frameworks ni librerías externas (excepto Font Awesome para iconografía y Google Fonts para tipografía), cumpliendo con los requisitos del proyecto.

## Paleta de colores
- **Verde islámico (#1E8449)**: Color principal, evoca la tradición halal y la frescura de los ingredientes.
- **Rojo profundo (#922B21)**: Color secundario, representa la intensidad de los sabores turcos.
- **Oro (#D4AC0D)**: Acento, aporta un toque premium y cálido, evoca la rica tradición culinaria.
- **Fondo claro (#FEFEFE)**: Mantiene la legibilidad y da una sensación limpia y moderna.
- **Fondo oscuro (#1B1B1B)**: Usado en navbar y footer para contraste y sofisticación.

## Tipografía
- **Merriweather** (serif): Titulares. Transmite tradición, elegancia y autoridad.
- **Open Sans** (sans-serif): Cuerpo de texto. Excelente legibilidad en pantalla.

## Arquitectura de la página
One-page con navegación suave (smooth scroll) y secciones bien diferenciadas. La barra de navegación es fija con efecto blur al hacer scroll.

## Animaciones
- Scroll animations mediante Intersection Observer (fade-in, slide-in desde izquierda/derecha).
- Transiciones suaves en hover de tarjetas, botones y elementos del menú.
- Tabs del menú con animación fadeInUp.
- Lightbox para galería con transición de opacidad.

## SEO
- Meta tags descriptivos (description, keywords, author, robots).
- Open Graph y Twitter Cards para compartir en redes sociales.
- Schema.org LocalBusiness con datos completos del restaurante (dirección, teléfono, horario, coordenadas, valoraciones).
- Sitemap XML y robots.txt.

## Accesibilidad (WCAG)
- Skip link para saltar navegación.
- Roles ARIA (`navigation`, `menubar`, `menuitem`, `tablist`, `tab`, `tabpanel`, `dialog`).
- Atributos `aria-label`, `aria-expanded`, `aria-current`, `aria-selected`, `aria-controls`, `aria-required`.
- Navegación por teclado en tabs (flechas izquierda/derecha).
- Lightbox accesible con tecla Escape.
- `prefers-reduced-motion` respetado.
- `focus-visible` en todos los elementos interactivos.

## Responsive Design
- Breakpoints: 992px (tablet), 768px (mobile), 480px (small mobile).
- Layout flexbox/grid que se adapta a cada tamaño.
- Menú hamburguesa en mobile con overlay.
- Formulario y tarjetas se apilan verticalmente en pantallas pequeñas.

## Placeholder de imágenes
Se utilizaron iconos SVG de Font Awesome con degradados CSS como placeholders visuales, evitando la necesidad de assets gráficos externos.

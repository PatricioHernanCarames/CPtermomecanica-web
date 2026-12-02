# Auditoría SEO y accesibilidad — C.P. Termomecánica

Fecha: 1 de diciembre de 2026. Alcance: landing local en la rama `feat/landing-natural-redesign`, antes de publicar. El estado inicial de esta auditoría es el rediseño no publicado, no la versión actualmente alojada en producción.

## Auditoría inicial y comparación

| Aspecto | Antes de esta intervención | Estado preparado |
| --- | --- | --- |
| Título y descripción | Presentes, sin acentuación uniforme y con redacción poco concreta. | Título y descripción concisos, sin ubicación no confirmada. |
| Canonical y robots | Sin canonical ni meta robots; no existían `robots.txt` o `sitemap.xml`. | Canonical y sitemap apuntan a la URL pública solicitada; robots permite el rastreo y anuncia el sitemap. |
| Redes y favicon | Sin Open Graph, Twitter Cards ni favicon declarado. | Metadatos y favicon SVG local. La imagen social usa una foto propia existente. |
| Datos estructurados | Ausentes. | `Organization` con nombre, URL, logo y correo conocidos. No se afirma elegibilidad para un resultado enriquecido local. |
| Contenido | Un H1 genérico y estructura H2/H3; contenido principal presente en HTML. | H1 aprobado, servicios descritos naturalmente y estructura conservada sin depender de JavaScript. |
| Fotografías | Sin dimensiones reservadas, salvo el logo; la foto Carrier se describía incorrectamente como chiller. | Dimensiones, textos alternativos revisados y descripción correcta del reefer; originales conservados. |
| Menú y foco | Enfoque visible, pero nombre del botón siempre «Abrir menú» y sin cierre mediante Escape. | Nombre sincronizado con el estado, Escape y retorno de foco; color de foco ajustado. |
| Rendimiento | Página estática sin frameworks; JPEG de portada de 158.650 bytes; imágenes inferiores con lazy loading. | Preload y prioridad de la portada, dimensiones y cuatro variantes WebP de 800 px; imágenes no críticas diferidas. |
| GitHub Pages | `CNAME` con `www.cptermomecanica.com`. No había configuración adicional de Pages en el repositorio. | `CNAME` y configuración existente intactos. |

Los archivos originales no se modificaron ni se eliminaron. El nombre histórico `servicio-chiller-industrial.jpeg` es incorrecto, pero se conserva por compatibilidad y para preservar el original; tanto el texto alternativo como la leyenda ya identifican la unidad Carrier EliteLINE de contenedor con controlador Micro-Link 3, conforme a la aclaración del propietario. Las demás descripciones se limitan a los equipos visibles o a la información ya existente; requieren confirmación si se quiere publicar un caso técnico más detallado.

## Contenido y búsquedas

Se incorporaron de forma contextual refrigeración comercial e industrial, servicio técnico, mantenimiento preventivo y correctivo, instalaciones termomecánicas, climatización de precisión, monitoreo remoto de temperatura y telemetría. La foto documenta una unidad de refrigeración de contenedor, pero no se presenta por sí sola como prueba de una oferta general de servicio reefer. Quedan pendientes de confirmación: reparación de cámaras frigoríficas, alcance del servicio reefer y automatización específica de sistemas de refrigeración. No se agregó una lista de términos ni se inventaron clientes, certificaciones u horarios.

## Metadatos y datos estructurados

- Título: `Refrigeración y climatización | C.P. Termomecánica`.
- Descripción: `Servicio técnico, instalación, mantenimiento y reparación de sistemas de refrigeración comercial e industrial y climatización.`
- Canonical: `https://www.cptermomecanica.com/`; `lang="es-AR"`, UTF-8, robots `index, follow`.
- Open Graph y Twitter Cards utilizan el mismo título y descripción y una fotografía propia. SVG de marca como favicon.
- JSON-LD: `Organization`, con nombre, URL, logo y correo visibles o existentes. No se incluyeron domicilio, coordenadas, teléfono, horarios, calificaciones ni área de servicio. No se empleó `HVACBusiness`/`LocalBusiness` porque falta información local verificable; no debe publicarse un domicilio particular. Validar con las herramientas de Google después de publicar; JSON válido no garantiza resultados enriquecidos.
- Sitemap XML: solamente la página principal canónica. No se añadieron rutas futuras o privadas. El archivo `robots.txt` no constituye protección de acceso y no sustituye la autenticación del backend.

## Imágenes y rendimiento

Se preservó el JPEG de portada, sin lazy loading, con `fetchpriority="high"`, preload y tamaño intrínseco. Se reservaron dimensiones para todas las imágenes. Se añadieron variantes WebP de 800 px para cuatro fotos horizontales con `srcset` y `sizes`; el JPEG original se ofrece en el candidato de 1600 px. Las versiones WebP resultaron entre 7.138 y 121.738 bytes; sus originales correspondientes pesan entre 23.544 y 265.338 bytes. No se aplicó conversión a la portada o fotos verticales cuando los WebP evaluados no suponían una mejora clara de tamaño/calidad. Cada foto mantiene sus proporciones, sin recorte CSS.

En una prueba local de Edge headless, sin emulación de red ni CPU, la navegación inicial de 390 px registró aproximadamente 500 ms de carga antes y 316 ms después. Son muestras individuales sensibles a caché y entorno: **no demuestran una mejora de rendimiento**. En la prueba posterior se observó LCP local entre 112 y 404 ms y CLS 0 en cuatro cargas (390/1440, claro/oscuro); no son mediciones representativas de dispositivos o conexiones reales. No se midió INP de campo. Lighthouse no estaba instalado: no hay puntajes de rendimiento, accesibilidad, buenas prácticas ni SEO. Los objetivos LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1 deben evaluarse con datos reales y percentil 75, segmentados por móvil y escritorio, tras la publicación. No se puede afirmar que se cumplen con esta prueba local.

## Validaciones

- Navegador Edge headless: sin desbordamiento horizontal a 390 y 1440 px en ambos temas; todas las imágenes se decodificaron; un solo H1 y estructura H2/H3; todos los elementos `img` tienen `alt`, `width` y `height`.
- Teclado en móvil: Tab llega al enlace de salto y al menú; Espacio abre el menú, anuncia «Cerrar menú» y Escape lo cierra y devuelve el foco al botón. Se conservaron controles y persistencia de tema, aviso de clientes y consulta de estado de la API. Se verificó que el H1 está disponible con JavaScript desactivado.
- Contraste calculado para combinaciones representativas: texto de portada 5,34:1 en claro y 7,36:1 en oscuro; botón principal 7,64:1; contorno de foco 3,29:1 sobre el fondo claro de portada y 3,25:1 sobre el oscuro. Se revisaron las combinaciones principales, no se ejecutó una auditoría automatizada exhaustiva de todos los estados ni una prueba con lector de pantalla.
- JSON-LD analizado como JSON y contenido coherente con la página; sitemap analizado como XML. `node --check` para JavaScript y `git diff --check`. No se ejecutó una prueba de resultados enriquecidos remota sobre esta versión no publicada.
- Capturas completas: carpeta `capturas-seo` en el workspace, cuatro PNG de 390 y 1440 px, claro y oscuro.

## Pendientes del propietario

1. Confirmar zona real de cobertura antes de añadir Buenos Aires u otra localidad al título, la descripción o los contenidos. No se infirió una ubicación del dominio, idioma o contexto de la sesión.
2. Confirmar qué servicios se ofrecen para cámaras frigoríficas, contenedores reefer y automatización, y los detalles técnicos verificables de cada trabajo. Una foto no prueba disponibilidad general de un servicio.
3. Confirmar canales de contacto públicos, razón social y datos comerciales que se deseen mostrar. No incluir un domicilio particular.
4. Si corresponde una ficha de empresa de área de servicio, revisar el perfil de Google Business con información veraz y su configuración de dirección/área de servicio; no crear ni modificar la ficha sin autorización.

## Arquitectura futura

Cuando existan información y casos reales suficientes, evaluar páginas diferenciadas como `/servicios/refrigeracion-comercial/`, `/servicios/refrigeracion-industrial/`, `/servicios/climatizacion/`, `/servicios/mantenimiento/` y `/trabajos/` con casos técnicos verificables. Cada página debería responder a una necesidad concreta, describir trabajos efectivamente realizados, tener enlaces internos, título y descripción propios, canonical y contenido suficiente. Incorporar al sitemap solo URLs públicas existentes y canónicas. No se crearon páginas vacías ni se presupone que esas rutas existirán.

## Después de una publicación autorizada

1. Comprobar HTTPS, canonical, `robots.txt`, `sitemap.xml`, imágenes sociales y redirecciones en el dominio público. Revisar el marcado con la prueba de resultados enriquecidos de Google y, para vocabulario general, un validador Schema.org; la elegibilidad y visualización dependen de Google.
2. En Search Console, agregar una propiedad de dominio `cptermomecanica.com` o utilizar una propiedad existente. Una propiedad de dominio comprende subdominios y protocolos y requiere verificación DNS.
3. Si el propietario autoriza y administra Cloudflare, copiar el valor TXT exacto proporcionado por Search Console y agregarlo a la zona DNS del dominio en la raíz (`@`), sin modificar los registros existentes. Esperar propagación y verificar en Search Console. Mantener el registro de verificación mientras se necesite. No se efectuaron cambios DNS.
4. Una vez publicado el sitemap y con permisos de propietario, abrir el informe Sitemaps de Search Console y enviar `https://www.cptermomecanica.com/sitemap.xml`; revisar su lectura y errores. El envío es una sugerencia de rastreo, no garantiza indexación ni posicionamiento. No se solicitó indexación.
5. Evaluar Core Web Vitals con datos reales, PageSpeed Insights/CrUX cuando haya datos suficientes y Lighthouse como complemento de laboratorio. Registrar resultados y comparación en condiciones equivalentes.

Referencias: [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [Search Essentials](https://developers.google.com/search/docs/essentials), [LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business), [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals), [Google Business Profile y posicionamiento local](https://support.google.com/business/answer/7091), [verificación de propiedad](https://support.google.com/webmasters/answer/9008080), [informe Sitemaps](https://support.google.com/webmasters/answer/7451001), [crear un sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## Refinamiento posterior al commit inicial (pendiente de publicación)

- HTML y CSS formateados para mantenimiento; no se cambiaron las reglas CSS ni los textos comerciales.
- Se retiró de la landing el indicador público de salud de la API y su consulta automática. `js/config.js` queda intacto para futuras integraciones; no se modificó el backend.
- Los enlaces de acceso de clientes apuntan a `/clientes/`, con página estática provisional, contacto y regreso al inicio, funcional sin JavaScript. `noindex, follow`, sin inclusión en el sitemap; no constituye autenticación.
- Los resultados de navegador y contraste anteriores corresponden al commit inicial, no a este refinamiento. Pendiente nueva comprobación visual y de navegación. Se mantienen pendientes la cobertura y los servicios específicos.

## Alcance comercial confirmado por el propietario — actualización SEO local

Confirmación del 1 de diciembre de 2026: cobertura exclusiva del AMBA (CABA y Gran Buenos Aires), sin trabajos especiales fuera de la zona. Esta confirmación reemplaza los pendientes de cobertura y servicios documentados en las etapas anteriores; no se añadieron instalaciones sanitarias, domicilios, horarios, teléfonos, reseñas ni promesas de disponibilidad.

Servicios confirmados: Refrigeración comercial; Refrigeración industrial; Cámaras frigoríficas; Refrigeración de contenedores reefer; Climatización domiciliaria; Climatización comercial e industrial; Climatización de precisión; Sistemas VRF / VRV; Mantenimiento preventivo y correctivo; Instalaciones termomecánicas; Instalaciones de gas matriculadas; Automatización y control; Monitoreo remoto y telemetría.

- Título final: `Refrigeración y climatización en AMBA | C.P. Termomecánica`.
- Descripción final: `Servicio técnico de refrigeración comercial e industrial y climatización en CABA y Gran Buenos Aires. Instalación, mantenimiento y reparación de equipos.`.
- Open Graph y Twitter Cards sincronizados con estos metadatos. H1 y diseño de portada conservados.
- Cobertura visible en empresa y contacto, y servicios integrados naturalmente en los tres bloques existentes y el contenido técnico.
- JSON-LD de tipo Organization con areaServed y hasOfferCatalog de 13 servicios confirmados; no se declara una dirección física ni elegibilidad para resultados enriquecidos locales. El marcado es descriptivo y no garantiza posicionamiento.
- Canonical, sitemap, robots.txt, imágenes, CSS, JavaScript y página provisional de clientes intactos en esta intervención.
- Validación estática: JSON-LD analizable, 13 servicios, un H1, URL canónica y cobertura visible. Pendiente comprobar presentación y accesibilidad en navegador, validar el marcado con herramientas externas y medir posicionamiento tras una publicación autorizada.

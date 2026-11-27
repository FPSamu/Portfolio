# Portfolio — Samuel Pia Figueroa

Portafolio profesional para solicitudes de empleo. Ingeniero de software,
desarrollo móvil y full-stack.

**Dirección visual:** broadsheet editorial (*New York Times*) cruzado con brutalismo
digital. Serif de titulares a gran cuerpo, filetes de imprenta, retícula de columnas,
tipografía monoespaciada para todo lo que es metadato, y acentos saturados usados con
disciplina.

## Idiomas

El portafolio es bilingüe. **El inglés es la edición por defecto**, con conmutador
`EN / ES` en la cabecera; la elección se guarda en `localStorage` y se refleja en el
atributo `lang` del documento.

- Las cadenas de interfaz (rótulos, cintillos, botones) viven en `src/i18n/ui.ts`.
- El contenido editorial vive en `src/data/`, y **cada archivo exporta los dos
  idiomas** con la forma `Localized<T>`, es decir `{ en: …, es: … }`.

Para tocar un texto, edítalo en los dos idiomas del mismo archivo. Si añades un
tercer idioma, basta con ampliar `Lang` en `src/i18n/types.ts`: TypeScript señalará
todos los sitios que falten por traducir.

## Stack

- **Vite** + **React 19** + **TypeScript**
- **React Router** — portada larga con scroll + ficha por proyecto
- **CSS Modules** sobre tokens en variables CSS. Sin framework de estilos.
- **Cero dependencias de animación**: todo el movimiento es CSS + `IntersectionObserver`
  y `requestAnimationFrame` en hooks propios.

## Puesta en marcha

```bash
npm install
npm run dev
```

## Sistema de diseño

Todo el color, la tipografía, el espaciado y las curvas de animación viven en
`src/styles/tokens.css`. **No hay colores literales fuera de ese archivo.** Para
recolorear el sitio entero basta con tocar esas variables.

| Token | Papel |
| --- | --- |
| `--paper` / `--ink` | El par base. Se invierten en la edición vespertina. |
| `--vermilion` | Acento de marca: titulares, folios, cifras. |
| `--electric` | Estados interactivos: hover de enlaces. |
| `--acid` | Subrayado marcador. Uso deliberadamente escaso. |
| `--step--2` … `--step-7` | Escala tipográfica fluida (`clamp`). |

**Tipografías:** Fraunces (titulares, con los ejes `SOFT` y `WONK` activos),
Newsreader (cuerpo), JetBrains Mono (etiquetas, cifras, metadatos).

**Dos ediciones:** matutina (papel) y vespertina (tinta), con conmutador en la
cabecera. La preferencia se guarda en `localStorage` y arranca respetando
`prefers-color-scheme`.

## Efectos

| Efecto | Dónde | Cómo |
| --- | --- | --- |
| Cinta de teletipo | Bajo la cabecera | Marquesina CSS infinita; se detiene al pasar el cursor |
| Sello giratorio | Portada | `textPath` SVG en rotación permanente |
| Grano de papel | Toda la página | `feTurbulence` en un `data:` URI, animado por pasos |
| Lámina que persigue al cursor | Índice de proyectos | `requestAnimationFrame` con interpolación e inclinación |
| Semitono → color | Todas las imágenes | `filter` + trama de puntos que se disuelve al hover |
| Titulares enmascarados | Portada, fichas | Máscara `overflow` + traslación escalonada |
| Filetes que se dibujan | Cabecera de sección | `scaleX` disparado por `IntersectionObserver` |
| Barra de lectura | Superior fija | Progreso de scroll |
| Atracción magnética | Botón principal | Desplazamiento hacia el cursor |
| Marca de agua deslizante | Banda del CV | Marquesina tipográfica de fondo |
| Resaltado ácido | Entradilla de portada | Franja que se pinta al entrar, con tinta oscura para que se lea en las dos ediciones |

Todo respeta `prefers-reduced-motion`: los efectos por JS se desactivan y los de CSS
se neutralizan globalmente.

## Añadir contenido

El contenido está separado de la presentación. Para publicar algo nuevo **no se toca
ningún componente**, solo los datos tipados de `src/data/`:

| Archivo | Qué contiene |
| --- | --- |
| `site.ts` | Nombre, rol, correo, disponibilidad, redes, idiomas, ruta del CV |
| `projects.ts` | Proyectos propios (`featured: true` los despliega como reportaje; sin la marca caen al índice compacto de abajo) |
| `experience.ts` | Puestos de trabajo |
| `education.ts` | Formación y liderazgo |
| `skills.ts` | Herramientas por grupo |
| `ticker.ts` | Frases de la cinta de teletipo |
| `about.ts` | Párrafos del perfil y principios de trabajo |
| `hero.ts` | Datos y cifras de la portada |

### Dónde va cada cosa

El trabajo hecho **para una empresa** va en `experience.ts` y solo ahí. Los proyectos
**propios o académicos** van en `projects.ts`. RewardsHub, por ejemplo, vive en la
trayectoria con sus tres enlaces, no duplicado en proyectos.

El orden de la portada es: Perfil → Trayectoria → Proyectos → Herramientas →
Formación → Contacto. La experiencia profesional va primero.

### Los tres tipos de proyecto

El campo `visibility` cubre los tres casos reales de un portafolio:

- **`public`** — está en línea. Añade sus enlaces en `links`.
- **`private`** — trabajo real sin enlace público (cliente, interno, NDA). `links: []`.
  La ficha muestra «Sin enlace público» en lugar de un botón muerto.
- **`archived`** — existió y ya no está en línea.

Los enlaces llevan un `kind` (`live`, `repo`, `article`, `store`, `doc`, `video`) que
decide el glifo que se imprime. La experiencia laboral también acepta `links`, para
apuntar a cosas concretas construidas dentro de un puesto.

### Imágenes

Guía completa en **[`docs/imagenes.md`](docs/imagenes.md)**: dónde va cada una, qué
proporción usa cada sección y qué hace el campo `tone`.

En resumen: dejas el archivo en `src/assets/images/`, lo importas arriba del archivo
de datos y lo referencias en el campo `image` de la entrada, en los bloques `en:` y
`es:`. `src/assets/images/` trae seis láminas SVG de muestra (`plate-01` … `plate-06`)
para sustituir.

## Estructura

```
portfolio/
├── public/
│   ├── documents/           # cv.pdf
│   └── images/              # og-image y demás assets con URL estable
├── src/
│   ├── assets/images/       # láminas importadas por el bundler
│   ├── components/
│   │   ├── ui/              # TagList, ActionLink, StatusBadge, Metrics
│   │   ├── layout/          # Masthead, Section, Footer
│   │   └── common/          # Grain, Ticker, Seal, Plate, Reveal, ThemeToggle…
│   ├── features/            # una sección de la portada por carpeta
│   │   ├── hero/ about/ experience/ projects/
│   │   └── skills/ education/ resume/ contact/
│   ├── pages/               # HomePage, ProjectPage, NotFoundPage
│   ├── routes/              # router + ScrollToTop
│   ├── hooks/               # useInView, useCursorPreview, useMagnetic…
│   ├── i18n/                # idiomas y diccionario de interfaz
│   ├── providers/ context/  # tema (matutina / vespertina) e idioma (EN / ES)
│   ├── data/                # ← el contenido vive aquí
│   ├── constants/ utils/ types/
│   └── styles/              # tokens, reset, tipografía, global
└── tests/
```

### Convenciones

- Cada feature es autocontenida y se importa **solo** por su `index.ts`.
- Si un componente lo usan dos o más features, sube a `src/components/`.
- Los tests unitarios van junto al archivo; `tests/` queda para e2e y configuración.

## Pendiente

Ordenado por lo que más pesa al enviar el portafolio a una empresa:

- [x] ~~Perfiles de GitHub y LinkedIn~~ — `github.com/FPSamu` y `linkedin.com/in/samupif`
- [x] ~~CV en PDF~~ — copiado desde `~/Documents/CVs/CV - 2026.pdf`. **Vuelve a
      copiarlo cada vez que actualices el currículum**, no es un enlace simbólico
- [ ] **Retrato propio** en lugar de la lámina de portada (`src/data/hero.ts`)
- [ ] **Enlaces a repositorios** en SportsPredict y PIA — hoy figuran como «sin enlace
      público», que para un proyecto personal resta más de lo que protege
- [ ] Imágenes o capturas reales de cada proyecto en lugar de las láminas SVG
- [ ] Metadatos Open Graph e imagen de compartición (el enlace se pegará en correos
      y en LinkedIn)
- [ ] Despliegue: el router necesita *fallback* a `index.html`

### Decisiones de privacidad

No se publica ninguna ubicación ni número de teléfono. Si en algún momento quieres
añadir el teléfono, va en `src/data/site.ts` y se imprime en el bloque de contacto.

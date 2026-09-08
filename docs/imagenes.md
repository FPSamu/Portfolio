# Cómo añadir imágenes

Todas las imágenes del portafolio se declaran en `src/data/`. **No se toca ningún
componente.**

## El proceso, en 3 pasos

### 1. Deja el archivo en `src/assets/images/`

```bash
cp ~/Desktop/oracle-extension.png src/assets/images/
```

Nombres en minúsculas y con guiones: `oracle-extension.png`, `retrato.jpg`.

### 2. Impórtalo arriba del archivo de datos

```ts
import oracleImg from '@/assets/images/oracle-extension.png';
```

### 3. Úsalo en la entrada que corresponda

```ts
image: {
  src: oracleImg,
  alt: 'Captura de la extensión de VS Code',
  caption: 'El agente sugiriendo casos de prueba',   // opcional
  tone: 'vermilion',                                  // opcional
},
```

> **Importante:** cada archivo de datos tiene bloque `en:` y bloque `es:`. La misma
> imagen va en los dos; lo que cambia es el `alt` y el `caption`, que se traducen.
> La importación se escribe una sola vez, arriba del archivo.

## Dónde va cada imagen

| Sección | Archivo | Proporción | Qué se ve |
| --- | --- | --- | --- |
| Portada (retrato) | `src/data/hero.ts` → `portrait` | **4 / 5** vertical | Junto al titular, con deriva lenta y el sello encima |
| Trayectoria | `src/data/experience.ts` → `image` | **16 / 10** apaisada | A la derecha de los logros de cada puesto |
| Proyectos | `src/data/projects.ts` → `image` | **4 / 3** | A media página, alternando lado en cada pieza |
| Formación | `src/data/education.ts` → `image` | **16 / 10** apaisada | A la derecha. Sin imagen sale un sello «Sin imagen» |
| Ficha de proyecto | `src/data/projects.ts` → `image` | **21 / 9** panorámica | La misma imagen, recortada a lo ancho en `/proyecto/:slug` |

La imagen **nunca se deforma**: por defecto se recorta al centro
(`object-fit: cover`). Como la de proyectos se usa a la vez en 4/3 y en 21/9, deja
lo importante en el centro.

## Imágenes verticales (capturas de móvil)

Una captura de teléfono metida en un marco apaisado pierde casi todo. Para esos
casos hay dos campos:

```ts
image: {
  src: pia,
  alt: 'PIA funcionando en un teléfono',
  fit: 'contain',      // muestra la imagen entera, sin recortar
  ratio: '1 / 1',      // marco propio, pisa el de la sección
  tone: 'neutral',
},
```

- **`fit: 'contain'`** muestra la imagen completa, centrada sobre un passe-partout
  de papel con trama diagonal. Sin recorte de ningún tipo.
- **`ratio`** decide la forma del marco y pisa la de la sección. Es imprescindible
  aquí: sin él, la ficha del proyecto seguiría usando su 21 / 9 y la captura
  quedaría minúscula.

Cuanto más alto el marco, más grande se ve la captura. Con una imagen de teléfono
(ratio ≈ 0.46) en la ficha de proyecto:

| `ratio` | Ancho que ocupa la captura | Nota |
| --- | --- | --- |
| `'4 / 3'` | ~31 % | Mucho margen alrededor |
| `'1 / 1'` | ~43 % | Equilibrado. **El que usa PIA** |
| `'3 / 4'` | ~58 % | La captura manda, pero la ficha se alarga mucho |

Con `contain` el hover no acerca la imagen (deformaría el montaje); solo le
devuelve el color.

## El campo `tone`

En reposo las imágenes se imprimen en semitono monocromo, como un grabado de
periódico. Al pasar el cursor recuperan el color y se acercan un poco. El `tone`
decide si además se les aplica un baño de color en ese momento.

> ⚠️ **Sobre fotografías y capturas, usa siempre `'neutral'`.**
> El baño se aplica con `mix-blend-mode: color`, que reasigna el tono de *toda*
> la imagen: un retrato con `'vermilion'` sale con la piel roja, y una captura
> de pantalla con `'electric'` pierde los colores de su propia interfaz.
> Ahora mismo **todas las imágenes del portafolio están en `'neutral'`**.

| Valor | Uso |
| --- | --- |
| `'neutral'` | Sin baño. **El correcto para fotos, retratos y capturas** |
| `'vermilion'` | Solo material gráfico o abstracto: ilustraciones, diagramas |
| `'electric'` | Ídem, en azul |
| `'acid'` | Ídem, en amarillo. Muy llamativo |

Con `'neutral'` el efecto sigue existiendo: la imagen pasa de blanco y negro
contrastado a su color real al pasar el cursor. Es el tratamiento clásico de
retrato de periódico, y no ensucia nada.

## Tamaños y formatos

- **Formato:** JPG para fotos, PNG para capturas con texto, SVG para diagramas.
- **Ancho:** 1600 px basta. La página nunca las muestra más grandes.
- **Peso:** por debajo de 300 kB cada una. Vite las procesa y les pone un hash en el
  nombre, pero no las comprime: eso lo tienes que hacer tú antes.

## `src/assets/` o `public/`

- **`src/assets/images/`** para todo lo que se ve dentro de la página. Vite las
  optimiza y las versiona. **Esta es la opción por defecto.**
- **`public/`** solo cuando necesitas una URL fija y predecible: el `cv.pdf`, el
  favicon, la imagen de Open Graph que se ve al compartir el enlace.

## Quitar una imagen

Borra el campo `image` de la entrada. Todas las secciones funcionan sin él:
en Formación aparece un sello «Sin imagen», y en el resto la retícula se recoloca.

## Las láminas de muestra

`plate-01.svg` … `plate-06.svg` son placeholders generados. Cuando las hayas
sustituido todas, bórralas:

```bash
rm src/assets/images/plate-*.svg
```

El compilador te avisará si alguna sigue en uso.

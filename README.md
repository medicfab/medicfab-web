# medicfab-web

Sitio web oficial de MEDIC FAB, hecho con Next.js 16, React 19, TypeScript y
Tailwind CSS 4. Se publica en Vercel.

## Estructura

```
app/                      Páginas (cada carpeta es una dirección del sitio)
  layout.tsx              Diseño común: encabezado, pie de página, títulos
  page.tsx                Inicio
  nosotros/page.tsx       Nosotros
  productos/<slug>/       Páginas de detalle de cada producto
  not-found.tsx           Página 404
components/               Piezas reutilizables
  Header.tsx              Encabezado con menú para celular
  Footer.tsx              Pie de página
  Breadcrumb.tsx          Ruta Inicio › Productos › Producto
  ProductCard.tsx         Tarjeta de producto del inicio
  ProductDetail.tsx       Plantilla de página de detalle (Neurobión, Dolo Neurobión)
  WhatsAppLink.tsx        Enlace seguro a WhatsApp
lib/
  site.ts                 Teléfono, correo, horario y enlaces de WhatsApp
  products.ts             Catálogo: nombres, precios, ofertas e imágenes
public/                   Imágenes
```

## Tareas habituales

- **Cambiar un precio u oferta:** edita `price` / `oldPrice` en
  `lib/products.ts`. Se actualiza en el inicio y en la página del producto.
- **Cambiar teléfono, correo u horario:** edita `lib/site.ts`.
- **Añadir un producto:** sube su imagen a `public/` y agrega un elemento a
  `PRODUCTS` en `lib/products.ts`. Si tendrá página propia, crea
  `app/productos/<slug>/page.tsx` (puedes copiar la de Neurobión) y marca
  `hasDetailPage: true`.

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # ver el sitio en http://localhost:3000
npm run check      # lint + tipos + compilación (ejecutar antes de publicar)
npm run format     # dar formato al código
```

## Flujo de trabajo

Los cambios se hacen en la rama `desarrollo/claude`. Vercel genera una versión
de prueba de cada rama. Producción solo cambia cuando se une a `main`.

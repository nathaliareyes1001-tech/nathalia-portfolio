# Nathalia Reyes — Portfolio

Reconstrucción del portafolio en [Astro](https://astro.build), pensada para
seguir iterando con Claude Code.

## Sistema de diseño

El concepto es **la marca del editor**: el subrayado rojo, el corchete al
margen, la numeración de archivo — el lenguaje visual de alguien que edita
y estructura contenido para vivir. Todos los tokens están en
`src/styles/global.css`:

- Paleta: papel (`--paper`), tinta (`--ink`), rojo editorial (`--red`)
- Tipografía: **Fraunces** (display, la voz de "idea") + **IBM Plex Sans**
  (cuerpo, la voz de "ejecución")

El contenido (proyectos, métricas, bio) vive en `src/data/content.ts` —
editar ese archivo es la forma más rápida de actualizar texto sin tocar
componentes.

## Desarrollo local

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera /dist
npm run preview   # sirve /dist localmente
```

## Subir a GitLab

```bash
git init
git add .
git commit -m "Reconstrucción inicial del portafolio en Astro"
git branch -M main
git remote add origin <URL-DE-TU-REPO-GITLAB>
git push -u origin main
```

Si aún no creaste el repo: entra a GitLab → **New project** → *Create
blank project* → copia la URL SSH o HTTPS que te da y úsala arriba.

## Seguir iterando con Claude Code

Con el repo clonado localmente, corre `claude` en la carpeta del proyecto
y pídele cosas como:

- "Agrega las fotos reales de Nathalia y de los proyectos en `/public`"
- "Mejora el contraste de color en modo oscuro"
- "Agrega metadatos Open Graph con imagen para compartir en LinkedIn"
- "Optimiza el sitio para Lighthouse / Core Web Vitals"

## Pendientes conocidos

- Faltan las imágenes reales (el sitio original tenía placeholders vacíos
  también). Colócalas en `/public/images/` y referéncialas desde
  `src/data/content.ts` o directamente en los componentes.
- No hay despliegue configurado aún — conecta el repo de GitLab a Netlify
  o Vercel para deploys automáticos en cada push.

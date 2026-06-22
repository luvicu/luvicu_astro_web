# Luvicu

Blog personal hecho con [Astro](https://astro.build) y el tema [Fuwari](https://github.com/saicaca/fuwari).

## Comandos

```bash
pnpm install        # instalar dependencias
pnpm dev            # servidor local en http://localhost:4321
pnpm build           # build de producción
pnpm preview         # previsualizar el build
pnpm new-post -- nombre-del-post   # crear un post nuevo en src/content/posts/
```

## Estructura

- `src/content/posts/` — artículos del blog (Markdown)
- `src/content/spec/about.md` — página "Sobre mí"
- `src/config.ts` — configuración del sitio (título, colores, avatar, navbar)
- `src/assets/images/` — imágenes del sitio (avatar, banner)

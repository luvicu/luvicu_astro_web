---
title: Luvicu
description: "Esta misma web: cómo está construida, qué decisiones he tomado y por qué, con Astro y el tema Fuwari como base."
tech: [Astro, TypeScript, Tailwind, Markdown]
article: por-que-construyo-luvicu
status: activo
featured: true
draft: false
---

Sí, este proyecto es la propia web que estás viendo ahora. Me parecía el ejemplo más honesto para abrir la sección de Proyectos: nada mejor para explicar cómo aprendo construyendo que empezar por lo que tengo delante.

## Por qué Astro

Quería algo que generase HTML estático rápido, sin arrastrar un framework de frontend completo para escribir lo que en el fondo son artículos y páginas de contenido. Astro encaja bien con eso: el contenido vive en Markdown dentro del propio repositorio (nada de bases de datos ni CMS externo), y solo se envía JavaScript al navegador donde realmente hace falta interactividad (el buscador, el selector de claro/oscuro).

## La base: el tema Fuwari

No partí de cero. Usé [Fuwari](https://github.com/saicaca/fuwari) como punto de partida — trae ya resuelto el sistema de posts, paginación, RSS, sitemap y SEO básico — y a partir de ahí fui adaptando lo que no encajaba con lo que quería:

- Reescribí la navegación y separé **Home** de **Blog**, porque al principio la portada era literalmente el listado de posts y no contaba nada sobre quién hay detrás.
- Añadí una colección de contenido nueva para **Proyectos** (la que estás leyendo ahora), con su propio esquema: estado (idea / en construcción / activo / finalizado), tecnologías, repositorio y artículo relacionado.
- Creé la página **En curso**, inspirada en la filosofía ["now pages"](https://nownownow.com/about): qué estoy leyendo, construyendo y aprendiendo en cada momento, sin pretender que sea un currículum actualizado.
- Cambié la paleta a tonos naranjas (toda la web se recolorea con un único valor de "hue" en la configuración, gracias a cómo Fuwari define sus colores con `oklch`).
- Fui quitando todo lo que era plantilla genérica del tema original (READMEs traducidos a siete idiomas, plantillas de issues de GitHub, configuración de integraciones que no iba a usar) para que el repositorio fuera fácil de entender de un vistazo.

## Lo que queda por hacer

Esto no está "terminado" — sigue activo porque voy a seguir tocándolo: conectar una newsletter de verdad, añadir más proyectos a esta misma sección, y aprender por el camino qué se rompe cuando lo intento.

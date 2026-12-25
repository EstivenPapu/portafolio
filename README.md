# Portafolio · Estiven Bedoya Sierra

Página estática (HTML + CSS + JavaScript puro). No necesita instalar nada ni compilar.

## Estructura

```
portafolio/
├── index.html        ← estructura de la página (menú, portada, secciones)
├── css/
│   └── styles.css    ← colores, diseño y animaciones
├── js/
│   ├── data.js       ← proyectos, tecnologías y contacto (lo que más vas a editar)
│   └── main.js       ← lógica: filtros, buscador, animaciones, fondo de partículas
└── README.md
```

## Cómo editar (lo más común)

| Quiero...                           | Archivo         | Dónde                                      |
|-------------------------------------|-----------------|--------------------------------------------|
| Agregar o quitar un proyecto        | `js/data.js`    | listas `P` (destacados) y `PR` (prácticas) |
| Agregar o quitar una tecnología     | `js/data.js`    | lista `SKILLS`                             |
| Cambiar correo / WhatsApp / GitHub  | `js/data.js`    | objeto `PERFIL`                            |
| Cambiar nombre o descripción        | `index.html`    | bloque `<header class="hero">`             |
| Cambiar frases que se escriben      | `js/main.js`    | lista `W` de la máquina de escribir        |
| Cambiar colores                     | `css/styles.css`| variables `--ac`, `--ac2`, `--bg`...       |
| Quitar o ajustar el fondo animado   | `js/main.js`    | sección 5 (partículas)                     |

Todos los archivos tienen comentarios que explican cada bloque.

## Publicación

- **Sitio:** https://estiven.is-a.dev
- **Repositorio:** https://github.com/EstivenPapu/portafolio
- **Rama de publicación:** `main`

### GitHub Pages

1. Sube los cambios a la rama `main`.
2. En GitHub ve a **Settings → Pages**.
3. En *Build and deployment* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
4. En **Custom domain** debe estar configurado `estiven.is-a.dev`.

GitHub Pages puede tardar 1 o 2 minutos en publicar los cambios.

## Para probarlo en tu PC

Basta con abrir `index.html` en el navegador. Si quieres un servidor local:

```bash
python3 -m http.server 8000
```

Luego abre `http://localhost:8000`.

Si algo no se ve actualizado, refresca sin caché con `Ctrl + F5` (`Cmd + Shift + R` en Mac).

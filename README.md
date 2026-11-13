# Portafolio · Estiven Bedoya Sierra

Página estática (HTML + CSS + JavaScript puro). No necesita instalar nada ni compilar.

## Estructura

```
portafolio/
├── index.html        ← estructura de la página (menú, portada, secciones)
├── css/
│   └── styles.css    ← colores, diseño y animaciones
├── js/
│   ├── data.js       ← TUS PROYECTOS y datos de contacto (lo que más vas a editar)
│   └── main.js       ← lógica: filtros, buscador, animaciones, fondo de partículas
└── README.md
```

## Cómo editar (lo más común)

| Quiero...                          | Archivo         | Dónde                                   |
|------------------------------------|-----------------|-----------------------------------------|
| Agregar o quitar un proyecto       | `js/data.js`    | listas `P` (destacados) y `PR` (prácticas) |
| Cambiar correo / WhatsApp / GitHub | `js/data.js`    | objeto `PERFIL`                         |
| Cambiar nombre o descripción       | `index.html`    | bloque `<header class="hero">`          |
| Cambiar frases que se escriben     | `js/main.js`    | lista `W` de la máquina de escribir     |
| Cambiar colores                    | `css/styles.css`| variables `--ac`, `--ac2`, `--bg`...    |
| Quitar o ajustar el fondo animado  | `js/main.js`    | sección 5 (partículas)                  |

Todos los archivos tienen comentarios que explican cada bloque.

## Cómo subirlo a GitHub Pages

**Opción A · Sitio principal (https://estivenpapu.github.io/)**
1. Crea un repositorio público llamado exactamente `EstivenPapu.github.io`.
2. Sube **el contenido** de la carpeta (index.html, css/, js/) a la raíz del repositorio.
3. En pocos minutos estará en `https://estivenpapu.github.io/`.

**Opción B · Repositorio normal (https://estivenpapu.github.io/portafolio/)**
1. Crea un repositorio, por ejemplo `portafolio`, y sube los archivos a la raíz.
2. Ve a **Settings → Pages**.
3. En *Build and deployment* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.

Con Git desde la terminal:

```bash
git init
git add .
git commit -m "Portafolio inicial"
git branch -M main
git remote add origin https://github.com/EstivenPapu/portafolio.git
git push -u origin main
```

## Si algo no se ve actualizado
Refresca sin caché con `Ctrl + F5` (o `Cmd + Shift + R` en Mac). GitHub Pages puede tardar 1 o 2 minutos en publicar los cambios.

## Para probarlo en tu PC
Basta con abrir `index.html` en el navegador. Si quieres un servidor local: `npx serve` o la extensión *Live Server* de VS Code.

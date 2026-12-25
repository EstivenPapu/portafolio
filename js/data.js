/* =====================================================================
   DATA.JS  ·  AQUÍ EDITAS TU CONTENIDO (no necesitas tocar nada más)
   =====================================================================
   1) PERFIL  → tus datos de contacto (botones de la sección Contacto).
   2) P       → PROYECTOS DESTACADOS (salen arriba, con filtros).
   3) PR      → PRÁCTICAS Y EJERCICIOS (salen en un apartado aparte).
   4) SKILLS  → tecnologías que aparecen en la sección "Tecnologías".

   CÓMO AGREGAR UN PROYECTO:
   Copia una línea { ... }, pégala dentro de la lista que quieras
   (P o PR) y cambia sus campos. Cada línea termina con coma ",".

   CAMPOS DE CADA PROYECTO:
     t     → título de la card
     ic    → emoji que se muestra como icono
     cat   → categoría. Crea los filtros automáticamente (solo para P).
             Ejemplos usados: "Apps", "Web", "Juegos", "Base de datos", "Java", "IA"
     d     → descripción corta (1 o 2 frases)
     tags  → etiquetas de tecnologías, p. ej. ["HTML","CSS"]
     demo  → enlace de la página en vivo (GitHub Pages, Vercel, itch.io...)
             Déjalo "" si no hay. Si cat es "Juegos" el botón dice "Jugar".
     repo  → enlace del repositorio en GitHub. Déjalo "" si no hay.
     pr    → solo en PR: pr:1 marca la card como ejercicio académico.

   Si demo y repo están vacíos, la card muestra "Próximamente"
   (o "Ejercicio académico" en las de PR).
   ===================================================================== */
/* --- PERFIL: correo, GitHub y WhatsApp ---
   "whatsapp" guarda el enlace de WhatsApp (formato wa.me/57 + número).
   Si prefieres LinkedIn, cambia ese enlace y el texto del botón en index.html */
var PERFIL={correo:"papubeatboy@gmail.com",github:"https://github.com/EstivenPapu",whatsapp:"https://wa.me/573246325268"};
/* cat: Web | Java | Base de datos | Juegos | Apps | IA
   demo: enlace a la página en vivo · repo: enlace a GitHub (déjalos "" si aún no los tienes) */
/* --- PROYECTOS DESTACADOS --- (el orden de la lista es el orden en pantalla) */
var P=[
{t:"HellWorld",ic:"👹",cat:"Juegos",d:"RPG de acción de mundo abierto en desarrollo: exploración, sistema de progresión («Almas», altar, llaves) y combate contra Belcebú. Progreso guardado en el navegador.",tags:["JavaScript","Canvas 2D","node:test"],demo:"https://estivenpapu.github.io/HellWorld/",repo:"https://github.com/EstivenPapu/HellWorld"},
{t:"Dance Control",ic:"💃",cat:"Apps",d:"PWA para preparar y dar clases de baile: velocidad sin cambiar el tono, secciones con loop, entrada 5-6-7-8, conteo, temporizador por bloque y biblioteca de coreografías con video.",tags:["PWA","JavaScript","Web Audio API","Service Worker"],demo:"https://estivenpapu.github.io/dance-control/",repo:"https://github.com/EstivenPapu/dance-control"},
{t:"Urban Steps",ic:"🏃",cat:"Web",d:"Aplicación web para gestionar rutinas de entrenamiento: sitio estático con panel de administración y backend en Supabase.",tags:["HTML","CSS","JavaScript","Supabase"],demo:"https://estivenpapu.github.io/urban-steps/",repo:"https://github.com/EstivenPapu/urban-steps"},
{t:"Mi reproductor personal",ic:"🎵",cat:"Apps",d:"App web instalable (PWA) para reproducir música local sin anuncios. Nació del cansancio de los anuncios; sigue en desarrollo para sumar música de internet.",tags:["PWA","JavaScript","Service Worker"],demo:"https://estivenpapu.github.io/miReproductor/",repo:"https://github.com/EstivenPapu/miReproductor"},
{t:"Landing page Venta de Oro",ic:"🪙",cat:"Web",d:"Landing page para una empresa de oro que quería dar a conocer sus servicios. Mi primer trabajo real.",tags:["HTML","CSS","JavaScript"],demo:"https://estivenpapu.github.io/ventadeoro/",repo:"https://github.com/EstivenPapu/ventadeoro"},
{t:"Registro de multas",ic:"🧾",cat:"Web",d:"Registro de multas para una comunidad: cada persona consulta por sí sola sus multas pendientes o si está a paz y salvo.",tags:["JavaScript","Supabase","Base de datos"],demo:"https://estivenpapu.github.io/Registro-de-multas/",repo:"https://github.com/EstivenPapu/Registro-de-multas"},
{t:"AsistenteHenry",ic:"🤖",cat:"IA",d:"Prototipo en desarrollo de asistente de voz con IA en Python básico: wake word, transcripción y síntesis de voz, con integraciones de escritorio.",tags:["Python (Básico)","IA por voz"],demo:"",repo:"https://github.com/EstivenPapu/asistentehenry"},
{t:"Escape Maze",ic:"🌀",cat:"Juegos",d:"Juego de laberinto hecho en Godot y publicado en itch.io.",tags:["Godot","itch.io"],demo:"https://papufullgames.itch.io/escape-maze",repo:""},
{t:"Zombie Hordes",ic:"🧟",cat:"Juegos",d:"Shooter de matar zombies por oleadas, publicado en itch.io.",tags:["Godot","itch.io"],demo:"https://papufullgames.itch.io/zombiehordes",repo:""},
];
/* --- PRÁCTICAS Y EJERCICIOS --- (ejercicios de clase, proyectos académicos) */
var PR=[
{pr:1,t:"Laberinto de 5 niveles",ic:"🧩",cat:"Juegos",d:"Juego sencillo de laberinto con 5 niveles, jugable en el navegador.",tags:["JavaScript","Juego web"],demo:"https://game-laberinto.vercel.app/",repo:"https://github.com/EstivenPapu/GameLaberinto"},
{pr:1,t:"Práctica SQL",ic:"🗄️",cat:"Base de datos",d:"Cuestionario con nota de 0.0 a 5.0 con 20 preguntas de SQL para practicar.",tags:["SQL","HTML","JavaScript"],demo:"https://estivenpapu.github.io/practica-sql/",repo:"https://github.com/EstivenPapu/practica-sql"},
{pr:1,t:"Sistema de parqueadero",ic:"🅿️",cat:"Java",d:"Aplicación de consola en Java para controlar ingresos y salidas de vehículos, con Git.",tags:["Java","Scanner","Git"],demo:"",repo:"https://github.com/EstivenPapu/SistemaParqueadero"},
{pr:1,t:"Proyecto Integrador",ic:"🏫",cat:"Web",d:"Panel académico con Dashboard, Cursos, Estudiantes y Matrículas.",tags:["HTML","CSS"],demo:"",repo:"https://github.com/EstivenPapu/ProyectoIntegrador"},
{pr:1,t:"Proyecto Responsive",ic:"📱",cat:"Web",d:"Práctica de diseño responsive.",tags:["HTML","CSS","Responsive"],demo:"",repo:"https://github.com/EstivenPapu/Proyecto-Responsive"},
{pr:1,t:"Info Empleados",ic:"👥",cat:"Web",d:"Aplicación web para gestionar empleados.",tags:["JavaScript","CRUD"],demo:"https://estivenpapu.github.io/infoempleados/",repo:"https://github.com/EstivenPapu/infoempleados"},
{pr:1,t:"Cartelera Cultural El Santuario",ic:"🎭",cat:"Web",d:"Cartelera para mostrar a los turistas los próximos eventos y lo que se puede hacer en el municipio de El Santuario. Primera versión, en crecimiento.",tags:["HTML","CSS","JavaScript"],demo:"https://estivenpapu.github.io/Cartelera_Cultural_El_Santuario/",repo:"https://github.com/EstivenPapu/Cartelera_Cultural_El_Santuario"}
];
/* --- TECNOLOGÍAS --- (deben coincidir con el CV) */
var SKILLS=[
"HTML5","CSS3","JavaScript (ES6+)","Responsive","PWA","Service Worker","Canvas 2D","Web Audio API","Vue 3","Vue Router","Vite","Chart.js",
"Supabase","SQL","Diseño de base de datos","CRUD","REST","LocalStorage",
"Java","Python (Básico)",
"Git","GitHub","GitHub Pages","npm","Node.js","node:test","ESLint","Godot","Chrome DevTools"
];

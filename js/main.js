/* =====================================================================
   MAIN.JS  ·  LÓGICA DE LA PÁGINA
   Requiere que data.js se cargue ANTES (ver index.html).
   Para cambiar proyectos o datos de contacto edita data.js, no este archivo.
   ===================================================================== */

/* ---------- 1. ESTADO ----------
   cat → categoría seleccionada en los filtros ("Todos" = sin filtro)
   q   → texto escrito en el buscador (en minúsculas) */
var cat="Todos",q="";
/* Atajo: $("id") equivale a document.getElementById("id") */
var $=function(i){return document.getElementById(i)};
/* Escapa caracteres especiales (&, <, >, ") para insertar texto de forma segura en HTML */
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
/* Lista de categorías para los filtros: sale sola de los proyectos destacados (P) */
var cats=["Todos"].concat(P.map(function(p){return p.cat}).filter(function(v,i,a){return a.indexOf(v)===i}));
/* Lista de tecnologías únicas: sale de las etiquetas (tags) de todos los proyectos */
var techs=P.concat(PR).reduce(function(a,p){p.tags.forEach(function(t){if(a.indexOf(t)<0)a.push(t)});return a},[]);
/* ---------- 2. RENDER ----------
   chips(): dibuja los botones de filtro; el activo lleva la clase "on" */
function chips(){$("chips").innerHTML=cats.map(function(c){return '<button class="chip'+(c===cat?' on':'')+'" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join("")}
/* card(p): construye el HTML de UNA tarjeta de proyecto.
   Aquí cambias el texto de los botones ("Ver demo", "Jugar", "Código")
   o la estructura de la tarjeta. La clase "rv" activa la animación de aparición. */
function card(p){
 var lk="";
 if(p.demo)lk+='<a href="'+esc(p.demo)+'" target="_blank" rel="noopener">'+(p.cat==="Juegos"?"Jugar":"Ver demo")+' ↗</a>';
 if(p.repo)lk+='<a href="'+esc(p.repo)+'" target="_blank" rel="noopener">Código ↗</a>';
 if(!lk)lk='<em>'+(p.pr?"Ejercicio académico":"Próximamente")+'</em>';
 return '<article class="card rv"><div class="ic">'+p.ic+'</div><h3>'+esc(p.t)+'</h3><p>'+esc(p.d)+'</p><div class="tg">'+p.tags.map(function(t){return'<span>'+esc(t)+'</span>'}).join("")+'</div><div class="lk">'+lk+'</div></article>';
}
/* draw(): pinta las dos listas (destacados y prácticas) aplicando
   el filtro de categoría y el buscador. Se llama al iniciar y cada vez que algo cambia. */
function draw(){
 var f=function(p){return(p.t+" "+p.d+" "+p.tags.join(" ")).toLowerCase().indexOf(q)>-1};
 var l=P.filter(function(p){return(cat==="Todos"||p.cat===cat)&&f(p)});
 var l2=PR.filter(f);
 $("grid").innerHTML=l.map(card).join("");
 $("grid2").innerHTML=l2.map(card).join("");
 $("none").hidden=l.length>0;
 $("pr").hidden=l2.length===0;
 reveal();
}
/* ---------- 3. EVENTOS ----------
   Clic en un filtro → cambia la categoría y vuelve a dibujar */
$("chips").onclick=function(e){var c=e.target.getAttribute("data-c");if(c){cat=c;chips();draw()}};
/* Escribir en el buscador → filtra por título, descripción o tecnologías */
$("q").oninput=function(e){q=e.target.value.toLowerCase().trim();draw()};
/* Sección "Tecnologías": usa las tecnologías de los proyectos MÁS las de esta lista.
   Agrega aquí las tecnologías que dominas aunque no aparezcan en un proyecto. */
$("sk").innerHTML=techs.concat(["Spring","SQL Server","Git","VS Code","IntelliJ"]).filter(function(v,i,a){return a.indexOf(v)===i}).map(function(t){return'<span>'+esc(t)+'</span>'}).join("");
/* Contadores de la portada y enlaces de contacto (vienen de PERFIL en data.js); también el año del pie de página */
$("n1").textContent=P.length;$("n2").textContent=cats.length-1;$("n3").textContent=techs.length;
$("mail").href="mailto:"+PERFIL.correo;$("gh").href=PERFIL.github;$("li").href=PERFIL.linkedin;$("y").textContent=new Date().getFullYear();
/* Botón ◐ del menú: alterna entre modo claro y oscuro */
$("th").onclick=function(){var r=document.documentElement,d=r.getAttribute("data-theme")==="dark"||(!r.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme:dark)").matches);r.setAttribute("data-theme",d?"light":"dark")};
/* =====================================================================
   4. ANIMACIONES Y EFECTOS
   rm → true si el usuario pidió "reducir movimiento" en su dispositivo;
        en ese caso se desactivan los efectos pesados (accesibilidad).
   ===================================================================== */
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,de=document.documentElement,io,M={x:-999,y:-999};
function qa(s){return[].slice.call(document.querySelectorAll(s))}
/* Elementos que aparecen con efecto al hacer scroll (clase "rv").
   Agrega más selectores CSS a esta lista para animar otros elementos. */
qa('h2,.stat,.sk span,.hero p,.typed').forEach(function(e){e.classList.add('rv')});
/* reveal(): usa IntersectionObserver para agregar la clase "in" cuando el
   elemento entra en pantalla (el CSS hace el fundido y el deslizamiento).
   El retraso escalonado es (i % 6) * 70 ms: cámbialo para acelerar o frenar. */
function reveal(){
 if(!('IntersectionObserver' in window)||rm){qa('.rv').forEach(function(e){e.classList.add('in')});return}
 io=io||new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;el.classList.add('in');io.unobserve(el);setTimeout(function(){el.style.transitionDelay=''},900)}})},{threshold:.12});
 qa('.rv:not(.in)').forEach(function(el,i){if(!el._o){el._o=1;el.style.transitionDelay=(i%6)*70+'ms';io.observe(el)}});
}
/* Máquina de escribir de la portada. Edita la lista W con tus frases.
   Velocidades: 85 ms al escribir, 40 ms al borrar, 1400 ms de pausa al terminar. */
(function(){var W=['apps instalables (PWA)','páginas web','juegos','backends con Java','cosas con código'],i=0,j=0,del=false,t=$('ty');if(rm){t.textContent=W[0];return}
 function tick(){var w=W[i];j+=del?-1:1;t.textContent=w.slice(0,j);var d=del?40:85;if(!del&&j===w.length){del=true;d=1400}else if(del&&j===0){del=false;i=(i+1)%W.length;d=350}setTimeout(tick,d)}tick()})();
/* Contadores que suben de 0 al valor final. 1200 = duración en milisegundos */
['n1','n2','n3'].forEach(function(id){var el=$(id),n=+el.textContent,t0=performance.now();if(rm)return;(function f(t){var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)});
/* Scroll: actualiza la barra de progreso (#bar) y la variable --sy que usa el CSS para el efecto parallax de la portada */
function onS(){var y=scrollY,h=de.scrollHeight-innerHeight;de.style.setProperty('--sy',Math.min(y,900));$('bar').style.transform='scaleX('+(h>0?y/h:0)+')'}
addEventListener('scroll',onS,{passive:true});onS();
/* Mouse/touch sobre elementos:
   - .card → inclinación 3D (8 = grados máximos) y brillo que sigue el cursor
   - .btn  → efecto imán (.18 y .28 = fuerza del movimiento)
   - guarda la posición del puntero (M) para el fondo de partículas */
document.addEventListener('pointermove',function(e){var m=e.pointerType==='mouse',c=e.target.closest&&e.target.closest('.card'),b=e.target.closest&&e.target.closest('.btn');
 if(c){var r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');if(m&&c.classList.contains('in')){c.classList.add('tilt');c.style.transform='perspective(700px) rotateX('+((y/r.height-.5)*-8)+'deg) rotateY('+((x/r.width-.5)*8)+'deg) translateY(-3px)'}}
 if(b&&m){var q2=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-q2.left-q2.width/2)*.18)+'px,'+((e.clientY-q2.top-q2.height/2)*.28)+'px)'}
 M.x=e.clientX;M.y=e.clientY});
/* Al sacar el puntero de una card o botón, se restablece su posición normal */
document.addEventListener('pointerout',function(e){var c=e.target.closest&&e.target.closest('.card,.btn');if(c&&!c.contains(e.relatedTarget)){c.style.transform='';c.classList.remove('tilt')}});
/* En pantallas táctiles, al levantar el dedo se quita la interacción con las partículas */
addEventListener('pointerup',function(e){if(e.pointerType!=='mouse'){M.x=M.y=-999}});
/* Efecto onda (ripple) al hacer clic en botones y filtros */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.btn,.chip');if(!b)return;var r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height);s.className='rp';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';b.appendChild(s);setTimeout(function(){s.remove()},650)});
/* =====================================================================
   5. FONDO DE PARTÍCULAS (canvas #bg)
   Ajustes rápidos:
   - Cantidad de partículas: Math.min(70, ...) en rs() → cambia 70
   - Distancia para unirse con líneas: 12100 (= 110 píxeles al cuadrado)
   - Radio de reacción al puntero: 140
   - Colores: salen de --ac y --ac2 en styles.css
   ===================================================================== */
var cv=$('bg'),cx=cv.getContext('2d'),cw,ch,pts=[],sp=[],c1='#5b5bf0',c2='#14b8a6',fr=0;
/* rs(): ajusta el tamaño del canvas a la pantalla y crea las partículas (se repite al redimensionar) */
function rs(){var d=Math.min(devicePixelRatio||1,2);cw=innerWidth;ch=innerHeight;cv.width=cw*d;cv.height=ch*d;cx.setTransform(d,0,0,d,0,0);pts=[];for(var k=0,n=Math.min(70,Math.floor(cw*ch/15000));k<n;k++)pts.push({x:Math.random()*cw,y:Math.random()*ch,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5})}
/* loop(): dibuja cada fotograma: mueve partículas, líneas entre cercanas, línea hacia el puntero y chispas */
function loop(){
 if(fr++%40===0){var s=getComputedStyle(de);c1=s.getPropertyValue('--ac').trim()||c1;c2=s.getPropertyValue('--ac2').trim()||c2}
 cx.clearRect(0,0,cw,ch);
 pts.forEach(function(p,a){
  if(!rm){p.x+=p.vx;p.y+=p.vy}
  if(p.x<0||p.x>cw)p.vx*=-1;if(p.y<0||p.y>ch)p.vy*=-1;
  var dx=M.x-p.x,dy=M.y-p.y,dm=Math.sqrt(dx*dx+dy*dy);
  if(dm<140){if(!rm){p.x+=dx*.012;p.y+=dy*.012}cx.globalAlpha=(1-dm/140)*.6;cx.strokeStyle=c2;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(M.x,M.y);cx.stroke()}
  cx.globalAlpha=.7;cx.fillStyle=c1;cx.beginPath();cx.arc(p.x,p.y,1.8,0,6.3);cx.fill();
  for(var b=a+1;b<pts.length;b++){var q3=pts[b],ex=p.x-q3.x,ey=p.y-q3.y,dd=ex*ex+ey*ey;if(dd<12100){cx.globalAlpha=(1-dd/12100)*.3;cx.strokeStyle=c1;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q3.x,q3.y);cx.stroke()}}
 });
 sp=sp.filter(function(s){s.x+=s.vx;s.y+=s.vy;s.vy+=.05;s.l-=.02;if(s.l<=0)return false;cx.globalAlpha=s.l;cx.fillStyle=s.c;cx.beginPath();cx.arc(s.x,s.y,2.2,0,6.3);cx.fill();return true});
 cx.globalAlpha=1;
 if(!rm)requestAnimationFrame(loop);
}
/* Chispas: al hacer clic o tocar la pantalla salen 12 partículas (cambia el 12 para más o menos) */
addEventListener('pointerdown',function(e){if(rm)return;for(var k=0;k<12;k++){var a=Math.random()*6.28,v=1+Math.random()*3;sp.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:1,c:k%2?c1:c2})}});
/* Arranque del fondo animado */
addEventListener('resize',rs);rs();loop();
/* ---------- ARRANQUE: primer dibujo de filtros y tarjetas ---------- */
chips();draw();

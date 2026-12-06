(function(){
 var hdr=document.querySelector("header"),burger=document.getElementById("burger"),nav=document.getElementById("nav");
 addEventListener("scroll",function(){hdr.classList.toggle("scrolled",scrollY>10)},{passive:true});
 burger.addEventListener("click",function(){var o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Close menu":"Open menu")});
 nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("open");burger.setAttribute("aria-expanded","false")}});
 document.getElementById("theme").addEventListener("click",function(){
  var r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
  r.dataset.theme=dark?"light":"dark";if(window.__recolor)window.__recolor()});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
 document.querySelectorAll(".reveal").forEach(function(el){io.observe(el)});
 var links=[].slice.call(document.querySelectorAll("nav a")),secs=links.map(function(a){return document.querySelector(a.getAttribute("href"))});
 var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
 secs.forEach(function(s){so.observe(s)});
 /* Animated background: drifting particle network with scroll parallax */
 var bg=document.getElementById("bg"),bx=bg.getContext("2d"),P=[],W,H,dpr=Math.min(devicePixelRatio||1,2),col="#3347d9",mp={x:-999,y:-999},rm=matchMedia("(prefers-reduced-motion:reduce)").matches,fr=0;
 function bsize(){W=innerWidth;H=innerHeight;bg.width=W*dpr;bg.height=H*dpr;bx.setTransform(dpr,0,0,dpr,0,0);var n=Math.round(Math.min(95,W*H/15000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,z:.3+Math.random()*.7})}
 function bdraw(){
  if(fr++%90===0)col=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||col;
  bx.clearRect(0,0,W,H);bx.fillStyle=col;bx.strokeStyle=col;
  var q=P.map(function(p){if(!rm){p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H}return{x:p.x,y:(((p.y-scrollY*.22*p.z)%H)+H)%H,z:p.z}});
  for(var i=0;i<q.length;i++){var a=q[i];bx.globalAlpha=.25+a.z*.4;bx.beginPath();bx.arc(a.x,a.y,.8+a.z*1.4,0,6.283);bx.fill();
   for(var j=i+1;j<q.length;j++){var b=q[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;if(d<16900){bx.globalAlpha=(1-d/16900)*.22;bx.lineWidth=1;bx.beginPath();bx.moveTo(a.x,a.y);bx.lineTo(b.x,b.y);bx.stroke()}}
   var mx=a.x-mp.x,my=a.y-mp.y,md=mx*mx+my*my;if(md<32400){bx.globalAlpha=(1-md/32400)*.45;bx.beginPath();bx.moveTo(a.x,a.y);bx.lineTo(mp.x,mp.y);bx.stroke()}}
  bx.globalAlpha=1}
 function bloop(){if(!document.hidden)bdraw();requestAnimationFrame(bloop)}
 bsize();addEventListener("resize",bsize);
 addEventListener("pointermove",function(e){mp.x=e.clientX;mp.y=e.clientY},{passive:true});
 if(rm){bdraw();addEventListener("scroll",bdraw,{passive:true})}else bloop();

 /* 3D hero: desktop only, skipped for reduced motion or missing WebGL */
 var cv=document.getElementById("stage");
 if(!window.THREE||matchMedia("(prefers-reduced-motion:reduce)").matches||innerWidth<700){cv.style.display="none";return}
 try{
  var R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,1.5));
  var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,50);cam.position.z=7;
  var g=new THREE.Group();sc.add(g);
  var outer=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.1,1)),new THREE.LineBasicMaterial({transparent:true,opacity:.5}));
  var inner=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.OctahedronGeometry(1.1,0)),new THREE.LineBasicMaterial({transparent:true,opacity:.7}));
  g.add(outer,inner);
  function recolor(){var c=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();outer.material.color.set(c);inner.material.color.set(c)}
  window.__recolor=recolor;recolor();
  function size(){var w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();g.position.x=w>900?2.6:0}
  size();addEventListener("resize",size);
  var mx=0,my=0,vis=true;
  addEventListener("pointermove",function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
  new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
  (function tick(){requestAnimationFrame(tick);if(!vis)return;
   outer.rotation.y+=.0018;outer.rotation.x+=.0007;inner.rotation.y-=.003;inner.rotation.z+=.001;
   g.rotation.y+=(mx*.4-g.rotation.y)*.03;g.rotation.x+=(my*.3-g.rotation.x)*.03;R.render(sc,cam)})();
 }catch(err){cv.style.display="none"}
})();

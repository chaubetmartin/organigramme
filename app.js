var COL={"ActiCo":"#2f7fd1","Activité Commerciale":"#e08a1e","Marketing":"#c2456b","Présidence":"#6b4fbb","Qualité":"#2f9e6f","RH":"#b5651d","Trésorerie":"#4a8f9a","Autre":"#7a8580"};
var SEED=[["ActiCo",["Chargé Technique SI","Chargé·e d’affaires","Directeur Technique","Responsable Développement Commercial","Responsable Études","Responsable Technique"]],["Activité Commerciale",["DSI","Vice-Président mandat"]],["Marketing",["Chargé(e) Design","Chargé(e) Marketing","Responsable Marketing"]],["Présidence",["Président"]],["Qualité",["Chargé Qualité","Responsable Qualité"]],["RH",["Chargé·e RH mandat","Secrétaire Général·e"]],["Trésorerie",["Trésorier","Vice Trésorier·e"]]];
var MEMBERS=["KERGOAT Thomas","KOUASSI Antoine","LACOMBE Clara","LAPOUGE Edgar","LARBI Ayoub","LEREMON Erwan","LOPEZ Matthieu","MANCINELLI Andreas","MEGUERHI Lyna","MONTEIRO Raphaël","MUNOZ Julie","NAAMOUN Rayane","OUENZAR Nour","OULD KHAL Rania","QUEFFELEAN Océane","TABIASCO Andrea","WADJA Cassandra","WOLFF Vincent","ZERROUKI Baya","CATHELAIN Pierre","CAYZAC Edgar","CHAUBET Martin","DELTREL Esteban","DIEUX Clément","FERMEAUX Julian","BALET Orlane","BEL-MANCOUR Mohamed"];
var KEY="organigramme-v2",S,uid=0;
function id(){return "i"+Date.now().toString(36)+(uid++)}
function seed(){
  var posts=[];
  SEED.forEach(function(g,c){g[1].forEach(function(t,r){posts.push({id:id(),title:t,pole:g[0],x:40+c*206,y:40+r*120,pids:[]})})});
  var people=MEMBERS.map(function(name){return {id:id(),name:name}});
  return {people:people,posts:posts,links:[],pan:{x:0,y:0}};
}
function load(){try{var v=localStorage.getItem(KEY);if(v)return JSON.parse(v)}catch(e){}return null}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
S=load()||seed();if(typeof S.zoom!=="number")S.zoom=1;
S.posts.forEach(function(p){if(!Array.isArray(p.pids))p.pids=p.pid?[p.pid]:[];delete p.pid});
var cv=document.getElementById("cv"),world=document.getElementById("world"),svg=document.getElementById("svg"),ghost=document.getElementById("ghost");
var tp=document.getElementById("tp");
Object.keys(COL).forEach(function(k){var o=document.createElement("option");o.textContent=k;tp.appendChild(o)});
function el(t,cls,txt){var e=document.createElement(t);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function pan(){world.style.transform="translate("+S.pan.x+"px,"+S.pan.y+"px) scale("+S.zoom+")";document.getElementById("zl").textContent=Math.round(S.zoom*100)+" %"}
function zoomBy(factor){
  var old=S.zoom,next=Math.max(.5,Math.min(2,Math.round(old*factor*100)/100));
  if(next===old)return;
  var x=cv.clientWidth/2,y=cv.clientHeight/2,ratio=next/old;
  S.pan={x:x-(x-S.pan.x)*ratio,y:y-(y-S.pan.y)*ratio};S.zoom=next;pan();save();
}
function postById(i){return S.posts.find(function(p){return p.id===i})}
function personName(i){var p=S.people.find(function(x){return x.id===i});return p?p.name:null}

function renderPeople(){
  var box=document.getElementById("people");box.innerHTML="";
  if(!S.people.length){box.appendChild(el("div","empty","Aucun membre. Ajoute un nom ci-dessus."))}
  S.people.forEach(function(p){
    var used=S.posts.some(function(x){return x.pids.indexOf(p.id)!==-1});
    var c=el("div","chip"+(used?" used":""));c.appendChild(el("span",null,p.name));
    var d=el("b",null,"×");d.title="Supprimer";
    d.addEventListener("pointerdown",function(e){e.stopPropagation()});
    d.addEventListener("click",function(){S.people=S.people.filter(function(x){return x.id!==p.id});S.posts.forEach(function(x){x.pids=x.pids.filter(function(id){return id!==p.id})});renderAll()});
    c.appendChild(d);
    c.addEventListener("pointerdown",function(e){startPerson(e,p)});
    c.title="Glisse sur un poste. Double-clic pour renommer.";
    c.addEventListener("dblclick",function(){rename(c,p)});
    box.appendChild(c);
  });
}
function rename(c,p){
  var sp=c.querySelector("span"),i=document.createElement("input");i.value=p.name;i.style.width="90px";
  i.addEventListener("pointerdown",function(e){e.stopPropagation()});
  var done=false;function ok(){if(done)return;done=true;var v=i.value.trim();if(v)p.name=v;renderAll()}
  i.addEventListener("blur",ok);i.addEventListener("keydown",function(e){if(e.key==="Enter")ok();if(e.key==="Escape"){i.value=p.name;ok()}});
  c.replaceChild(i,sp);i.focus();i.select();
}
function renderCards(){
  world.querySelectorAll(".card").forEach(function(n){n.remove()});
  S.posts.forEach(function(p){
    var c=el("div","card");c.dataset.id=p.id;c.style.left=p.x+"px";c.style.top=p.y+"px";c.style.setProperty("--c",COL[p.pole]||COL.Autre);
    var h=el("div","head"),t=el("div");t.appendChild(el("strong",null,p.title));t.appendChild(el("small",null,p.pole));h.appendChild(t);
    var x=el("b",null,"×");x.title="Supprimer le poste";
    x.addEventListener("pointerdown",function(e){e.stopPropagation()});
    x.addEventListener("click",function(){S.posts=S.posts.filter(function(q){return q.id!==p.id});S.links=S.links.filter(function(l){return l.from!==p.id&&l.to!==p.id});renderAll()});
    h.appendChild(x);
    h.addEventListener("pointerdown",function(e){startCard(e,p,c)});
    c.appendChild(h);
    var s=el("div","slot"+(p.pids.length?" full":""));
    if(p.pids.length){
      p.pids.forEach(function(pid){
        var n=personName(pid);if(!n)return;
        var item=el("div","assigned-person");item.appendChild(el("span",null,n));
        var u=el("b",null,"×");u.title="Retirer "+n;u.setAttribute("aria-label","Retirer "+n);
        u.addEventListener("click",function(){p.pids=p.pids.filter(function(x){return x!==pid});renderAll()});
        item.appendChild(u);s.appendChild(item);
      });
    }else s.appendChild(el("span","placeholder","Glisse un nom ici"));
    c.appendChild(s);
    c.appendChild(el("div","port in"));
    var o=el("div","port out");o.title="Tire vers un autre poste pour les relier";
    o.addEventListener("pointerdown",function(e){startLink(e,p)});
    c.appendChild(o);
    world.appendChild(c);
  });
  links();
}
function cardEl(i){return world.querySelector('.card[data-id="'+i+'"]')}
function curve(x1,y1,x2,y2){var k=Math.max(40,Math.abs(y2-y1)/2);return "M"+x1+","+y1+" C"+x1+","+(y1+k)+" "+x2+","+(y2-k)+" "+x2+","+y2}
function links(){
  svg.innerHTML="";
  S.links.forEach(function(l){
    var a=postById(l.from),b=postById(l.to),ea=cardEl(l.from),eb=cardEl(l.to);if(!a||!b||!ea||!eb)return;
    var d=curve(a.x+88,a.y+ea.offsetHeight,b.x+88,b.y);
    var h=document.createElementNS("http://www.w3.org/2000/svg","path");h.setAttribute("d",d);h.setAttribute("class","hit");
    h.addEventListener("click",function(){S.links=S.links.filter(function(q){return q!==l});save();links()});
    var v=document.createElementNS("http://www.w3.org/2000/svg","path");v.setAttribute("d",d);v.setAttribute("class","l");
    svg.appendChild(h);svg.appendChild(v);
  });
}
function renderAll(){renderPeople();renderCards();pan();save()}
function toWorld(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left-S.pan.x)/S.zoom,y:(e.clientY-r.top-S.pan.y)/S.zoom}}
function cardAt(e){var t=document.elementFromPoint(e.clientX,e.clientY);return t&&t.closest?t.closest(".card"):null}
function hover(e,skip){world.querySelectorAll(".card.over").forEach(function(n){n.classList.remove("over")});var c=cardAt(e);if(c&&c.dataset.id!==skip)c.classList.add("over");return c&&c.dataset.id!==skip?c:null}
function drag(move,up){
  function m(e){move(e)}
  function u(e){window.removeEventListener("pointermove",m);window.removeEventListener("pointerup",u);window.removeEventListener("pointercancel",u);up(e)}
  window.addEventListener("pointermove",m);window.addEventListener("pointerup",u);window.addEventListener("pointercancel",u);
}
function startCard(e,p,c){
  e.preventDefault();e.stopPropagation();var sx=e.clientX,sy=e.clientY,ox=p.x,oy=p.y;
  drag(function(ev){p.x=Math.round(ox+(ev.clientX-sx)/S.zoom);p.y=Math.round(oy+(ev.clientY-sy)/S.zoom);c.style.left=p.x+"px";c.style.top=p.y+"px";links()},function(){save()});
}
function startLink(e,p){
  e.preventDefault();e.stopPropagation();
  var a=cardEl(p.id),x1=p.x+88,y1=p.y+a.offsetHeight;
  var t=document.createElementNS("http://www.w3.org/2000/svg","path");t.setAttribute("class","tmp");svg.appendChild(t);
  drag(function(ev){var w=toWorld(ev);t.setAttribute("d",curve(x1,y1,w.x,w.y));hover(ev,p.id)},function(ev){
    var c=hover(ev,p.id);world.querySelectorAll(".card.over").forEach(function(n){n.classList.remove("over")});
    if(c){var to=c.dataset.id;if(!S.links.some(function(l){return l.from===p.id&&l.to===to}))S.links.push({from:p.id,to:to});save()}
    links();
  });
}
function startPerson(e,p){
  e.preventDefault();ghost.textContent=p.name;ghost.style.display="block";
  function pos(ev){ghost.style.left=(ev.clientX+10)+"px";ghost.style.top=(ev.clientY+10)+"px"}pos(e);
  drag(function(ev){pos(ev);hover(ev)},function(ev){
    ghost.style.display="none";var c=hover(ev);world.querySelectorAll(".card.over").forEach(function(n){n.classList.remove("over")});
    if(c){S.posts.forEach(function(q){q.pids=q.pids.filter(function(id){return id!==p.id})});postById(c.dataset.id).pids.push(p.id);renderAll()}
  });
}
cv.addEventListener("pointerdown",function(e){
  if(e.target.closest(".card")||e.target.closest("path.hit"))return;
  cv.classList.add("panning");var sx=e.clientX,sy=e.clientY,ox=S.pan.x,oy=S.pan.y;
  drag(function(ev){S.pan.x=ox+ev.clientX-sx;S.pan.y=oy+ev.clientY-sy;pan()},function(){cv.classList.remove("panning");save()});
});
function addPerson(){var i=document.getElementById("pn"),v=i.value.trim();if(!v)return;S.people.push({id:id(),name:v});i.value="";renderAll()}
document.getElementById("pa").addEventListener("click",addPerson);
document.getElementById("pn").addEventListener("keydown",function(e){if(e.key==="Enter")addPerson()});
function addPost(){
  var i=document.getElementById("tn"),v=i.value.trim();if(!v)return;
  var n=S.posts.length;S.posts.push({id:id(),title:v,pole:tp.value,x:Math.round(60-S.pan.x+(n%4)*14),y:Math.round(60-S.pan.y+(n%4)*14),pid:null});i.value="";renderAll();
}
document.getElementById("ta").addEventListener("click",addPost);
document.getElementById("tn").addEventListener("keydown",function(e){if(e.key==="Enter")addPost()});
document.getElementById("rc").addEventListener("click",function(){S.pan={x:0,y:0};pan();save()});
document.getElementById("zi").addEventListener("click",function(){zoomBy(1.2)});
document.getElementById("zo").addEventListener("click",function(){zoomBy(1/1.2)});
document.getElementById("rs").addEventListener("click",function(){
  if(this.dataset.arm!=="1"){this.dataset.arm="1";this.textContent="Confirmer ?";var b=this;setTimeout(function(){b.dataset.arm="";b.textContent="Réinitialiser"},3000);return}
  this.dataset.arm="";this.textContent="Réinitialiser";S=seed();renderAll();
});
renderAll();

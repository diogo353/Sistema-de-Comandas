const API='http://localhost:4000/api';
function login(){localStorage.setItem('auth','ok');window.location='dashboard.html';}
function go(s){window.location=s+'.html';}
function back(){window.location='dashboard.html';}
async function sendOrder(setor){
  const data={
    setor,
    pedido:document.getElementById('pid').value,
    hospede:document.getElementById('guest').value,
    apt:document.getElementById('apt').value,
    itens:document.getElementById('items').value
  };
  await fetch(API+'/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  load();
}
async function load(){
  if(!document.getElementById('orders')) return;
  const res=await fetch(API+'/orders');
  const list=await res.json();
  const ul=document.getElementById('orders');
  ul.innerHTML='';
  list.forEach(o=>{const li=document.createElement('li');li.textContent=`#${o.pedido} — ${o.hospede} — APT ${o.apt} — ${o.setor}`;ul.appendChild(li);});
}
window.onload=load;
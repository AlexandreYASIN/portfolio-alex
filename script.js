function afficher(){document.querySelectorAll('.win').forEach(function(f){f.classList.toggle('open','#'+f.id===location.hash)})}
addEventListener('hashchange',afficher);afficher();
addEventListener('keydown',function(e){if(e.key==='Escape')location.hash='bureau'});
function heure(){document.getElementById('h').textContent=new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}
heure();setInterval(heure,10000);
// Filtre par plateforme
var filterBtns = document.querySelectorAll('.filters button');
var cards = document.querySelectorAll('#games .card');
filterBtns.forEach(function(btn){
  btn.addEventListener('click', function(){
    filterBtns.forEach(function(b){ b.setAttribute('aria-pressed','false'); });
    btn.setAttribute('aria-pressed','true');
    var f = btn.getAttribute('data-filter');
    cards.forEach(function(card){
      var plats = card.getAttribute('data-platforms').split(' ');
      card.classList.toggle('hidden', f !== 'all' && plats.indexOf(f) === -1);
    });
  });
});
// Duel GTA vs Fortnite (choix gardé le temps de la visite)
var gtaBtn = document.getElementById('vote-gta');
var fnBtn = document.getElementById('vote-fn');
var fill = document.getElementById('bar-fill');
var msg = document.getElementById('vote-msg');
function vote(side){
  var isGta = side === 'gta';
  gtaBtn.setAttribute('aria-pressed', isGta ? 'true' : 'false');
  fnBtn.setAttribute('aria-pressed', isGta ? 'false' : 'true');
  fill.style.width = isGta ? '88%' : '12%';
  msg.textContent = isGta
    ? 'Team GTA VI ! Direction Leonida avec Lucia et Jason. 🌴'
    : 'Team Fortnite ! On se retrouve sur le Battle Bus. 🚌';
}
gtaBtn.addEventListener('click', function(){ vote('gta'); });
fnBtn.addEventListener('click', function(){ vote('fn'); });

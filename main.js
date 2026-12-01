// Barra de persecución según el scroll
const barra = document.getElementById('persecucion');
function actualizar(){
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const avance = total > 0 ? (window.scrollY / total) * 100 : 0;
  barra.style.width = avance + '%';
}
window.addEventListener('scroll', actualizar, {passive:true});
actualizar();

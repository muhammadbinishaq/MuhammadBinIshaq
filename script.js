document.getElementById('s').onclick=function(){
var n=document.getElementById('n').value.trim(),e=document.getElementById('e').value.trim(),m=document.getElementById('m').value.trim();
document.getElementById('r').textContent=(n&&e&&m)?'Thanks '+n+'! Contact form demo — hook up Formspree or email to go live.':'Please fill in all fields.';
};

/* â”€â”€ Spawn floating dots on login screen â”€â”€ */
(function(){
const wrap = document.getElementById('login-screen');
const colors = ['#e07060','#f0a080','#c8a090','#e0c0b0','#d49080'];
for(let i=0;i<18;i++){
const d = document.createElement('div');
d.className='ls-dot';
const size = 4 + Math.random()*10;
d.style.cssText=`
width:${size}px;height:${size}px;
background:${colors[Math.floor(Math.random()*colors.length)]};
left:${Math.random()*100}%;
top:${Math.random()*100}%;
opacity:${.2+Math.random()*.5};
animation-duration:${4+Math.random()*6}s;
animation-delay:${-Math.random()*6}s;
`;
wrap.appendChild(d);
}
})();


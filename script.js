// Background floating stars
for(let i=0;i<50;i++){
    const star=document.createElement('div');
    star.classList.add('sparkle');
    star.style.top=Math.random()*window.innerHeight+'px';
    star.style.left=Math.random()*window.innerWidth+'px';
    star.style.width=star.style.height=(Math.random()*4+4)+'px';
    star.style.background='rgba(255,255,255,0.8)';
    star.style.position='absolute';
    star.style.borderRadius='50%';
    star.style.animation='twinkle '+(Math.random()*5+3)+'s infinite';
    document.body.appendChild(star);
}

// Confetti
function createConfetti(){
    const confettiWrapper=document.querySelectorAll('.confetti-wrapper');
    confettiWrapper.forEach(wrapper=>{
        for(let i=0;i<100;i++){
            const confetti=document.createElement('div');
            confetti.style.width='10px';
            confetti.style.height='10px';
            confetti.style.background=`hsl(${Math.random()*360},100%,50%)`;
            confetti.style.position='absolute';
            confetti.style.top=Math.random()*window.innerHeight+'px';
            confetti.style.left=Math.random()*window.innerWidth+'px';
            confetti.style.opacity=0.8;
            confetti.style.borderRadius='50%';
            confetti.style.animation=`confettiFall ${Math.random()*3+2}s linear infinite`;
            wrapper.appendChild(confetti);
        }
    });
}
createConfetti();

// Confetti Animation
const style=document.createElement('style');
style.innerHTML=`
@keyframes confettiFall{
    0%{transform: translateY(0) rotate(0deg);}
    100%{transform: translateY(100vh) rotate(360deg);}
}
@keyframes twinkle{
    0%,100%{opacity:0.3;}
    50%{opacity:1;}
}`;
document.head.appendChild(style);


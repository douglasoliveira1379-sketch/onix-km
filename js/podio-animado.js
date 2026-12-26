(function(){
var css=`
@keyframes pdSubir{from{opacity:0;transform:translateY(52px)}to{opacity:1;transform:translateY(0)}}
@keyframes pdBase{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes pdPop{0%{opacity:0;transform:scale(.3)}70%{transform:scale(1.18)}100%{opacity:1;transform:scale(1)}}
@keyframes pdCoroa{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-7px) rotate(6deg)}}
@keyframes pdBrilho{from{left:-80%}to{left:130%}}
@keyframes pdGlow{0%,100%{box-shadow:0 0 0 3px #f5c518,0 0 18px #f5c51888}50%{box-shadow:0 0 0 3px #ffe27a,0 0 38px #f5c518}}
@keyframes pdLinha{from{opacity:0;transform:translateX(-26px)}to{opacity:1;transform:translateX(0)}}
.rk-podio .rk-top{animation:pdSubir .75s cubic-bezier(.2,1.35,.4,1) both}
.rk-podio .rk-top:nth-child(1){animation-delay:.18s}
.rk-podio .rk-top:nth-child(2){animation-delay:.42s}
.rk-podio .rk-top:nth-child(3){animation-delay:0s}
.rk-podio .rk-base{position:relative;overflow:hidden;transform-origin:bottom;animation:pdBase .85s cubic-bezier(.2,1.2,.4,1) both}
.rk-podio .rk-top:nth-child(1) .rk-base{animation-delay:.18s}
.rk-podio .rk-top:nth-child(2) .rk-base{animation-delay:.42s}
.rk-podio .rk-base::after{content:"";position:absolute;top:0;bottom:0;width:45%;left:-80%;background:linear-gradient(100deg,transparent,#ffffff55,transparent);animation:pdBrilho 2.8s ease-in-out infinite}
.rk-podio .rk-av{animation:pdPop .6s cubic-bezier(.2,1.5,.4,1) both}
.rk-podio .rk-top:nth-child(1) .rk-av{animation-delay:.45s}
.rk-podio .rk-top:nth-child(2) .rk-av{animation-delay:.72s}
.rk-podio .rk-top:nth-child(3) .rk-av{animation-delay:.28s}
.rk-podio .rk-top.um .rk-av{animation:pdPop .6s .72s cubic-bezier(.2,1.5,.4,1) both,pdGlow 1.8s 1.4s ease-in-out infinite}
.rk-coroa{display:inline-block;animation:pdCoroa 1.6s ease-in-out infinite}
.rk-linha{animation:pdLinha .5s ease both}
.rk-linha:nth-child(1){animation-delay:.55s}.rk-linha:nth-child(2){animation-delay:.65s}
.rk-linha:nth-child(3){animation-delay:.75s}.rk-linha:nth-child(4){animation-delay:.85s}
.rk-linha:nth-child(5){animation-delay:.95s}.rk-linha:nth-child(6){animation-delay:1.05s}
.rk-linha:nth-child(7){animation-delay:1.15s}.rk-linha:nth-child(8){animation-delay:1.25s}
@media (prefers-reduced-motion:reduce){.rk-podio *, .rk-linha{animation:none!important}}
`;
var s=document.createElement('style');s.id='podio-animado';s.textContent=css;document.head.appendChild(s);
})();
(function(){
var css=`
.rk2-podio>*{animation:pdSubir .75s cubic-bezier(.2,1.35,.4,1) both}
.rk2-podio>*:nth-child(1){animation-delay:.18s}
.rk2-podio>*:nth-child(2){animation-delay:.42s}
.rk2-podio>*:nth-child(3){animation-delay:0s}
.rk2-campeao{animation:pdPop .65s cubic-bezier(.2,1.4,.4,1) both,pdGlow 2s 1s ease-in-out infinite}
.rk2-mnome,.rk2-cnome{animation:pdLinha .6s .35s ease both}
.rk2-mkm,.rk2-ckm{animation:pdLinha .6s .5s ease both}
.rk2-mtag{animation:pdPop .55s .7s cubic-bezier(.2,1.5,.4,1) both}
.rk2-linha{animation:pdLinha .5s ease both}
.rk2-linha:nth-child(1){animation-delay:.55s}.rk2-linha:nth-child(2){animation-delay:.65s}
.rk2-linha:nth-child(3){animation-delay:.75s}.rk2-linha:nth-child(4){animation-delay:.85s}
.rk2-linha:nth-child(5){animation-delay:.95s}.rk2-linha:nth-child(6){animation-delay:1.05s}
.rk2-linha:nth-child(7){animation-delay:1.15s}.rk2-linha:nth-child(8){animation-delay:1.25s}
.rk2-medalha{display:inline-block;animation:pdCoroa 1.8s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.rk2-podio>*,.rk2-campeao,.rk2-linha{animation:none!important}}
`;
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
})();

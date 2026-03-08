// efeito simples de estrelas

const stars = 100;

for(let i=0;i<stars;i++){

let star = document.createElement("div");

star.className="star";

star.style.top=Math.random()*100+"%";
star.style.left=Math.random()*100+"%";

document.body.appendChild(star);

}
// Sarpele animat din index.html

const directiiSarpe = [
  {x: 1, y: 0},
  {x: 0, y: 1},
  {x: -1, y: 0},
  {x: 0, y:-1},
];

let sarpeX = null;
let sarpeY = null;
let directieSarpe = 0;


function miscaSarpele(){
  const sarpe = document.querySelector(".animata");

  if (!sarpe || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;

  const pas = 75;
  const max_X = Math.floor(Math.max(0, window.innerWidth - pas) /pas ) * pas;
  const max_Y = Math.floor(Math.max(0, window.innerHeight - pas) /pas ) * pas;

  if (sarpeX === null || sarpeY === null){ 
    sarpeX = Math.floor(Math.random() * (max_X / pas + 1)) * pas;
    sarpeY = Math.floor(Math.random() * (max_Y / pas + 1)) * pas;
    directieSarpe = Math.floor(Math.random() * directiiSarpe.length);
    sarpe.style.transition = "none";
    sarpe.style.transform = `translate(${sarpeX}px, ${sarpeY}px)`;
    sarpe.offsetHeight; 
  }

  sarpeX = Math.min(sarpeX, max_X);
  sarpeY = Math.min(sarpeY, max_Y);

  const vira = Math.random() < 0.3;
  const viraj = Math.random() < 0.5 ? -1 : 1;
  const tinta = vira
    ? (directieSarpe + viraj + directiiSarpe.length) % directiiSarpe.length
    : directieSarpe;

  const permise = [];

  for (let i = 0; i < directiiSarpe.length; i += 1){
    if ( i === (directiiSarpe + 2) % directiiSarpe.length) 
      continue;

    const urmatorX = sarpeX + directiiSarpe[i].x * pas;
    const urmatorY = sarpeY + directiiSarpe[i].y * pas;

    if (urmatorX >= 0 && urmatorX <= max_X && urmatorY >= 0 && urmatorY <= max_Y)
      permise.push(i);


  }

  if (permise.length === 0){
    return;
  }

  directieSarpe = permise.includes(tinta)
    ? tinta
    : permise[Math.floor(Math.random() * permise.length)];

  sarpeX += directiiSarpe[directieSarpe].x * pas;
  sarpeY += directiiSarpe[directieSarpe].y * pas;

  const durata = 500  // in milisecunde
  sarpe.style.transition = `transform ${durata}ms linear`;
  sarpe.style.transform = `translate(${sarpeX}px, ${sarpeY}px)`;

  setTimeout(miscaSarpele, durata);

}

miscaSarpele();
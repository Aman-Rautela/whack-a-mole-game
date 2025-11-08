const score = document.querySelector('.score');
const holes = document.querySelectorAll('.hole');
const moles = document.querySelectorAll('.mole');
let lastOne;
let timesUp = false;
let point = 0;
function randomTime(min, max){
    return Math.round(Math.random() * (max - min) + min); 
}

function randomHole(holes){
    const idx = Math.floor(Math.random()*holes.length);
    const hole = holes[idx]; 
    // console.log(hole);
    if(hole === lastOne){
        return randomHole(holes);
    }
    lastOne = hole;
    return hole;
}

function peek(){
    const time = randomTime(200, 1000);
    const hole = randomHole(holes);
    console.log(hole);
    hole.classList.add('up');
    setTimeout(() => {
        hole.classList.remove('up');
        if(!timesUp){
            peek();
        }           
    }, time);
}

function startGame(){
    score.textContent = 0;
    timesUp = false;
    point = 0;
    peek();
    setTimeout(() =>{
        timesUp = true;
    }, 10000)
}

function bonk(e){
    if(!e.isTrusted) return; // trying to cheat;
    point  = point + 1;
    this.classList.remove('up');
    score.textContent = point;
}
moles.forEach(mole => mole.addEventListener('click', bonk));
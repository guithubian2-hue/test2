// ==========================================
// THANK YOU CARD
// Typing Animation
// ==========================================

const typingElements = document.querySelectorAll(".typing");

let skipAnimation = false;

// Lưu nội dung gốc
typingElements.forEach(element => {

    element.dataset.text = element.textContent.trim();

    element.textContent = "";

});

// =========================
// Delay
// =========================

function sleep(ms){

    return new Promise(resolve=>setTimeout(resolve,ms));

}

// =========================
// Random tốc độ gõ
// =========================

function randomSpeed(){

    return 90 + Math.random()*120;

}

// =========================
// Cursor
// =========================

function createCursor(){

    const cursor=document.createElement("span");

    cursor.className="cursor";

    return cursor;

}

// =========================

async function typeCharacter(element,char,cursor){

    await new Promise(requestAnimationFrame);

    element.insertBefore(

        document.createTextNode(char),

        cursor

    );

}

// =========================

async function typeLine(element){

    const text=element.dataset.text;

    const cursor=createCursor();

    element.appendChild(cursor);

    for(let i=0;i<text.length;i++){

        if(skipAnimation){

            element.textContent=text;

            return;

        }

        await typeCharacter(

            element,

            text[i],

            cursor

        );

        let delay=randomSpeed();

        switch(text[i]){

            case ",":
                delay+=120;
                break;

            case ".":
                delay+=260;
                break;

            case "!":
                delay+=260;
                break;

            case "?":
                delay+=260;
                break;

            case " ":
                delay-=5;
                break;

        }

        await sleep(delay);

    }

    cursor.remove();

}

// =========================
// Hiện từng dòng
// =========================

async function startTyping(){

    await sleep(500);

    for(const element of typingElements){

        await typeLine(element);

        if(skipAnimation){

            break;

        }

        await sleep(800);

    }

}

// =========================
// Sparkle & Heart Effects
// =========================

function createParticle(x = Math.random()*window.innerWidth, y = Math.random()*window.innerHeight){

    const particle=document.createElement("div");

    const type=Math.random();

    if(type < 0.55){
        particle.className="sparkle";
        const size=4+Math.random()*8;
        particle.style.width=size+"px";
        particle.style.height=size+"px";
        particle.style.left=x+"px";
        particle.style.top=y+"px";
        particle.style.setProperty("--sparkle-color",`hsl(${Math.random()*360}, 100%, 80%)`);
    }
    else if(type < 0.85){
        particle.className="glow-dot";
        particle.style.left=x+"px";
        particle.style.top=y+"px";
    }
    else{
        particle.className="floating-heart";
        particle.textContent="♡";
        particle.style.left=x+"px";
        particle.style.top=y+"px";
        particle.style.setProperty("--heart-color",`hsl(${Math.random()*360}, 100%, 75%)`);
    }

    document.body.appendChild(particle);

    setTimeout(()=>{

        particle.remove();

    },1800);

}

let lastMouseX = window.innerWidth / 2;
let lastMouseY = window.innerHeight / 2;

function updateMouseTrail(e){
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
}

setInterval(()=>{
    createParticle(lastMouseX, lastMouseY);
    if(Math.random() < 0.35){
        createParticle(lastMouseX + (Math.random()-0.5)*24, lastMouseY + (Math.random()-0.5)*24);
    }
},120);

// =========================
// Mouse Shadow
// =========================

const card=document.querySelector(".card");

document.addEventListener("mousemove",(e)=>{
    updateMouseTrail(e);

    const rect=card.getBoundingClientRect();

    const x=e.clientX-rect.left;

    const y=e.clientY-rect.top;

    const rotateY=((x/rect.width)-0.5)*8;
    const rotateX=((0.5-(y/rect.height)))*8;

    card.style.setProperty("--rotateX", `${rotateX}deg`);
    card.style.setProperty("--rotateY", `${rotateY}deg`);
    card.style.setProperty("--pointer-x", `${x}px`);
    card.style.setProperty("--pointer-y", `${y}px`);

    card.style.boxShadow=

        `${rotateY*1.4}px ${rotateX*-1.4}px 35px rgba(255,160,190,.35), 0 0 60px rgba(255,255,255,.26)`;

});

card.addEventListener("mouseleave",()=>{
    card.style.setProperty("--rotateX", "0deg");
    card.style.setProperty("--rotateY", "0deg");
    card.style.boxShadow="0 18px 45px rgba(255,127,162,0.18)";
});

// =========================
// Skip Animation
// =========================

window.addEventListener("keydown",(e)=>{

    if(e.code==="Space"){

        skipAnimation=true;

        typingElements.forEach(element=>{

            element.textContent=element.dataset.text;

        });

    }

});

// =========================
// Load
// =========================

const bgMusic=document.getElementById("bg-music");

function startMusic(){
    if(!bgMusic) return;
    if(bgMusic.paused){
        bgMusic.volume=0.25;
        bgMusic.play().catch(()=>{});
    }
}

window.addEventListener("load",()=>{

    startTyping();

});

document.addEventListener("click",()=>{
    startMusic();
}, { once: true });
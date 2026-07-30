const gift = document.getElementById("gift");
const card = document.getElementById("card");
const flowers = document.getElementById("flowers");

gift.addEventListener("click", () => {

    gift.style.display = "none";
    card.classList.remove("hidden");

    createFlowers();

});

function createFlowers(){

    const emojis = ["🌸","🌹","🌺","🌷","💖","❤️","✨"];

    for(let i=0;i<80;i++){

        const flower = document.createElement("div");

        flower.className = "flower";

        flower.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

        flower.style.left = Math.random()*100 + "vw";

        flower.style.animationDuration = (3 + Math.random()*4) + "s";

        flower.style.fontSize = (20 + Math.random()*20) + "px";

        flowers.appendChild(flower);

        setTimeout(()=>{
            flower.remove();
        },7000);
    }

}
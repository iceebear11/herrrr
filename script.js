let texts = [
    "Dheko ji.. baat aese hain ki hum apse bohot muhabbat karte te.. bohot pehle se.. lekin bolne ka moka nahi mil raha tha..",
    "Esi soch raha tha chalo batahi dete hain aaj.. agar pherse dobara moka nahi mile to...",
    "Aap bohot ache lagte hain hame.. pata nahi kyu mohabbat ho gaya..",
    "Agar apka ijajat ho to apse shadi vi karna chahte hain (saal do ak ke andhar)..",
    "Hame pata hain aap hamko pachand nahi karte.. lekin ham apko bohot khush rakhenge.. oada hain hamara..",
    "..Aapko kya iss rishte pe kabul hain?"
];

let currentIndex = 0;
let noClickAttempts = 0;

const messageText = document.getElementById("message-text");
const nextBtn = document.getElementById("next-btn");
const buttonContainer = document.getElementById("button-container");
const proposalButtons = document.getElementById("proposal-buttons");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");

// Initialize first text
messageText.textContent = texts[0];

nextBtn.addEventListener("click", () => {
    currentIndex++;
    
    if (currentIndex < texts.length) {
        // Fade out slightly and bounce
        messageText.style.opacity = 0;
        messageText.style.transform = "translateY(15px)";
        
        setTimeout(() => {
            messageText.textContent = texts[currentIndex];
            // Fade in back
            messageText.style.opacity = 1;
            messageText.style.transform = "translateY(0)";
            
            // If it's the last text 
            if (currentIndex === texts.length - 1) {
                buttonContainer.classList.add("hidden");
                proposalButtons.classList.remove("hidden"); // Shows the YES/NO buttons
                
                // Blast a few extra hearts to celebrate the proposal message
                for(let i=0; i<5; i++) {
                    setTimeout(createHeart, i * 200);
                }
            }
        }, 500);
    }
});

function moveNoButton() {
    noClickAttempts++;
    
    // Change text after 3 or 4 attempts
    if (noClickAttempts >= 3) {
        messageText.textContent = "Please don't irritate me.. click the Haan (Yes) button 🥺❤️";
        messageText.style.color = "#ff416c"; 
    }

    // Viewport dimensions
    const maxX = window.innerWidth - noBtn.offsetWidth - 30; // 30px padding safe bound
    const maxY = window.innerHeight - noBtn.offsetHeight - 30;

    // Random coordinates anywhere on the screen making it impossible!
    const randomX = Math.max(10, Math.floor(Math.random() * maxX));
    const randomY = Math.max(10, Math.floor(Math.random() * maxY));

    // Fix it to viewport so it can go literally ANYWHERE
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    
    // Add small visual indication that it successfully dodged
    noBtn.style.boxShadow = "0 10px 25px rgba(239, 71, 58, 0.8)";
}

// Make button move when hovered, or touched 
// It guarantees they realistically cannot click it.
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault(); 
    moveNoButton();
});
noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveNoButton();
});

yesBtn.addEventListener("click", () => {
    messageText.style.opacity = 0;
    setTimeout(() => {
        messageText.innerHTML = "Congratulations! 🎉❤️🍾<br>I will always keep you happy! 🥰";
        messageText.style.color = "#ff416c"; // Brighter text color
        messageText.style.opacity = 1;
        messageText.classList.add("fade-in");
        proposalButtons.classList.add("hidden");
        
        // Huge Heart Blast!!!
        for(let i=0; i<60; i++) {
            setTimeout(createHeart, i * 100);
        }
    }, 500);
});

// Floating Hearts Background Mechanics
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-float');
    
    // Random emojis for variety
    const hearts = ['❤️', '💖', '💕', '🌸', '✨', '🥺'];
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    
    // Randomize position horizontally across screen
    heart.style.left = Math.random() * 100 + 'vw';
    
    // Randomize floating loop duration
    heart.style.animationDuration = Math.random() * 4 + 4 + 's'; // 4 to 8 seconds
    
    // Randomize size of floaty elements
    const size = Math.random() * 1.5 + 0.8;
    heart.style.fontSize = `${size}rem`;

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// Spawns a heart every 600ms continuously to keep the magic alive
setInterval(createHeart, 600);

// Pre-spawn some hearts so it's not empty instantly
for(let i=0; i<15; i++) {
    createHeart();
}

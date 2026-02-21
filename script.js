// Get elements
const loginForm = document.getElementById("loginForm");
const loginCard = document.getElementById("loginCard");
const countdownPage = document.getElementById("countdownPage");
const surprise = document.getElementById("surpriseContent");
const nextPage = document.getElementById("nextPage");
const errorMsg = document.getElementById("errorMsg");
const topGreeting = document.getElementById("topGreeting");
const timerEl = document.getElementById("timer");
const goNextBtn = document.getElementById("goNextBtn"); // NEW button

// Timer (test 10s)
const birthdayTime = new Date().getTime() + 10000;

// Login submit
loginForm.addEventListener("submit", function(e){
    e.preventDefault();

    const name = username.value;
    const passwordValue = password.value;

    if(passwordValue === "Golo molo"){
        loginCard.style.display = "none";
        topGreeting.innerText = `GET READY, ${name.toUpperCase()}! 🎈`;
        topGreeting.style.display = "block";

        countdownPage.style.display = "block";
        startCountdown();
    } else {
        errorMsg.innerText = "Wrong key! Try again 🎈";
    }
});

// Countdown function
function startCountdown(){
    const interval = setInterval(function(){
        const now = new Date().getTime();
        const distance = birthdayTime - now;

        if(distance <= 0){
            clearInterval(interval);
            countdownPage.style.display = "none";
            topGreeting.innerText = "🎉 HAPPY BIRTHDAY AFIA 🎉";
            surprise.style.display = "block";
            surprise.style.opacity = 1;

            // ✅ REMOVE automatic next page
            // setTimeout(() => { ... }, 3000);

            return;
        }

        const seconds = Math.floor(distance / 1000);
        timerEl.innerText = seconds + "s";
    }, 1000);
}

// Candle click interaction
const candle = document.querySelector('.candle');
const flame = document.querySelector('.flame');

candle.addEventListener('click', () => {
    flame.style.boxShadow = '0 0 40px rgba(255,255,100,1), 0 0 30px rgba(255,200,0,0.8)';
    flame.style.background = 'yellow';

    for(let i=0; i<6; i++){
        const sparkle = document.createElement('div');
        sparkle.className = 'candle-sparkle';
        const x = (Math.random()*40 - 20) + 'px';
        const y = (Math.random()*-40) + 'px';
        sparkle.style.setProperty('--x', x);
        sparkle.style.setProperty('--y', y);
        sparkle.style.left = '50%';
        sparkle.style.top = '-10px';
        candle.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
    }

    setTimeout(() => {
        flame.style.boxShadow = '0 0 20px rgba(255,140,0,0.7)';
        flame.style.background = 'orange';
    }, 500);
});

// ✅ MANUAL NEXT PAGE BUTTON
goNextBtn.addEventListener("click", function(){
    // Fade out cake page
    surprise.classList.add("fade-slide");

    setTimeout(() => {
        surprise.style.display = "none";
        nextPage.classList.add("show");
    }, 1000); // match CSS animation
});

// Autoplay music for mobile fallback
const music = document.getElementById("bgMusic");
music.play().catch(() => {
    document.addEventListener("click", function () {
        music.play();
    }, { once: true });
});

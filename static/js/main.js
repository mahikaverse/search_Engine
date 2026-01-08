 const btn = document.getElementById("roam-btn");
const search = document.getElementById("search");
const body = document.body;
const glitchText = document.getElementById("glitch-text");

let triggered = false;       // prevent repeat trigger
let textLoopStarted = false;

/* ================= ROAMING BUTTON ================= */
const roamTexts = ["Click me", "I'm here", "Find me"];
let roamIndex = 0;

setInterval(() => {
    if (triggered) return;
    btn.style.top = Math.random() * 80 + "%";
    btn.style.left = Math.random() * 80 + "%";
    btn.textContent = roamTexts[roamIndex % roamTexts.length];
    roamIndex++;
}, 2000);

/* ================= SEARCH TRIGGER ================= */
search.addEventListener("focus", () => {
    if (triggered) return;
    triggered = true;

    // Fake search corruption
    search.value = "Searching…";

    setTimeout(() => {
        search.value = "ERROR: SIGNAL LOST";
    }, 300);

    setTimeout(() => {
        search.value = "DO NOT LOOK AWAY";
    }, 600);

    // Flip screen
    setTimeout(() => {
        body.classList.add("upsidedown");
        btn.style.display = "none";
        glitchText.style.display = "block";

        // start continuous effects
        startContinuousShake();
        startBatStorm();

        // start text loop (FOREVER)
        startTextLoop();

    }, 900);

    // fast glitch intro
    setTimeout(runGlitchSequence, 950);
});

/* ================= FAST GLITCH INTRO ================= */
function runGlitchSequence() {

    const introMessages = [
        "WELCOME TO HAWKINS",
        "THE UPSIDE DOWN WORLD",
        "VECNA IS IN YOUR COMPUTER NOW"
    ];

    const flash = document.createElement("div");
    flash.className = "glitch-flash";
    document.body.appendChild(flash);

    const show = () => flash.style.display = "block";
    const hide = () => flash.style.display = "none";

    let i = 0;

    function next() {
        if (i >= introMessages.length) {
            flash.remove();
            return;
        }

        show();
        setTimeout(() => {
            glitchText.textContent = introMessages[i];
            i++;
        }, 60);

        setTimeout(hide, 140);
        setTimeout(next, 260);
    }

    next();

    // contrast punch
    body.style.filter = "contrast(1.6)";
    setTimeout(() => body.style.filter = "contrast(1)", 150);
}

/* ================= CONSTANT TEXT LOOP ================= */
const loopMessages = [
    "WELCOME TO HAWKINS",
    "THE UPSIDE DOWN WORLD",
    "VECNA IS IN YOUR COMPUTER NOW",
    "DO NOT CLOSE THIS TAB"
];

let textIndex = 0;

function startTextLoop() {
    if (textLoopStarted) return;
    textLoopStarted = true;

    glitchText.textContent = loopMessages[textIndex];

    setInterval(() => {
        textIndex = (textIndex + 1) % loopMessages.length;
        glitchText.textContent = loopMessages[textIndex];
    }, 2000); // every 2 seconds FOREVER
}

/* ================= CONSTANT HARD SHAKE ================= */
function startContinuousShake() {
    setInterval(() => {
        if (!body.classList.contains("upsidedown")) return;

        body.classList.add("crash");
        setTimeout(() => body.classList.remove("crash"), 800);

    }, 1000); // violent continuous shaking
}

/* ================= BAT LOGIC ================= */
function spawnBat() {
    if (!body.classList.contains("upsidedown")) return;

    const bat = document.createElement("div");
    bat.className = "bat";

    bat.style.top = Math.random() * window.innerHeight + "px";
    document.body.appendChild(bat);

    bat.animate(
        [
            { transform: "translateX(-60px) scale(1)" },
            { transform: `translateX(${window.innerWidth + 120}px) scale(1.5)` }
        ],
        {
            duration: Math.random() * 600 + 700,
            easing: "linear"
        }
    );

    setTimeout(() => bat.remove(), 1600);
}

function startBatStorm() {
    setInterval(() => {
        if (!body.classList.contains("upsidedown")) return;

        for (let i = 0; i < 3; i++) {
            setTimeout(spawnBat, i * 150);
        }

    }, 1200); // bats forever
}

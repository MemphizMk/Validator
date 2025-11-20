const submitBtn = document.getElementById('submit-btn');
const usernameInput = document.getElementById('username');
const fontSlider = document.getElementById('font-slider');
const loginForm = document.getElementById('login-form');
const loginContainer = document.getElementById('login-container');
const revealContainer = document.getElementById('reveal-container');
const revealText = document.getElementById('reveal-text');
const scanLine = document.querySelector('.scan-line');

const humanCheck = document.getElementById('human-check');

let hoverCount = 0;
const MAX_HOVERS = 8; // After 8 tries, it stops moving

// 1. The "Text Volume" Slider
// It literally changes the font size of the inputs, making them tiny or huge
fontSlider.addEventListener('input', (e) => {
    const size = e.target.value + 'px';
    usernameInput.style.fontSize = size;
});

// Initialize with tiny font
usernameInput.style.fontSize = '10px';

// 1.5 Random Caps (Spongebob Case)
usernameInput.addEventListener('input', (e) => {
    const val = e.target.value;
    let newVal = '';
    for (let i = 0; i < val.length; i++) {
        newVal += Math.random() > 0.5 ? val[i].toUpperCase() : val[i].toLowerCase();
    }
    // Only update if it's different to avoid cursor jumping issues (simple version)
    if (val !== newVal) {
        // Save cursor position
        const start = usernameInput.selectionStart;
        const end = usernameInput.selectionEnd;
        usernameInput.value = newVal;
        usernameInput.setSelectionRange(start, end);
    }
});

// 1.6 "Verify Human" Toggle (Unchecks itself)
humanCheck.addEventListener('change', (e) => {
    if (e.target.checked) {
        setTimeout(() => {
            e.target.checked = false;
        }, 400); // Unchecks after 400ms - gotta be fast!
    }
});


// 2. The Slippery Button
function moveButton() {
    if (hoverCount >= MAX_HOVERS) return; // Mercy rule

    const x = (Math.random() - 0.5) * 300; // Random X movement
    const y = (Math.random() - 0.5) * 300; // Random Y movement

    submitBtn.style.transform = `translate(${x}px, ${y}px)`;
    hoverCount++;
}

submitBtn.addEventListener('mouseover', moveButton);
submitBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent click on touch
    moveButton();
});

// Reset button position if they leave the form area (sometimes)
loginContainer.addEventListener('mouseleave', () => {
    if (hoverCount < MAX_HOVERS) {
        setTimeout(() => {
            submitBtn.style.transform = 'translate(0, 0)';
        }, 1000);
    }
});


// 3. The Prank Reveal
submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    startRevealSequence();
});

// Also allow Enter key to submit (Hacker mode)
usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        startRevealSequence();
    }
});

function startRevealSequence() {
    // Hide Login
    loginContainer.style.opacity = '0';
    setTimeout(() => {
        loginContainer.style.display = 'none';
        revealContainer.classList.remove('hidden');
        scanLine.style.display = 'block';

        // Step 1: Verifying
        revealText.innerText = "Scanning Biometrics...";
        revealText.classList.add('visible');

        setTimeout(() => {
            // Step 2: Access Granted
            revealText.classList.remove('visible');
            setTimeout(() => {
                revealText.innerText = "IDENTITY CONFIRMED";
                revealText.style.color = "#4ade80"; // Green
                revealText.classList.add('visible');
                scanLine.style.display = 'none'; // Stop scanning

                setTimeout(() => {
                    // Step 3: The Punchline
                    revealText.classList.remove('visible');
                    setTimeout(() => {
                        // Using a class for the subtitle to handle mobile sizing better in CSS
                        revealText.innerHTML = "<div style='font-size: 5rem; margin-bottom: 20px;'>🍆</div>ACCESS GRANTED<br><span class='punchline-subtitle'>Biometric Scan: Small Penis 🍆 Detected.</span>";
                        revealText.style.color = "#ffffff";
                        // Remove inline font-size to allow CSS to control it via classes/media queries if needed, 
                        // but keeping a base large size for desktop.
                        revealText.classList.add('final-state');
                        revealText.classList.add('visible');
                    }, 1000);
                }, 2500);
            }, 1000);
        }, 3000);
    }, 1000);
}

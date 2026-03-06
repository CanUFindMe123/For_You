const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const question = document.getElementById('question');
const gif = document.getElementById('gif');
const card = document.getElementById('card');

let currentX = 0;
let currentY = 0;

// Function to move the 'No' button
const moveNoButton = () => {
    // Move slightly (50 to 100 pixels) rather than jumping across the screen
    const xOffset = (Math.random() * 50 + 50) * (Math.random() > 0.5 ? 1 : -1);
    const yOffset = (Math.random() * 50 + 50) * (Math.random() > 0.5 ? 1 : -1);
    
    currentX += xOffset;
    currentY += yOffset;
    
    // Limit how far it can wander from its original position (e.g., max 150px)
    if (currentX > 150) currentX = 100;
    if (currentX < -150) currentX = -100;
    if (currentY > 150) currentY = 100;
    if (currentY < -150) currentY = -100;
    
    noBtn.style.transform = `translate(${currentX}px, ${currentY}px)`;
};

// Events to run away from pointer
noBtn.addEventListener('mouseover', moveNoButton);
// Also cover touch devices
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevents tapping on mobile
    moveNoButton();
});

// Yes Button Click event
yesBtn.addEventListener('click', () => {
    // Hide 'No' Button quickly and smoothly
    noBtn.style.transition = 'all 0.3s ease';
    noBtn.style.opacity = '0';
    noBtn.style.pointerEvents = 'none';

    // Fade out GIF and text for smooth transition
    gif.style.opacity = '0';
    gif.style.transform = 'scale(0.8)';
    question.style.opacity = '0';
    question.style.transform = 'translateY(-10px)';

    setTimeout(() => {
        // Change content
        gif.src = 'https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif';
        question.innerHTML = 'I knew it! ❤️';

        // Fade in GIF and Text
        gif.style.opacity = '1';
        gif.style.transform = 'scale(1)';
        question.style.opacity = '1';
        question.style.transform = 'translateY(0)';

        // Highlight Yes button and make card pop
        yesBtn.style.transform = 'scale(1.1)';
        yesBtn.style.boxShadow = '0 10px 25px rgba(255, 71, 87, 0.6)';
        card.classList.add('celebrate-card');

        // Trigger confetti/hearts
        createHearts();
    }, 400); // Wait for fade out to complete
});

// Create hearts bursting effect
function createHearts() {
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px'; // 10px to 30px
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.transform = 'translate(-50%, -50%)';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = 100;
        
        document.body.appendChild(heart);

        // Calculate random explosion angle and distance
        const angle = Math.random() * Math.PI * 2;
        const velocity = 80 + Math.random() * 200; // max distance pushed
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        heart.animate([
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
            { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(1.5)`, opacity: 0 }
        ], {
            duration: 800 + Math.random() * 800,
            easing: 'cubic-bezier(0, .9, .57, 1)',
            fill: 'forwards'
        });

        // Cleanup
        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
}

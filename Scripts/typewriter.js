const suffixes = [
    "Don't just build, We Inspire",
    "Build Experiences, Not Just Stalls",
    "innovate for impact"
];

const textElement = document.getElementById("text");
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const current = suffixes[phraseIndex];

    if (!isDeleting) {
        textElement.classList.remove("selected");
        charIndex++;
        textElement.textContent = current.substring(0, charIndex);

        if (charIndex === current.length) {
            typingSpeed = 2000;
            isDeleting = true;

            // Simulate selection before deleting
            setTimeout(() => {
                textElement.classList.add("selected");
                setTimeout(() => {
                    textElement.classList.remove("selected");
                    isDeleting = true;
                    deleteText();
                }, 500);
            }, typingSpeed);

            return;
        }
    }

    if (!isDeleting) {
        typingSpeed = 100;
        setTimeout(typeEffect, typingSpeed);
    }
}

function deleteText() {
    const current = suffixes[phraseIndex];
    
    if (charIndex > 0) {
        charIndex--;
        textElement.textContent = current.substring(0, charIndex);
        setTimeout(deleteText, 50);
    } else {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % suffixes.length;
        setTimeout(typeEffect, 500);
    }
}

// Start the typewriter effect
window.onload = typeEffect;
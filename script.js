document.addEventListener('DOMContentLoaded', () => {
    // 1. Fast One-Time Typewriter Effect for Name ("biraj man nayak")
    const nameElement = document.getElementById('typing-name');
    const fullName = 'biraj man nayak';
    let charIndex = 0;

    function typeName() {
        if (!nameElement) return;

        if (charIndex < fullName.length) {
            nameElement.textContent += fullName.charAt(charIndex);
            charIndex++;
            setTimeout(typeName, 80); // Fast typing speed (80ms per letter)
        } else {
            // Typing finished: remove the '|' cursor
            nameElement.classList.add('done');
        }
    }

    typeName();

    // 2. Mobile Navbar Menu Toggle
    const menuIcon = document.getElementById('menu-icon');
    const navLinks = document.getElementById('nav-links');

    if (menuIcon && navLinks) {
        menuIcon.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // 3. Tap-to-Flip Support for Touch Devices (Education & Skills Cards)
    const flipCards = document.querySelectorAll('.flip-card');
    flipCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });
});
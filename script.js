// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Scroll Animation Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach((el) => {
    // Add initial styles for animation
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Add class for visible state via CSS injection (or inline here for simplicity)
const style = document.createElement('style');
style.innerHTML = `
    .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// Form Handler connecting to Vercel Function
document.getElementById('contact-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const input = e.target.querySelector('input[type="email"]');
    const email = input.value;
    const originalText = btn.innerText;

    // Loading State
    btn.innerText = 'Joining...';
    btn.disabled = true;

    try {
        const response = await fetch('/api/waitlist', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });

        if (response.ok) {
            btn.innerText = 'Check your email!';
            btn.style.background = '#22c55e'; // Green
            input.value = '';
        } else {
            throw new Error('Submission failed');
        }
    } catch (error) {
        console.error(error);
        btn.innerText = 'Error. Try again.';
        btn.style.background = '#ef4444'; // Red
    }

    // Reset button after delay
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = 'black';
        btn.disabled = false;
    }, 3000);
});

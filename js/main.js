document.addEventListener('DOMContentLoaded', () => {
    // Load Projects
    const grid = document.getElementById('projects-grid');
    if (grid) {
        fetch('/api/projects').then(res => res.json()).then(projects => {
            grid.innerHTML = projects.map(p => `<div class="card"><h3>${p.title}</h3><p>${p.description}</p></div>`).join('');
        });
    }

    // Contact Form
    const form = document.getElementById('contact-form');
    if(form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const status = document.getElementById('form-status');
            status.innerText = "Sending...";
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    message: document.getElementById('message').value
                })
            });
            if(res.ok) { status.innerText = "✅ Sent Successfully!"; status.style.color = "var(--gold)"; form.reset(); }
            else { status.innerText = "❌ Error sending message."; }
        });
    }
});
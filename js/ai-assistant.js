function toggleAI() {
    const widget = document.getElementById('ai-widget');
    widget.style.display = widget.style.display === 'flex' ? 'none' : 'flex';
}

function handleAIInput(e) {
    if (e.key === 'Enter') {
        const input = document.getElementById('ai-input');
        const chat = document.getElementById('ai-chat');
        const msg = input.value.toLowerCase();
        if(!input.value.trim()) return;
        chat.innerHTML += `<div style="color:var(--gold)"><b>You:</b> ${input.value}</div>`;
        input.value = "";
        setTimeout(() => {
            let reply = "I am ZXH AI. How can I help?";
            if (msg.includes("service")) reply = "We offer Web Dev, Cyber Security, and AI.";
            if (msg.includes("contact")) reply = "Use the contact form below.";
            if (msg.includes("ceo")) reply = "Zulqarnain X Haider is the visionary Founder.";
            chat.innerHTML += `<div><b>AI:</b> ${reply}</div>`;
            chat.scrollTop = chat.scrollHeight;
        }, 500);
    }
}
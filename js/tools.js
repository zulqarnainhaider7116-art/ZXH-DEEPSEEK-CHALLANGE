function generatePassword() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let pass = "";
    for (let i = 0; i < 16; i++) pass += chars.charAt(Math.floor(Math.random() * chars.length));
    document.getElementById('password-output').innerText = pass;
}

function countText() {
    const text = document.getElementById('text-input').value;
    document.getElementById('text-count').innerText = `${text.length} Characters | ${text.split(/\s+/).filter(w => w).length} Words`;
}
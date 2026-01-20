function generate() {
    const len = document.getElementById('length').value;
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let pass = "";
    for (let i = 0; i < len; i++) pass += chars.charAt(Math.floor(Math.random() * chars.length));
    
    document.getElementById('pass-output').value = pass;
    document.getElementById('length-val').innerText = len;
    
    const bar = document.getElementById('strength-bar');
    if(len < 10) { bar.style.width = '30%'; bar.style.background = '#ef4444'; }
    else if(len < 16) { bar.style.width = '60%'; bar.style.background = '#f59e0b'; }
    else { bar.style.width = '100%'; bar.style.background = '#10b981'; }
}
function copyPass() { navigator.clipboard.writeText(document.getElementById('pass-output').value); }
generate();
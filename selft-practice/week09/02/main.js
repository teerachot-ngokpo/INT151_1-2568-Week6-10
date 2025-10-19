const keyInput = document.querySelector('#keyInput')
const keylog = document.querySelector('#kylog')
keyInput.addEventListener('keydown', function(event) {
    const p = document.createElement('p');

    if (event.key == 'Enter') {
        p.style.color = 'blue'
        p.textContent = `You pressed:${event.key}`
    } else {
        p.style.color = 'black'
        p.textContent = `You pressed:${event.key}`
    }
    keyLog.appendChild(p);
})
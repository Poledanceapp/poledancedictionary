// Contador
let valor = 0;
const boton = document.getElementById('botonSumar');
const contador = document.getElementById('contador');

boton.addEventListener('click', () => {
    valor++;
    contador.innerText = valor;
});

// Alerta
const alertaBtn = document.getElementById('alertaBtn');
alertaBtn.addEventListener('click', () => {
    alert('¡VIVA EL SHOULDER MOUNT!');
});

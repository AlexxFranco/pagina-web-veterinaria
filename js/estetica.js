function calcularEstetica() {

let total = 0;

if(document.getElementById('bano').checked) {
    total += 100;
}

if(document.getElementById('corte').checked) {
    total += 80;
}

if(document.getElementById('spa').checked) {
    total += 120;
}

document.getElementById('resultadoEstetica').innerText = "Total: $" + total;

}
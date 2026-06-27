function calcularPension() {
    let dias = parseInt(document.getElementById('dias').value);
    let costo = parseInt(document.getElementById('costoDia').value);
    let total = dias * costo;

    document.getElementById('resultadoPension').innerText = "Total: $" + total;
}

function seleccionarArea(precio) {
    document.getElementById('costoDia').value = precio;
}
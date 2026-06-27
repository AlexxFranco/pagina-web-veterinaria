function calcularCambio() {

    let costo = parseInt(document.getElementById('consulta').value);
    let pago = parseInt(document.getElementById('pago').value);

    if(pago < costo){
        document.getElementById('resultadoCita').innerText = 
        "Pago insuficiente. Faltan: $" + (costo - pago);
        return;
    }

    let cambio = pago - costo;

    document.getElementById('resultadoCita').innerText = 
    "Cambio: $" + cambio;
}
let precios = [200, 180, 90, 120, 150, 130];
let cantidades = [0, 0, 0, 0, 0, 0];

function cambiarCantidad(index, cambio){

    cantidades[index] += cambio;

    if(cantidades[index] < 0){
        cantidades[index] = 0;
    }

    document.getElementById("cant" + index).innerText = cantidades[index];
}

function calcularCompra(){

    let total = 0;

    for(let i = 0; i < precios.length; i++){
        total += precios[i] * cantidades[i];
    }

    if (total > 500) {
        total = total - 50;
    }

    document.getElementById("resultadoCompra").innerText = "Total: $" + total;

}

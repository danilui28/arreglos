let aleatorios = [];

function numeroAleatorios(){
    let aleatorio
    aleatorio=Math.random();
    valor=aleatorio*100
    valorEntero=parseInt(valor)
    return valorEntero
}

function generarAleatorio(){
    numero = recuperarInt("txtNumero")
    if (numero >= 5 && numero <= 20){
        for(let i = 0; i < numero; i++){
            azar = numeroAleatorios();
            aleatorios.push(azar);
            console.log(i)
        }
    }
    mostarResultados(aleatorios)
}

function mostarResultados(arregloNumeros){
    let contenidoTabla = "";
    let cmpTabla = document.getElementById("divTabla");
    contenidoTabla += "<table>";
    for(let i =0; i < arregloNumeros.length; i++){
        contenidoTabla += "<tr>";
        contenidoTabla += "<td>" + arregloNumeros[i] + "</td>";
        contenidoTabla += "</tr>";

    }
    contenidoTabla += "</table>";
    cmpTabla.innerHTML = contenidoTabla
}
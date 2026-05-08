let clientes = [
    {cedula: "4879653125", nombre: "Juan", edad: 20},
    {cedula: "8974569317", nombre: "Mario", edad: 50},
    {cedula: "7896453154", nombre: "Pepe", edad: 22}
];

function agregarCliente(cliente){
    let resultado
    resultado = buscarCliente(cliente.cedula);
    if(resultado == null){
        clientes.push(cliente);
    }else{
        alert("El cliente con cedula "+cliente.cedula+" ya existe");
    }
}

guardarCambios = function (){
    let valorCedula = recuperarTexto("txtCedula");
    let valorNombre = recuperarTexto("txtNombre");
    let valorEdad = recuperarInt("txtEdad");

    let datoCliente = {};

    datoCliente.cedula = valorCedula;
    datoCliente.nombre = valorNombre;
    datoCliente.edad = valorEdad;

    modificarCliente(datoCliente);

    mostrarClientes();
}

modificarCliente = function(cliente){
    let clienteEncontrado = buscarCliente(cliente.cedula);
    if(clienteEncontrado != null){
        clienteEncontrado.nombre = cliente.nombre;
        clienteEncontrado.edad = cliente.edad;
    }
}

function crearCliente(){
    let valorCedula = document.getElementById("txtCedula");
    let valorNombre = document.getElementById("txtNombre");
    let valorEdad = document.getElementById("txtEdad");
    let nuevoCliente = {}
    nuevoCliente.cedula = valorCedula.value;
    nuevoCliente.nombre = valorNombre.value;
    nuevoCliente.edad = valorEdad.value;
    agregarCliente(nuevoCliente);
}

ejecutarBusqueda = function(){
    let valorCedula = recuperarTexto("txtCedulaBusqueda");
    let cliente = buscarCliente(valorCedula);

    if(cliente == null){
        alert("Cliente no encontrado")
    }else {
        mostrarTextoEnCaja("txtCedula",cliente.cedula);
        mostrarTextoEnCaja("txtNombre",cliente.nombre);
        mostrarTextoEnCaja("txtEdad",cliente.edad);
    }
}

function buscarCliente(cedula){
    let elementoCliente;
    let clienteEncontrado = null;
    for(let i=0; i<clientes.length;i++){
        elementoCliente = clientes[i];
        if(elementoCliente.cedula == cedula){
            clienteEncontrado = elementoCliente;
            break;
        }
    }
    return clienteEncontrado;
}

function mostrarClientes(){
    let cmpTabla = document.getElementById("TablaClientes");
    let contenidoTabla = "<table><tr>"+
        "<th>Cedula</th>"+
        "<th>Nombre</th>"+
        "<th>Edad</th>"+
        "</tr>";

    let elementoCliente;
    for(i=0; i<clientes.length;i++){
        elementoCliente = clientes[i];
        contenidoTabla += "<tr><td>"+elementoCliente.cedula+"</td>"+
            "<td>"+elementoCliente.nombre+"</td>"+
            "<td>"+elementoCliente.edad+"</td>"+
            "</tr>"
    }

    contenidoTabla += "</table>";
    cmpTabla.innerHTML = contenidoTabla;
}
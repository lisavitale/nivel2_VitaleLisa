// Punto 1
function saludo(){
    alert("¡Bienvenido!")
}

// Punto 2
let num1, num2;
function calculoMayor(){
    num1= prompt("Ingrese un numero");
    num2= prompt("Ingrese otro numero");
    if(num1>num2){
        alert("El numero mayor es: "+num1);
    }else if (num1<num2){
        alert("El numero mayor es: "+num2);
    }else {
        alert("Los numeros son iguales")
    }
}

// Punto 3
function facturacion() {
    let monto = parseFloat(prompt("Ingrese el monto del producto"));
    let mediopago = prompt("Ingrese el medio de pago: C (crédito), E (efectivo), D (débito)").toUpperCase();
    //touppercase convierte en mayuscula
    let montofinal;

    if (monto < 200) {
        montofinal = monto;
    } else if (monto >= 200 && monto <= 400) {
        switch (mediopago) {
            case "E":
                montofinal = monto * 0.70; 
                break;
            case "D":
                montofinal = monto * 0.80;
                break;
            case "C":
                montofinal = monto * 0.90; 
                break;
            default:
                alert("Medio de pago no válido, no se aplicará descuento");
                montofinal = monto;
                break;
        }
    } else { 
        montofinal = monto * 0.60; 
    }

    alert("El monto final a abonar es: $" + montofinal.toFixed(2));
    //tofixed(2) devuelve el numero con 2 decimales
    return montofinal;
}

// Punto 4
function IterarArray(array) {
    console.log("----recorrido array");
    for (const elemento of array) {
      console.log(elemento);
    }
  }
  const numeros = [10, 20, 30, 40, 50];
  const ciudades = ["Paris", "Tokio", "Londres", "Madrid"];
  const colores = ["azul", "rojo", "violeta"];
  IterarArray(numeros);
  IterarArray(ciudades);
  IterarArray(colores);
  
// Punto 5
function tirardados(){
    let numaleatorio = Math.floor(Math.random() * 6) + 1;
    // el *6 hace que sea hasta 5 y el +1 es para que sea hasta 6
    console.log("El numero aleatorio es: " + numaleatorio);
}

// Punto 6
let clickcount = 0;
function contadorclicks(){ 
    clickcount++;
    console.log("Se ha hecho click en el botón " + clickcount + " veces.");
}

// Punto 7 y 8
function manipulardom(){
    const h1 = document.querySelector('h1'); //selecciona el h1
    console.log('Texto original del h1:', h1.textContent); //mira el contenido desde la consola
    h1.textContent = 'Estoy agregando un nuevo texto'; //le cambiamos el string
    const primerParrafo = document.querySelector('p'); //elegimos el parrafo
    primerParrafo.innerHTML = '<span>Estoy aprendiendo a manipular el DOM</span>'; //le agregamos html
    const segundaLista = document.querySelector('#lista2'); //selecciona la segunda lista
    console.log('InnerHTML de la segunda lista:', segundaLista.innerHTML); //mira su innerhtml por la consola

    h1.style.backgroundColor = 'yellow'; //le damos color amarillo
    const subtitulos = document.querySelectorAll('h2'); //selecciona todos los h2
    subtitulos.forEach(h2 => {
        h2.classList.add('subtitulos');
    }); //agrega la clase .subtitulos a cada h2
    const elementosConEstilo = document.querySelectorAll('.estilo-letras'); //obtiene todos los elementos con la clase .estiilo-letras
    elementosConEstilo.forEach(el => {
        el.classList.remove('estilo-letras');
    }); //remueve la clase estilo-letras de los elementos
}

// Punto 9
const boton = document.getElementById("punto9");

boton.addEventListener('click', () => {
  boton.textContent = 'Desactivado'; //cambia el texto
});

boton.addEventListener('mouseenter', () => {
  boton.style.backgroundColor = 'green'; //cuando pongo el mouse cambia color
});

boton.addEventListener('mouseleave', () => {
  boton.style.backgroundColor = 'red';
});

// Punto 10
function mostrarDatos() {
    const inputUsuario = document.querySelector('#usuario');
    const inputNombre = document.querySelector('#nombre');
    const inputEmail = document.querySelector('#email');
  
    const valorUsuario = inputUsuario.value;
    const valorNombre = inputNombre.value;
    const valorEmail = inputEmail.value;
  
    const mensaje = `Estos fueron los datos ingresados:
  Usuario: ${valorUsuario}
  Nombre: ${valorNombre}
  Mail: ${valorEmail}`;
  
    alert(mensaje);
  }

// Punto 11
const toDoList = {
    "tipo de tarea": "Compras",
    dia: "Jueves",
    productos: ["Leche", "Pan", "Huevos", "Queso"],
    "cantidad de productos": 4,
    estado: "pendiente",
    notificacion: function() {
        alert("Esta tarea tiene una prioridad urgente!");
    }
};
function punto11() {
    console.log("Día de la compra: ", toDoList.dia);
    console.log("Tipo de tarea: ", toDoList["tipo de tarea"]);
    console.log("Cantidad de productos: ", toDoList["cantidad de productos"]);
    toDoList.notificacion();
}

// Punto 12
const superHeroes ={
    "squadName" : "Super Hero Squad", "homeTown" : "Metro City", "formed" : 2016,
    "secretBase" : "Super tower", "active" : true,
    "members" : [
    {
    "name" : "Molecule Man", "age" : 29,
    "secretIdentity" : "Dan Jukes", "powers" : [
    "Radiation resistance", "Turning tiny", "Radiation blast"
    ]
    },
    {
    "name" : "Madame Uppercut", "age" : 39,
    "secretIdentity" : "Jane Wilson", "powers" : [
    "Million tonne punch", "Damage resistance", "Superhuman reflexes"
    ]
    }
    ]
    }

    //superHeroes.squadName
    //superHeroes.members[1].name
    //superHeroes.members[1].powers[2]
    //superHeroes.members[1].age
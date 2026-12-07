// ============================================================
// TALLER DE JAVASCRIPT
// ============================================================


// ============================================================
// EJERCICIO 1. Variables y tipos de datos
// ============================================================
console.log("===== EJERCICIO 1: Variables y tipos de datos =====");

let nombre = "Carlos";
let apellido = "Mendoza";
let edad = 20;
let notaParcial1 = 8.5;
let notaParcial2 = 9;
let matriculado = true;

// Mostrar todos los datos
console.log("Nombre:", nombre);
console.log("Apellido:", apellido);
console.log("Edad:", edad);
console.log("Nota primer parcial:", notaParcial1);
console.log("Nota segundo parcial:", notaParcial2);
console.log("Matriculado:", matriculado);

// Tipos de datos con typeof
console.log("Tipo de nombre:", typeof nombre);
console.log("Tipo de apellido:", typeof apellido);
console.log("Tipo de edad:", typeof edad);
console.log("Tipo de nota del primer parcial:", typeof notaParcial1);
console.log("Tipo de nota del segundo parcial:", typeof notaParcial2);
console.log("Tipo de matriculado:", typeof matriculado);

// Promedio de las dos notas
let promedioNotas = (notaParcial1 + notaParcial2) / 2;
console.log("Promedio de las notas:", promedioNotas);


// ============================================================
// EJERCICIO 2. Objetos y concatenación
// ============================================================
console.log("\n===== EJERCICIO 2: Objetos y concatenación =====");

let producto = {
  nombre: "Laptop",
  precio: 850.50,
  stock: 15,
  categoria: "Tecnología"
};

// Nombre y precio
console.log("Nombre del producto:", producto.nombre);
console.log("Precio del producto:", producto.precio);

// Toda la información del objeto
console.log("Información completa del producto:", producto);

// Mensaje con concatenación
let mensajeConcatenado = "El producto " + producto.nombre + " pertenece a la categoría " +
  producto.categoria + ", tiene un precio de $" + producto.precio +
  " y hay " + producto.stock + " unidades en stock.";
console.log("Mensaje (concatenación):", mensajeConcatenado);

// Mensaje con template literals
let mensajeTemplate = `El producto ${producto.nombre} pertenece a la categoría ${producto.categoria}, tiene un precio de $${producto.precio} y hay ${producto.stock} unidades en stock.`;
console.log("Mensaje (template literals):", mensajeTemplate);


// ============================================================
// EJERCICIO 3. Operadores y conversiones
// ============================================================
console.log("\n===== EJERCICIO 3: Operadores y conversiones =====");

let numero1 = "25";
let numero2 = 10;

// Suma sin convertir (concatena)
let sumaSinConvertir = numero1 + numero2;
console.log("Suma sin conversión:", sumaSinConvertir); // "2510"

// Conversión con Number()
let numero1Convertido = Number(numero1);
console.log("numero1 convertido a número:", numero1Convertido);

// Suma después de la conversión
let sumaConvertida = numero1Convertido + numero2;
console.log("Suma después de la conversión:", sumaConvertida); // 35

// Conversión a String con toString()
let sumaComoTexto = sumaConvertida.toString();
console.log("Resultado convertido a String:", sumaComoTexto);

// Tipos de dato de los resultados
console.log("Tipo de la suma sin conversión:", typeof sumaSinConvertir);
console.log("Tipo de la suma convertida:", typeof sumaConvertida);
console.log("Tipo del resultado con toString():", typeof sumaComoTexto);

// Operadores de asignación compuestos
let acumulador = sumaConvertida;
acumulador += 5;
console.log("Después de += 5:", acumulador); // 40
acumulador *= 2;
console.log("Después de *= 2:", acumulador); // 80


// ============================================================
// EJERCICIO 4. Condicionales
// ============================================================
console.log("\n===== EJERCICIO 4: Condicionales =====");

let promedio = 8.5;
console.log("Promedio del estudiante:", promedio);

// if, else if, else
if (promedio === 10) {
  console.log("Aprobado");
  console.log("Excelente desempeño");
} else if (promedio >= 7) {
  console.log("Aprobado");
} else {
  console.log("Reprobado");
}

// Operador ternario
let resultado = promedio >= 7 ? "Aprobado" : "Reprobado";
console.log("Resultado (ternario):", resultado);

// Ternario para el desempeño excelente
let desempeno = promedio === 10 ? "Excelente desempeño" : "Desempeño regular";
console.log("Desempeño (ternario):", desempeno);


// ============================================================
// EJERCICIO 5. Switch
// ============================================================
console.log("\n===== EJERCICIO 5: Switch =====");

let mes = 7; // Cambiar por un valor del 1 al 12
let nombreMes;

switch (mes) {
  case 1:
    nombreMes = "Enero";
    break;
  case 2:
    nombreMes = "Febrero";
    break;
  case 3:
    nombreMes = "Marzo";
    break;
  case 4:
    nombreMes = "Abril";
    break;
  case 5:
    nombreMes = "Mayo";
    break;
  case 6:
    nombreMes = "Junio";
    break;
  case 7:
    nombreMes = "Julio";
    break;
  case 8:
    nombreMes = "Agosto";
    break;
  case 9:
    nombreMes = "Septiembre";
    break;
  case 10:
    nombreMes = "Octubre";
    break;
  case 11:
    nombreMes = "Noviembre";
    break;
  case 12:
    nombreMes = "Diciembre";
    break;
  default:
    nombreMes = "Número de mes no válido";
}

console.log(`Mes ${mes}: ${nombreMes}`);


// ============================================================
// EJERCICIO 6. Estructuras repetitivas
// ============================================================
console.log("\n===== EJERCICIO 6: Estructuras repetitivas =====");

// Con for
console.log("--- Números del 1 al 20 con for ---");
for (let i = 1; i <= 20; i++) {
  console.log(i);
}

// Con while
console.log("--- Números del 1 al 20 con while ---");
let j = 1;
while (j <= 20) {
  console.log(j);
  j++;
}

// Con do while
console.log("--- Números del 1 al 20 con do while ---");
let k = 1;
do {
  console.log(k);
  k++;
} while (k <= 20);

// Solo números pares
console.log("--- Números pares del 1 al 20 ---");
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// Suma de los números del 1 al 20
let suma = 0;
for (let i = 1; i <= 20; i++) {
  suma += i;
}
console.log("Suma de los números del 1 al 20:", suma); // 210

// Tabla de multiplicar del 5
console.log("--- Tabla de multiplicar del 5 ---");
for (let i = 1; i <= 10; i++) {
  console.log(`5 x ${i} = ${5 * i}`);
}


// ============================================================
// EJERCICIO 7. Arreglos
// ============================================================
console.log("\n===== EJERCICIO 7: Arreglos =====");

let productos = ["Laptop", "Mouse", "Teclado", "Monitor", "Impresora", "Auriculares"];

// Arreglo completo
console.log("Arreglo completo:", productos);

// Tercer elemento (índice 2)
console.log("Tercer elemento:", productos[2]);

// push(): agregar al final
productos.push("Webcam");
console.log("Después de push('Webcam'):", productos);

// pop(): eliminar el último
productos.pop();
console.log("Después de pop():", productos);

// shift(): eliminar el primero
productos.shift();
console.log("Después de shift():", productos);

// unshift(): agregar al inicio
productos.unshift("Tablet");
console.log("Después de unshift('Tablet'):", productos);

// forEach(): recorrer el arreglo
console.log("--- Recorrido con forEach ---");
productos.forEach(function (item, indice) {
  console.log(`Posición ${indice}: ${item}`);
});


// ============================================================
// EJERCICIO 8. Funciones - Calculadora
// ============================================================
console.log("\n===== EJERCICIO 8: Calculadora =====");

function calculadora(primerNumero, segundoNumero, operador) {
  switch (operador) {
    case "+":
      return primerNumero + segundoNumero;
    case "-":
      return primerNumero - segundoNumero;
    case "*":
      return primerNumero * segundoNumero;
    case "/":
      if (segundoNumero === 0) {
        return "Error: no se puede dividir entre cero";
      }
      return primerNumero / segundoNumero;
    default:
      return "Error: operador no válido";
  }
}

// Invocaciones (al menos 5)
console.log("10 + 5 =", calculadora(10, 5, "+"));
console.log("10 - 5 =", calculadora(10, 5, "-"));
console.log("10 * 5 =", calculadora(10, 5, "*"));
console.log("10 / 5 =", calculadora(10, 5, "/"));
console.log("10 / 0 =", calculadora(10, 0, "/"));
console.log("10 % 5 =", calculadora(10, 5, "%")); // operador incorrecto

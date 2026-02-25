function saludar(nombre: string, saludo?: string): string {
    if (saludo) {
        return `${saludo}, ${nombre}`
    } else {
        return `Hola, ${nombre}... Este es un saludo generico`
    }
}

console.log(saludar("Jonathan"))
console.log(saludar("Jonathan", "Que rollo"))

/*
    Parametos multiples
*/

function sumar_Todos(...numeros: number[]): number {
    return numeros.reduce((acumulado, actual) => acumulado + actual, 0)
}

console.log("Resultado de sumar todos: ", sumar_Todos(1, 2, 3, 4, 5))

/*
    Valores por defecto
*/

function despedir(nombre: string, despedida: string = "Adios"): string {
    return `${despedida}, ${nombre}`
}

console.log(despedir("Jonathan"))
console.log(despedir("Jonathan", "Bye"))
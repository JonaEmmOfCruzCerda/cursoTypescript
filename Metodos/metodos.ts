function imprime_Mensaje(message: string): void {
    console.log(message)
}

imprime_Mensaje("Mensaje a imprimir")

function sumar(numero1: number, numero2: number): number {
    return  numero1 + numero2
}

let resultado : number = sumar(5, 10)
console.log(`El resultado de la suma es: ${resultado}`)
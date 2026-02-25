interface Persona {
    nombre: string,
    edad: number,
    esDesarrollador: boolean
}

let persona: Persona = {
    nombre: "Jonathan",
    edad: 21,
    esDesarrollador: true
}

console.log("Persona: ", persona)

let personas: Persona[] = [
    {nombre: "Jonathan", edad: 21, esDesarrollador: true},
    {nombre: "Emmanuel", edad: 21, esDesarrollador: true},
]

console.log("Persona: ", personas)

interface Sumar {
    (numero1: number, numero2: number): number
}

let sumar: Sumar = (numero1: number, numero2: number): number => {
    return numero1 + numero2
}

console.log("Resultado de la suma: ", sumar(5, 3))
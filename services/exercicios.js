export function soma(num1,num2) {
    return num1 + num2
}

export function salario(ValorHora,QtdHoras) {
    return ValorHora * QtdHoras
}

export function media(p1,p2,p3,p4,p5) {
    return (p1+p2+p3+p4+p5)/5
}

export function conversãoF(C) {
    return (9 * C + 160) / 5
}

export function km (milha){
   return milha * 1.60934
}

export function hr(eventoSegundos){
    return (eventoSegundos/3600)
}

export function min(eventoSegundos){
    return(eventoSegundos/60)
}
import { describe, it, expect } from '@jest/globals'
import { media, salario, soma } from '../services/exercicios'

describe('Testando função somar', () => {

    it('Somando dois numeros positivos', () => {
        const resultado = soma(2, 2)

        expect(resultado).toBe(4)
    })

    it('Somando dois numeros negativos', () => {
        const resultado = soma(-4, -2)

        expect(resultado).toBe(-6)
    })

    it('Somando dois numeros positivos decimais', () => {
        const resultado = soma(1.2, 2.2)

        expect(resultado).toBe(3.4)
    })

    it('Somando dois numeros negativos decimais', () => {
        const resultado = soma(-1.2, -2.2)

        expect(resultado).toBe(-3.4)
    })

})

describe('Testando função salario', () => {

    it('multiplicando dois numeros positivos', () => {
        const resultado = salario(20, 20)

        expect(resultado).toBe(400)
    })
    it('multiplicando dois numeros negativos', () => {
        const resultado = salario(-20, -20)

        expect(resultado).toBe(400)
    })
    it('multiplicando dois numeros positivos decimais', () => {
        const resultado = salario(20.50, 100)

        expect(resultado).toBe(2050)
    })
    it('multiplicando dois numeros negativo decimais', () => {
        const resultado = salario(-20.50, 100)

        expect(resultado).toBe(-2050)
    })

})

describe('Testando função media', () => {

    it('somando os pesos e tirando a media com numeros positivos', () => {
        const resultado = media(1,2,3,4,5)

        expect(resultado).toBe(3)
    })
    it('somando os pesos e tirando a media com numeros negativos', () => {
        const resultado = media(-1,-2,-3,-4,-5)

        expect(resultado).toBe(-3)
    })
    it('somando os pesos e tirando a media com numeros positivos e negativos', () => {
        const resultado = media(1,-2,3,-4,-5)

        expect(resultado).toBe(-1.4)
    })
    it('somando os pesos e tirando a media com numeros positivos decimais', () => {
        const resultado = media(1.5, 2.2, 3.1, 4.5, 5.7)

        expect(resultado).toBe(3.4)
    })

})
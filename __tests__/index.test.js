import {describe, it, expect} from "@jest/globals"
import ServiceTemperatura from "../src/services/conversão.js"

describe ("Testando Cel to Fah", () => {

    it("testando o valor zero", () => {
        const fah = ServiceTemperatura.ConvertCelToFah(0)
        expect(fah).toBe(32)
    })

    it("testando o valor 10", () => {
        const fah = ServiceTemperatura.ConvertCelToFah(10)
        expect(fah).toBe(50)
    })
    
    it("testando o valor negativo", () => {
        const fah = ServiceTemperatura.ConvertCelToFah(-25)
        expect(fah).toBe(-13)
    })

})
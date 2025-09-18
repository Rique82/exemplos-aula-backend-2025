import express from "express"
import { exercicio1, exercicio2, exercicio3, exercicio4, exercicio5 } from "./services/exercicios.js"
const app = express()
const port = 3000

// app.get('/api/pessoa/:id/teste/:outroid', (req, res) => {

//     //Query params
//     // inicializa na URL depois do ?
//     //?nome=joao
//     //?idade=10

//     const nome = req.query.nome


//     res.status(200).send(`hello ${nome}`)

// })


// Peça ao usuário dois números com casas decimais 
// (números reais), 
// some os dois e mostre o resultado.
app.get('/exercicio1', exercicio1)

//Peça o valor que a pessoa ganha por hora e a 
// quantidade de horas trabalhadas no mês.
//  Mostre quanto ela vai receber no final do mês.
app.get('/exercicio2', exercicio2)

// app.get('/exercicio2/:valorhora/:qtdhora', (req, res) => {

//     const { ValorHora, QtdHoras} = req.params

//     const salario = (Number(ValorHora) * Number(QtdHoras))
    
//     res.status(200).send({
//         result: Number(ValorHora) * Number(QtdHoras)
//     })

// })

//3. Peça o peso de 5 pessoas e calcule a média desses pesos. 
// Mostre o resultado.
app.get('/exercicio3', exercicio3)

//Peça uma temperatura em graus Celsius e converta para 
// Fahrenheit usando a fórmula:    F = (9 * C + 160) / 5
app.get('/exercicio4', exercicio4)

// Peça uma distância em milhas e converta para quilômetros.
//     (Dica: 1 milha = 1.60934 km)
app.get('/exercicio5', exercicio5)

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`)
})
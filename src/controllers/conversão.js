import ServiceConversao from '../services/conversão.js'

class ControllerConversao {
    
    ControllerCelToFah(req,res){
        try {
            const cel = req.body.cel

            //chama o service
            const fah = ServiceConversao.ConvertCelToFah(cel)
            //faz a formula
            //pega o resultado
            
            res.status(200).send({ data: {cel, fah}})
        } catch (error) {
            res.status(400).send({ msg: error.message})
        }
    }
    
    ControllerFahToCel(req,res){
        try {
            
        } catch (error) {
            res.status(400).send({ msg: error.message})
        }
    }

}

export default new ControllerConversao()
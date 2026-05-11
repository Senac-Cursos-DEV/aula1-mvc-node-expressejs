import express from 'express' // Aqui no modulo é mais direto

const app = express() // Trega o express para dentro da aplicação
const PORTA = process.env.PORT || 3000 // Definindo a porta que o servidor vai rodar

app.listen(PORTA, () => {
  console.log(`O servidor está rodando na porta ${PORTA}`)
})

// Importa o framework Express para criar o servidor web
const express = require("express");
// Importa o engine de Handlebars para renderizar templates HTML
const { engine } = require("express-handlebars")
// Importa body-parser para analisar dados do corpo das requisições HTTP
const bodyParser = require("body-parser")
// Importa o módulo path para trabalhar com caminhos de arquivos
const path = require("path")

// Cria uma instância do aplicativo Express
const app = express()

// Middleware para analisar dados de formulários (application/x-www-form-urlencoded)
app.use(bodyParser.urlencoded({extended: true}))
// Middleware para analisar dados JSON (application/json)
app.use(bodyParser.json())

// Configura o engine Handlebars com layout padrão "main"
app.engine("handlebars", engine({ defaultLayout: "main" }))
// Define o motor de visualização como Handlebars
app.set("view engine", "handlebars")

// Junta as pastas css e js para o express conseguir ler os arquivos
// Serve arquivos estáticos da pasta css
app.use(express.static(path.join(__dirname, "views/css/")))
// Serve arquivos estáticos da pasta js
app.use(express.static(path.join(__dirname, "views/js/")))

// Rota para a página inicial
app.get("/", (req, res) => {
    res.render("index")
})

// Rota para a página sobre com parâmetro id
app.get("/sobre/:id", (req, res) => {
    // Extrai o parâmetro id da URL
    const id = req.params.id
    // Renderiza a view "sobre" passando o id como parâmetro
    res.render("sobre", {id})
})

// Inicia o servidor na porta 3000
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
})
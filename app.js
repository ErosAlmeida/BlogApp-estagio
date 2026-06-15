const express = require('express')
const { engine } = require('express-handlebars')
const path = require('path')
const mongoose = require('mongoose')
const session = require("express-session")
const flash = require("connect-flash")

const Admin = require('./routes/admin')

const app = express()

// SESSION
app.use(session({
    secret: 'cursodenode',
    resave: true,
    saveUninitialized: true
}))

app.use(flash())

app.use((req, res, next) => {
    res.locals.success_msg = req.flash("success_msg")
    res.locals.error_msg = req.flash("error_msg")
    next()
})

// MONGODB
mongoose.Promise = global.Promise
mongoose.connect('mongodb://127.0.0.1:27017/aprendendo')
.then(() => console.log('Conectado'))
.catch(err => console.log('ERROR: ' + err))

// BODY PARSER (CORRIGIDO)
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// HANDLEBARS
app.engine('handlebars', engine({
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts')
}))

app.set('view engine', 'handlebars')

// STATIC
app.use(express.static(path.join(__dirname, "public")))

// ROUTES
app.get('/', (req, res) => {
    res.send('Principal Routes')
})

app.use((req, res, next) => {
    res.locals.success_msg = req.flash('success_msg')[0]
    res.locals.error_msg = req.flash('error_msg')[0]
    next()
})

app.use('/admin', Admin)

// SERVER
const PORT = 8081
app.listen(PORT, () => {
    console.log('Rodando monstro')
})
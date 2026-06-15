const express = require('express')
const router = express.Router()
const mongoose = require('mongoose')

require('../models/Categoria')
const Categorias = mongoose.model('categorias')

require('../models/Postagem')
const Postagem = mongoose.model('postagens')


router.get('/', (req, res) => {
    res.render('admin/index')
})

router.get('/posts', (req, res) => {
    res.send('Post Page')
})

router.get('/categorias', (req, res) => {
    Categorias.find().sort({date: 'desc'})
    .lean()
    .then((categorias) => {

        console.log(categorias)

        res.render('admin/categorias', {
            categorias: categorias
        })
    })
})

router.get('/categorias/add', (req, res) => {
    res.render('admin/addcategorias')
})

router.post('/categorias/nova', (req, res) => {

    var erros = []

    if(req.body.nome == null){
        erros.push("Nome invalido")
    }

    if(req.body.slug == null){
        erros.push("Slug invalida")
    }

   if(erros.length > 0){
    return res.render('admin/addcategorias', {
        erros: erros
    })
}else(
 Categorias.create({
        nome: req.body.nome,
        slug: req.body.slug
    })
    .then(() => {
        req.flash('success_msg', "Categoria criada com sucesso")
        console.log("Categoria criada com sucesso")
        res.redirect('/admin/categorias')
    })
    .catch((err) => {
        console.log(err)
        req.flash("error_msg", "Erro ao salvar a categoria tente novamente")
        res.redirect("/admin")
    })
)

})

router.get("/categorias/edit/:id", (req, res) => {

    console.log("ID recebido:", req.params.id)

    Categorias.findOne({_id: req.params.id})
    .lean()
    .then((categoria) => {
        res.render("admin/editcategorias", {
            categoria: categoria
        })
    })
    .catch((err) => {
        console.log(err)
        req.flash("error_msg", "Esta categoria não existe")
        res.redirect("/admin/categorias")
    })

})

router.post("/categorias/edit",(req,res) => {

    Categorias.findOne({_id: req.body.id}).then((categoria) => {
        req.flash("success_msg", "Categoria editada com sucesso!")
        res.redirect("/admin/categorias")
    }).catch((err) => {
        req.flash("error_msg", "Erro interno")
        res.redirect("/admin/categorias")
    })
})

router.post("/categorias/deletar", (req,res) => {
    Categorias.deleteOne({_id : req.body.id}).then(() => {
        req.flash("success_msg", "Categoria removida com sucesso")
        res.redirect("/admin/categorias")
    }).catch((err) => {
            req.flash("error_msg", "Houve um erro ao deletar a categoria")
            res.redirect("/admin/categorias")
    })
})

router.get("/postagens", (req, res) => {
    res.render("admin/postagens")
})

router.get("/postagens/add", (req, res) => {
    Categorias.find().then((categorias) => {
        res.render("admin/addpostagem")
    }).catch((err) => {
        req.flash("error_msg", "Erro ao carregar o formulario")
        res.redirect("/admin")
    })
})

router.post("/postagens/nova", (req, res) => {

    var erros = []

    if(req.body.categoria == "0"){
        erros.push({texto: "Categoria inválida, registre uma categoria"})
    }

    if(erros.length > 0){
        res.render("admin/addpostagem", {erros: erros})
    }else{

        const novaPostagem = {
            titulo: req.body.titulo,
            conteudo: req.body.conteudo,
            categoria: req.body.categoria,
            descricao: req.body.descricao,
            slug: req.body.slug
        }

        new Postagem(novaPostagem).save()
        .then(() => {
            req.flash("success_msg", "Post criado com sucesso")
            res.redirect("/admin/postagens")
        })
        .catch((err) => {
            req.flash("error_msg", "Erro durante a criação da postagem")
            res.redirect("/admin/postagens")
        })
    }
})


router.get('/teste', (req, res) => {
    res.send('Testando')
})

module.exports = router



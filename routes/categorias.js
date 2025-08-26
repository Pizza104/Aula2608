const express = require("express");
const router =express.Router();

//list - lista uma categoria
router.get("/", async (req, res)=> {
    res.render ("base", {
        title: "Listar Categoria",
        view: "categorias/show",
    });
});

 //form edit - edita categoria
router.get("/edit", async (req, res)=> {
    res.render ("base", {
        title: "Editar Categoria",
        view: "categorias/edit",
    });
});


//form add - adicionar categoria
router.get("/add", async (req, res)=> {
    res.render ("base", {
        title: "Adicionar Categoria",
        view: "categorias/add",
    });
});
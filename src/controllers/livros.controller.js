const fs = require("fs");
const path = require("path");

class LivroController {
    constructor(){
        this.caminhoArquivo = path.join(__dirname, "../data/livros.joson");
    }
}

// continuação
const express = require("express");
const app = express();
const PORT = 8082;

// sempre a ultima e obrigatória linha do codigo 
app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

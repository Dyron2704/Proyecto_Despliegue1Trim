require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const recintosRouter = require('./routes/recintos');
const eventosRouter = require('./routes/eventos');

const app = express();

const PORT = process.env.PORT || 3000;
const URL_BD = process.env.URL_BD || 'mongodb://localhost:27017/eventos';

app.use(express.json());
app.use('/recintos', recintosRouter);
app.use('/eventos', eventosRouter);

const iniciarServidor = async () => {
    try {
        console.log('Conectando a la base de datos...');
        await mongoose.connect(URL_BD);

        console.log('Conectado a la base de datos');
        app.listen(PORT, () => {
            console.log(`Servidor escuchando en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Error al conectar a la base de datos:', error.message);
    }
};

iniciarServidor();
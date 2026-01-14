import express from 'express';
import { config } from 'dotenv';
//import './src/variables.js';
//import './src/templates.js';
//import './src/funciones.js';
//import './src/desestructuracion.js';
//import './src/promesas.js';
import './src/asyncAwait.js';

config();

const app = express();
const port = process.env.PORT;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
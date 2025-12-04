// app.js

import fs from 'fs';
import { encoding_for_model } from "tiktoken";
async function contarTokens(){

    //1. Seleccionar el modelo a utilizar
    //gpt-4, gpt-3.5-turbo, entre otras...
    const encoding = encoding_for_model('gpt-4');

    //2. Ingresamos el texto a utilizar
    const texto = fs.readFileSync ('texto.txt', 'utf-8');

    const chunk = 512;
    const overlab = 50;
    const chunks = []

    //3. Codificar el texto a tokens --> embeidedos
    const generado=encoding.encode(texto);
    console.log(generado);

    //4. Imprimir cuánto fue lo generado


    //5. Calcular costos (estimado)
    const costoPorMilTokens=0.03; //USD por 1000 tokens (gpt-4 input)
    const costoFinal = (generado.length*costoPorMilTokens)/1000;
    console.log(`Costo estimado: ${costoFinal} USD.`);
}

contarTokens();


import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';

import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoption.router.js';
import sessionsRouter from './routes/sessions.router.js';
import mocksRouter from './routes/mocks.router.js';

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(express.json());
app.use(cookieParser());

// Swagger
import swaggerUi from "swagger-ui-express"
import swaggerJSDoc from 'swagger-jsdoc';

const swaggerOptions= {
    definition:{
        openapi:"3.0.0",
        info: {
            title:"Api Adoptme",
            version: "1.0.0",
            description: "API-REST Adoptme"
        },
        servers:[
            { url: "http://localhost:3000", description: "Desarrollo" },
            { url: "http://localhost:8080", description: "Producción" }
        ]
    },
    apis:["./src/docs/*.yaml"],
}

const swaggerDocs = swaggerJSDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Rutas
app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
app.use('/api/adoptions', adoptionsRouter);
app.use('/api/sessions', sessionsRouter);
app.use("/api/mocks", mocksRouter);

app.get("/", (req, res) => {
  const styles = `
        <style>
            body {
                font-family: Arial, sans-serif;
                text-align: center;
                margin-top: 50px;
            }
            button {
                padding: 10px 20px;
                font-size: 16px;
                cursor: pointer;
            }
        </style>
    `;
  const html = `
    <DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>API ABM Users</title>
    </head>
    <body>
        ${styles}
        <h1>Bienvenido a la API ABM Users</h1>
        <button onclick="window.location.href='/api-docs'">Ver Documentación API</button>
    </body>
    </html>
    `;
  res.status(200).send(html);
});

export const server = app.listen(PORT, () =>
  console.log(`Listening on http://localhost:${PORT}`)
);

//* Para correr los supertests, exportamos la app sin escuchar el puerto
export default app;
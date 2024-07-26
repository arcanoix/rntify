const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();

const sendEmail = require('./mailer');

const app = express();
const port = process.env.PORT || 3000;

// Middleware para parsear el cuerpo de la solicitud
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static('public'));

// Ruta para manejar la solicitud POST del formulario
app.post('/submit-form', (req, res) => {
    const { introducir_nombre, introducir_email, introducir_telefono, introducir_mensaje } = req.body;

    sendEmail(
        {
            nombre: introducir_nombre,
            email: introducir_email,
            telefono: introducir_telefono,
            mensaje: introducir_mensaje,
        },
        (error, response) => {
            if (error) {
                return res.status(500).send('Hubo un error al enviar el mensaje. En app.js');
            }
            res.send('Exito, Estamos en la fase final de desarrollo de nuestra plataforma para ofrecerle el mejor servicio posible. Tan pronto como estemos disponibles, le notificaremos a través de su correo electrónico.');

            
        }
    );
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor iniciado en el puerto ${port}`);
});
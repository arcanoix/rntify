const nodemailer = require('nodemailer');

require('dotenv').config();

const sendEmail = ({ nombre, email, telefono, mensaje }, callback) => {
    let transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,

        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
        tls: {
            rejectUnauthorized: false
        }
    });

    let mailOptions = {
        from: process.env.EMAIL_USER,
        to: 'rntify.net@gmail.com',
        subject: 'Nuevo mensaje del formulario de contacto',
        text: `Nombre: ${nombre}\nEmail: ${email}\nTeléfono: ${telefono}\n\nMensaje:\n${mensaje}`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log(error);
            callback(error, null);
        } else {
            console.log('Correo enviado: ' + info.response);
            callback(null, info.response);
        }
    });
};

module.exports = sendEmail;
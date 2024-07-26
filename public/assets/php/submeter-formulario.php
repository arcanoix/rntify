<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Recoger los datos del formulario
    $nombre = $_POST['introducir_nombre'];
    $email = $_POST['introducir_nombre'];
    $telefono = $_POST['colocar_telefono'];
    $mensaje = $_POST['colocar_mensaje'];

    // Validar los datos (opcional pero recomendable)
    if (empty($email) || empty($mensaje)) {
        echo "Nombre y email son obligatorios.";
        exit;
    }

    // Configurar el correo
    $destinatario = "juange1988@gmail.com";
    $asunto = "Nuevo mensaje del formulario de contacto";
    $cuerpo = "Nombre: $nombre\n\n , con el Correo $email \n\n y el telefono $telefono \n Dejo el siguiente Mensaje:\n$mensaje";
    $cabeceras = "From: administracion@rntify.net";

    // Enviar el correo
    if (mail($destinatario, $asunto, $cuerpo, $cabeceras)) {
        echo "Mensaje enviado con éxito.";
    } else {
        echo "Hubo un error al enviar el mensaje.";
    }
}
?>
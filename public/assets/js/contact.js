// ENVIO DESDE EL FORMULARIO DE CONTACTO
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevenir el comportamiento predeterminado del formulario
    console.log("LLega a la captura de datos"+ document.getElementById('contact-form'));
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const mensaje = document.getElementById('mensaje').value;

    fetch('/submit-form', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ introducir_nombre: nombre, introducir_email: email, introducir_telefono: telefono, introducir_mensaje: mensaje })
    })
    .then(response => response.text())
    .then(data => {
        showResponseMessage(data, 'success');
    })
    .catch(error => {
        console.error('Error:', error);
        showResponseMessage('Hubo un error al enviar el mensaje.', error);
    });
});

//ENVIO DESDE EL FORMULARIO DE SESION 2 DATOS

document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevenir el comportamiento predeterminado del formulario

    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;

    fetch('/submit-form', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ introducir_nombre: nombre, introducir_email: email })
    })
    .then(response => response.text())
    .then(data => {
        showResponseMessage(data, 'success');
    })
    .catch(error => {
        console.error('Error:', error);
        showResponseMessage('Hubo un error al enviar el mensaje.', 'error');
    });
});

//MUESTRA EL MENSAJE DE EXITO O FRACASO

function showResponseMessage(message, type) {
    const responseMessageElement = document.getElementById('response-message');
    responseMessageElement.textContent = message;
    responseMessageElement.className = `success ${type}`; // Aplica la clase de tipo
    responseMessageElement.classList.remove('hidden'); // Muestra el mensaje

    // Ocultar el mensaje después de 3 segundos
    setTimeout(() => {
        responseMessageElement.classList.add('hidden');
    }, 8000);
}

//ABRIR EL BOTON DE INICIO DE SESION


const userIcon = document.getElementById('userIcon');
if (userIcon) {
    userIcon.addEventListener('click', cierreAbre);
} else {
    console.log('El elemento userIcon no existe.');
}

const textDivs = document.getElementById('textDivs');
if (textDivs) {
    textDivs.addEventListener('click', cierreAbre);
} else {
    console.log('El elemento textDivs no existe.');
}



function cierreAbre(){

    const dataForm = document.getElementById('data_form');
    if (dataForm.classList.contains('hidden')) {
        dataForm.classList.remove('hidden');
        dataForm.classList.add('visible');
    } else {
        dataForm.classList.remove('visible');
        dataForm.classList.add('hidden');
    }

}


//BOTON DE CIERRE DE DENTRO DEL FORMULARIO

document.getElementById('closeForm').addEventListener('click', function() {
    const dataForm = document.getElementById('data_form');
    dataForm.classList.remove('visible');
    dataForm.classList.add('hidden');
});
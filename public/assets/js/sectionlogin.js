document.getElementById('userIcon').addEventListener('click', function() {
    var formlogin= document.getElementById('seccionLogin');
    formlogin.style.visibility = (formlogin.style.visibility === "visible") ? "hidden" : "visible";
    
});

document.getElementById('flip-card-toggle-inac').addEventListener('click', function() {
    var formlogin = document.getElementById('seccionLogin');
    var formRegister = document.getElementById('seccionReg');
    formlogin.style.visibility = (formlogin.style.visibility === "visibe") ? "hidden" : "visible";
    formRegister.style.visibility = (formRegister.style.visibility === "visible") ? "hidden" : "visible";
    
});
document.getElementById('flip-card-toggle').addEventListener('click', function() {
    var formlogin = document.getElementById('seccionLogin');
    var formRegister = document.getElementById('seccionReg');
    formlogin.style.visibility = (formlogin.style.visibility === "hidden") ? "hidden" : "visible";
    formRegister.style.visibility = (formRegister.style.visibility === "hidden") ? "hidden" : "visible";
    
});


function togglePasswordVisibility() {
    var passInput = document.getElementById("pass2");
    if (passInput.type === "password") {
      passInput.type = "text";

    } else {
      passInput.type = "password";
    }
  }
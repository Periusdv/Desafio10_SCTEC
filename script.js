function validateForm() {
    let isValid = true;

    const email = document.getElementById("email").value.trim();
    const number = document.getElementById("number").value.trim();
    const password = document.getElementById("password").value.trim();

    // Limpar mensagens anteriores
    document.getElementById("emailError").textContent = "";
    document.getElementById("numberError").textContent = "";
    document.getElementById("passwordError").textContent = "";

    // Regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\d{10,11}$/; // Ex: 11999999999
    const passwordPattern = /^(?=.*[A-Z])(?=.*\d).{6,30}$/;

    // Email
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent = "E-mail inválido";
        isValid = false;
    }

    // Telefone
    if (!phonePattern.test(number)) {
        document.getElementById("numberError").textContent = "Telefone deve ter 10 ou 11 dígitos";
        isValid = false;
    }

    // Senha
    if (!passwordPattern.test(password)) {
        document.getElementById("passwordError").textContent =
            "Senha deve ter 6-30 caracteres, 1 número e 1 letra maiúscula";
        isValid = false;
    }

    return isValid;
}

document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    if (validateForm()) {
        alert("Formulário validado com sucesso!");
    }
});
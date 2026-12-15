// PEGAR O FORMULÁRIO DE LOGIN
const formularioLogin = document.getElementById("formulario-login");

// USUÁRIO AUTORIZADO
const usuarioCorreto = "Julia";

// SENHA AUTORIZADA
const senhaCorreta = "admin2026";

// VERIFICAR O ENVIO DO FORMULÁRIO
formularioLogin.addEventListener("submit", function(evento) {

    // IMPEDIR O RECARREGAMENTO DA PÁGINA
    evento.preventDefault();

    // PEGAR O USUÁRIO DIGITADO
    const usuarioDigitado = document.getElementById("usuario").value;

    // PEGAR A SENHA DIGITADA
    const senhaDigitada = document.getElementById("senha").value;

    // VERIFICAR SE O USUÁRIO E A SENHA ESTÃO CORRETOS
    if (usuarioDigitado === usuarioCorreto && senhaDigitada === senhaCorreta) {

    // ACESSO AUTORIZADO
    window.location.href = "leilao.html";

    } else {

    // ACESSO NEGADO
    alert("Usuário ou senha incorretos!");

    }

});

 // PEGAR O FORMULÁRIO DE ARREMATE
const formularioArremate = document.getElementById("formulario-arremate");

// BUSCAR OS ARREMATANTES ARMAZENADOS NO NAVEGADOR
let listaArrematantes = JSON.parse(localStorage.getItem("arrematantes")) || [];

// BUSCAR OS ARREMATES ARMAZENADOS NO NAVEGADOR
let listaArremates = JSON.parse(localStorage.getItem("arremates")) || [];

// GERAR O PRÓXIMO ID DO ARREMATANTE
let proximoIdArrematante = listaArrematantes.length > 0
    ? Math.max(...listaArrematantes.map(arrematante => arrematante.id)) + 1
    : 1;

    // GERAR O PRÓXIMO ID DO ARREMATE
const idsArremates = listaArremates
    .map(arremate => Number(arremate.idArremate))
    .filter(Number.isFinite);

let proximoIdArremate = idsArremates.length > 0
    ? Math.max(...idsArremates) + 1
    : 1;

// PADRONIZAR O NOME DO ARREMATANTE
function normalizarNome(nome) {
    return nome
        .trim()
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, " ");
}

// PROCURAR UM ARREMATANTE JÁ CADASTRADO PELO NOME
function buscarArrematante(nome) {

    // PROCURAR PELO NOME NA LISTA DE ARREMATANTES
    return listaArrematantes.find(function(arrematante) {

        return normalizarNome(arrematante.nome) === normalizarNome(nome);

    });

}

// TIPOS DE ANIMAIS QUE EXIGEM NÚMERO DE IDENTIFICAÇÃO
const tiposGadoComIdentificacao = [
    "BOI",
    "VACA",
    "GARROTE",
    "NOVILHA",
    "NOVILHO",
    "BEZERRO",
    "BEZERRA"
];

// VERIFICAR O ENVIO DO FORMULÁRIO
formularioArremate.addEventListener("submit", function(evento) {

    // IMPEDIR O RECARREGAMENTO DA PÁGINA
    evento.preventDefault();

    console.log("FORMULÁRIO ENVIADO!");

    // PEGAR O NOME DO ARREMATANTE
    const nome = document.getElementById("nome").value;

    // PEGAR O TELEFONE
    const telefone = document.getElementById("telefone").value;

    // PEGAR O CPF
    const cpf = document.getElementById("cpf").value;

    // PEGAR O NÚMERO DE IDENTIFICAÇÃO
    const numeroIdentificacao = document.getElementById("numero_identificacao").value;

    // PEGAR O TIPO DO ANIMAL
    const tipoAnimal = document.getElementById("tipo_animal").value;

    // PEGAR O VALOR DO ARREMATE
    const valor = document.getElementById("valor").value;

    // TESTAR OS DADOS CAPTURADOS
    console.log("Nome capturado:", nome);
    console.log("Telefone capturado:", telefone);
    console.log("CPF capturado:", cpf);
    console.log("Identificação capturada:", numeroIdentificacao);
    console.log("Tipo do animal capturado:", tipoAnimal);
    console.log("Valor capturado:", valor);

    // VERIFICAR SE O TIPO DE ANIMAL EXIGE IDENTIFICAÇÃO
const tipoAnimalNormalizado = normalizarNome(tipoAnimal);

const exigeIdentificacao = tiposGadoComIdentificacao.includes(tipoAnimalNormalizado);

// IMPEDIR O REGISTRO SE O GADO ESTIVER SEM IDENTIFICAÇÃO
if (exigeIdentificacao && numeroIdentificacao.trim() === "") {
    alert("Para esse tipo de animal, o número de identificação é obrigatório.");

    document.getElementById("numero_identificacao").focus();

    return;
}

    // PROCURAR SE O ARREMATANTE JÁ ESTÁ CADASTRADO
    let arrematante = buscarArrematante(nome);

    // SE NÃO ENCONTROU, CRIAR UM NOVO CADASTRO
    if (!arrematante) {

        arrematante = {
            id: proximoIdArrematante,
            nome: nome.trim(),
            telefone: "",
            cpf: ""
        };

        // ADICIONAR O NOVO ARREMATANTE À LISTA
        listaArrematantes.push(arrematante);

        // AVANÇAR PARA O PRÓXIMO ID
        proximoIdArrematante++;

        // SALVAR OS ARREMATANTES NO NAVEGADOR
        localStorage.setItem("arrematantes", JSON.stringify(listaArrematantes));

    }

// PEGAR A DATA ATUAL DO ARREMATE
const hoje = new Date();

const dataArremate = [
    hoje.getFullYear(),
    String(hoje.getMonth() + 1).padStart(2, "0"),
    String(hoje.getDate()).padStart(2, "0")
].join("-");

    // ORGANIZAR OS DADOS DO ARREMATE
const arremate = {
    idArremate: proximoIdArremate,
    idArrematante: arrematante.id,
    dataArremate: dataArremate,
    numeroIdentificacao: numeroIdentificacao,
    tipoAnimal: tipoAnimal,
    valor: Number(valor)
};

    // EXIBIR OS DADOS DO ARREMATE NO CONSOLE
    console.log(arremate);

    // ADICIONAR O ARREMATE À LISTA
    listaArremates.push(arremate);

    // SALVAR OS ARREMATES NO NAVEGADOR
    localStorage.setItem("arremates", JSON.stringify(listaArremates));

    proximoIdArremate++;

    // LIMPAR OS CAMPOS DO FORMULÁRIO
    formularioArremate.reset();

});

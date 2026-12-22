// BUSCAR OS ARREMATES ARMAZENADOS NO NAVEGADOR
const listaArremates = JSON.parse(localStorage.getItem("arremates")) || [];

// BUSCAR OS ARREMATANTES ARMAZENADOS NO NAVEGADOR
const listaArrematantes = JSON.parse(localStorage.getItem("arrematantes")) || [];

// PEGAR A LISTA ONDE OS ARREMATANTES SERÃO EXIBIDOS
const listaExibicao = document.getElementById("lista-arremates");

// PEGAR O CAMPO DO TOTAL GERAL
const campoTotalGeral = document.getElementById("total-geral");

// FORMATAR VALORES EM REAIS
function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// INICIAR O TOTAL GERAL DO LEILÃO
let totalGeral = 0;

// PERCORRER TODOS OS ARREMATANTES
listaArrematantes.forEach(function(arrematante) {

    // BUSCAR TODOS OS ARREMATES DESTE ARREMATANTE
    const arrematesDoArrematante = listaArremates.filter(function(arremate) {
        return Number(arremate.idArrematante) === Number(arrematante.id);
    });

    // NÃO EXIBIR ARREMATANTES SEM ARREMATES
    if (arrematesDoArrematante.length === 0) {
        return;
    }

    // CALCULAR O SUBTOTAL DESTE ARREMATANTE
    let subtotal = 0;

    arrematesDoArrematante.forEach(function(arremate) {
        subtotal += Number(arremate.valor) || 0;
    });

    // SOMAR AO TOTAL GERAL
    totalGeral += subtotal;

    // CRIAR O PAINEL DO ARREMATANTE
    const painel = document.createElement("details");
    painel.classList.add("painel-arrematante");

    // CRIAR O CABEÇALHO CLICÁVEL
    const cabecalho = document.createElement("summary");

    const nome = document.createElement("span");
    nome.textContent = arrematante.nome;

    const valorSubtotal = document.createElement("span");
    valorSubtotal.textContent = formatarMoeda(subtotal);

    cabecalho.appendChild(nome);
    cabecalho.appendChild(valorSubtotal);

    // ADICIONAR O CABEÇALHO AO PAINEL
    painel.appendChild(cabecalho);

    // CRIAR A ÁREA DOS ARREMATES
    const areaArremates = document.createElement("div");
    areaArremates.classList.add("area-arremates");

    // CRIAR O CABEÇALHO DAS COLUNAS
const cabecalhoArremates = document.createElement("div");
cabecalhoArremates.classList.add("cabecalho-arremates");

const tituloIdentificacao = document.createElement("span");
tituloIdentificacao.textContent = "Identificação";

const tituloTipoAnimal = document.createElement("span");
tituloTipoAnimal.textContent = "Tipo do animal";

const tituloValor = document.createElement("span");
tituloValor.textContent = "Valor";

// ADICIONAR OS TÍTULOS AO CABEÇALHO
cabecalhoArremates.appendChild(tituloIdentificacao);
cabecalhoArremates.appendChild(tituloTipoAnimal);
cabecalhoArremates.appendChild(tituloValor);

// ADICIONAR O CABEÇALHO À ÁREA DOS ARREMATES
areaArremates.appendChild(cabecalhoArremates);

    // PERCORRER OS ARREMATES DESTE ARREMATANTE
    arrematesDoArrematante.forEach(function(arremate) {

        // CRIAR UMA LINHA PARA CADA ARREMATE
        const linha = document.createElement("div");
        linha.classList.add("linha-arremate");

        // CRIAR A IDENTIFICAÇÃO DO ANIMAL
        const identificacao = document.createElement("span");
        identificacao.textContent = arremate.numeroIdentificacao || "Sem identificação";

        // CRIAR O TIPO DO ANIMAL
        const tipoAnimal = document.createElement("span");
        tipoAnimal.textContent = arremate.tipoAnimal || "Não informado";

        // CRIAR O VALOR DO ARREMATE
        const valor = document.createElement("span");
        valor.textContent = formatarMoeda(arremate.valor);

        // ADICIONAR OS DADOS À LINHA
        linha.appendChild(identificacao);
        linha.appendChild(tipoAnimal);
        linha.appendChild(valor);

        // ADICIONAR A LINHA À ÁREA DE ARREMATES
        areaArremates.appendChild(linha);

    });

    // ADICIONAR A ÁREA AO PAINEL
    painel.appendChild(areaArremates);

    // ADICIONAR O PAINEL À LISTA
    listaExibicao.appendChild(painel);

});

// EXIBIR O TOTAL GERAL DO LEILÃO
campoTotalGeral.textContent = formatarMoeda(totalGeral);

// BUSCAR OS ARREMATES ARMAZENADOS NO NAVEGADOR
const listaArremates = JSON.parse(localStorage.getItem("arremates")) || [];

// EXIBIR OS ARREMATES NO CONSOLE
console.log(listaArremates);
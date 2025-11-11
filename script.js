const lista = document.getElementById("listaCidades");


const cidades = [
    {nome: "Campo Grande", populacao: 900000},
    {nome: "Dourados", populacao: 230000},
    {nome: "Corumbá", populacao: 120000},
    {nome: "Três Lagoas", populacao: 170000}
];

const cidadesFiltradas = cidades.filter(cidade => cidade.populacao > 150000)

console.log("Cidades com a população maior que 150k: ", cidadesFiltradas);

cidadesFiltradas.forEach(cidade => {
    const listFiltrada = document.createElement('li');
    listFiltrada.textContent = `${cidade.nome}: ${cidade.populacao.toLocaleString('pt-BR')} habitantes`;
    lista.appendChild(listFiltrada);
});
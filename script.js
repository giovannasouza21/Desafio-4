const nome = document.getElementById("nome");
const card = document.getElementById("card");
card.addEventListener("click", criarTitulo);

function criarTitulo() {
    const novoTitulo = document.createElement("h2");
    novoTitulo.textContent = nome.value;
    card.appendChild(novoTitulo);
}
const tarefa = document.getElementById("tarefa");
const botao = document.getElementById("btn-tarefa");
const lista = document.querySelector("ul");

botao.addEventListener("click", adicionarTarefa);

function adicionarTarefa() {
    const novaTarefa = document.createElement("li");
    novaTarefa.textContent = tarefa.value;
    lista.appendChild(novaTarefa);

}

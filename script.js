let produtos = [];
let dados = localStorage.getItem("gaveta");

if(dados){
    produtos = JSON.parse(dados);
}
    mostrarLista();

function listagem(){
    let produto = document.getElementById("produto").value;
    let msg = document.getElementById("msg");

    if(produto.trim() == ""){
        msg.classList.add("cor");
        msg.innerHTML = "Adicione Algo";

    }else{
        msg.classList.remove("cor");
        msg.innerHTML = produto + " adicionado";

        produtos.push(produto);
        localStorage.setItem("gaveta", JSON.stringify(produtos));
        mostrarLista();

    }

    document.getElementById("produto").value = "";
    document.getElementById("produto").focus();
}

function mostrarLista(){
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    produtos.forEach(function(produto, posicao){
        lista.innerHTML +=
        `<div class="itens"><span>${produto}</span>
        <button class="btx" onclick="apagar(${posicao})">X</button>
        </div>`
    });

}

function apagar(posicao){
    produtos.splice(posicao, 1);
    localStorage.setItem("gaveta", JSON.stringify(produtos));
    mostrarLista();
}

// Service Worker para PWA

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js");
}
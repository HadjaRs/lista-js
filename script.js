function listagem(){
    let produto = document.getElementById("produto").value;
    let msg = document.getElementById("msg");
    let lista = document.getElementById("lista");
    
    if(produto.trim() == ""){
        msg.classList.add("cor");
        msg.innerHTML = "Digite Algo";
    }else{
        msg.classList.remove("cor");
        msg.innerHTML = produto + " adicionado";
        lista.innerHTML += 
        `<div class="itens"> ${produto} <button class="btx" onclick="apagar(this)" >X</button> </div>`
    }

    document.getElementById("produto").value = "";
    document.getElementById("produto").focus();

}

    function apagar(botao){
        botao.parentElement.remove();
    
}
let amigos = [];

function adicionar() {
    let nomeAmigo = document.getElementById('nome-amigo');
    let listaAmigo = document.getElementById('lista-amigos');
    if(amigos.includes(nomeAmigo.value)){
        alert('Não pode ter nomes repetidos, favor diferenciar um do outro.')
        return;
    }
    if(nomeAmigo.value == ''){
        alert('Adicione um nome válido.');
    }else{
        amigos.push(nomeAmigo.value);
        if(listaAmigo.textContent == '') {
            listaAmigo.textContent = nomeAmigo.value;
        }else{
            listaAmigo.textContent += ', ' + nomeAmigo.value;
        }
        nomeAmigo.value = '';
    }
}
function sortear(){
    embaralha(amigos);
    let sorteio = document.getElementById('lista-sorteio');
    if(amigos.length < 3){
        alert('Você não pode fazer um sorteio com menos de 3 pessoas.');
    }else{
        for(let i = 0; i < amigos.length; i++){
        if(i == amigos.length - 1){
            sorteio.innerHTML += amigos[i] + '--->' + amigos[0] + '<br>';
        }else{
            sorteio.innerHTML += amigos[i] + '--->' + amigos[i + 1] + '<br>';
        }
    }
    }
}

function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function reiniciar(){
    amigos = [];
    document.getElementById('nome-amigo').value = '';
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}
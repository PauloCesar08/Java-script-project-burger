const list = document.querySelector('ul')
const mostrarTudo = document.querySelector('.button-mostrarTudo')
const buttonDesconto = document.querySelector('.button-mapear')
const buttonSoma = document.querySelector('.button-soma')
const buttonFiltrar = document.querySelector('.button-filtrar')
let myLi = ''


function moedaEmReal(value) {
    const novoFormato = value.toLocaleString('pt-br', {
        style: 'currency',
        currency: 'BRL',

    })
    return novoFormato
}

function mostrarTd(array) {
    myLi = ''/*colocando a myLi aq novamente os botões resetam as funções e mostram a clicada, invés de add
    produtos infinitamente*/

    array.forEach((product) => {
        myLi +=
            `<li>
            <img src="${product.src}">
            <p>${product.name}</p>
            <p>${moedaEmReal(product.price)}</p>
        </li>
    `
        list.innerHTML = myLi
    })

}

function desconto() {
    const desconto10 = menuOptions.map((item) => ({
    ...item,//spread operator -> mantém o array menuOptions como está e só muda o item que eu pedir
    price: item.price * 0.9,//dar 10% de desconto

    }))
    mostrarTd(desconto10)//estou mandando o map para a primeira function dps de te-lo feito. Para mostrar o novo
    //valor na tela
}

function soma() {
    const valorTotal = menuOptions.reduce((acc, curr) => acc + curr.price, 0)
    const valorComDesconto = menuOptions.reduce((acc, curr) => acc + curr.price * 0.9, 0)

    list.innerHTML = `
        <li>
            <p>O valor Total do pedido Sem desconto é: ${moedaEmReal(valorTotal)}</p>
        </li>

        <li>
            <p>E o valor Total do pedido Com desconto é: ${moedaEmReal(valorComDesconto)}</p>
        </li>
    `
}

function filtrarVegans() {
    const filtrados = menuOptions.filter((burguer) => {
        if (burguer.vegan === true) {
            return true
        } else {
            return false
        }
    })
    mostrarTd(filtrados)
}

mostrarTudo.addEventListener('click', ()=> mostrarTd(menuOptions))//aqui eu estou chamando a function, mandando o 
/*mostrarTd na tela quando o botão é clicado, pq sem esse acrescentamento o código da falha, por não ter o que
mostrar na hora que o botão é clicado
e eu tive que botar uma função anônima antes do mostrarTd pq por conta do menuOptions estar dentro de um parêntese
os produtos aparecem na tela assim que abre o site, sem esperar apertar os botões. Mas com essa function anônima
o site abre vazio e espera os botões serem apertados*/
buttonDesconto.addEventListener('click', desconto)
buttonSoma.addEventListener('click', soma)
buttonFiltrar.addEventListener('click', filtrarVegans)
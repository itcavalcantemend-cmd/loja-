let carrinho = []
const coxinha ={
    nome:"coxinha",
    preco: 4
}
const pastel ={
    nome:"pastel",
    preco: 7
}
const enroladinho ={
    nome:"enroladinho",
    preco: 6
}
function add(item){
    carrinho.push(item)
    alert(`${item.nome} adicionado`)
}
function calcular(){
    let total = 0;
    carrinho.forEach(item=> {total =total + item.preco})
    return total
}
function carrinhopng(){
    if (carrinho.length == 0){
        alert("seu carrinho esta vazio")
    }
    else{
        const total = calcular();
        const nomes = carrinho.map(p => p.nome).join(", ")
        alert(`itens no carrinho: ${nomes}\n\nValor total para pagar: ${total} `)
    }

}
function enviar(){
    if (carrinho.length == 0){
        alert("seu carrinho esta vazio")
    }
    else{
        const total = calcular();
        const itens = carrinho.map(p => ` ${p.nome} (R$ ${p.preco})`).join('%0A');
    
        const mensagem = `Ola, eu gostaria de fazer um pedido:%0A%0A${itens}%0A%0ATotal: r$ ${total},00`;
        const numero = "5511111111111";

        window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank');
    }
}


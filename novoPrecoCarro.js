let carro = { nome: "Gol", marca: "Volkswagen", ano: 2010, preco: 20000 };

let percentualDesconto = 5;

for (let propriedade in carro) {
  if (propriedade == "preco") {
    let preco = propriedade;
    let desconto = (carro[preco] * percentualDesconto) / 100;
    let novoPreco = carro[preco] - desconto;
    console.log("O novo preço do carro é: R$" + novoPreco + ",00");
  } else {
    console.log(propriedade + ": " + carro[propriedade]);
  }
}

class Pessoa {
  constructor(nome, idade, profissao) {
    this.nome = nome;
    this.idade = idade;
    this.profissao = profissao;
  }

  quemSouEu() {
    return `Oi, eu sou o ${this.nome}, tenho ${this.idade} anos e trabalho como ${this.profissao}.`;
  }

  atualizarProfissao(novaProfissao) {
    if (novaProfissao == "") {
      console.log("Insira uma profissão válida.");
      return false;
    }

    this.profissao = newName;
  }

  atualizarEndereco(logradouro, numeroCasa) {
    if (logradouro != "" && numeroCasa >= 0) {
      this.logradouro = logradouro;
      this.numeroCasa = numeroCasa;
    } else {
      console.log("Endereço não cadastrado, por favor, revise.");
      return false;
    }
  }

  imprimirEndereco() {
    if(this.logradouro && this.numeroCasa) {
      return `Endereço do ${this.nome}: ${this.logradouro}, nº${this.numeroCasa}.`
    } 

    return `O endereço de ${this.nome} não foi definido.`
  }
}

let pessoa1 = new Pessoa("Guilherme", 25, "Suporte de TI");
let pessoa2 = new Pessoa("Guto", 87, "Programador");
let pessoa3 = new Pessoa("Rayssa", 20, "DevOps")

console.log(pessoa1.quemSouEu());
console.log(pessoa2.quemSouEu());
pessoa1.atualizarEndereco("Rua Mariano Procópio", 37);
pessoa2.atualizarEndereco("Rua dos Alfeneiros", 4);
console.log(pessoa1.imprimirEndereco());
console.log(pessoa2.imprimirEndereco());
console.log(pessoa3.imprimirEndereco())


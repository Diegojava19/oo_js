// Classe base (abstração)
class Funcionario {
    constructor(nome, salario) {
        this.nome = nome;
        this.salario = salario;
    }

    trabalhar() {
        console.log(`${this.nome} está trabalhando.`);
    }
}

// Classe filha 1
class Desenvolvedor extends Funcionario {
    constructor(nome, salario, linguagem) {
        super(nome, salario);
        this.linguagem = linguagem;
    }

    programar() {
        console.log(`${this.nome} programa em ${this.linguagem}.`);
    }
}

// Classe filha 2
class Designer extends Funcionario {
    constructor(nome, salario, ferramenta) {
        super(nome, salario);
        this.ferramenta = ferramenta;
    }

    criarLayout() {
        console.log(`${this.nome} usa ${this.ferramenta} para criar designs.`);
    }
}

// Instâncias (objetos)
const dev1 = new Desenvolvedor("Diego", 3000, "JavaScript");
const dev2 = new Desenvolvedor("Lucas", 3500, "Java");
const designer1 = new Designer("Ana", 2800, "Figma");

// Testes
dev1.trabalhar();
dev1.programar();

dev2.trabalhar();

designer1.trabalhar();
designer1.criarLayout();
<<<<<<< HEAD
let estudantes = [];
=======
let estudantes = [
  {
    nome: "Ana Souza",
    idade: 17,
    turma: "DS-01",
    n1: 8,
    n2: 6,
    media: 7,
    situacao: "Aprovado",
  },

  {
    nome: "Bruno Lima",
    idade: 18,
    turma: "DS-01",
    n1: 5,
    n2: 8,
    media: 6.5,
    situacao: "Reprovado",
  },

  {
    nome: "Carla Dias",
    idade: 19,
    turma: "DS-02",
    n1: 10,
    n2: 9,
    media: 9.5,
    situacao: "Aprovado",
  },
];
>>>>>>> 6cf0004ea096abe756d15aebe44f0aca52ccce98

const form = document.querySelector("#form");
const nome = document.querySelector("#nome");
const idade = document.querySelector("#idade");
const turma = document.querySelector("#turma");
const n1 = document.querySelector("#nota1");
const n2 = document.querySelector("#nota2");
const ex = document.querySelector("#excluir");
const mensagem = document.querySelector("#mensagem");
const listaEstudantes = document.querySelector("tbody");

<<<<<<< HEAD
const totalAlunos = document.querySelector("#totalAlunos");
const totalAprovados = document.querySelector("#totalAprovados");
const totalReprovados = document.querySelector("#totalReprovados");

function mostrarMensagem(texto) {
  mensagem.textContent = texto;
}

function criarCelula(valor, classe) {
  const celula = document.createElement("td");

  celula.textContent = valor;

  if (classe) {
    celula.classList.add(classe);
  }

  return celula;
}

function atualizarResumo() {
  let aprovados = 0;
  let reprovados = 0;

  estudantes.forEach(function (estudante) {
    if (estudante.situacao === "Aprovado") {
      aprovados++;
    } else {
      reprovados++;
    }
  });

  totalAlunos.textContent = estudantes.length;
  totalAprovados.textContent = aprovados;
  totalReprovados.textContent = reprovados;
}

function mostrarEstudantes() {
  listaEstudantes.innerHTML = "";

  atualizarResumo();

  estudantes.forEach(function (estudante, indice) {
    const linha = document.createElement("tr");

    linha.appendChild(criarCelula(estudante.nome));
    linha.appendChild(criarCelula(estudante.idade));
    linha.appendChild(criarCelula(estudante.turma));
    linha.appendChild(criarCelula(estudante.n1));
    linha.appendChild(criarCelula(estudante.n2));
    linha.appendChild(criarCelula(estudante.media));

    let classeSituacao;

    if (estudante.situacao === "Aprovado") {
      classeSituacao = "aprovado";
    } else {
      classeSituacao = "reprovado";
    }

    linha.appendChild(criarCelula(estudante.situacao, classeSituacao));

    const celulaAcao = document.createElement("td");
    const botaoRemover = document.createElement("button");

    botaoRemover.type = "button";
    botaoRemover.textContent = "Remover";
    botaoRemover.classList.add("botao-remover");

    botaoRemover.addEventListener("click", function () {
      estudantes.splice(indice, 1);

      mostrarEstudantes();
      mostrarMensagem("Estudante removido.");
    });

    celulaAcao.appendChild(botaoRemover);
    linha.appendChild(celulaAcao);

    listaEstudantes.appendChild(linha);
  });
=======
function mostrarEstudantes() {
  listaEstudantes.innerHTML = "";

  for (let i = 0; i < estudantes.length; i++) {
    const estudante = estudantes[i];
    const linha = document.createElement("tr");

    linha.innerHTML =
      "<td>" +
      estudante.nome +
      "</td>" +
      "<td>" +
      estudante.idade +
      "</td>" +
      "<td>" +
      estudante.turma +
      "</td>" +
      "<td>" +
      estudante.n1 +
      "</td>" +
      "<td>" +
      estudante.n2 +
      "</td>" +
      "<td>" +
      estudante.media.toFixed(1) +
      "</td>" +
      "<td>" +
      estudante.situacao +
      "</td>" +
      "<td>" +
      "<button class='botao-remover' type='button'>" +
      "Remover" +
      "</button>" +
      "</td>";

    if (estudante.situacao === "Aprovado") {
      linha.classList.add("aprovado");
    } else {
      linha.classList.add("reprovado");
    }

    const botaoRemover = linha.querySelector(".botao-remover");

    botaoRemover.addEventListener("click", function () {
      estudantes.splice(i, 1);
      mostrarEstudantes();
    });

    listaEstudantes.appendChild(linha);
  }
>>>>>>> 6cf0004ea096abe756d15aebe44f0aca52ccce98
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

<<<<<<< HEAD
  const nomeValor = nome.value.trim();
  const idadeValor = Number(idade.value);
  const turmaValor = turma.value.trim();
  const nota1Valor = Number(n1.value);
  const nota2Valor = Number(n2.value);

  if (nomeValor === "") {
    mostrarMensagem("Informe o nome completo.");
    nome.focus();
    return;
  }

  if (idade.value === "" || idadeValor <= 0) {
    mostrarMensagem("A idade deve ser maior que zero.");
    idade.focus();
    return;
  }

  if (turmaValor === "") {
    mostrarMensagem("Informe a turma.");
    turma.focus();
    return;
  }

  if (n1.value === "" || nota1Valor < 0 || nota1Valor > 10) {
    mostrarMensagem("A nota 1 deve estar entre 0 e 10.");
    n1.focus();
    return;
  }

  if (n2.value === "" || nota2Valor < 0 || nota2Valor > 10) {
    mostrarMensagem("A nota 2 deve estar entre 0 e 10.");
    n2.focus();
    return;
  }

  const media = (nota1Valor + nota2Valor) / 2;
=======
  const nVal = nome.value.trim();
  const iVal = Number(idade.value);
  const tVal = turma.value.trim();
  const n1Val = Number(n1.value);
  const n2Val = Number(n2.value);

  if (nVal === "") {
    mensagem.textContent = "Informe o nome completo.";

    nome.focus();

    return;
  }

  if (idade.value === "" || iVal <= 0) {
    mensagem.textContent = "A idade deve ser maior que zero.";

    idade.focus();

    return;
  }

  if (tVal === "") {
    mensagem.textContent = "Informe a turma.";

    turma.focus();

    return;
  }

  if (n1.value === "" || n1Val < 0 || n1Val > 10) {
    mensagem.textContent = "A nota 1 deve estar entre 0 e 10.";

    n1.focus();

    return;
  }

  if (n2.value === "" || n2Val < 0 || n2Val > 10) {
    mensagem.textContent = "A nota 2 deve estar entre 0 e 10.";

    n2.focus();

    return;
  }

  const media = (n1Val + n2Val) / 2;
>>>>>>> 6cf0004ea096abe756d15aebe44f0aca52ccce98

  let situacao;

  if (media >= 7) {
    situacao = "Aprovado";
  } else {
    situacao = "Reprovado";
  }

  const estudante = {
<<<<<<< HEAD
    nome: nomeValor,
    idade: idadeValor,
    turma: turmaValor,
    n1: nota1Valor,
    n2: nota2Valor,
=======
    nome: nVal,
    idade: iVal,
    turma: tVal,
    n1: n1Val,
    n2: n2Val,
>>>>>>> 6cf0004ea096abe756d15aebe44f0aca52ccce98
    media: media,
    situacao: situacao,
  };

  estudantes.push(estudante);

  mostrarEstudantes();

  form.reset();

<<<<<<< HEAD
  mostrarMensagem("Estudante cadastrado com sucesso.");
=======
  mensagem.textContent = "Estudante cadastrado com sucesso.";
>>>>>>> 6cf0004ea096abe756d15aebe44f0aca52ccce98
});

ex.addEventListener("click", function () {
  form.reset();
<<<<<<< HEAD
  mostrarMensagem("Formulário limpo.");
=======
  mensagem.textContent = "Formulário limpo.";
>>>>>>> 6cf0004ea096abe756d15aebe44f0aca52ccce98
  nome.focus();
});

mostrarEstudantes();
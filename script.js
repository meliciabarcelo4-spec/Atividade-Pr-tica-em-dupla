let estudantes = [];

const form = document.querySelector("#form");
const nome = document.querySelector("#nome");
const idade = document.querySelector("#idade");
const turma = document.querySelector("#turma");
const n1 = document.querySelector("#nota1");
const n2 = document.querySelector("#nota2");
const ex = document.querySelector("#excluir");
const mensagem = document.querySelector("#mensagem");
const listaEstudantes = document.querySelector("tbody");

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
}
form.addEventListener("submit", function (event) {
  event.preventDefault();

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

  let situacao;

  if (media >= 7) {
    situacao = "Aprovado";
  } else {
    situacao = "Reprovado";
  }

  const estudante = {
    nome: nVal,
    idade: iVal,
    turma: tVal,
    n1: n1Val,
    n2: n2Val,
    media: media,
    situacao: situacao,
  };

  estudantes.push(estudante);

  mostrarEstudantes();

  form.reset();

  mostrarMensagem("Estudante cadastrado com sucesso.");
});

ex.addEventListener("click", function () {
  form.reset();
  mostrarMensagem("Formulário limpo.");
  mensagem.textContent = "Formulário limpo.";
  nome.focus();
});

mostrarEstudantes();
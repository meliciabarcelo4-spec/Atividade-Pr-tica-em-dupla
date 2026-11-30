let estudantes = [];

const form = document.querySelector("#form");
const nome = document.querySelector("#nome");
const idade = document.querySelector("#idade");
const turma = document.querySelector("#turma");
const n1 = document.querySelector("#nota1");
const n2 = document.querySelector("#nota2");
const btnLimpar = document.querySelector("#limpar");
const mensagem = document.querySelector("#mensagem");
const listAlunos = document.querySelector("tbody");

const ttlAlunos = document.querySelector("#totalAlunos");
const ttlApro = document.querySelector("#totalAprovados");
const ttlRepro = document.querySelector("#totalReprovados");

function mostrarMensagem(texto) {
  mensagem.textContent = texto;
}

function mostrarErro(texto, campo) {
  mostrarMensagem(texto);
  campo.focus();
}

function criarCel(valor, classe) {
  const celula = document.createElement("td");

  celula.textContent = valor;

  if (classe) {
    celula.classList.add(classe);
  }

  return celula;
}

function notaValida(campo) {
  const valor = Number(campo.value);

  return campo.value !== "" && valor >= 0 && valor <= 10;
}

function atualizarResumo() {
  const aprovados = estudantes.filter(function (estudante) {
    return estudante.situacao === "Aprovado";
  }).length;

  ttlAlunos.textContent = estudantes.length;
  ttlApro.textContent = aprovados;
  ttlRepro.textContent = estudantes.length - aprovados;
}

function removerEstudante(indice) {
  estudantes.splice(indice, 1);

  mostrarEstudantes();
  mostrarMensagem("Estudante removido.");
}

function criarBotaoRemover(indice) {
  const botao = document.createElement("button");

  botao.type = "button";
  botao.textContent = "Remover";
  botao.classList.add("botao-remover");
  botao.addEventListener("click", function () {
    removerEstudante(indice);
  });

  const celula = document.createElement("td");
  celula.appendChild(botao);

  return celula;
}

function mostrarEstudantes() {
  listAlunos.innerHTML = "";

  estudantes.forEach(function (estudante, indice) {
    const linha = document.createElement("tr");

    linha.appendChild(criarCel(estudante.nome));
    linha.appendChild(criarCel(estudante.idade));
    linha.appendChild(criarCel(estudante.turma));
    linha.appendChild(criarCel(estudante.n1));
    linha.appendChild(criarCel(estudante.n2));
    linha.appendChild(criarCel(estudante.media));
    linha.appendChild(
      criarCel(estudante.situacao, estudante.situacao.toLowerCase()),
    );
    linha.appendChild(criarBotaoRemover(indice));

    listAlunos.appendChild(linha);
  });

  atualizarResumo();
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nomeValor = nome.value.trim();
  const idadeValor = Number(idade.value);
  const turmaValor = turma.value.trim();
  const n1Valor = Number(n1.value);
  const n2Valor = Number(n2.value);

  if (nomeValor === "") {
    return mostrarErro("Informe o nome completo.", nome);
  }

  if (idade.value === "" || idadeValor <= 0) {
    return mostrarErro("A idade deve ser maior que zero.", idade);
  }

  if (turmaValor === "") {
    return mostrarErro("Informe a turma.", turma);
  }

  if (!notaValida(n1)) {
    return mostrarErro("A nota 1 deve estar entre 0 e 10.", n1);
  }

  if (!notaValida(n2)) {
    return mostrarErro("A nota 2 deve estar entre 0 e 10.", n2);
  }

  const jaCadastrado = estudantes.some(function (estudante) {
    return (
      estudante.nome.toLowerCase() === nomeValor.toLowerCase() &&
      estudante.turma.toLowerCase() === turmaValor.toLowerCase()
    );
  });

  if (jaCadastrado) {
    return mostrarErro("Este estudante já está cadastrado nesta turma.", nome);
  }

  const media = (n1Valor + n2Valor) / 2;

  let situacao;

  if (media >= 7) {
    situacao.textContent = "Aprovado"
  } else {
    situacao.textContent = "Reprovado"
  }

  estudantes.push({
    nome: nomeValor,
    idade: idadeValor,
    turma: turmaValor,
    n1: n1Valor,
    n2: n2Valor,
    media: media,
    situacao: situacao,
  });

  mostrarEstudantes();

  form.reset();

  mostrarMensagem("Estudante cadastrado com sucesso.");
});

btnLimpar.addEventListener("click", function () {
  form.reset();

  mostrarMensagem("Formulário limpo.");
  
  nome.focus();
});

mostrarEstudantes();
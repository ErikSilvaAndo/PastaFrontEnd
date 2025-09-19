// Selecionar elementos do DOM
const formContribuinte = document.getElementById('form-contribuinte');
const nomeInput = document.getElementById('nome');
const enderecoInput = document.getElementById('endereco');
const cpfInput = document.getElementById('cpf');
const telefoneInput = document.getElementById('telefone');
const listaContribuinte = document.getElementById('lista-contribuinte');

// Função para carregar contribuintes do LocalStorage
function loadContribuintes() {
  const contribuintes = JSON.parse(localStorage.getItem('contribuintes')) || [];
  listaContribuinte.innerHTML = '';
  contribuintes.forEach((contribuinte, index) => {
    addContribuinteToDOM(contribuinte, index);
  });
}

// Função para adicionar contribuinte ao DOM
function addContribuinteToDOM(contribuinte, index) {
  const li = document.createElement('li');
  li.innerHTML = `
    <strong>Nome:</strong> ${contribuinte.nome} <br>
    <strong>Endereço:</strong> ${contribuinte.endereco} <br>
    <strong>CPF:</strong> ${contribuinte.cpf} <br>
    <strong>Telefone:</strong> ${contribuinte.telefone} <br>
    <div>
      <button onclick="editContribuinte(${index})">Editar</button>
      <button onclick="deleteContribuinte(${index})">Excluir</button>
    </div>
  `;
  listaContribuinte.appendChild(li);
}

// Função para salvar contribuinte no LocalStorage
function saveContribuinte(contribuinte) {
  const contribuintes = JSON.parse(localStorage.getItem('contribuintes')) || [];
  contribuintes.push(contribuinte);
  localStorage.setItem('contribuintes', JSON.stringify(contribuintes));
  loadContribuintes();
}

// Função para editar contribuinte
function editContribuinte(index) {
  const contribuintes = JSON.parse(localStorage.getItem('contribuintes')) || [];
  const contribuinte = contribuintes[index];

  // Preencher os campos do formulário com os dados do contribuinte
  nomeInput.value = contribuinte.nome;
  enderecoInput.value = contribuinte.endereco;
  cpfInput.value = contribuinte.cpf;
  telefoneInput.value = contribuinte.telefone;

  // Remover o contribuinte atual para evitar duplicação
  contribuintes.splice(index, 1);
  localStorage.setItem('contribuintes', JSON.stringify(contribuintes));
  loadContribuintes();
}

// Função para excluir contribuinte
function deleteContribuinte(index) {
  const contribuintes = JSON.parse(localStorage.getItem('contribuintes')) || [];
  contribuintes.splice(index, 1);
  localStorage.setItem('contribuintes', JSON.stringify(contribuintes));
  loadContribuintes();
}

// Evento de envio do formulário
formContribuinte.addEventListener('submit', (e) => {
  e.preventDefault();

  // Capturar os valores dos campos
  const nome = nomeInput.value.trim();
  const endereco = enderecoInput.value.trim();
  const cpf = cpfInput.value.trim();
  const telefone = telefoneInput.value.trim();

  // Verificar se todos os campos estão preenchidos
  if (nome && endereco && cpf && telefone) {
    const contribuinte = { nome, endereco, cpf, telefone };
    saveContribuinte(contribuinte);

    // Limpar os campos do formulário
    nomeInput.value = '';
    enderecoInput.value = '';
    cpfInput.value = '';
    telefoneInput.value = '';
  } else {
    alert('Por favor, preencha todos os campos!');
  }
});

// Carregar contribuintes ao iniciar
loadContribuintes();
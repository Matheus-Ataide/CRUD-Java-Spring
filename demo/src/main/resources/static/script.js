const API_URL = 'http://localhost:8080/usuarios';

async function listarUsuarios() {
  const res = await fetch(API_URL);
  const usuarios = await res.json();
  const tbody = document.querySelector('#usuariosTable tbody');
  tbody.innerHTML = '';
  usuarios.forEach(u => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${u.id}</td>
      <td>${u.nome}</td>
      <td>${u.email}</td>
      <td>
        <button class="update" onclick="atualizarUsuario(${u.id})">Editar</button>
        <button class="delete" onclick="deletarUsuario(${u.id})">Excluir</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

async function criarUsuario() {
  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, email })
  });
  document.getElementById('nome').value = '';
  document.getElementById('email').value = '';
  listarUsuarios();
}

async function atualizarUsuario(id) {
  const novoNome = prompt("Digite o novo nome:");
  const novoEmail = prompt("Digite o novo email:");
  if (novoNome && novoEmail) {
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome: novoNome, email: novoEmail })
    });
    listarUsuarios();
  }
}

async function deletarUsuario(id) {
  if (confirm("Tem certeza que quer deletar?")) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    listarUsuarios();
  }
}

// Carregar lista ao abrir a página
listarUsuarios();
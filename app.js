const API = "http://localhost:8080/filmes";

// ── Listar filmes ──
function listar() {
  fetch(API)
    .then(res => res.json())
    .then(filmes => {
      const lista = document.getElementById("lista");
      lista.innerHTML = "";

      if (filmes.length === 0) {
        lista.innerHTML = "<li>Nenhum filme cadastrado.</li>";
        return;
      }

      filmes.forEach(filme => {
        lista.innerHTML += `
          <li>
            <div class="filme-info">
              <span class="filme-titulo">${filme.titulo}</span>
              <span class="filme-detalhe">${filme.genero} · ${filme.ano}</span>
            </div>
            <button class="btn-delete" onclick="deletar(${filme.id})">✕</button>
          </li>
        `;
      });
    })
    .catch(() => mostrarMsg("Erro ao conectar com a API.", "erro"));
}

// ── Adicionar filme ──
function adicionar() {
  const titulo = document.getElementById("titulo").value.trim();
  
  const genero = document.getElementById("genero").value.trim();
  const ano    = parseInt(document.getElementById("ano").value);
  console.log(genero)
  console.log(ano)
  console.log(titulo)

  if (!titulo || !genero || !ano) {
    mostrarMsg("Preencha todos os campos.", "erro");
    return;
  }

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo, genero, ano })
  })
  .then(res => res.json())
  .then(() => {
    mostrarMsg("Filme adicionado!", "sucesso");
    document.getElementById("titulo").value = "";
    document.getElementById("genero").value = "";
    document.getElementById("ano").value    = "";
    listar();
  })
  .catch(() => mostrarMsg("Erro ao adicionar filme.", "erro"));
}

// ── Deletar filme ──
function deletar(id) {
  fetch(API + "/" + id, { method: "DELETE" })
    .then(() => {
      mostrarMsg("Filme removido.", "sucesso");
      listar();
    })
    .catch(() => mostrarMsg("Erro ao remover filme.", "erro"));
}

// ── Mensagem de feedback ──
function mostrarMsg(texto, tipo) {
  const msg = document.getElementById("msg");
  msg.textContent = texto;
  msg.className = "msg " + tipo;
  setTimeout(() => msg.className = "msg", 3000);
}

// ── Eventos ──
document.getElementById("btn-adicionar").addEventListener("click", adicionar);
document.getElementById("btn-listar").addEventListener("click", listar);

// carrega ao abrir a página
listar();

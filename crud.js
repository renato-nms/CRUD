console.log("CRUD operations module loaded.");

// CRUD JavaScript Module

const miniTwitter = {
  usuarios: [
    {
      username: "omariosouto",
    },
  ],
  posts: [
    {
      id: 1,
      owner: "omariosouto",
      content: "Fala galera, beleza?",
    },
  ],
};

// CREATE

function criaPost(dados) {
  miniTwitter.posts.push({
    id: miniTwitter.posts.length + 1,
    owner: dados.owner,
    content: dados.content,
  });
}

criaPost({ owner: "omariosouto", content: "Segundo tweet" });
console.log(miniTwitter.posts);

console.log("READ");
//READ
function lerPosts() {
  return miniTwitter.posts;
}
console.log(lerPosts());

console.log("------");

console.log("UPDATE");
//UPDATE
function atualizaContentDoPost(id, newContent) {
  const PostAtualizado = lerPosts().find((post) => {
    return post.id === id ? (post.content = newContent) : null;
  });
  console.log(PostAtualizado);
}
atualizaContentDoPost(1, "Conteudo atualizado");
console.log("------");

console.log("DELETE");
//DELETE
function deletaPost(id) {
  const PostApagado = lerPosts().filter((post) => {
    return post.id !== id;
  });
  console.log(PostApagado);
}
deletaPost(1);

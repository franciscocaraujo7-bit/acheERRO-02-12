async function buscarPost(id) {
  const url = 'https://jsonplaceholder.typicode.com/posts/' + id;

  try {
    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new error('Erro ao buscar post');
    }

    const post = await resposta.json();

    console.log(post);

  } catch (error) {
    console.log('Falha:', error.message);
  }
}

buscarPost(1);
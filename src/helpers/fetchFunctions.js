export const fetchProduct = async (produtoID) => {
  if (!produtoID) throw new Error('ID não informado');

  const resposta = await fetch(`https://api.mercadolibre.com/items/${produtoID}`);
  const produto = await resposta.json();
  return produto;
};

export const fetchProductsList = async (produto) => {
  if (!produto) throw new Error('Termo de busca não informado');

  const resposta = await fetch(`https://api.mercadolibre.com/sites/MLB/search?q=${produto}`);
  const dados = await resposta.json();
  return dados.results;
};

export const fetchProduct = () => {
  // seu código aqui
};

export const fetchProductsList = async (produto) => {
  if (!produto) throw new Error('Termo de busca não informado');

  const resposta = await fetch(`https://api.mercadolibre.com/sites/MLB/search?q=${produto}`);
  const dados = await resposta.json();
  return dados.results;
};

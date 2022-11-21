import { searchCep } from './helpers/cepFunctions';
import { fetchProductsList } from './helpers/fetchFunctions';
import { createProductElement } from './helpers/shopFunctions';
import './style.css';

const sectionPaiProdutos = document.querySelector('.products');
document.querySelector('.cep-button').addEventListener('click', searchCep);

const criarLista = async (produtoRequisitado) => {
  const listaDeProdutos = await fetchProductsList(produtoRequisitado);
  listaDeProdutos.forEach((produto) => {
    const produtoNovo = createProductElement(produto);
    sectionPaiProdutos.appendChild(produtoNovo);
  });
};
window.onload = async () => {
  await criarLista('computador');
};

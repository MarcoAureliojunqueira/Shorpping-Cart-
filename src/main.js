import { searchCep } from './helpers/cepFunctions';
import { fetchProduct, fetchProductsList } from './helpers/fetchFunctions';
import { createProductElement } from './helpers/shopFunctions';
import './style.css';

const sectionPaiProdutos = document.querySelector('.products');
document.querySelector('.cep-button').addEventListener('click', searchCep);

const textoRecarregandoPagina = () => {
  const h1 = document.createElement('h1');
  h1.classList.add('loading');
  h1.innerText = 'carregando...';
  sectionPaiProdutos.appendChild(h1);
};

const tirandoTexto = () => {
  const removendoH1 = document.querySelector('.loading');
  removendoH1.remove();
};
const ErroApiErrado = () => {
  const h1 = document.createElement('h1');
  h1.classList.add('error');
  h1.innerText = 'Algum erro ocorreu, recarregue a página e tente novamente';
  sectionPaiProdutos.appendChild(h1);
};

const criarLista = async (produtoRequisitado) => {
  try {
    textoRecarregandoPagina();
    const listaDeProdutos = await fetchProductsList(produtoRequisitado);
    tirandoTexto();
    listaDeProdutos.forEach((produto) => {
      const produtoNovo = createProductElement(produto);
      sectionPaiProdutos.appendChild(produtoNovo);
    });
  } catch (error) {
    tirandoTexto();
    ErroApiErrado();
  }
};

window.onload = async () => {
  await criarLista('computador');
  console.log(await fetchProduct('MLB1405519561'));
};

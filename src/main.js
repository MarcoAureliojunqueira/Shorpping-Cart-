import { getAddress, searchCep } from './helpers/cepFunctions';
import { fetchProduct, fetchProductsList } from './helpers/fetchFunctions';
import { createProductElement, createCartProductElement,
  somandoOsvaloresdoCarrinho } from './helpers/shopFunctions';
import { saveCartID, getSavedCartIDs } from './helpers/cartFunctions';
import './style.css';

const sectionPaiProdutos = document.querySelector('.products');
const carrinhoDeProdutos = document.getElementsByClassName('cart__products')[0];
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
const adicionarAoCarrinho = async (evento) => {
  const id = evento.target.parentNode.firstChild.innerText;
  saveCartID(id);
  const produtoRequisitado = await fetchProduct(id);
  const li = createCartProductElement(produtoRequisitado);
  carrinhoDeProdutos.appendChild(li);
  somandoOsvaloresdoCarrinho();
};

const adicionarOsEscultadores = () => {
  const Botoes = document.querySelectorAll('.product__add');
  Botoes.forEach((botao) => {
    botao.addEventListener('click', adicionarAoCarrinho);
  });
};
// requisito 9
const mantendoosProdutosdoCliente = () => {
  const idsdoLocalStorge = getSavedCartIDs();
  idsdoLocalStorge.map(async (id) => {
    const ProdutosdoLocalStorse = await fetchProduct(id);
    const liItem = createCartProductElement(ProdutosdoLocalStorse);
    carrinhoDeProdutos.appendChild(liItem);
  });
};

// requisito 11
document.querySelector('.cep-button').addEventListener('click', searchCep);

window.onload = async () => {
  await criarLista('Celular');
  //  console.log(await fetchProduct('MLB1405519561'));
  adicionarOsEscultadores();
  mantendoosProdutosdoCliente();
  somandoOsvaloresdoCarrinho();
};

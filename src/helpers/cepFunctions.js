export const getAddress = async (valorInput) => {
  const tamanho = 8;
  if (!valorInput || valorInput.length !== tamanho) {
    throw new Error('O CEP Precisa Ser informado com 8  digitos');
  }

  const cepAwesome = `https://cep.awesomeapi.com.br/json/${valorInput}`;
  const retornoApiAwesome = await fetch(cepAwesome);
  const retornoDeApiAwesome = await retornoApiAwesome.json();

  const cepBrasil = `https://brasilapi.com.br/api/cep/v2/${valorInput}`;
  const retornoApiBrasil = await fetch(cepBrasil);
  const retornoDeApiBrasil = await retornoApiBrasil.json();
  const retornos = [retornoDeApiAwesome, retornoDeApiBrasil];
  return Promise.any(retornos).then((value) => value);
};

export const searchCep = async () => {
  const input = document.querySelector('.cep-input').value;
  const span = document.querySelector('.cart__address');
  try {
    const funcaoChamada = await getAddress(input);
    if (!funcaoChamada) {
      span.innerHTML = 'CEP não encontrado';
    }
    if (funcaoChamada.address === undefined) {
      span.innerHTML = `${funcaoChamada.street
      } - ${funcaoChamada.neighborhood
      } - ${funcaoChamada.city} - ${funcaoChamada.state}`;
    } else {
      span.innerHTML = `${funcaoChamada.address
      } - ${funcaoChamada.district
      } - ${funcaoChamada.city} - ${funcaoChamada.state}`;
    }
  } catch (error) {
    span.innerHTML = 'CEP não encontrado';
  }
};

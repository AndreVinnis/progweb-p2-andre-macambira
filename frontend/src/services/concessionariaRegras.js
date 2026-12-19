// Regras do lado do front, as mesmas do concessionariaService.js do Projeto 1.
// Funções puras: não conhecem React, nem DOM, nem fetch.

// Erro que sabe de qual campo veio, para o formulário marcar o campo certo.
export class ErroDeCampo extends Error {
  constructor(campo, mensagem) {
    super(mensagem);
    this.campo = campo;
  }
}

export function formatarCnpj(cnpj) {
  return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
}

// Limpa e valida o que veio do formulário. Se algo estiver errado, lança um ErroDeCampo.
export function prepararConcessionaria({ nome, cnpj, cidade }) {
  const dados = {
    nome: (nome ?? '').trim(),
    cnpj: (cnpj ?? '').replace(/\D/g, ''), // fica só com os dígitos
    cidade: (cidade ?? '').trim(),
  };
  if (!dados.nome) throw new ErroDeCampo('nome', 'Informe o nome.');
  if (dados.cnpj.length !== 14) {
    throw new ErroDeCampo('cnpj', 'O CNPJ precisa ter 14 dígitos.');
  }
  if (!dados.cidade) throw new ErroDeCampo('cidade', 'Informe a cidade.');
  return dados;
}

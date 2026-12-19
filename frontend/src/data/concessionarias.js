// Dados de exemplo, com os mesmos campos que a API devolve em GET /concessionarias.
// Na Semana 9, esta lista deixa de ser um arquivo e passa a vir da API.
export const concessionariasIniciais = [
  { id: 1, nome: 'Serra Motors', cnpj: '12345678000190', cidade: 'Campina Grande' },
  { id: 2, nome: 'Auto Paraíba', cnpj: '98765432000110', cidade: 'João Pessoa' },
  { id: 3, nome: 'Nordeste Veículos', cnpj: '45612378000155', cidade: 'Patos' },
];

// Só para o aviso de "tem veículos vinculados" (Problema 4 do relatório).
// Na Semana 9 essa informação vem da API, que já recusa a remoção.
export const veiculosIniciais = [
  { id: 1, marca: 'Fiat', modelo: 'Argo', concessionariaId: 1 },
  { id: 2, marca: 'Honda', modelo: 'Civic', concessionariaId: 1 },
  { id: 3, marca: 'Toyota', modelo: 'Corolla', concessionariaId: 2 },
];

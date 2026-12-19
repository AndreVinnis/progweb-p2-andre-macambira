# Protótipo — Projeto 2

Autor: André Vinícius Barros Macambira

## O produto
Um sistema para concessionárias de veículos que permite cadastrar e acompanhar as lojas e o estoque de veículos de cada uma.

## Telas do fluxo principal
1. Lista de concessionárias, com o botão "Nova concessionária" e o botão "Remover" em cada linha.
2. Formulário "Nova concessionária" (nome, CNPJ e cidade).
3. Lista com o aviso de sucesso e a concessionária nova.

Telas de apoio: erro no campo CNPJ (2b), confirmação de remoção (4) e remoção bloqueada por veículos vinculados (5).

## Os três problemas do Projeto 1 que este projeto resolve
| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolvo |
|---|---|---|---|---|
| 1 | Problema 5: o erro de CNPJ aparece longe do campo, que não é marcado nem recebe o foco | 9 (reconhecer, diagnosticar e sair do erro) | 2 | A frase de erro aparece logo abaixo do campo, com borda vermelha, `aria-invalid` e foco no campo (`FormConcessionaria.jsx`; tela 2b no Figma) |
| 2 | Problema 3: a confirmação de remoção não diz o nome do item | 6 (reconhecer em vez de lembrar) | 2 | O `confirm` cita nome e cidade: "Remover a concessionária Serra Motors (Campina Grande)?" (`App.jsx`; tela 4 no Figma) |
| 3 | Problema 4: pede confirmação e só depois informa que a concessionária tem veículos e não pode ser removida | 5 (prevenção de erros) | 2 | Se houver veículos vinculados, o aviso aparece antes, sem pedir confirmação (`App.jsx`; tela 5 no Figma) |

## Wireframe e componentes
![Wireframe no papel](docs/s7/wireframe.jpg)

- Componentes: `Cabecalho`, `Aviso`, `FormConcessionaria`, `ListaConcessionarias` e `ItemConcessionaria`.
- Estado e onde ele mora: a lista `concessionarias` e o `aviso` moram no `App`, porque o formulário e a lista precisam deles. Cada campo do formulário e o erro do campo moram no `FormConcessionaria`.

## Link do Figma
https://www.figma.com/design/O7toL8jhSShRmVgGYzECxY/Projeto-2---Andr%C3%A9-Macambira?node-id=0-1&t=Y7x9nBsCmj39M1CJ-1


## Teste com uma pessoa

- **Quem testou:** Myllena, colega de turma.
- **Como foi feito:** Foi testado o protótipo no modo Present, em um notebook, sem nenhuma explicação.
- **Tarefa dada:** Cadastrar e remover uma concessionária.
- **Conseguiu concluir?** [sim / sim, com ajuda / não]

### Pontos em que travou

| # | Onde travou | O que a pessoa fez ou disse | O que vou mudar |
|---|---|---|---|
| 1 | tela 1, tentando remover uma concessionária | Falou que não estava claro qual concessionária remover | Deixar o botão clicável somente se for possível remover e deixar uma mensagem quando o mouse fica em cima explicando o porque não pode ser removida |
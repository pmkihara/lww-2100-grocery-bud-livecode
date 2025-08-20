# Grocery Bud - Livecode

## Features para implementar:

- Adicionar um item à lista
- Deletar um item da lista (opcional)
- Editar um item da lista (opcional)

## Adicionar um item à lista (pseudocódigo):

- Criar o controller do Stimulus (`grocery-list`)
- Importar e registrar o controller no index.js
- Colocar o `data-controller` no html
- Action (`addEventListener`): submit do form -> `add`
- Targets (`querySelector`):
  - `input` (para pegar o que foi escrito)
  - `list` (para inserir os elementos)
- Método no controller para inserir:
  - Pegar o valor do input
  - Criar uma tag `<li>` com o que usuário escreveu
  - Inserir a tag na `list`

## Deletar um item da lista (opcional) (pseudocódigo):

- Criar um novo controller do Stimulus (`grocery-item`)
  - Usamos um novo controller para que cada item da lista tenha o seu próprio botão
- Importar e registrar o controller no index.js
- Colocar o `data-controller` no html
- Action (`addEventListener`): click do botão -> `remove`
- Targets: não precisamos, pois conseguimos achar o `<li>` com `this.element`
- Método do controller para remover:
  - Pegar o item da lista e remover do DOM

## - Editar um item da lista (opcional) (pseudocódigo)

### Mostrar o campo de texto:

- Action (`addEventListener`): click no botão -> `showEdit`
- Targets:
  - Botões do edit e remove (para esconder)
  - Campo de texto (para mostrar)
  - Nome do item (para esconder)
  - Botão de salvar (para mostrar)

### Salvar o novo item

- Action (`addEventListener`): click no botão -> `update`
  - Neste caso, não vamos usar um submit do form para simplificar a tag
- Targets:
  - Botões do edit e remove (para mostrar)
  - Campo de texto (para ver o que o usuário escreveu e esconder)
  - Nome do item (para atualizar e mostrar)
  - Botão de salvar (para esconder)

# Entregável 1 – Fundamentos de React e Componentes

Meu primeiro projeto em React, criado com o Vite. Separei a
página em componentes (Header, Footer, Card e Lista), todos
dentro da pasta `src/components`.

## Como rodar
npm install
npm run dev

## Reflexão

**Qual a diferença entre imperativo e declarativo?**

No JavaScript puro, eu tenho que fazer tudo na mão: pegar o
elemento, criar a tag, colocar o texto e jogar na página. Se
alguma coisa muda, tenho que ir lá e mudar de novo, passo a passo.
É como dar instruções detalhadas pra alguém: "pega isso, coloca
ali, agora troca aquilo".

No React é diferente. Eu só digo como a tela deve ficar com
aqueles dados, e ele se vira pra montar. Se os dados mudam,
a tela muda junto, sem eu precisar mexer em cada pedacinho.

**Por que o Virtual DOM deixa mais rápido?**

Mexer direto na página (o DOM) é pesado pro navegador. O React
guarda uma cópia da tela na memória, o Virtual DOM. Quando algo
muda, ele compara a versão nova com a antiga, descobre só o que
mudou e atualiza apenas essa parte, em vez de refazer a página
toda. Por isso fica mais leve e rápido.
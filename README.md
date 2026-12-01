<h1 align="center">Samuel · Portfolio</h1>

<p align="center">
  Estudante de Análise e Desenvolvimento de Sistemas, em busca do primeiro estágio em desenvolvimento de software.<br />
  Este é o lugar onde mostro o que estou construindo.
</p>

<p align="center">
  <a href="https://portfolio-samuel-dev5.vercel.app/"><strong>Ver o site ao vivo ↗</strong></a>
</p>

<p align="center">
  <img src="src/docs/preview-escuro.png" alt="Portfolio no tema escuro" width="49%" />
  <img src="src/docs/preview-claro.png" alt="Portfolio no tema claro" width="49%" />
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black" />
  <img alt="CSS" src="https://img.shields.io/badge/CSS-1572B6?style=flat&logo=css3&logoColor=white" />
  <img alt="Vercel" src="https://img.shields.io/badge/Deploy-Vercel-000000?style=flat&logo=vercel&logoColor=white" />
</p>

---

## Por que fiz isso

Queria um portfolio que não parecesse um template. Ao mesmo tempo, não queria abrir mão de duas coisas: que fosse leve e que qualquer pessoa conseguisse usar, inclusive só com o teclado.

Este repositório é o resultado dessa tentativa, e também o meu caderno de estudos de React e CSS.

## O que tem aqui

- **Título que digita**: meu nome e minha área se alternam na tela inicial, com um cursor piscando.
- **Projetos como uma molécula**: em vez de uma lista de cards, cada projeto é um "átomo" numerado, feito de símbolos de código. Ao clicar em um, abre um card com a descrição (digitada), as tecnologias e os links.
- **Tema claro e escuro**, com a escolha salva no navegador.
- **Animações de entrada e de rolagem**, feitas com CSS e `IntersectionObserver`, sem biblioteca de animação.
- **Rodapé de contato** com relógio local e um botão que copia o e-mail.
- **Acessível**: navegação pelo teclado e respeito à preferência de reduzir movimento.

## Decisões que tomei

- **CSS puro com variáveis.** Todas as cores e fontes ficam em `src/styles/variables.css`. Trocar a identidade visual do site é mexer em poucas linhas, e o tema claro é só um segundo conjunto de valores.
- **Animar só `transform` e `opacity`.** São as propriedades mais baratas para o navegador, então o site continua fluido até em celular simples.
- **A molécula é desenhada uma vez só.** São centenas de símbolos em SVG, guardados em memória com `useMemo`, em vez de redesenhados a cada clique.
- **Acessibilidade desde o começo.** Os números da molécula são botões de verdade, o desenho decorativo fica escondido de leitores de tela, e quem pediu menos movimento vê tudo parado.
- **Dados separados do visual.** Projetos, skills e contato ficam em `src/data/`. Para adicionar um projeto, edito um arquivo, sem mexer em componente.

## Tecnologias

React e Vite, CSS puro, React Icons e Lucide para os ícones, Fontsource para as fontes (Instrument Serif, Inter e DM Sans), e deploy na Vercel.

## Rodando localmente

```bash
git clone https://github.com/samuelsilvaa/portfolio.git
cd portfolio
npm install
npm run dev
```

Para gerar a versão de produção, use `npm run build`.

## Estrutura

```
src/
├── components/   Navbar, Hero, About, Projects, Skills, Footer, Reveal, Cursor
├── data/         projects.js, skills.js, contact.js
├── hooks/        useTheme.js, useTypewriter.js
└── styles/       variables.css, global.css
```

## O que aprendi

- Como o `key` do React recria um elemento e, com isso, reinicia uma animação de CSS.
- Usar o `IntersectionObserver` para animar elementos quando entram na tela.
- Montar um sistema de temas com variáveis CSS.
- Publicar e manter um projeto com Git, GitHub e Vercel.

## Próximos passos

- [ ] Adicionar o PDF do currículo
- [ ] Incluir mais projetos (hoje alguns espaços estão como "em breve")
- [ ] Rodar uma auditoria de acessibilidade e desempenho

## Contato

Estou buscando um estágio em desenvolvimento de software. Se o projeto te interessou, vamos conversar:

[LinkedIn](https://linkedin.com/in/samuel-silva-8a7469404) · [GitHub](https://github.com/samuelsilvaa) · [E-mail](mailto:samuelsillvaacontato@gmail.com)

---

<p align="center">Feito por Samuel Silva.</p>
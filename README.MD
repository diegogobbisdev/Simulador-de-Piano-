# Simulador de Piano Virtual - Projeto do Diego

Um projeto web simples e direto para tocar notas de piano com o mouse ou com o teclado.

## Sobre o projeto

Este simulador foi construido com foco em pratica de JavaScript, CSS e manipulacao de eventos no navegador.

## Funcionalidades

- Teclas clicaveis com animacao visual ao tocar.
- Suporte a teclado fisico (atalhos exibidos nas teclas).
- Controle de volume em tempo real.
- Opcao para mostrar ou ocultar os nomes das teclas.
- Feedback de status na interface (nota atual e mensagens de uso).
- Volume salvo automaticamente no navegador.
- Layout responsivo para desktop e mobile.

## Tecnologias usadas

- `HTML5`
- `CSS3`
- `JavaScript` (vanilla)

## Como executar

1. Abra a pasta do projeto no VS Code.
2. Abra o arquivo `index.html` no navegador.
3. Toque o piano clicando nas teclas ou usando o teclado fisico.

Se quiser uma experiencia melhor de desenvolvimento, use a extensao `Live Server` para recarregamento automatico.

## Controles

- `Mouse`: clique nas teclas do piano.
- `Teclado`: use as letras exibidas em cada tecla (`a`, `w`, `s`, `e` ... `;`).
- `Volume`: ajuste pela barra superior.
- `Teclas`: marque/desmarque para mostrar ou ocultar os rótulos.

## Estrutura de pastas

```text
.
|-- index.html
|-- README.MD
`-- src
	|-- scripts
	|   `-- engine.js
	|-- styles
	|   |-- main.css
	|   `-- reset.css
	`-- tunes
```

## Melhorias implementadas nesta versao

- Tratamento de repeticao de tecla pressionada (evita disparos duplicados ao segurar).
- Aceite de letras maiusculas/minusculas no teclado.
- Reinicio de audio para resposta mais rapida entre notas.
- Persistencia de volume com `localStorage`.
- Mensagens de status para melhorar a experiencia de uso.
- Ajustes de responsividade para telas menores.

## Proximos passos sugeridos

- Adicionar gravacao e reproducao de sequencias.
- Exibir nome musical das notas (C, D, E...).
- Incluir mais oitavas e alternancia de bancos de sons.
- Implementar modo escuro/claro.

## Autor

Projeto personalizado para **Diego**.

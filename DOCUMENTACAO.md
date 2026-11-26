# Documentação — SnackFast

## 1. Introdução

O SnackFast foi desenvolvido como uma proposta de solução para um problema comum em ambientes escolares: as filas nas cantinas durante os intervalos.

A ideia do projeto é permitir que o aluno realize seu pedido antecipadamente, escolha um horário para retirada e apresente um QR Code na cantina. Dessa forma, o processo de retirada pode ser mais organizado e o tempo de espera pode ser reduzido.

## 2. Objetivo

O objetivo do protótipo é demonstrar o funcionamento de uma aplicação web capaz de organizar pedidos antecipados de uma cantina escolar, envolvendo alunos, responsáveis e funcionários.

Além da realização dos pedidos, o sistema apresenta recursos de carteira, controle de gastos, estoque, acompanhamento de pedidos e validação por QR Code.

## 3. Tecnologias utilizadas

O projeto utiliza HTML5, CSS3 e JavaScript.

O HTML é responsável pela estrutura das telas. O CSS é utilizado na aparência, responsividade, temas e elementos visuais. O JavaScript concentra as regras de funcionamento e a interação com o usuário.

Como não existe um servidor, os dados são armazenados localmente no navegador por meio de `localStorage` e `sessionStorage`.

Também foram utilizados recursos de PWA, como `manifest.webmanifest` e Service Worker.

## 4. Perfis de usuário

### Aluno

O aluno acessa o cardápio, adiciona produtos à sacola, escolhe o horário de retirada, realiza o pedido e acompanha seu andamento. Após a confirmação, recebe um QR Code que pode ser apresentado na retirada.

### Responsável

O responsável pode cadastrar contas de alunos menores, acompanhar o consumo, realizar recargas, estabelecer limite diário de gastos e bloquear produtos ou ingredientes.

### Funcionário da cantina

O funcionário possui acesso ao painel da cantina, onde pode acompanhar pedidos, alterar seus status, controlar estoque, cadastrar produtos, configurar horários e validar os QR Codes.

## 5. Funcionamento principal

O fluxo principal do aluno pode ser resumido da seguinte maneira:

1. Acessar o sistema.
2. Entrar ou criar uma conta.
3. Consultar o cardápio.
4. Escolher os produtos.
5. Adicionar os itens à sacola.
6. Escolher o horário de retirada.
7. Selecionar uma forma de pagamento.
8. Confirmar o pedido.
9. Receber o QR Code.
10. Apresentar o QR Code na cantina.
11. Após a validação, o pedido é marcado como entregue.

## 6. Controle de pedidos

Os pedidos possuem diferentes estados durante o processo.

O funcionário pode acompanhar a fila e avançar o pedido de **Agendado** para **Em preparo** e depois para **Pronto**.

Na retirada, o QR Code é validado. Quando a validação é concluída, o pedido passa para **Entregue** e o estoque dos produtos é atualizado.

Também existe a possibilidade de cancelamento, com devolução do valor para a carteira do aluno conforme as regras implementadas no protótipo.

## 7. Controle de estoque

A cantina possui uma área específica para gerenciamento dos produtos.

É possível:

- cadastrar produtos;
- editar produtos;
- definir categoria;
- informar preço;
- informar ingredientes;
- informar alérgenos;
- definir quantidade em estoque;
- ativar ou desativar produtos.

Quando um pedido é entregue, a quantidade correspondente é retirada do estoque.

## 8. Carteira e pagamentos

O sistema possui uma carteira para os alunos.

As operações de recarga e pagamento são simuladas. O objetivo é demonstrar o fluxo da aplicação, e não realizar transações financeiras reais.

O sistema também registra movimentações da carteira para permitir o acompanhamento dos valores.

## 9. Armazenamento

Os dados são armazenados no navegador.

O `localStorage` mantém os dados principais mesmo depois que a página é fechada. O `sessionStorage` é utilizado para informações relacionadas à sessão da aba e ao modo demonstração.

Essa abordagem permite que o protótipo funcione sem um servidor, mas também cria uma limitação: os dados não são compartilhados automaticamente entre dispositivos.

## 10. QR Code

Cada pedido confirmado recebe um código próprio.

Esse código é apresentado na tela como QR Code. Na área da cantina, o funcionário pode realizar a leitura do código e validar a retirada.

O projeto utiliza o recurso `BarcodeDetector` quando disponível. Em navegadores sem esse recurso, existe uma alternativa utilizando a biblioteca `jsQR`.

Também é possível informar o código ou utilizar uma imagem do QR Code em situações em que a leitura pela câmera não esteja disponível.

## 11. Modo demonstração

O projeto possui um modo específico para apresentações.

Ao acessar a aplicação com `#demo`, contas de teste e dados de demonstração são disponibilizados automaticamente.

Esse recurso facilita a apresentação porque permite testar diferentes perfis sem precisar criar manualmente todos os dados.

## 12. PWA e funcionamento offline

O projeto possui características de Progressive Web App.

O arquivo `manifest.webmanifest` contém as informações necessárias para instalação e apresentação do aplicativo.

O Service Worker (`sw.js`) realiza o cache dos arquivos principais e permite que a aplicação continue sendo carregada sem internet em situações compatíveis.

## 13. Testes realizados

A documentação pode registrar os testes de forma simples, utilizando uma tabela como esta:

| Funcionalidade | Teste | Resultado |
|---|---|---|
| Login | Entrar com conta válida | Funcionou |
| Cardápio | Pesquisar produto | Funcionou |
| Sacola | Adicionar/remover item | Funcionou |
| Pedido | Escolher horário e confirmar | Funcionou |
| QR Code | Gerar e validar pedido | Funcionou |
| Estoque | Atualizar quantidade após entrega | Funcionou |
| Responsável | Definir limite de gastos | Funcionou |
| Cantina | Alterar status do pedido | Funcionou |
| Backup | Exportar dados em JSON | Funcionou |

Os resultados acima devem ser ajustados caso algum teste ainda não tenha sido realizado na prática.

## 14. Limitações

O SnackFast é um protótipo e não possui backend ou banco de dados externo.

Consequentemente:

- os dados ficam no navegador;
- diferentes dispositivos não compartilham os mesmos dados;
- pagamentos são apenas simulados;
- a segurança não é adequada para um sistema real;
- não existe comunicação com serviços financeiros reais.

Essas limitações fazem parte da proposta atual do projeto.

## 15. Possíveis melhorias

Como evolução do projeto, seria possível criar uma API e um banco de dados para centralizar as informações.

Também poderiam ser adicionados:

- autenticação real;
- recuperação de senha;
- integração com Pix;
- notificações;
- sincronização entre dispositivos;
- painel administrativo;
- controle de permissões;
- relatórios mais completos.

## 16. Conclusão

O desenvolvimento do SnackFast permitiu aplicar conceitos de desenvolvimento web na construção de um protótipo funcional.

A aplicação reúne diferentes funcionalidades em um único fluxo, desde a escolha dos produtos até a retirada por QR Code. Mesmo utilizando armazenamento local e pagamentos simulados, o projeto demonstra como a proposta poderia funcionar em uma versão completa com backend e banco de dados.

# 🍔 SnackFast

<p align="center">
  <img src="icon-512.png" alt="Logo do SnackFast" width="160">
</p>

<p align="center">
  <strong>Pedidos antecipados para cantinas escolares, sem fila.</strong><br>
  O aluno escolhe os produtos, define o horário de retirada e utiliza um QR Code para retirar o pedido.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white" alt="PWA">
  <img src="https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Pages">
</p>

## 📌 Sobre o projeto

O **SnackFast** é um protótipo de aplicação web desenvolvido para facilitar o processo de pedidos em cantinas escolares.

A proposta é permitir que o aluno escolha seus produtos, faça o pedido antecipadamente e selecione um horário para retirada. Quando o pedido estiver pronto, o aluno apresenta um QR Code na cantina, tornando o processo de retirada mais organizado e reduzindo o tempo gasto em filas.

O projeto foi desenvolvido como uma aplicação web estática, sem backend ou banco de dados externo. As informações utilizadas durante o funcionamento ficam armazenadas no navegador.

## 🎯 Objetivo

O principal objetivo do SnackFast é melhorar a experiência dos alunos e a organização da cantina por meio da antecipação dos pedidos.

A aplicação busca:

- reduzir filas e tempo de espera;
- permitir pedidos antecipados;
- organizar os pedidos por horário de retirada;
- facilitar o controle de estoque;
- permitir o acompanhamento dos pedidos;
- oferecer ferramentas para responsáveis acompanharem os gastos;
- centralizar o processo de pedido e retirada em uma única aplicação.

## ⚙️ Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| **HTML5** | Estrutura das páginas e componentes da aplicação |
| **CSS3** | Interface, responsividade, temas e elementos visuais |
| **JavaScript** | Lógica da aplicação e interação com o usuário |
| **LocalStorage** | Armazenamento dos principais dados do sistema |
| **SessionStorage** | Controle de sessão e informações temporárias |
| **PWA** | Recursos de instalação e funcionamento offline |
| **Service Worker** | Cache e suporte ao funcionamento sem internet |
| **QR Code** | Identificação e validação dos pedidos |
| **GitHub Pages** | Hospedagem da aplicação |

## 👥 Perfis de usuário

O SnackFast possui três perfis principais.

### 👨‍🎓 Aluno

O aluno pode:

- acessar sua conta;
- consultar e pesquisar o cardápio;
- favoritar produtos;
- adicionar itens à sacola;
- escolher o horário de retirada;
- realizar pedidos;
- escolher a forma de pagamento;
- acompanhar o status do pedido;
- visualizar o QR Code para retirada;
- cancelar pedidos de acordo com as regras do sistema;
- avaliar pedidos;
- consultar sua carteira e movimentações.

### 👨‍👩‍👧 Responsável

O responsável possui recursos voltados ao acompanhamento dos alunos, como:

- cadastro de contas de filhos;
- acompanhamento de saldo;
- realização de recargas;
- atendimento de solicitações de recarga;
- definição de limite diário de gastos;
- bloqueio de produtos;
- bloqueio de ingredientes;
- consulta de gastos;
- histórico de consumo.

### 🏪 Funcionário da cantina

A área da cantina permite:

- acompanhar os pedidos;
- visualizar a fila de retirada;
- alterar o status dos pedidos;
- pausar ou reabrir novos pedidos;
- cancelar pedidos;
- cadastrar e gerenciar produtos;
- controlar o estoque;
- configurar horários de funcionamento;
- alterar o código de acesso dos funcionários;
- exportar os pedidos;
- validar os QR Codes durante a retirada.

## 🛒 Funcionamento do pedido

O fluxo principal do pedido funciona da seguinte forma:

```text
Aluno
  ↓
Consulta o cardápio
  ↓
Escolhe os produtos
  ↓
Adiciona à sacola
  ↓
Escolhe o horário de retirada
  ↓
Confirma o pedido
  ↓
Pedido agendado
  ↓
Cantina prepara o pedido
  ↓
Pedido pronto
  ↓
Aluno apresenta o QR Code
  ↓
Pedido validado e entregue
```

Esse fluxo permite que a cantina tenha uma visão mais organizada dos pedidos e que o aluno saiba quando deve realizar a retirada.

## 📱 Modo demonstração

O projeto possui um modo de demonstração desenvolvido para facilitar a apresentação e os testes da aplicação.

Ele pode ser acessado adicionando `#demo` ao final do endereço da aplicação:

```text
https://SEU-USUARIO.github.io/snackfast/#demo
```

O modo demonstração disponibiliza contas de teste e alguns dados pré-configurados.

**Senha das contas de demonstração:** `123`

Contas disponíveis:

- `joao` — aluno menor de idade
- `carla@demo.com` — aluno maior de idade
- `pai@demo.com` — responsável
- `cantina@demo.com` — funcionário da cantina

Também é disponibilizado um relógio simulado e dados de exemplo para facilitar a demonstração.

## 📲 PWA

O SnackFast possui recursos de **Progressive Web App (PWA)**.

O arquivo `manifest.webmanifest` contém as informações utilizadas para instalação e identificação da aplicação, enquanto o `sw.js` é responsável pelo Service Worker e pelo armazenamento em cache dos arquivos necessários.

Com isso, a aplicação pode apresentar comportamento semelhante ao de um aplicativo instalado e continuar funcionando em situações sem conexão, dentro das limitações de uma aplicação estática.

## 💾 Armazenamento

Como o SnackFast não possui um servidor próprio, os dados são armazenados localmente no navegador.

O projeto utiliza:

- **`localStorage`** para os principais dados da aplicação, como usuários, produtos, pedidos, estoque e movimentações;
- **`sessionStorage`** para informações relacionadas à sessão e ao funcionamento temporário da aplicação.

Também existe um sistema de **exportação e importação de backup em JSON**, permitindo salvar os dados utilizados no navegador e restaurá-los posteriormente.

## 📷 QR Code

O QR Code é utilizado como identificação do pedido no momento da retirada.

Depois que o pedido é confirmado, o sistema gera um código que pode ser apresentado pelo aluno na cantina. O funcionário pode realizar a leitura e validar o pedido antes da entrega.

A aplicação utiliza o recurso `BarcodeDetector` quando disponível. Em navegadores que não possuem esse recurso, pode utilizar a biblioteca `jsQR` como alternativa.

Também existem outras formas de informar o código caso a leitura pela câmera não esteja disponível.

## 💳 Pagamentos

O sistema possui opções de pagamento por saldo, Pix e cartão.

No estado atual do projeto, **Pix e cartão são simulados**. Não existe integração com bancos, instituições financeiras ou gateways de pagamento.

O objetivo é representar o fluxo de pagamento dentro do protótipo.

## 📦 Controle de estoque

A área da cantina possui um sistema de gerenciamento de produtos e estoque.

É possível cadastrar produtos, definir preços, categorias, ingredientes, alérgenos e quantidade disponível.

Quando um pedido é concluído e retirado, a quantidade correspondente dos produtos é atualizada no estoque.

## ⚠️ Limitações

Por se tratar de um protótipo desenvolvido sem backend, algumas limitações existem:

- os dados ficam armazenados somente no navegador;
- os dados não são sincronizados automaticamente entre dispositivos;
- os pagamentos não são reais;
- não existe banco de dados externo;
- não existe autenticação realizada por um servidor;
- os dados podem ser modificados diretamente pelo navegador;
- o sistema não está preparado para utilização em produção.

Essas limitações fazem parte da proposta atual do projeto.

## 📁 Estrutura do projeto

```text
snackfast/
├── index.html
├── manifest.webmanifest
├── sw.js
├── icon-192.png
├── icon-512.png
├── README.md
└── DOCUMENTACAO.md
```

A maior parte da aplicação está concentrada no `index.html`. Os demais arquivos complementam a aplicação, principalmente os recursos relacionados ao PWA, ícones e documentação.

## 🖥️ Execução

O SnackFast é uma aplicação web estática e pode ser executado diretamente em um navegador.

Para o funcionamento completo dos recursos relacionados ao PWA e ao Service Worker, é recomendado utilizar um servidor local durante o desenvolvimento.

A aplicação também está publicada utilizando **GitHub Pages**.

## 📚 Documentação

A documentação do projeto apresenta de forma mais detalhada o desenvolvimento e o funcionamento da aplicação, incluindo:

- introdução;
- objetivos;
- tecnologias utilizadas;
- perfis de usuário;
- principais funcionalidades;
- fluxo dos pedidos;
- armazenamento dos dados;
- QR Code;
- testes;
- limitações;
- possíveis melhorias.

O arquivo está disponível no próprio repositório em:

**`DOCUMENTACAO.md`**

## 🔮 Possíveis melhorias

Entre as principais possibilidades para uma futura versão do SnackFast estão:

- desenvolvimento de um backend;
- utilização de banco de dados;
- autenticação real de usuários;
- integração com pagamentos reais;
- sincronização dos dados entre dispositivos;
- sistema de notificações;
- painel administrativo mais completo;
- controle avançado de permissões;
- criação de uma API própria.

## 👨‍💻 Projeto acadêmico

**SnackFast — Sistema de pedidos antecipados para cantinas escolares**

Projeto desenvolvido com foco em desenvolvimento web e prototipação de uma solução para reduzir filas e organizar o processo de pedidos e retiradas em cantinas escolares.

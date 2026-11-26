# 🍔 SnackFast

<p align="center">
  <img src="icon-512.png" alt="Logo do SnackFast" width="150">
</p>

<p align="center">
  <strong>Pedidos antecipados para cantinas escolares, sem fila.</strong><br>
  O aluno escolhe o horário, faz o pedido e apresenta um QR Code na retirada.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white" alt="PWA">
  <img src="https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Pages">
</p>

## 📌 Sobre o projeto

O **SnackFast** é um protótipo de aplicação web voltado para cantinas escolares. A proposta é permitir que o aluno faça seu pedido antecipadamente, escolha o horário de retirada e apresente um QR Code na cantina, reduzindo o tempo gasto em filas.

O projeto foi desenvolvido como uma **página web estática**, utilizando HTML, CSS e JavaScript, sem um servidor ou banco de dados externo. Os dados utilizados durante a demonstração ficam armazenados no próprio navegador.

## 🎯 Objetivos

- Reduzir filas e tempo de espera na cantina.
- Permitir pedidos antecipados.
- Organizar os pedidos por horário de retirada.
- Facilitar o controle de estoque pela cantina.
- Permitir acompanhamento dos pedidos.
- Criar uma experiência simples para alunos e responsáveis.
- Demonstrar, em um protótipo funcional, como seria o fluxo principal do SnackFast.

## ⚙️ Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| **HTML5** | Estrutura da aplicação e componentes da interface |
| **CSS3** | Layout, responsividade, temas e acessibilidade visual |
| **JavaScript** | Regras de negócio, interação e gerenciamento dos dados |
| **Web Storage** | `localStorage` e `sessionStorage` para armazenamento local |
| **PWA** | Instalação como aplicativo e funcionamento offline |
| **Service Worker** | Cache dos arquivos e suporte ao uso sem internet |
| **QR Code** | Identificação e validação dos pedidos na retirada |
| **GitHub Pages** | Publicação da aplicação na web |

## 👥 Perfis do sistema

O protótipo possui três tipos principais de usuários:

### 👨‍🎓 Aluno

O aluno pode:

- criar/acessar sua conta;
- consultar o cardápio;
- pesquisar produtos;
- favoritar itens;
- adicionar produtos à sacola;
- escolher horário de retirada;
- realizar pedidos;
- escolher entre saldo, Pix ou cartão;
- acompanhar o status do pedido;
- visualizar o QR Code para retirada;
- cancelar pedidos dentro das regras do sistema;
- avaliar pedidos;
- consultar sua carteira e movimentações.

### 👨‍👩‍👧 Responsável

O responsável pode:

- cadastrar contas para seus filhos;
- acompanhar o saldo;
- realizar recargas;
- atender solicitações de recarga;
- definir limite diário de gastos;
- bloquear produtos;
- bloquear ingredientes;
- consultar gastos dos últimos 7 dias;
- visualizar o histórico de consumo.

### 🏪 Funcionário da cantina

O funcionário pode:

- acompanhar o painel de pedidos;
- visualizar a fila de retirada;
- alterar o status dos pedidos;
- pausar ou reabrir novos pedidos;
- cancelar pedidos;
- gerenciar produtos;
- controlar estoque;
- configurar horário de funcionamento;
- alterar o código de acesso para funcionários;
- exportar os pedidos do dia em CSV;
- validar o QR Code no momento da retirada.

## 📱 Recursos adicionais

### Modo demonstração

Para facilitar a apresentação do projeto, existe um modo de demonstração.

Adicione `#demo` ao final do endereço da aplicação:

```text
https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/#demo
```

Nesse modo são disponibilizadas contas de teste e recursos específicos para demonstração.

**Senha das contas de demonstração:** `123`

Contas disponíveis:

- `joao` — aluno menor de idade
- `carla@demo.com` — aluno maior de idade
- `pai@demo.com` — responsável
- `cantina@demo.com` — funcionário da cantina

O modo demonstração também disponibiliza um relógio simulado e dados de exemplo para facilitar os testes.

> Sem `#demo`, esses recursos não são exibidos.

## 📲 PWA e funcionamento offline

O projeto possui características de **Progressive Web App (PWA)**.

O arquivo `manifest.webmanifest` define informações como nome, ícones, orientação e aparência da aplicação.

O `sw.js` funciona como **Service Worker**, mantendo arquivos essenciais em cache e permitindo que o aplicativo continue abrindo mesmo sem conexão em situações compatíveis.

O leitor de QR Code utiliza o recurso nativo `BarcodeDetector` quando disponível. Em navegadores que não possuem esse recurso, o projeto pode carregar a biblioteca `jsQR` pela CDN do Cloudflare na primeira utilização.

## 💾 Armazenamento dos dados

Como o projeto não possui backend, os dados são armazenados no navegador do usuário.

- `localStorage`: dados principais da aplicação, como usuários, produtos, pedidos, estoque e movimentações.
- `sessionStorage`: sessão da aba e informações relacionadas ao modo demonstração.

Por isso, os dados de um dispositivo não aparecem automaticamente em outro dispositivo.

A aplicação também possui uma opção para **exportar e importar um backup em JSON**, disponível na área de dados do sistema.

## 🧪 Pagamentos

O Pix e o cartão presentes no protótipo são **simulações**.

Não existe integração com uma instituição financeira, gateway de pagamento ou sistema bancário real.

## ⚠️ Limitações do protótipo

Por ser uma aplicação estática e sem backend:

- os dados ficam somente no navegador utilizado;
- pedidos não são compartilhados entre dispositivos;
- os dados podem ser alterados pelo próprio navegador;
- Pix e cartão são simulados;
- não existe autenticação real em servidor;
- não existe banco de dados externo;
- o sistema não deve ser utilizado como aplicação de produção.

O objetivo principal é demonstrar o funcionamento e o fluxo da solução.

## 📁 Estrutura do projeto

```text
snackfast/
├── index.html
├── manifest.webmanifest
├── sw.js
├── icon-192.png
├── icon-512.png
└── README.md
```

O projeto foi mantido propositalmente simples: a maior parte da aplicação está concentrada no `index.html`, enquanto o `manifest.webmanifest`, o `sw.js` e os ícones complementam os recursos de PWA.

## 🚀 Como executar localmente

Como o projeto é estático, é possível abrir o `index.html` diretamente no navegador para testar grande parte das funcionalidades.

Para testar corretamente recursos relacionados a **Service Worker/PWA**, recomenda-se executar o projeto através de um servidor local.

Uma opção simples é utilizar o **Live Server** no Visual Studio Code.

## 🌐 Como publicar no GitHub Pages

1. Crie um novo repositório no GitHub.
2. Escolha um nome para o repositório, por exemplo:
   `snackfast`
3. Envie os arquivos do projeto para a raiz do repositório.
4. Faça o commit.
5. No GitHub, acesse:

```text
Settings → Pages
```

6. Em **Build and deployment**, selecione:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/ (root)`
7. Salve as configurações.
8. O GitHub Pages irá gerar o endereço do projeto.

O endereço normalmente seguirá este padrão:

```text
https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/
```

## 📚 Documentação do projeto

Para a documentação acadêmica, recomenda-se registrar:

1. **Introdução** — apresentação do problema e da proposta do SnackFast.
2. **Objetivo** — o que o sistema pretende solucionar.
3. **Tecnologias utilizadas** — HTML, CSS, JavaScript, PWA e demais recursos.
4. **Desenvolvimento** — explicação das telas e principais funcionalidades.
5. **Perfis de usuário** — aluno, responsável e funcionário.
6. **Funcionamento** — fluxo de pedido, pagamento simulado, QR Code e retirada.
7. **Armazenamento** — explicação do uso de `localStorage` e `sessionStorage`.
8. **Testes** — exemplos de testes realizados durante o desenvolvimento.
9. **Limitações** — o que o protótipo ainda não possui.
10. **Conclusão** — resultados obtidos e possíveis melhorias futuras.

A documentação não precisa explicar cada linha do código. O ideal é explicar **o que foi desenvolvido, por que foi desenvolvido e como o sistema funciona**, utilizando capturas de tela para mostrar as principais partes da aplicação.

## 🔮 Possíveis melhorias futuras

Entre as evoluções possíveis estão:

- criação de um backend;
- utilização de banco de dados;
- autenticação real de usuários;
- integração com pagamentos reais;
- sincronização dos dados entre dispositivos;
- painel administrativo mais completo;
- notificações para alunos e responsáveis;
- maior controle de permissões;
- hospedagem de uma API própria para o sistema.

## 👨‍💻 Projeto acadêmico

**SnackFast — Sistema de pedidos antecipados para cantinas escolares**

Projeto desenvolvido com foco em desenvolvimento web e prototipação de uma solução para reduzir filas e organizar o processo de pedidos e retiradas em cantinas escolares.

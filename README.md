# 🍽 Restaurante Micro Frontends

Projeto desenvolvido como atividade prática do curso **Desenvolvedor Full Stack Java** da **EBAC**, com o objetivo de aplicar os conceitos de **Micro Frontends** utilizando **Webpack Module Federation**.

---

# 📌 Objetivo

O projeto simula um sistema de pedidos para restaurante dividido em múltiplos micro frontends independentes.

A aplicação foi construída utilizando **Webpack Module Federation**, permitindo que diferentes aplicações React sejam carregadas dinamicamente por uma aplicação Container.

---

# 🚀 Tecnologias utilizadas

- React
- JavaScript
- Webpack 5
- Module Federation
- Babel

---

# 🏗 Arquitetura

O sistema é composto por três aplicações independentes.

```text
restaurante-microfrontends/

├── container/
├── micro-cardapio/
└── micro-pedido/
```

## Container

Responsável por carregar dinamicamente os micros utilizando Module Federation.

---

## Micro Cardápio

Exibe os pratos disponíveis para pedido.

Cada prato possui:

- Nome
- Descrição
- Botão "Adicionar ao pedido"

---

## Micro Pedido

Exibe todos os itens adicionados ao pedido e atualiza automaticamente conforme novos pratos são selecionados.

---

# 🔄 Comunicação entre os Micros

A comunicação foi implementada utilizando eventos globais do navegador.

O Micro Cardápio envia um evento sempre que um prato é adicionado:

```javascript
window.dispatchEvent(
  new CustomEvent("pedido:add", {
    detail: prato,
  })
);
```

O Micro Pedido escuta esse evento:

```javascript
window.addEventListener(
  "pedido:add",
  adicionar
);
```

Dessa forma os micros permanecem independentes, compartilhando informações sem acoplamento direto.

---

# ▶ Como executar

Cada aplicação deve ser executada em um terminal diferente.

### Container

```bash
cd container
npm install
npm start
```

Executa em:

```
http://localhost:3000
```

---

### Micro Cardápio

```bash
cd micro-cardapio
npm install
npm start
```

Executa em:

```
http://localhost:3001
```

---

### Micro Pedido

```bash
cd micro-pedido
npm install
npm start
```

Executa em:

```
http://localhost:3002
```

---

# 📸 Demonstração

## Container

![Container](./docs/container.png)

---

## Micro Cardápio

![Micro Cardápio](./docs/micro-cardapio.png)

---

## Micro Pedido

![Micro Pedido](./docs/micro-pedido.png)

---

# ✅ Funcionalidades

- Container utilizando Module Federation.
- Micro Cardápio independente.
- Micro Pedido independente.
- Comunicação entre micros utilizando eventos globais.
- Componentes reutilizáveis.
- Estrutura organizada por responsabilidade.

---

# 🔗 Repositório

O código-fonte completo deste projeto está disponível no GitHub:

**Repositório:**  
https://github.com/ebac-projects-java/restaurante-microfrontends

---

# 👨‍💻 Autor

Desenvolvido por **Gustavo Lima**.

- GitHub: https://github.com/Limabtw
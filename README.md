# Projeto Livraria - Setup Completo

## Objetivo
Este projeto é um exemplo de aplicação web com **Node.js + Express + EJS**, seguindo o padrão **MVC (Model-View-Controller)** para gerenciar um catálogo de livros.

---

## Pré-requisitos
- Node.js instalado na sua máquina
- Git configurado
- Um editor de código (VS Code recomendado)

---

## Passo 1: Inicializar o Projeto

Crie um repositório Node.js com o seguinte comando:

```bash
npm init -y
```

Este comando cria um arquivo `package.json` com as configurações padrão do projeto.

---

## Passo 2: Instalar Dependências Principais

Instale o **Express** (framework web) e **EJS** (template engine):

```bash
npm i express ejs
```

- **Express**: Framework para criar servidores web
- **EJS**: Engine para renderizar templates HTML dinâmicos

---

## Passo 3: Configurar Auto-Reload em Desenvolvimento

### 3.1 Instalar Nodemon
O **nodemon** monitora mudanças nos arquivos e reinicia o servidor automaticamente:

```bash
npm i -D nodemon
```

### 3.2 Configurar Scripts no `package.json`

Adicione os seguintes scripts na seção `"scripts"`:

```json
"scripts": {
  "test": "echo \"Error: no test specified\" && exit 1",
  "start:dev": "nodemon ./src/index.js",
  "start": "node ./src/index.js"
}
```

**Como usar:**
- `npm run start:dev` → Inicia em modo desenvolvimento (com auto-reload)
- `npm start` → Inicia em modo produção

---

## 🔧 Passo 4: Habilitar Módulos ES6

Mude o tipo de módulo de CommonJS para ES6 Modules no `package.json`:

**De:**
```json
"type": "commonjs"
```

**Para:**
```json
"type": "module"
```

Isso permite usar `import/export` em vez de `require()`.

---

## Passo 5: Estrutura de Pastas

Organize seu projeto com a seguinte estrutura:

```
livraria/
├─ node_modules/              # dependências instaladas (gitignore)
├─ package.json
├─ package-lock.json
├─ .gitignore
├─ README.md
├─ src/
│  ├─ index.js                # 🔴 ponto de entrada da aplicação
│  ├─ config/
│  │  └─ db.js                # configuração de banco de dados
│  ├─ routes/
│  │  └─ index.js             # centralizador de rotas
│  ├─ controllers/            # 📌 lógica de controle (MVC)
│  │  └─ livroController.js
│  ├─ models/                 # 📌 modelos / entidades
│  │  └─ livroModel.js
│  ├─ views/                  # 📌 templates EJS
│  │  ├─ layouts/
│  │  └─ livros/
│  │     ├─ index.ejs
│  │     └─ form.ejs
│  ├─ middlewares/            # middlewares personalizados
│  ├─ services/               # regras de negócio / serviços
│  ├─ utils/                  # utilitários e helpers
│  └─ public/                 # arquivos estáticos (CSS, JS, imagens)
│     ├─ css/
│     ├─ js/
│     └─ images/
├─ database/                  # scripts ou dados de exemplo
└─ tests/                     # testes automatizados
```

---
## Finalizando com o .gitignore
Para subir com qualidade no github, é necessário executar esse comando:
> npx gitignore node

## Explicação do Padrão MVC

| Componente | Responsabilidade |
|-----------|-----------------|
| **Models** | Define a estrutura dos dados e acesso ao banco de dados (queries, ORM) |
| **Views** | Templates EJS para renderização da interface (HTML dinâmico) |
| **Controllers** | Recebe requisições (req), valida dados, chama services/models e envia respostas (res) |
| **Routes** | Monta as rotas HTTP e delega para os controllers apropriados |
| **Services** | Centraliza a lógica de negócio reutilizável |

---

## Descrição dos Arquivos Principais

- **`src/index.js`**: Cria a aplicação Express, configura a view engine (EJS), middlewares e importa as rotas
- **`src/routes/index.js`**: Define todas as rotas da aplicação e delega para os controllers
- **`src/controllers/livroController.js`**: Lida com requisições HTTP para livros (criar, listar, editar, deletar)
- **`src/models/livroModel.js`**: Define como os dados de livros são armazenados e recuperados
- **`src/views/livros/*.ejs`**: Templates para exibir lista de livros e formulário
- **`src/public/`**: Pasta para arquivos estáticos (CSS, JavaScript, imagens)

---

## Próximos Passos

1. Clone ou crie este repositório no seu GitHub
2. Execute `npm install` para instalar as dependências
3. Crie a estrutura de pastas conforme descrito acima
4. Comece a codificar seu primeiro controller!

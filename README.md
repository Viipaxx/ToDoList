# 📋 To Do List com Firebase

Aplicação web desenvolvida em **React** com autenticação usando
**Firebase Authentication**, controle de sessão global e **rotas
protegidas**.\
O projeto permite cadastro, login (inclusive social) e acesso restrito a
uma área administrativa.

------------------------------------------------------------------------

## 🚀 Funcionalidades

-   Cadastro de usuário com **e-mail e senha**
-   Login com **e-mail e senha**
-   Login social com **Google**
-   Login social com **Apple**
-   Controle de sessão com Firebase Auth
-   **Rotas privadas protegidas**
-   Redirecionamento automático após autenticação
-   Página 404 (NotFound)

------------------------------------------------------------------------

## 🧱 Estrutura do Projeto

    src/
     ├── assets/
     │   ├── apple.svg
     │   ├── google.svg
     │   └── NotFound.gif
     │
     ├── pages/
     │   ├── Home/
     │   │   ├── index.js
     │   │   └── styles.css
     │   │
     │   ├── Register/
     │   │   └── index.js
     │   │
     │   ├── Admin/
     │   │   ├── index.js
     │   │   └── styles.css
     │   │
     │   └── NotFound/
     │       ├── index.js
     │       └── styles.css
     │
     ├── routes/
     │   ├── index.js
     │   └── Private.js
     │
     ├── firebaseConnection.js
     ├── App.js
     ├── index.js
     └── index.css

------------------------------------------------------------------------

## 🛠️ Tecnologias Utilizadas

-   **React**
-   **React Router DOM**
-   **Firebase**
    -   Authentication
    -   Firestore
-   **JavaScript**
-   **CSS**

------------------------------------------------------------------------

## 🔐 Autenticação e Rotas Privadas

A autenticação é gerenciada pelo **Firebase Authentication**,
utilizando:

-   Email e senha
-   Google Sign-In (popup)

O controle de acesso é feito por uma **rota privada (`Private.js`)**,
que: - Observa o estado de autenticação com `onAuthStateChanged` -
Aguarda o carregamento do Firebase antes de decidir - Bloqueia usuários
não autenticados - Redireciona automaticamente para a rota de login

A rota `/admin` só pode ser acessada por usuários autenticados.

------------------------------------------------------------------------

## ▶️ Como Rodar o Projeto

### 1. Clonar o repositório

``` bash
git clone <https://github.com/Viipaxx/ToDoList.git>
```

### 2. Instalar as dependências

``` bash
npm install
```

### 3. Configurar o Firebase

No arquivo `firebaseConnection.js`, insira as credenciais do seu projeto
Firebase:

``` js
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

No Firebase Console, certifique-se de: - Ativar **Authentication** -
Habilitar **Email/Password** - Habilitar **Google Provider** - Habilitar **Apple Provider** - Adicionar
`localhost` nos domínios autorizados

------------------------------------------------------------------------

### 4. Rodar o projeto

``` bash
npm start
```

A aplicação estará disponível em:

    http://localhost:3000

------------------------------------------------------------------------

## 📌 Observações Importantes

-   O login com Google utiliza **popup**, ideal para desktop
-   Para mobile ou Safari, pode ser substituído por `signInWithRedirect`
-   O bloqueio de rotas evita acesso direto via URL
-   O estado de autenticação persiste após reload da página

------------------------------------------------------------------------

## 📄 Licença

Projeto desenvolvido para fins de estudo.

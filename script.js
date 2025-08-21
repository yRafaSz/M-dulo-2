const usuarios = [ // Únicos dados corretos que irão funcionar no código
    // Criando um "banco de dados" local, ou seja, os únicos dados que derão "certo" serão esses. Ou seja, a resposta da pergunta do site é essas
    { login: 'Rafa1', senha: 'rafa123' },
    { login: 'prof', senha: 'prof123' },
    { login: 'admin', senha: 'admin123' }
]; // Ao usarmos os [], significa que estamos em uma lista
// Conectando com o html usando o: getElementById
// Procura no html o nome do dado inserido dentro do ('')
const loginForm = document.getElementById('login-form');

 // getElementById faz com que o comando procure no html a palavra dentro do ()

const userInput = document.getElementById('username');  // Criando uma variável e usando o Input para o operador conseguir digitar a informação que pede, tanto a senha quanto o usuário
const passwordInput = document.getElementById('password');

loginForm.addEventListener('submit', function(event) { // Espera o operador clicar no botão

    event.preventDefault(); // Não deixa a página atualizar para o js verificar as informações

    const loginDigitado = userInput.value;
    const senhaDigitada = passwordInput.value; 
    // Dá acesso para ler os dados inseridos

    let loginSucesso = false; // Caso o login não der certo ele irá ler outros usuários e etc:

    for (let i = 0; i < usuarios.length; i++) {
// Começa um loop
// Só termina quando ( i ) for maior ou igual ao tanto de nomes que colocamos, no caso 3

        if (loginDigitado === usuarios[i].login && senhaDigitada === usuarios[i].senha) {
            // Começa pegando o que o usuário digitou, depois verifica se é igual aos nomes da lista com os dados, depois pega o primeiro usuário;
            // ( i = 0, começando sempre do 0) e verifica se as informações batem com o que foi digitado, e depois o mesmo processo com a senha.
            loginSucesso = true;
            break;
        }
    }
// Caso dê certo:

    if (loginSucesso) {
        alert('Login realizado com sucesso!'); // Avisa na tela que o login foi realizado

// Caso dê errado:

    } else {
        alert('Usuário ou senha incorretos. Tente novamente.'); // Avisa que não foi encontrado os dados inseridos no site
    }
});
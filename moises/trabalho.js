// cria uma pagina web com um sistema de login e senha para tres usuarios ja definidos no codigo javaScript como nao estamos usando banco de dados os logins e senhas devem ser inderidos diretamente no javaScript o codigo deve ser utilizar um laço de repetiçao para percorrer os dados e verificar se o login e senha digitados pelo usuario sao corretos ou nao

// 1 cria uma pagina: Estrutura concluida.

// 2 criar os inputs de logins e senha concluido

// 3 forma de salvar logins e senhas utilizando Array de objetos em javaScript 

// 4 passo de repetiçao como interar aobre uma lista de array de objetos 

// 5 verificar login e senha 

// let nome = "Adriano"

// nome = "Moises"

const acessos = [
    { nome: 'moises', senha: 123 },
    { nome: 'adriano', senha: 321 },
    { nome: 'barbara', senha: 234 }
] 


function verificar() {
    
    const login = document.getElementById('inputlogin').value;
    const senha = document.getElementById('inputsenha').value;

    for(let iteracao = 0; acessos.length; iteracao++ ){
        if (acessos[iteracao].nome == login && acessos[iteracao].senha == senha){
            alert("Funfou")
        }
    }
    
}
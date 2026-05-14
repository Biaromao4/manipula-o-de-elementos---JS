//Seleção elementos (Capturando elementos do HTML para o JS)
const sessaoLogin = document.querySelector("#sessao-login"); // Seção de login inteira
const painelControle = document.querySelector("#painel-controle");//dashboard
const formulario = document.querySelector("#formulario-login"); // Form de login
const imagemProduto = document.querySelector("#foto-produto"); // A tag <img> do produto
const campoStatus = document.querySelector("#status-sistema"); // Div para mensagens de feedback

// Banco de dados local (Simulado imagens para o Slideshow)
const listaImagens = [
    'https://picsum.photos/id/1/500/350', //imagem 0
    'https://picsum.photos/id/2/500/350', //imagem 1
    'https://picsum.photos/id/3/500/350', //imagem 2
];

let pontairoImagem = 0; //Variável que controla que imagem está ativa no momento 

//Validação de formulário e login
//Adicionamos um escutador de 'submit' no formulário
formulario.addEventListener('submit', function(evento){
    evento.preventDefault(); //Impede que a página recarregue ao clicar no botão!
})
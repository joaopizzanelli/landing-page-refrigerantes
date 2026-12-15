//Criação de uma timeline do GSAP com animações sincronizadas com o scroll

var tl = gsap.timeline({
    scrollTrigger: {
        trigger: '.two',
        start: '0% 95%',
        end: '70% 50%',
        scrub: true,
        markers: true, //DEPURAÇÃO
    }
});

tl.to(
    '#fanta',
    {
        top: '120%',  //MOVE O ELEMENTO COM ID FANTA PARA 120% DO TOPO
        left: '0%', //MOVE O ELEMENTO COM ID FANTA PARA 0% DA ESQUERDA
    },
    'orange'
); //Nomeando este trecho de animação como 'orange' para sincronização;

tl.to(
    '#laranja-cortada',
    {
        top: '160%', //MOVE O ELEMENTO COM ID ORANGE-CUT PARA 160% DO TOPO
        left: '23%', //MOVE O ELEMENTO COM ID ORANGE-CUT PARA 23% DA ESQUERDA
    },
    'orange'
); //Sincronizado com a animação nomeada 'orange'

tl.to(
    '#laranja',
    {
        width: '15%', //REDUZ A LARGURA DO ELEMENTO COM ID LARANJA PARA 15%
        top: '160%', //MOVE O ELEMENTO PARA 160% DO TOPO
        right: '10%', //MOVE O ELEMENTO PARA 10% DA direita
    },
    'orange'
); //Sincronizado com a animação nomeada 'orange'

tl.to(
    '#folha',
    {
        top: '110%', //MOVE O ELEMENTO COM ID FOLHA PARA 110% DO TOPO
        rotate: '530deg', //ROTACIONA O ELEMENTO EM 130 GRAUS
        left: '70%', //MOVE O ELEMENTO PARA 70% DA ESQUERDA
    },
    'orange'
); //Sincronizado com a animação nomeada 'orange'

tl.to(
    '#folha2',
    {
        top: '110%', //MOVE O ELEMENTO COM ID FOLHA2 PARA 110% DO TOPO
        rotate: '530deg', //ROTACIONA O ELEMENTO EM 130 GRAUS
        left: '0%', //MOVE O ELEMENTO PARA 0% DA ESQUERDA
    },
    'orange'
); //Sincronizado com a animação nomeada 'orange'

//CRIANDO OUTRA TIMELINE

var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: '.three',
        start: '0% 95%',
        end: '20% 50%', // FIM DA ANIMAÇÃO (TOPO DA TELA ATINGE 50% DA ALTURA QUANDO ESTIVER 20% DA SEÇÃO .three
        scrub: true,
        markers: true, //DEPURAÇÃO
    }
});

// Definindo a animação dos elementos com a timeline 'tl2'
tl2.from(
    '.lemon1',
    {
        rotate: '-90deg', // Inicia o elemento com classe 'lemon' rotacionado em -90 graus
        left:'-100%', // Inicia o elemento fora da tela à esquerda (-100% da esquerda)
        top: '110%', // Inicia o elemento ligeiramente abaixo da tela (110% do topo)
    },
    'ca'
); // Nomeando este trecho de animação como 'ca' para sincronização

tl2.from(
    '#cocacola',
    {
        rotate: '-90deg', // Inicia o elemento com ID 'cocacola' rotacionado em 90 graus
        left: '-100%', // Inicia o elemento fora da tela à direita (-100% da esquerda)
        top: '110%', // Inicia o elemento ligeiramente abaixo da tela (110% do topo)
    },
    'ca'
); // Sincronizado com a animação nomeada 'ca'

tl2.from(
    '.lemon2',
    {
        rotate: '90deg', // Inicia o elemento com classe 'lemon' rotacionado em 90 graus
        left: '100%', // Inicia o elemento fora da tela à esquerda (100% da esquerda)
        top: '110%', // Inicia o elemento ligeiramente abaixo da tela (110% do topo)
    },
    'ca'
); // Sincronizado com a animação nomeada 'ca'

tl2.from(
    '#pepsi',
    {
        rotate: '90deg', // Inicia o elemento com classe 'lemon' rotacionado em 90 graus
        left: '100%', // Inicia o elemento fora da tela à esquerda (100% da esquerda)
        top: '110%', // Inicia o elemento ligeiramente abaixo da tela (110% do topo)
    },
    'ca'
); // Sincronizado com a animação nomeada 'ca'

tl2.to(
    '#laranja-cortada',
    {
        width: '18%', // Aumenta a largura do elemento com ID 'laranja-cortada' para 18%
        left: '42%', // Move o elemento para 42% da esquerda
        top: '204%', // Move o elemento para 204% do topo
    },
    'ca'
); // Sincronizado com a animação nomeada 'ca'

tl2.to(
    '#fanta',
    {
        width: '35%', // Aumenta a largura do elemento com ID 'fanta' para 35%
        left: '33%', // Move o elemento para 33% da esquerda
        top: '210%', // Move o elemento para 210% do topo
    },
    'ca'
); // Sincronizado com a animação nomeada 'ca'



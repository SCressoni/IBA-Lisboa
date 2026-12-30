// Conteúdo a editar. "imagem" é o nome do ficheiro em src/assets.

// Eventos: "quando" (AAAA-MM-DDTHH:MM, hora de Lisboa) serve para marcar os que já passaram.
export const EVENTOS=[
 {t:'Culto da Virada',quando:'2026-12-31T22:00',q:'Quinta-feira, 31 de dezembro, a partir das 22h',dia:['31','de dezembro','quinta-feira, a partir das 22h'],p:'Uma noite de gratidão pelo que Deus fez e de expectativa pelo que ainda vai fazer. Traga a família e entre em 2027 connosco.',cta:'Ver como chegar',href:'#morada',arte:1},
 {t:'Ceia do Senhor',q:'Próxima data a anunciar no Instagram',dia:['','Data a anunciar','siga o Instagram para saber primeiro'],p:'Partilhamos o pão e o cálice em memória de Jesus, como uma só família à volta da mesma mesa.',imagem:'ceia.jpg',alt:'Mãos a segurar o pão e o cálice, com o título Ceia do Senhor',cta:'Seguir no Instagram',href:'https://www.instagram.com/atitudelisboa/'},
 {t:'Batismo',quando:'2026-12-20T10:00',q:'20 de dezembro, 10h',dia:['20','de dezembro','domingo, às 10h'],p:'O batismo nas águas é a forma pública de dizer: agora caminho com Jesus. Se quer dar este passo, fale connosco.',imagem:'batismo.jpg',alt:'Cartaz do Batismo nas águas, 20 de dezembro às 10h',cta:'Quero ser batizado',form:'batismo'}];

// Grupos de Vida: EXEMPLOS. Substituir pelos grupos reais (usar a zona, não a morada da casa).
export const CORES={Azul:'#1746d1',Laranja:'#ff7500',Vermelha:'#c8140a',Branca:'#fff6e4'};
export const GVS=[['Cacém',38.768,-9.298,'Azul','segunda-feira'],['Rio de Mouro',38.777,-9.328,'Laranja','terça-feira'],['Queluz',38.757,-9.255,'Vermelha','quinta-feira'],['Amadora',38.757,-9.232,'Branca','sexta-feira'],['Benfica',38.748,-9.199,'Azul','quinta-feira'],['Arroios',38.731,-9.136,'Laranja','terça-feira'],['Oeiras',38.695,-9.312,'Vermelha','segunda-feira'],['Cascais',38.704,-9.418,'Branca','quinta-feira'],['Odivelas',38.793,-9.182,'Laranja','sexta-feira'],['Almada',38.676,-9.160,'Azul','terça-feira']].map(([n,la,lo,r,d])=>({n,la,lo,r,d}));

// Secção "O que procura hoje?": [pergunta, resposta, botão, destino, imagem, texto alternativo]
export const PROCURAS=[
 ['Um novo sentido para a vida','Não precisa de ter as respostas todas para entrar. Venha num domingo, às 10h, e ouça com calma.','Ver como chegar','#morada','cumprimento.jpg','Voluntária da receção a cumprimentar uma visitante'],
 ['Uma igreja em Lisboa','Estamos em São Marcos, no Cacém, com culto ao domingo às 10h e à quarta às 20h30. À porta há sempre alguém para o receber.','Ver a morada','#morada','rececao.jpg','Equipa de acolhimento com cartazes de boas-vindas'],
 ['Um grupo de oração','Nos Grupos de Vida oramos uns pelos outros, em casa, com pessoas que ficam a saber o seu nome.','Encontrar um GV','cp','louvor.jpg','Mulher a cantar com o braço erguido durante o culto'],
 ['Respostas sobre fé e espiritualidade','Traga as perguntas difíceis. O Culto da Resposta é à quarta-feira, às 20h30, e pode vir só para ouvir.','Ver como chegar','#morada','rececao.jpg','Equipa de acolhimento com cartazes de boas-vindas'],
 ['Ajuda para um momento difícil','Ninguém deve atravessar isto sem companhia. Deixe o seu contacto para conversar em particular com alguém da igreja.','Quero falar com alguém','falar','cumprimento.jpg','Voluntária da receção a cumprimentar uma visitante']];

// Formulários: [título, introdução, botão, mensagem final]
export const FORMULARIOS={
 gv:['Quero fazer parte de um GV','Diga-nos como falar consigo. O resto fazemos juntos.','Eu quero fazer parte de um GV','O próximo passo é uma conversa para encontrar o grupo mais próximo de si.'],
 batismo:['Quero ser batizado','Deixe o seu contacto para conversarmos sobre este passo.','Pedir contacto','O próximo passo é uma conversa sobre o batismo.'],
 falar:['Quero falar com alguém','Deixe o seu contacto. A conversa é particular.','Pedir contacto','O próximo passo é uma conversa consigo, ao seu ritmo.']};

export const PAISES='Portugal 351,Brasil 55,Albânia 355,Alemanha 49,Andorra 376,Arménia 374,Áustria 43,Azerbaijão 994,Bélgica 32,Bielorrússia 375,Bósnia e Herzegovina 387,Bulgária 359,Chéquia 420,Chipre 357,Croácia 385,Dinamarca 45,Eslováquia 421,Eslovénia 386,Espanha 34,Estónia 372,Finlândia 358,França 33,Geórgia 995,Grécia 30,Hungria 36,Irlanda 353,Islândia 354,Itália 39,Kosovo 383,Letónia 371,Listenstaine 423,Lituânia 370,Luxemburgo 352,Macedónia do Norte 389,Malta 356,Moldávia 373,Mónaco 377,Montenegro 382,Noruega 47,Países Baixos 31,Polónia 48,Reino Unido 44,Roménia 40,Rússia 7,San Marino 378,Sérvia 381,Suécia 46,Suíça 41,Turquia 90,Ucrânia 380,Vaticano 39'.split(',').map(s=>s.match(/(.+) (\d+)$/).slice(1));

// Redes: [nome, cor do texto, largura da fotografia, lado]
export const REDES=[['Azul','#fff','116%'],['Laranja','#260202','108%'],['Vermelha','#fff','112%','dir'],['Branca','#260202','116%','dir']];

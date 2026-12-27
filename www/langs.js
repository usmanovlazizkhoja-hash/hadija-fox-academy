/* Hadija & Fox Academy — арабский, французский, испанский и португальский отдельными разделами.
   Острова, темы, картинки и значения слов берутся из курса English (data.js, more.js), здесь только сами языки.
   Варианты: литературный арабский с огласовками, французский Франции, испанский Испании, португальский Бразилии.
   Слово урока: [картинка, слово, ru, uz, вид, произношение ru, uz, предложение, слово без артикля, en]. */
(function(){
"use strict";
/* en|ar|fr|es|pt; «урок:слово», если в этом уроке у английского слова другое значение */
var WORDS = `
cat|قِطَّة|le chat|el gato|o gato
dog|كَلْب|le chien|el perro|o cachorro
cow|بَقَرَة|la vache|la vaca|a vaca
horse|حِصَان|le cheval|el caballo|o cavalo
sheep|خَرُوف|le mouton|la oveja|a ovelha
rabbit|أَرْنَب|le lapin|el conejo|o coelho
lion|أَسَد|le lion|el león|o leão
elephant|فِيل|l’éléphant|el elefante|o elefante
monkey|قِرْد|le singe|el mono|o macaco
bear|دُبّ|l’ours|el oso|o urso
fox|ثَعْلَب|le renard|el zorro|a raposa
zebra|حِمَار وَحْشِيّ|le zèbre|la cebra|a zebra
fish|سَمَكَة|le poisson|el pez|o peixe
apple|تُفَّاحَة|la pomme|la manzana|a maçã
banana|مَوْزَة|la banane|el plátano|a banana
orange|بُرْتُقَالَة|l’orange|la naranja|a laranja
grapes|عِنَب|le raisin|las uvas|as uvas
tomato|طَمَاطِم|la tomate|el tomate|o tomate
egg|بَيْضَة|l’œuf|el huevo|o ovo
juice|عَصِير|le jus|el zumo|o suco
ice cream|مُثَلَّجَات|la glace|el helado|o sorvete
water|مَاء|l’eau|el agua|a água
bread|خُبْز|le pain|el pan|o pão
milk|حَلِيب|le lait|la leche|o leite
cake|كَعْكَة|le gâteau|la tarta|o bolo
tea|شَاي|le thé|el té|o chá
cheese|جُبْن|le fromage|el queso|o queijo
mother|أُمّ|la mère|la madre|a mãe
father|أَب|le père|el padre|o pai
sister|أُخْت|la sœur|la hermana|a irmã
brother|أَخ|le frère|el hermano|o irmão
baby|طِفْل|le bébé|el bebé|o bebê
red|أَحْمَر|rouge|rojo|vermelho
blue|أَزْرَق|bleu|azul|azul
green|أَخْضَر|vert|verde|verde
yellow|أَصْفَر|jaune|amarillo|amarelo
black|أَسْوَد|noir|negro|preto
one|وَاحِد|un|uno|um
two|اِثْنَان|deux|dos|dois
three|ثَلَاثَة|trois|tres|três
four|أَرْبَعَة|quatre|cuatro|quatro
five|خَمْسَة|cinq|cinco|cinco
six|سِتَّة|six|seis|seis
seven|سَبْعَة|sept|siete|sete
eight|ثَمَانِيَة|huit|ocho|oito
nine|تِسْعَة|neuf|nueve|nove
ten|عَشَرَة|dix|diez|dez
eye|عَيْن|l’œil|el ojo|o olho
ear|أُذُن|l’oreille|la oreja|a orelha
nose|أَنْف|le nez|la nariz|o nariz
mouth|فَم|la bouche|la boca|a boca
hand|يَد|la main|la mano|a mão
book|كِتَاب|le livre|el libro|o livro
pen|قَلَم|le stylo|el bolígrafo|a caneta
pencil|قَلَم رَصَاص|le crayon|el lápiz|o lápis
bag|حَقِيبَة|le sac|la mochila|a mochila
ruler|مِسْطَرَة|la règle|la regla|a régua
run|يَجْرِي|courir|correr|correr
swim|يَسْبَح|nager|nadar|nadar
sing|يُغَنِّي|chanter|cantar|cantar
dance|يَرْقُص|danser|bailar|dançar
read|يَقْرَأ|lire|leer|ler
write|يَكْتُب|écrire|escribir|escrever
eat|يَأْكُل|manger|comer|comer
drink|يَشْرَب|boire|beber|beber
sleep|يَنَام|dormir|dormir|dormir
jump|يَقْفِز|sauter|saltar|pular
hat|قُبَّعَة|le chapeau|el sombrero|o chapéu
cap|طَاقِيَّة|la casquette|la gorra|o boné
dress|فُسْتَان|la robe|el vestido|o vestido
coat|مِعْطَف|le manteau|el abrigo|o casaco
scarf|وِشَاح|l’écharpe|la bufanda|o cachecol
socks|جَوَارِب|les chaussettes|los calcetines|as meias
shoes|حِذَاء|les chaussures|los zapatos|os sapatos
jeans|جِينْز|le jean|los vaqueros|a calça jeans
gloves|قُفَّازَات|les gants|los guantes|as luvas
T-shirt|قَمِيص قَصِير|le tee-shirt|la camiseta|a camiseta
sun|شَمْس|le soleil|el sol|o sol
rain|مَطَر|la pluie|la lluvia|a chuva
snow|ثَلْج|la neige|la nieve|a neve
wind|رِيح|le vent|el viento|o vento
cloud|سَحَابَة|le nuage|la nube|a nuvem
rainbow|قَوْس قُزَح|l’arc-en-ciel|el arcoíris|o arco-íris
summer|صَيْف|l’été|el verano|o verão
winter|شِتَاء|l’hiver|el invierno|o inverno
spring|رَبِيع|le printemps|la primavera|a primavera
autumn|خَرِيف|l’automne|el otoño|o outono
car|سَيَّارَة|la voiture|el coche|o carro
bus|حَافِلَة|le bus|el autobús|o ônibus
train|قِطَار|le train|el tren|o trem
plane|طَائِرَة|l’avion|el avión|o avião
bike|دَرَّاجَة|le vélo|la bicicleta|a bicicleta
ship|سَفِينَة|le navire|el barco|o navio
taxi|سَيَّارَة أُجْرَة|le taxi|el taxi|o táxi
boat|قَارِب|le bateau|la barca|o barco
helicopter|مِرْوَحِيَّة|l’hélicoptère|el helicóptero|o helicóptero
rocket|صَارُوخ|la fusée|el cohete|o foguete
Hello!|مَرْحَبًا!|Salut !|¡Hola!|Olá!
Good morning!|صَبَاحُ الْخَيْر!|Bonjour !|¡Buenos días!|Bom dia!
Good night!|تُصْبِحُ عَلَى خَيْر!|Bonne nuit !|¡Buenas noches!|Boa noite!
Goodbye!|مَعَ السَّلَامَة!|Au revoir !|¡Adiós!|Tchau!
Thank you!|شُكْرًا!|Merci !|¡Gracias!|Obrigado!
How are you?|كَيْفَ حَالُك؟|Comment ça va ?|¿Cómo estás?|Como você está?
I'm fine.|أَنَا بِخَيْر.|Ça va bien.|Estoy bien.|Estou bem.
What is your name?|مَا اسْمُك؟|Comment tu t’appelles ?|¿Cómo te llamas?|Qual é o seu nome?
My name is Madina.|اِسْمِي مَدِينَة.|Je m’appelle Madina.|Me llamo Madina.|Meu nome é Madina.
How old are you?|كَمْ عُمْرُك؟|Quel âge as-tu ?|¿Cuántos años tienes?|Quantos anos você tem?
I am eight.|عُمْرِي ثَمَانِي سَنَوَات.|J’ai huit ans.|Tengo ocho años.|Eu tenho oito anos.
I like apples.|أُحِبُّ التُّفَّاح.|J’aime les pommes.|Me gustan las manzanas.|Eu gosto de maçãs.
I have a cat.|عِنْدِي قِطَّة.|J’ai un chat.|Tengo un gato.|Eu tenho um gato.
I can swim.|أَسْتَطِيعُ أَنْ أَسْبَح.|Je sais nager.|Sé nadar.|Eu sei nadar.
We go to school.|نَذْهَبُ إِلَى الْمَدْرَسَة.|Nous allons à l’école.|Vamos a la escuela.|Nós vamos à escola.
frog|ضِفْدَع|la grenouille|la rana|a rã
duck|بَطَّة|le canard|el pato|o pato
mouse|فَأْر|la souris|el ratón|o rato
bird|طَائِر|l’oiseau|el pájaro|o pássaro
melon|شَمَّام|le melon|el melón|o melão
carrot|جَزَرَة|la carotte|la zanahoria|a cenoura
grandmother|جَدَّة|la grand-mère|la abuela|a avó
grandfather|جَدّ|le grand-père|el abuelo|o avô
family|عَائِلَة|la famille|la familia|a família
chair|كُرْسِيّ|la chaise|la silla|a cadeira
clock|سَاعَة|l’horloge|el reloj|o relógio
white|أَبْيَض|blanc|blanco|branco
brown|بُنِّيّ|marron|marrón|marrom
purple|بَنَفْسَجِيّ|violet|morado|roxo
computer|حَاسُوب|l’ordinateur|el ordenador|o computador
teacher|مُعَلِّمَة|la maîtresse|la maestra|a professora
foot|قَدَم|le pied|el pie|o pé
tooth|سِنّ|la dent|el diente|o dente
face|وَجْه|le visage|la cara|o rosto
leg|سَاق|la jambe|la pierna|a perna
school|مَدْرَسَة|l’école|la escuela|a escola
bed|سَرِير|le lit|la cama|a cama
door|بَاب|la porte|la puerta|a porta
window|نَافِذَة|la fenêtre|la ventana|a janela
sofa|أَرِيكَة|le canapé|el sofá|o sofá
lamp|مِصْبَاح|la lampe|la lámpara|a lâmpada
spoon|مِلْعَقَة|la cuillère|la cuchara|a colher
knife|سِكِّين|le couteau|el cuchillo|a faca
plate|طَبَق|l’assiette|el plato|o prato
cup|فِنْجَان|la tasse|la taza|a xícara
teapot|إِبْرِيق الشَّاي|la théière|la tetera|o bule
soap|صَابُون|le savon|el jabón|o sabonete
toothbrush|فُرْشَاة أَسْنَان|la brosse à dents|el cepillo de dientes|a escova de dentes
bath|حَوْض الِاسْتِحْمَام|la baignoire|la bañera|a banheira
shower|دُشّ|la douche|la ducha|o chuveiro
mirror|مِرْآة|le miroir|el espejo|o espelho
box|صُنْدُوق|la boîte|la caja|a caixa
broom|مِكْنَسَة|le balai|la escoba|a vassoura
basket|سَلَّة|le panier|la cesta|a cesta
candle|شَمْعَة|la bougie|la vela|a vela
phone|هَاتِف|le téléphone|el teléfono|o telefone
shirt|قَمِيص|la chemise|la camisa|a camisa
shorts|بَنْطَلُون قَصِير|le short|los pantalones cortos|o short
boots|جَزْمَة|les bottes|las botas|as botas
sandals|صَنْدَل|les sandales|las sandalias|as sandálias
slippers|شِبْشِب|les pantoufles|las zapatillas|os chinelos
ring|خَاتَم|la bague|el anillo|o anel
watch|سَاعَة يَد|la montre|el reloj de pulsera|o relógio de pulso
glasses|نَظَّارَة|les lunettes|las gafas|os óculos
purse|مِحْفَظَة|le porte-monnaie|el monedero|a carteira
tie|رَبْطَة عُنُق|la cravate|la corbata|a gravata
Put on your coat.|اِلْبَسْ مِعْطَفَك.|Mets ton manteau.|Ponte el abrigo.|Vista o casaco.
Where are my shoes?|أَيْنَ حِذَائِي؟|Où sont mes chaussures ?|¿Dónde están mis zapatos?|Onde estão meus sapatos?
I like your dress.|يُعْجِبُنِي فُسْتَانُك.|J’aime ta robe.|Me gusta tu vestido.|Gosto do seu vestido.
It is cold today.|الْجَوُّ بَارِدٌ الْيَوْم.|Il fait froid aujourd’hui.|Hoy hace frío.|Hoje está frio.
I am ready.|أَنَا جَاهِز.|Je suis prêt.|Estoy listo.|Estou pronto.
house|بَيْت|la maison|la casa|a casa
hospital|مُسْتَشْفَى|l’hôpital|el hospital|o hospital
bank|بَنْك|la banque|el banco|o banco
shop|مَتْجَر|le magasin|la tienda|a loja
hotel|فُنْدُق|l’hôtel|el hotel|o hotel
museum|مُتْحَف|le musée|el museo|o museu
castle|قَلْعَة|le château|el castillo|o castelo
mosque|مَسْجِد|la mosquée|la mezquita|a mesquita
factory|مَصْنَع|l’usine|la fábrica|a fábrica
statue|تِمْثَال|la statue|la estatua|a estátua
bridge|جِسْر|le pont|el puente|a ponte
road|طَرِيق|la route|la carretera|a estrada
fountain|نَافُورَة|la fontaine|la fuente|a fonte
park|حَدِيقَة|le parc|el parque|o parque
traffic light|إِشَارَة مُرُور|le feu|el semáforo|o semáforo
left|يَسَار|à gauche|a la izquierda|à esquerda
right|يَمِين|à droite|a la derecha|à direita
straight|إِلَى الْأَمَام|tout droit|todo recto|em frente
stop|قِفْ|stop|alto|pare
map|خَرِيطَة|la carte|el mapa|o mapa
truck|شَاحِنَة|le camion|el camión|o caminhão
tractor|جَرَّار|le tracteur|el tractor|o trator
ambulance|سَيَّارَة إِسْعَاف|l’ambulance|la ambulancia|a ambulância
fire engine|سَيَّارَة إِطْفَاء|le camion de pompiers|el camión de bomberos|o carro de bombeiros
police car|سَيَّارَة شُرْطَة|la voiture de police|el coche de policía|o carro de polícia
tram|تَرَام|le tramway|el tranvía|o bonde
motorbike|دَرَّاجَة نَارِيَّة|la moto|la moto|a moto
scooter|سْكُوتَر|la trottinette|el patinete|o patinete
metro|مِتْرُو|le métro|el metro|o metrô
canoe|زَوْرَق|le canoë|la canoa|a canoa
ticket|تَذْكِرَة|le billet|el billete|a passagem
suitcase|حَقِيبَة سَفَر|la valise|la maleta|a mala
passport|جَوَاز سَفَر|le passeport|el pasaporte|o passaporte
backpack|حَقِيبَة ظَهْر|le sac à dos|la mochila|a mochila
compass|بُوصَلَة|la boussole|la brújula|a bússola
tree|شَجَرَة|l’arbre|el árbol|a árvore
flower|زَهْرَة|la fleur|la flor|a flor
leaf|وَرَقَة شَجَر|la feuille|la hoja|a folha
mushroom|فُطْر|le champignon|la seta|o cogumelo
cactus|صَبَّار|le cactus|el cactus|o cacto
mountain|جَبَل|la montagne|la montaña|a montanha
sea|بَحْر|la mer|el mar|o mar
island|جَزِيرَة|l’île|la isla|a ilha
desert|صَحْرَاء|le désert|el desierto|o deserto
volcano|بُرْكَان|le volcan|el volcán|o vulcão
moon|قَمَر|la lune|la luna|a lua
star|نَجْمَة|l’étoile|la estrella|a estrela
planet|كَوْكَب|la planète|el planeta|o planeta
lightning|بَرْق|l’éclair|el rayo|o raio
comet|مُذَنَّب|la comète|el cometa|o cometa
sunny|مُشْمِس|ensoleillé|soleado|ensolarado
rainy|مُمْطِر|pluvieux|lluvioso|chuvoso
windy|عَاصِف|venteux|ventoso|ventoso
snowy|مُثْلِج|neigeux|nevado|nevado
cloudy|غَائِم|nuageux|nublado|nublado
giraffe|زَرَافَة|la girafe|la jirafa|a girafa
hippo|فَرَس النَّهْر|l’hippopotame|el hipopótamo|o hipopótamo
rhino|وَحِيد الْقَرْن|le rhinocéros|el rinoceronte|o rinoceronte
leopard|نَمِر|le léopard|el leopardo|o leopardo
camel|جَمَل|le chameau|el camello|o camelo
wolf|ذِئْب|le loup|el lobo|o lobo
deer|غَزَال|le cerf|el ciervo|o veado
hedgehog|قُنْفُذ|le hérisson|el erizo|o ouriço
squirrel|سِنْجَاب|l’écureuil|la ardilla|o esquilo
boar|خِنْزِير بَرِّيّ|le sanglier|el jabalí|o javali
tiger|بَبْر|le tigre|el tigre|o tigre
snake|ثُعْبَان|le serpent|la serpiente|a cobra
crocodile|تِمْسَاح|le crocodile|el cocodrilo|o crocodilo
lizard|سِحْلِيَّة|le lézard|el lagarto|o lagarto
gorilla|غُورِيلَا|le gorille|el gorila|o gorila
panda|بَانْدَا|le panda|el panda|o panda
kangaroo|كَنْغَر|le kangourou|el canguro|o canguru
turtle|سُلَحْفَاة|la tortue|la tortuga|a tartaruga
bat|خُفَّاش|la chauve-souris|el murciélago|o morcego
whale|حُوت|la baleine|la ballena|a baleia
dolphin|دُلْفِين|le dauphin|el delfín|o golfinho
shark|قِرْش|le requin|el tiburón|o tubarão
octopus|أُخْطُبُوط|la pieuvre|el pulpo|o polvo
crab|سَرَطَان الْبَحْر|le crabe|el cangrejo|o caranguejo
eagle|نَسْر|l’aigle|el águila|a águia
parrot|بَبْغَاء|le perroquet|el loro|o papagaio
owl|بُومَة|le hibou|el búho|a coruja
penguin|بِطْرِيق|le pingouin|el pingüino|o pinguim
chicken|دَجَاجَة|la poule|la gallina|a galinha
butterfly|فَرَاشَة|le papillon|la mariposa|a borboleta
bee|نَحْلَة|l’abeille|la abeja|a abelha
ant|نَمْلَة|la fourmi|la hormiga|a formiga
ladybird|دُعْسُوقَة|la coccinelle|la mariquita|a joaninha
snail|حَلَزُون|l’escargot|el caracol|o caracol
spider|عَنْكَبُوت|l’araignée|la araña|a aranha
seal|فُقْمَة|le phoque|la foca|a foca
potato|بَطَاطِس|la pomme de terre|la patata|a batata
onion|بَصَل|l’oignon|la cebolla|a cebola
cucumber|خِيَار|le concombre|el pepino|o pepino
corn|ذُرَة|le maïs|el maíz|o milho
eggplant|بَاذِنْجَان|l’aubergine|la berenjena|a berinjela
lemon|لَيْمُون|le citron|el limón|o limão
pear|كُمَّثْرَى|la poire|la pera|a pera
cherry|كَرَز|la cerise|la cereza|a cereja
strawberry|فَرَاوِلَة|la fraise|la fresa|o morango
peach|خَوْخ|la pêche|el melocotón|o pêssego
pizza|بِيتْزَا|la pizza|la pizza|a pizza
soup|حَسَاء|la soupe|la sopa|a sopa
rice|أَرُزّ|le riz|el arroz|o arroz
salad|سَلَطَة|la salade|la ensalada|a salada
sandwich|شَطِيرَة|le sandwich|el bocadillo|o sanduíche
honey|عَسَل|le miel|la miel|o mel
salt|مِلْح|le sel|la sal|o sal
butter|زُبْدَة|le beurre|la mantequilla|a manteiga
cookie|بَسْكَوِيت|le biscuit|la galleta|o biscoito
chocolate|شُوكُولَاتَة|le chocolat|el chocolate|o chocolate
watermelon|بِطِّيخ|la pastèque|la sandía|a melancia
meat|لَحْم|la viande|la carne|a carne
chips|بَطَاطِس مَقْلِيَّة|les frites|las patatas fritas|as batatas fritas
porridge|عَصِيدَة|la bouillie|las gachas|o mingau
fo5:drink|مَشْرُوب|la boisson|la bebida|a bebida
doctor|طَبِيب|le médecin|el médico|o médico
cook|طَبَّاخ|le cuisinier|el cocinero|o cozinheiro
farmer|فَلَّاح|le fermier|el granjero|o fazendeiro
pilot|طَيَّار|le pilote|el piloto|o piloto
builder|عَامِل بِنَاء|le maçon|el albañil|o pedreiro
firefighter|رَجُل إِطْفَاء|le pompier|el bombero|o bombeiro
singer|مُغَنٍّ|le chanteur|el cantante|o cantor
artist|رَسَّام|le peintre|el pintor|o pintor
scientist|عَالِم|le scientifique|el científico|o cientista
astronaut|رَائِد فَضَاء|l’astronaute|el astronauta|o astronauta
hammer|مِطْرَقَة|le marteau|el martillo|o martelo
scissors|مِقَصّ|les ciseaux|las tijeras|a tesoura
ladder|سُلَّم|l’échelle|la escalera|a escada
brush|فُرْشَاة|le pinceau|el pincel|o pincel
camera|كَامِيرَا|l’appareil photo|la cámara|a câmera
jo4:teacher|مُعَلِّم|le professeur|el profesor|o professor
programmer|مُبَرْمِج|le programmeur|el programador|o programador
mechanic|مِيكَانِيكِيّ|le mécanicien|el mecánico|o mecânico
police officer|شُرْطِيّ|le policier|el policía|o policial
student|طَالِب|l’étudiant|el estudiante|o estudante
football|كُرَة الْقَدَم|le football|el fútbol|o futebol
basketball|كُرَة السَّلَّة|le basket|el baloncesto|o basquete
tennis|تِنِس|le tennis|el tenis|o tênis
volleyball|الْكُرَة الطَّائِرَة|le volley|el voleibol|o vôlei
chess|شِطْرَنْج|les échecs|el ajedrez|o xadrez
guitar|جِيتَار|la guitare|la guitarra|o violão
piano|بِيَانُو|le piano|el piano|o piano
drum|طَبْل|le tambour|el tambor|o tambor
trumpet|بُوق|la trompette|la trompeta|o trompete
microphone|مِيكْرُوفُون|le micro|el micrófono|o microfone
kite|طَائِرَة وَرَقِيَّة|le cerf-volant|la cometa|a pipa
teddy|دُبّ مَحْشُوّ|le nounours|el osito|o ursinho
robot|رُوبُوت|le robot|el robot|o robô
puzzle|أُحْجِيَّة|le puzzle|el puzle|o quebra-cabeça
yoyo|يُويُو|le yo-yo|el yoyó|o ioiô
sp4:cup|كَأْس|la coupe|la copa|a taça
goal|هَدَف|le but|el gol|o gol
game|لُعْبَة|le jeu|el juego|o jogo
swimming|سِبَاحَة|la natation|la natación|a natação
cycling|رُكُوب الدَّرَّاجَات|le cyclisme|el ciclismo|o ciclismo
wake up|يَسْتَيْقِظ|se réveiller|despertarse|acordar
wash|يَغْسِل|se laver|lavarse|lavar-se
ve1:dress|يَلْبَس|s’habiller|vestirse|vestir-se
ve1:cook|يَطْبُخ|cuisiner|cocinar|cozinhar
go|يَذْهَب|aller|ir|ir
draw|يَرْسُم|dessiner|dibujar|desenhar
count|يَعُدّ|compter|contar|contar
ask|يَسْأَل|demander|preguntar|perguntar
clean|يُنَظِّف|nettoyer|limpiar|limpar
help|يُسَاعِد|aider|ayudar|ajudar
ve3:watch|يُشَاهِد|regarder|mirar|assistir
call|يَتَّصِل|téléphoner|llamar|ligar
walk|يَمْشِي|marcher|caminar|caminhar
climb|يَتَسَلَّق|grimper|trepar|escalar
buy|يَشْتَرِي|acheter|comprar|comprar
throw|يَرْمِي|lancer|lanzar|jogar
laugh|يَضْحَك|rire|reír|rir
happy|سَعِيد|content|feliz|feliz
sad|حَزِين|triste|triste|triste
angry|غَاضِب|en colère|enfadado|bravo
scared|خَائِف|effrayé|asustado|assustado
tired|مُتْعَب|fatigué|cansado|cansado
big|كَبِير|grand|grande|grande
small|صَغِير|petit|pequeño|pequeno
fast|سَرِيع|rapide|rápido|rápido
slow|بَطِيء|lent|lento|lento
tall|طَوِيل|haut|alto|alto
hot|سَاخِن|chaud|caliente|quente
cold|بَارِد|froid|frío|frio
sweet|حُلْو|sucré|dulce|doce
sour|حَامِض|acide|ácido|azedo
spicy|حَارّ|épicé|picante|picante
Don't worry.|لَا تَقْلَقْ.|Ne t’inquiète pas.|No te preocupes.|Não se preocupe.
Well done!|أَحْسَنْت!|Bravo !|¡Muy bien!|Muito bem!
I am sorry.|أَنَا آسِف.|Je suis désolé.|Lo siento.|Sinto muito.
Let's be friends.|لِنَكُنْ أَصْدِقَاء.|Soyons amis.|Seamos amigos.|Vamos ser amigos.
You can do it!|أَنْتَ تَسْتَطِيع!|Tu peux le faire !|¡Tú puedes!|Você consegue!
eleven|أَحَدَ عَشَر|onze|once|onze
twelve|اِثْنَا عَشَر|douze|doce|doze
thirteen|ثَلَاثَةَ عَشَر|treize|trece|treze
fourteen|أَرْبَعَةَ عَشَر|quatorze|catorce|quatorze
fifteen|خَمْسَةَ عَشَر|quinze|quince|quinze
sixteen|سِتَّةَ عَشَر|seize|dieciséis|dezesseis
seventeen|سَبْعَةَ عَشَر|dix-sept|diecisiete|dezessete
eighteen|ثَمَانِيَةَ عَشَر|dix-huit|dieciocho|dezoito
nineteen|تِسْعَةَ عَشَر|dix-neuf|diecinueve|dezenove
twenty|عِشْرُون|vingt|veinte|vinte
thirty|ثَلَاثُون|trente|treinta|trinta
forty|أَرْبَعُون|quarante|cuarenta|quarenta
fifty|خَمْسُون|cinquante|cincuenta|cinquenta
eighty|ثَمَانُون|quatre-vingts|ochenta|oitenta
hundred|مِئَة|cent|cien|cem
Monday|الِاثْنَيْن|lundi|lunes|segunda-feira
Tuesday|الثُّلَاثَاء|mardi|martes|terça-feira
Wednesday|الْأَرْبِعَاء|mercredi|miércoles|quarta-feira
Thursday|الْخَمِيس|jeudi|jueves|quinta-feira
Friday|الْجُمُعَة|vendredi|viernes|sexta-feira
Saturday|السَّبْت|samedi|sábado|sábado
Sunday|الْأَحَد|dimanche|domingo|domingo
morning|صَبَاح|le matin|la mañana|a manhã
evening|مَسَاء|le soir|la tarde|a tarde
night|لَيْل|la nuit|la noche|a noite
week|أُسْبُوع|la semaine|la semana|a semana
birthday|عِيد مِيلَاد|l’anniversaire|el cumpleaños|o aniversário
Can I help you?|هَلْ أُسَاعِدُك؟|Je peux vous aider ?|¿Puedo ayudarle?|Posso ajudar?
I want two apples.|أُرِيدُ تُفَّاحَتَيْن.|Je veux deux pommes.|Quiero dos manzanas.|Quero duas maçãs.
How much is it?|بِكَمْ هَذَا؟|C’est combien ?|¿Cuánto cuesta?|Quanto custa?
Can I pay by card?|هَلْ أَدْفَعُ بِالْبِطَاقَة؟|Je peux payer par carte ?|¿Puedo pagar con tarjeta?|Posso pagar com cartão?
Here you are.|تَفَضَّلْ.|Voilà.|Aquí tiene.|Aqui está.
The menu, please.|الْقَائِمَةُ مِنْ فَضْلِك.|Le menu, s’il vous plaît.|El menú, por favor.|O cardápio, por favor.
I would like soup.|أُرِيدُ حَسَاءً.|Je voudrais de la soupe.|Quisiera una sopa.|Eu queria uma sopa.
It is delicious!|هَذَا لَذِيذ!|C’est délicieux !|¡Está delicioso!|Está delicioso!
Some water, please.|مَاءً مِنْ فَضْلِك.|De l’eau, s’il vous plaît.|Agua, por favor.|Água, por favor.
The bill, please.|الْحِسَابُ مِنْ فَضْلِك.|L’addition, s’il vous plaît.|La cuenta, por favor.|A conta, por favor.
Excuse me!|عَفْوًا!|Excusez-moi !|¡Perdone!|Com licença!
Where is the bank?|أَيْنَ الْبَنْك؟|Où est la banque ?|¿Dónde está el banco?|Onde fica o banco?
Turn left, please.|اِتَّجِهْ يَسَارًا مِنْ فَضْلِك.|Tournez à gauche, s’il vous plaît.|Gire a la izquierda, por favor.|Vire à esquerda, por favor.
Is it far?|هَلْ هُوَ بَعِيد؟|C’est loin ?|¿Está lejos?|É longe?
I am lost.|أَنَا تَائِه.|Je suis perdu.|Estoy perdido.|Estou perdido.
I feel ill.|أَنَا مَرِيض.|Je suis malade.|Me siento mal.|Estou doente.
My head hurts.|رَأْسِي يُؤْلِمُنِي.|J’ai mal à la tête.|Me duele la cabeza.|Minha cabeça dói.
I have a cold.|عِنْدِي زُكَام.|J’ai un rhume.|Estoy resfriado.|Estou resfriado.
Take this medicine.|خُذْ هَذَا الدَّوَاء.|Prenez ce médicament.|Tome esta medicina.|Tome este remédio.
You need some rest.|تَحْتَاجُ إِلَى الرَّاحَة.|Il faut vous reposer.|Necesita descansar.|Você precisa descansar.
running|يَجْرِي الْآن|il court|corre|está correndo
eating|نَأْكُلُ الْآن|nous mangeons|comemos|estamos comendo
reading|تَقْرَأُ الْآن|elle lit|lee|está lendo
dancing|يَرْقُصُونَ الْآن|ils dansent|bailan|estão dançando
sleeping|تَنَامُ الْآن|il dort|duerme|está dormindo
brushes|يُنَظِّفُ أَسْنَانَهُ|il se brosse|se cepilla|escova
drinks|تَشْرَب|elle boit|bebe|bebe
plays|يَلْعَب|il joue|juega|joga
practises|تَتَدَرَّب|elle s’exerce|practica|pratica
goes|يَذْهَبُ|il va|va|vai
went|ذَهَبْنَا|nous sommes allés|fuimos|fomos
saw|رَأَيْتُ|j’ai vu|vi|vi
ate|أَكَلَتْ|elle a mangé|comió|comeu
gave|أَعْطَانِي|il a donné|dio|deu
built|بَنَوْا|ils ont construit|construyeron|construíram
will fly|سَنُسَافِر|nous volerons|volaremos|vamos voar
will visit|سَأَزُور|je rendrai visite|visitaré|vou visitar
will watch|سَيُشَاهِدُون|ils regarderont|verán|vão assistir
will bake|سَتَخْبِز|elle fera|hará|vai fazer
will study|سَيَدْرُس|il étudiera|estudiará|vai estudar
`;
/* предложения для уроков, где собирают фразу: урок:слово|ar|fr|es|pt */
var SENT = `
g1:run|أَنَا أَجْرِي بِسُرْعَة.|Je peux courir vite.|Puedo correr rápido.|Eu posso correr rápido.
g1:swim|أَنَا أَسْبَحُ جَيِّدًا.|Je sais nager.|Yo sé nadar.|Eu sei nadar bem.
g1:sing|أَنَا أُغَنِّي أُغْنِيَة.|Je chante une chanson.|Canto una canción.|Eu canto uma música.
g1:dance|أَنَا أُحِبُّ الرَّقْص.|J’aime danser.|Me gusta bailar.|Eu gosto de dançar.
g1:read|أَنَا أَقْرَأُ كِتَابًا.|Je lis un livre.|Leo un libro.|Eu leio um livro.
g2:write|أَنَا أَكْتُبُ رِسَالَة.|J’écris une lettre.|Escribo una carta.|Eu escrevo uma carta.
g2:eat|أَنَا آكُلُ تُفَّاحَة.|Je mange une pomme.|Como una manzana.|Eu como uma maçã.
g2:drink|أَنَا أَشْرَبُ الْمَاء.|Je bois de l’eau.|Bebo agua fría.|Eu bebo água.
g2:sleep|أَنَا أَنَامُ جَيِّدًا.|Je dors bien.|Yo duermo bien.|Eu durmo bem.
g2:jump|أَنَا أَقْفِزُ عَالِيًا.|Je peux sauter haut.|Puedo saltar alto.|Eu posso pular alto.
g3:hat|هَذِهِ قُبَّعَةٌ جَمِيلَة.|C’est un beau chapeau.|Es un sombrero bonito.|É um chapéu bonito.
g3:cap|هَذِهِ طَاقِيَّةٌ زَرْقَاء.|C’est une casquette bleue.|Es una gorra azul.|É um boné azul.
g3:dress|هَذَا فُسْتَانٌ جَمِيل.|C’est une belle robe.|Es un vestido bonito.|É um vestido bonito.
g3:coat|هَذَا مِعْطَفٌ أَسْوَد.|C’est un manteau noir.|Es un abrigo negro.|É um casaco preto.
g3:scarf|هَذَا وِشَاحٌ طَوِيل.|C’est une écharpe rouge.|Es una bufanda larga.|É um cachecol vermelho.
g4:socks|هَذِهِ جَوَارِبُ بَيْضَاء.|Ce sont mes chaussettes.|Son mis calcetines.|São as minhas meias.
g4:shoes|هَذَا حِذَاءٌ جَدِيد.|Ce sont mes chaussures.|Son mis zapatos.|São os meus sapatos.
g4:jeans|هَذَا جِينْزٌ أَزْرَق.|C’est un jean bleu.|Son mis vaqueros.|É uma calça azul.
g4:gloves|هَذِهِ قُفَّازَاتٌ دَافِئَة.|Ce sont mes gants.|Son mis guantes.|São as minhas luvas.
g4:T-shirt|هَذَا قَمِيصٌ أَحْمَر.|C’est un tee-shirt rouge.|Es una camiseta roja.|É uma camiseta vermelha.
g5:sun|أَنَا أُحِبُّ الشَّمْس.|J’aime le soleil.|Me gusta el sol.|Eu gosto do sol.
g5:rain|أَنَا أُحِبُّ الْمَطَر.|J’aime la pluie.|Me gusta la lluvia.|Eu gosto da chuva.
g5:snow|الثَّلْجُ أَبْيَضُ وَبَارِد.|La neige est blanche.|La nieve es blanca.|A neve é branca.
g5:wind|الرِّيحُ قَوِيَّةٌ الْيَوْم.|Le vent est fort.|El viento es fuerte.|O vento está forte.
g5:cloud|السَّحَابَةُ كَبِيرَةٌ وَبَيْضَاء.|Le nuage est blanc.|La nube es blanca.|A nuvem é branca.
g6:rainbow|أَرَى قَوْسَ قُزَح.|Je vois un arc-en-ciel.|Veo un arcoíris.|Eu vejo um arco-íris.
g6:summer|الصَّيْفُ حَارٌّ جِدًّا.|En été il fait chaud.|En verano hace calor.|No verão faz calor.
g6:winter|الشِّتَاءُ بَارِدٌ جِدًّا.|En hiver il fait froid.|En invierno hace frío.|No inverno faz frio.
g6:spring|أَنَا أُحِبُّ الرَّبِيع.|J’aime le printemps.|Me gusta la primavera.|Eu gosto da primavera.
g6:autumn|الْخَرِيفُ فَصْلٌ جَمِيل.|L’automne est très beau.|El otoño es bonito.|O outono é bonito.
g7:car|السَّيَّارَةُ حَمْرَاءُ وَسَرِيعَة.|La voiture est rouge.|El coche es rojo.|O carro é vermelho.
g7:bus|الْحَافِلَةُ كَبِيرَةٌ جِدًّا.|Le bus est grand.|El autobús es grande.|O ônibus é grande.
g7:train|الْقِطَارُ طَوِيلٌ وَسَرِيع.|Le train est rapide.|El tren es rápido.|O trem é rápido.
g7:plane|الطَّائِرَةُ فِي السَّمَاء.|L’avion est dans le ciel.|El avión está en el cielo.|O avião está no céu.
g7:bike|عِنْدِي دَرَّاجَةٌ جَدِيدَة.|J’ai un vélo neuf.|Tengo una bicicleta nueva.|Eu tenho uma bicicleta nova.
g8:ship|السَّفِينَةُ فِي الْبَحْر.|Le navire est en mer.|El barco está en el mar.|O navio está no mar.
g8:taxi|أَيْنَ سَيَّارَةُ الْأُجْرَة؟|Où est le taxi ?|¿Dónde está el taxi?|Onde está o táxi?
g8:boat|الْقَارِبُ صَغِيرٌ وَجَمِيل.|Le bateau est petit.|La barca es pequeña.|O barco é pequeno.
g8:helicopter|أَرَى مِرْوَحِيَّةً كَبِيرَة.|Je vois un hélicoptère.|Veo un helicóptero grande.|Eu vejo um helicóptero.
g8:rocket|الصَّارُوخُ سَرِيعٌ جِدًّا.|La fusée est très rapide.|El cohete es muy rápido.|O foguete é muito rápido.
ho4:box|الصُّنْدُوقُ كَبِيرٌ جِدًّا.|La boîte est grande.|La caja es grande.|A caixa é grande.
ho4:broom|الْمِكْنَسَةُ نَظِيفَةٌ الْآن.|Le balai est propre.|La escoba está limpia.|A vassoura está limpa.
ho4:basket|السَّلَّةُ مَلِيئَةٌ بِالتُّفَّاح.|Le panier est plein.|La cesta está llena.|A cesta está cheia.
ho4:candle|الشَّمْعَةُ سَاخِنَةٌ جِدًّا.|La bougie est chaude.|La vela está caliente.|A vela está quente.
ho4:phone|الْهَاتِفُ جَدِيدٌ وَجَمِيل.|Le téléphone est neuf.|El teléfono es nuevo.|O telefone é novo.
we3:dress|عِنْدَهَا فُسْتَانٌ أَحْمَر.|Elle a une robe rouge.|Ella tiene un vestido rojo.|Ela tem um vestido vermelho.
we3:coat|أَلْبَسُ مِعْطَفًا دَافِئًا.|Je porte un manteau chaud.|Llevo un abrigo caliente.|Eu uso um casaco quente.
we3:cap|عِنْدَهُ طَاقِيَّةٌ زَرْقَاء.|Il a une casquette bleue.|Él tiene una gorra azul.|Ele tem um boné azul.
we3:socks|جَوَارِبِي بَيْضَاءُ وَجَدِيدَة.|Mes chaussettes sont blanches.|Mis calcetines son blancos.|Minhas meias são brancas.
we3:shoes|حِذَائِي جَدِيدٌ وَجَمِيل.|Mes chaussures sont neuves.|Mis zapatos son nuevos.|Meus sapatos são novos.
ci4:left|اِتَّجِهْ يَسَارًا هُنَا.|Tourne à gauche ici.|Gira aquí a la izquierda.|Vire à esquerda aqui.
ci4:right|اِتَّجِهْ يَمِينًا عِنْدَ الْبَنْك.|Tourne à droite à la banque.|Gira a la derecha en el banco.|Vire à direita no banco.
ci4:straight|اِمْشِ إِلَى الْأَمَام.|Va tout droit.|Sigue todo recto.|Siga em frente.
ci4:stop|قِفْ عِنْدَ الضَّوْءِ الْأَحْمَر.|Arrête-toi au feu rouge.|Para en el semáforo rojo.|Pare no sinal vermelho.
ci4:map|اُنْظُرْ إِلَى الْخَرِيطَة.|Regarde la carte.|Mira el mapa.|Olhe o mapa.
tr4:bus|أَذْهَبُ إِلَى الْمَدْرَسَةِ بِالْحَافِلَة.|Je vais à l’école en bus.|Voy a la escuela en autobús.|Eu vou à escola de ônibus.
tr4:train|الْقِطَارُ طَوِيلٌ جِدًّا.|Le train est très long.|El tren es muy largo.|O trem é muito longo.
tr4:plane|نُسَافِرُ إِلَى لَنْدَنَ بِالطَّائِرَة.|Nous allons à Londres en avion.|Vamos a Londres en avión.|Nós vamos a Londres de avião.
tr4:bike|هُوَ يَرْكَبُ الدَّرَّاجَة.|Il sait faire du vélo.|Él sabe montar en bicicleta.|Ele sabe andar de bicicleta.
tr4:taxi|تَرْكَبُ سَيَّارَةَ أُجْرَةٍ إِلَى الْبَيْت.|Elle rentre en taxi.|Ella vuelve a casa en taxi.|Ela volta para casa de táxi.
na4:sunny|الْجَوُّ مُشْمِسٌ الْيَوْم.|Il fait beau aujourd’hui.|Hoy está soleado.|Hoje está ensolarado.
na4:rainy|كَانَ الْجَوُّ مُمْطِرًا أَمْس.|Il a plu hier.|Ayer fue un día lluvioso.|Ontem foi um dia chuvoso.
na4:windy|الْجَوُّ عَاصِفٌ فِي الْخَرِيف.|Il y a du vent en automne.|Hace viento en otoño.|Venta muito no outono.
na4:snowy|الْجَوُّ مُثْلِجٌ فِي الشِّتَاء.|Il neige en hiver.|Nieva en invierno.|Neva no inverno.
na4:cloudy|الْجَوُّ غَائِمٌ هَذَا الصَّبَاح.|Le ciel est nuageux ce matin.|Esta mañana está nublado.|Esta manhã está nublada.
zo4:panda|الْبَانْدَا تَأْكُلُ أَوْرَاقَ الشَّجَر.|Le panda mange des feuilles.|El panda come hojas.|O panda come folhas.
zo4:kangaroo|الْكَنْغَرُ يَقْفِزُ عَالِيًا.|Le kangourou saute haut.|El canguro salta muy alto.|O canguru pula muito alto.
zo4:turtle|السُّلَحْفَاةُ بَطِيئَةٌ جِدًّا.|La tortue est très lente.|La tortuga es muy lenta.|A tartaruga é muito lenta.
zo4:elephant|الْفِيلُ كَبِيرٌ وَقَوِيّ.|L’éléphant est grand et fort.|El elefante es grande y fuerte.|O elefante é grande e forte.
zo4:bat|الْخُفَّاشُ يَنَامُ فِي النَّهَار.|La chauve-souris dort le jour.|El murciélago duerme de día.|O morcego dorme de dia.
oc4:fish|السَّمَكُ يَعِيشُ فِي الْبَحْر.|Les poissons vivent dans la mer.|Los peces viven en el mar.|Os peixes vivem no mar.
oc4:duck|الْبَطَّةُ تَسْبَحُ فِي الْبُحَيْرَة.|Le canard nage dans le lac.|El pato nada en el lago.|O pato nada no lago.
oc4:bird|الطَّائِرُ يَعِيشُ فِي الشَّجَرَة.|L’oiseau vit dans un arbre.|El pájaro vive en un árbol.|O pássaro vive em uma árvore.
oc4:spider|لِلْعَنْكَبُوتِ ثَمَانِي أَرْجُل.|L’araignée a huit pattes.|La araña tiene ocho patas.|A aranha tem oito patas.
oc4:seal|الْفُقْمَةُ تُحِبُّ الْمَاءَ الْبَارِد.|Le phoque aime l’eau froide.|A la foca le gusta el agua fría.|A foca gosta de água fria.
fo5:watermelon|أُحِبُّ الْبِطِّيخَ فِي الصَّيْف.|J’aime la pastèque en été.|Me gusta la sandía en verano.|Eu gosto de melancia no verão.
fo5:meat|أَبِي يَطْبُخُ اللَّحْم.|Mon père cuisine de la viande.|Mi padre cocina carne.|Meu pai cozinha carne.
fo5:chips|نَأْكُلُ الْبَطَاطِسَ يَوْمَ الْأَحَد.|Nous mangeons des frites dimanche.|Comemos patatas fritas el domingo.|Comemos batatas fritas no domingo.
fo5:porridge|آكُلُ الْعَصِيدَةَ فِي الصَّبَاح.|Je mange de la bouillie le matin.|Desayuno gachas por la mañana.|Eu como mingau de manhã.
fo5:drink|هَلْ تُرِيدُ مَشْرُوبًا؟|Tu veux une boisson ?|¿Quieres una bebida?|Você quer uma bebida?
jo4:teacher|الْمُعَلِّمُ يَعْمَلُ فِي الْمَدْرَسَة.|Le professeur travaille à l’école.|El profesor trabaja en la escuela.|O professor trabalha na escola.
jo4:programmer|الْمُبَرْمِجُ يَكْتُبُ الْأَلْعَاب.|Le programmeur crée des jeux.|El programador crea juegos.|O programador cria jogos.
jo4:mechanic|الْمِيكَانِيكِيُّ يُصْلِحُ السَّيَّارَات.|Le mécanicien répare des voitures.|El mecánico repara coches.|O mecânico conserta carros.
jo4:police officer|الشُّرْطِيُّ يُسَاعِدُ النَّاس.|Le policier aide les gens.|El policía ayuda a la gente.|O policial ajuda as pessoas.
jo4:student|الطَّالِبُ يَقْرَأُ كُتُبًا كَثِيرَة.|L’étudiant lit beaucoup de livres.|El estudiante lee muchos libros.|O estudante lê muitos livros.
sp4:cup|فَرِيقُنَا يَفُوزُ بِالْكَأْس.|Notre équipe gagne la coupe.|Nuestro equipo gana la copa.|Nosso time ganha a taça.
sp4:goal|هُوَ يُسَجِّلُ هَدَفًا جَمِيلًا.|Il marque un beau but.|Él marca un gol bonito.|Ele faz um gol bonito.
sp4:game|أَلْعَبُ لُعْبَةً جَدِيدَة.|Je joue à un nouveau jeu.|Juego a un juego nuevo.|Eu jogo um jogo novo.
sp4:swimming|السِّبَاحَةُ مُفِيدَةٌ لَك.|La natation est bonne pour toi.|La natación es buena para ti.|A natação é boa para você.
sp4:cycling|نُحِبُّ رُكُوبَ الدَّرَّاجَات.|Nous aimons le cyclisme.|Nos gusta el ciclismo.|Nós gostamos de ciclismo.
ve1:wake up|أَسْتَيْقِظُ فِي السَّابِعَة.|Je me réveille à sept heures.|Me despierto a las siete.|Eu acordo às sete.
ve1:wash|أَغْسِلُ وَجْهِي وَيَدَيَّ.|Je me lave le visage.|Me lavo la cara.|Eu lavo o meu rosto.
ve1:dress|أَلْبَسُ مَلَابِسِي بِسُرْعَة.|Je m’habille très vite.|Me visto muy rápido.|Eu me visto muito rápido.
ve1:cook|أُمِّي تَطْبُخُ الْفُطُور.|Ma mère prépare le petit déjeuner.|Mi madre cocina el desayuno.|Minha mãe prepara o café da manhã.
ve1:go|أَذْهَبُ إِلَى الْمَدْرَسَةِ صَبَاحًا.|Je vais à l’école à huit heures.|Voy a la escuela a las ocho.|Eu vou à escola às oito.
ve2:read|نَقْرَأُ قِصَّةً جَمِيلَة.|Nous lisons une histoire.|Leemos un cuento.|Nós lemos uma história.
ve2:write|أَكْتُبُ فِي دَفْتَرِي.|J’écris dans mon cahier.|Escribo en mi cuaderno.|Eu escrevo no meu caderno.
ve2:draw|هِيَ تَرْسُمُ بَيْتًا.|Elle dessine une maison.|Ella dibuja una casa.|Ela desenha uma casa.
ve2:count|نَعُدُّ إِلَى مِئَة.|Nous comptons jusqu’à cent.|Contamos hasta cien.|Nós contamos até cem.
ve2:ask|أَسْأَلُ الْمُعَلِّمَ سُؤَالًا.|Je pose une question au professeur.|Le pregunto a la maestra.|Eu pergunto à professora.
ve3:clean|أُنَظِّفُ غُرْفَتِي الْيَوْم.|Je nettoie ma chambre.|Limpio mi habitación.|Eu limpo o meu quarto.
ve3:help|أُسَاعِدُ أُمِّي فِي الْبَيْت.|J’aide ma mère à la maison.|Ayudo a mi madre en casa.|Eu ajudo a minha mãe em casa.
ve3:watch|نُشَاهِدُ فِيلْمًا جَدِيدًا.|Nous regardons un film.|Miramos una película.|Nós assistimos a um filme.
ve3:call|أَتَّصِلُ بِجَدَّتِي.|Je téléphone à ma grand-mère.|Llamo a mi abuela.|Eu ligo para a minha avó.
ve3:sleep|الطِّفْلُ يَنَامُ كَثِيرًا.|Le bébé dort beaucoup.|El bebé duerme mucho.|O bebê dorme muito.
ve4:walk|نَمْشِي فِي الْحَدِيقَة.|Nous marchons dans le parc.|Caminamos por el parque.|Nós caminhamos no parque.
ve4:climb|الْوَلَدُ يَتَسَلَّقُ الشَّجَرَة.|Le garçon grimpe à l’arbre.|El niño trepa al árbol.|O menino sobe na árvore.
ve4:buy|نَشْتَرِي الْخُبْزَ وَالْحَلِيب.|Nous achetons du pain et du lait.|Compramos pan y leche.|Nós compramos pão e leite.
ve4:throw|اِرْمِ الْكُرَةَ إِلَيَّ.|Lance-moi la balle.|Lánzame la pelota.|Jogue a bola para mim.
ve4:laugh|أَصْدِقَائِي يَضْحَكُونَ مَعًا.|Mes amis rient ensemble.|Mis amigos se ríen juntos.|Meus amigos riem juntos.
fe1:happy|أَنَا سَعِيدٌ جِدًّا.|Je suis très content.|Estoy muy feliz.|Eu estou muito feliz.
fe1:sad|لِمَاذَا أَنْتَ حَزِين؟|Pourquoi es-tu triste ?|¿Por qué estás triste?|Por que você está triste?
fe1:angry|أَخِي غَاضِبٌ الْيَوْم.|Mon frère est en colère.|Mi hermano está enfadado.|Meu irmão está bravo.
fe1:scared|الْقِطَّةُ خَائِفَةٌ جِدًّا.|Le chat est effrayé.|El gato está asustado.|O gato está assustado.
fe1:tired|أَنَا مُتْعَبٌ الْيَوْم.|Je suis fatigué aujourd’hui.|Hoy estoy cansado.|Hoje eu estou cansado.
fe2:big|الْحُوتُ كَبِيرٌ جِدًّا.|La baleine est très grande.|La ballena es muy grande.|A baleia é muito grande.
fe2:small|الْفَأْرُ صَغِيرٌ جِدًّا.|La souris est petite.|El ratón es pequeño.|O rato é pequeno.
fe2:fast|الصَّارُوخُ سَرِيعٌ جِدًّا.|La fusée est rapide.|El cohete es rápido.|O foguete é rápido.
fe2:slow|الْحَلَزُونُ بَطِيءٌ جِدًّا.|L’escargot est lent.|El caracol es lento.|O caracol é lento.
fe2:tall|الزَّرَافَةُ طَوِيلَةٌ جِدًّا.|La girafe est très haute.|La jirafa es muy alta.|A girafa é muito alta.
fe3:hot|النَّارُ سَاخِنَةٌ جِدًّا.|Le feu est chaud.|El fuego está caliente.|O fogo é quente.
fe3:cold|الثَّلْجُ بَارِدٌ جِدًّا.|La glace est froide.|El hielo está frío.|O gelo é frio.
fe3:sweet|الْحَلْوَى حُلْوَةٌ جِدًّا.|Le bonbon est sucré.|El caramelo es dulce.|A bala é doce.
fe3:sour|اللَّيْمُونُ حَامِضٌ جِدًّا.|Le citron est acide.|El limón es ácido.|O limão é azedo.
fe3:spicy|الْفُلْفُلُ حَارٌّ جِدًّا.|Le piment est épicé.|El chile es picante.|A pimenta é picante.
nu5:morning|أَسْتَيْقِظُ فِي الصَّبَاح.|Je me lève le matin.|Me levanto por la mañana.|Eu me levanto de manhã.
nu5:evening|نَقْرَأُ فِي الْمَسَاء.|Nous lisons le soir.|Leemos por la tarde.|Nós lemos à tarde.
nu5:night|الْبُومَةُ تَطِيرُ فِي اللَّيْل.|Les hiboux volent la nuit.|Los búhos vuelan de noche.|As corujas voam à noite.
nu5:week|فِي الْأُسْبُوعِ سَبْعَةُ أَيَّام.|La semaine a sept jours.|La semana tiene siete días.|A semana tem sete dias.
nu5:birthday|عِيدُ مِيلَادِي فِي مَايُو.|Mon anniversaire est en mai.|Mi cumpleaños es en mayo.|Meu aniversário é em maio.
ti1:running|الْوَلَدُ يَجْرِي الْآن.|Le garçon court maintenant.|El niño corre ahora.|O menino está correndo agora.
ti1:eating|نَأْكُلُ الْغَدَاءَ الْآن.|Nous mangeons maintenant.|Ahora comemos juntos.|Nós estamos comendo agora.
ti1:reading|هِيَ تَقْرَأُ كِتَابًا.|Elle lit un livre.|Ella lee un libro.|Ela está lendo um livro.
ti1:dancing|هُمْ يَرْقُصُونَ مَعًا.|Ils dansent ensemble.|Ellos bailan juntos.|Eles estão dançando juntos.
ti1:sleeping|الْقِطَّةُ تَنَامُ الْآن.|Le chat dort maintenant.|El gato duerme ahora.|O gato está dormindo.
ti2:brushes|يُنَظِّفُ أَسْنَانَهُ كُلَّ يَوْم.|Il se brosse les dents chaque jour.|Se cepilla los dientes cada día.|Ele escova os dentes todo dia.
ti2:drinks|تَشْرَبُ الْحَلِيبَ كُلَّ صَبَاح.|Elle boit du lait chaque matin.|Ella bebe leche cada mañana.|Ela bebe leite toda manhã.
ti2:plays|يَلْعَبُ كُرَةَ الْقَدَمِ بَعْدَ الْمَدْرَسَة.|Il joue au football après l’école.|Él juega al fútbol después de clase.|Ele joga futebol depois da escola.
ti2:practises|تَتَدَرَّبُ عَلَى الْبِيَانُو.|Elle s’exerce au piano.|Ella practica el piano.|Ela pratica piano.
ti2:goes|يَذْهَبُ إِلَى النَّوْمِ مُبَكِّرًا.|Il va au lit à neuf heures.|Él va a la cama a las nueve.|Ele vai para a cama às nove.
ti3:went|ذَهَبْنَا إِلَى الْحَدِيقَةِ أَمْس.|Nous sommes allés au parc hier.|Ayer fuimos al parque.|Ontem nós fomos ao parque.
ti3:saw|رَأَيْتُ قِرْدًا أَمْس.|J’ai vu un singe hier.|Ayer vi un mono.|Ontem eu vi um macaco.
ti3:ate|هِيَ أَكَلَتِ الْمُثَلَّجَات.|Elle a mangé une glace.|Ella comió un helado.|Ela comeu um sorvete.
ti3:gave|أَبِي أَعْطَانِي هَدِيَّة.|Mon père m’a donné un cadeau.|Mi padre me dio un regalo.|Meu pai me deu um presente.
ti3:built|بَنَوْا قَلْعَةً كَبِيرَة.|Ils ont construit un grand château.|Construyeron un castillo grande.|Eles construíram um castelo grande.
ti4:will fly|سَنُسَافِرُ إِلَى سَمَرْقَنْد.|Nous volerons vers Samarcande.|Volaremos a Samarcanda.|Nós vamos voar para Samarcanda.
ti4:will visit|سَأَزُورُ جَدَّتِي غَدًا.|Je rendrai visite à ma grand-mère.|Visitaré a mi abuela.|Eu vou visitar a minha avó.
ti4:will watch|سَيُشَاهِدُونَ فِيلْمًا غَدًا.|Ils regarderont un film.|Ellos verán una película.|Eles vão assistir a um filme.
ti4:will bake|سَتَخْبِزُ كَعْكَةً كَبِيرَة.|Elle fera un gâteau.|Ella hará una tarta.|Ela vai fazer um bolo.
ti4:will study|سَيَدْرُسُ هُوَ غَدًا.|Il étudiera demain.|Él estudiará mañana.|Ele vai estudar amanhã.
`;
/* буквы: буква|картинка|слово|ru|uz|en */
var ABC = `
@fr
a|✈️|l’avion|самолёт|samolyot|plane
b|🍌|la banane|банан|banan|banana
c|🐱|le chat|кошка|mushuk|cat
d|🦷|la dent|зуб|tish|tooth
e|⭐|l’étoile|звезда|yulduz|star
f|🌸|la fleur|цветок|gul|flower
g|🎂|le gâteau|торт|tort|cake
h|🦉|le hibou|сова|boyo‘g‘li|owl
i|🏝️|l’île|остров|orol|island
j|👖|le jean|джинсы|jinsi|jeans
k|🦘|le kangourou|кенгуру|kenguru|kangaroo
l|🌙|la lune|луна|oy|moon
m|🏠|la maison|дом|uy|house
n|☁️|le nuage|облако|bulut|cloud
o|🐦|l’oiseau|птица|qush|bird
p|🍎|la pomme|яблоко|olma|apple
q|4️⃣|quatre|четыре|to‘rt|four
r|🤖|le robot|робот|robot|robot
s|☀️|le soleil|солнце|quyosh|sun
t|🐢|la tortue|черепаха|toshbaqa|turtle
u|🏭|l’usine|завод|zavod|factory
v|🚗|la voiture|машина|mashina|car
w|🚃|le wagon|вагон|vagon|wagon
x|🎶|le xylophone|ксилофон|ksilofon|xylophone
y|🪀|le yo-yo|йо-йо|yo-yo|yoyo
z|🦓|le zèbre|зебра|zebra|zebra
@es
a|🐝|la abeja|пчела|asalari|bee
b|🚢|el barco|корабль|kema|ship
c|🏠|la casa|дом|uy|house
d|🦷|el diente|зуб|tish|tooth
e|⭐|la estrella|звезда|yulduz|star
f|🌸|la flor|цветок|gul|flower
g|🐱|el gato|кошка|mushuk|cat
h|🍦|el helado|мороженое|muzqaymoq|ice cream
i|🏝️|la isla|остров|orol|island
j|🦒|la jirafa|жираф|jirafa|giraffe
k|🥝|el kiwi|киви|kivi|kiwi
l|🌙|la luna|луна|oy|moon
m|🍎|la manzana|яблоко|olma|apple
n|☁️|la nube|облако|bulut|cloud
ñ|🐃|el ñu|антилопа гну|gnu antilopasi|gnu
o|👁️|el ojo|глаз|ko‘z|eye
p|🐶|el perro|собака|it|dog
q|🧀|el queso|сыр|pishloq|cheese
r|🐭|el ratón|мышка|sichqon|mouse
s|☀️|el sol|солнце|quyosh|sun
t|🐢|la tortuga|черепаха|toshbaqa|turtle
u|🍇|las uvas|виноград|uzum|grapes
v|🐄|la vaca|корова|sigir|cow
w|🏄|el windsurf|виндсёрфинг|vindsyorfing|windsurfing
x|🎶|el xilófono|ксилофон|ksilofon|xylophone
y|🪀|el yoyó|йо-йо|yo-yo|yoyo
z|👟|los zapatos|туфли|poyabzal|shoes
@pt
a|🐝|a abelha|пчела|asalari|bee
b|🍌|a banana|банан|banan|banana
c|🏠|a casa|дом|uy|house
d|🦷|o dente|зуб|tish|tooth
e|⭐|a estrela|звезда|yulduz|star
f|🌸|a flor|цветок|gul|flower
g|🐱|o gato|кошка|mushuk|cat
h|🚁|o helicóptero|вертолёт|vertolyot|helicopter
i|🏝️|a ilha|остров|orol|island
j|🪟|a janela|окно|deraza|window
k|🥝|o kiwi|киви|kivi|kiwi
l|🌙|a lua|луна|oy|moon
m|🍎|a maçã|яблоко|olma|apple
n|☁️|a nuvem|облако|bulut|cloud
o|👁️|o olho|глаз|ko‘z|eye
p|🍞|o pão|хлеб|non|bread
q|🧀|o queijo|сыр|pishloq|cheese
r|🐭|o rato|мышка|sichqon|mouse
s|☀️|o sol|солнце|quyosh|sun
t|🐢|a tartaruga|черепаха|toshbaqa|turtle
u|🐻|o urso|медведь|ayiq|bear
v|🐄|a vaca|корова|sigir|cow
w|🧇|o waffle|вафля|vafli|waffle
x|☕|a xícara|чашка|chashka|cup
y|🧘|a yoga|йога|yoga|yoga
z|🦓|a zebra|зебра|zebra|zebra
@ar
ا|🐰|أَرْنَب|кролик|quyon|rabbit
ب|🚪|بَاب|дверь|eshik|door
ت|🍎|تُفَّاحَة|яблоко|olma|apple
ث|🦊|ثَعْلَب|лиса|tulki|fox
ج|🐫|جَمَل|верблюд|tuya|camel
ح|🐴|حِصَان|лошадь|ot|horse
خ|🍞|خُبْز|хлеб|non|bread
د|🐻|دُبّ|медведь|ayiq|bear
ذ|🌽|ذُرَة|кукуруза|makkajo‘xori|corn
ر|👨|رَجُل|мужчина|erkak|man
ز|🌸|زَهْرَة|цветок|gul|flower
س|🚗|سَيَّارَة|машина|mashina|car
ش|☀️|شَمْس|солнце|quyosh|sun
ص|🚀|صَارُوخ|ракета|raketa|rocket
ض|🐸|ضِفْدَع|лягушка|qurbaqa|frog
ط|✈️|طَائِرَة|самолёт|samolyot|plane
ظ|✉️|ظَرْف|конверт|konvert|envelope
ع|👁️|عَيْن|глаз|ko‘z|eye
غ|🦌|غَزَال|газель|jayron|gazelle
ف|🐘|فِيل|слон|fil|elephant
ق|🌙|قَمَر|луна|oy|moon
ك|📖|كِتَاب|книга|kitob|book
ل|🍋|لَيْمُون|лимон|limon|lemon
م|🔑|مِفْتَاح|ключ|kalit|key
ن|⭐|نَجْمَة|звезда|yulduz|star
ه|🎁|هَدِيَّة|подарок|sovg‘a|gift
و|🌹|وَرْدَة|роза|atirgul|rose
ي|✋|يَد|рука|qo‘l|hand
`;
var ORD = ["ar","fr","es","pt"], ART = {fr:/^(le |la |les |l’)/, es:/^(el |la |los |las )/, pt:/^(o |a |os |as )/};
function table(t){ var m = {}; t.trim().split("\n").forEach(function(l){ var p = l.split("|"); m[p[0]] = p; }); return m; }
function strip(s){ return s.replace(/[\u064B-\u0652\u0670\u0640]/g, ""); }

/* ---------- как читается: арабский по огласовкам ---------- */
var AC = {"ب":"б b","ت":"т t","ث":"с s","ج":"дж j","ح":"х h","خ":"х x","د":"д d","ذ":"з z","ر":"р r","ز":"з z","س":"с s","ش":"ш sh","ص":"с s","ض":"д d","ط":"т t","ظ":"з z","ع":"‘ ’","غ":"г g‘","ف":"ф f","ق":"к q","ك":"к k","ل":"л l","م":"м m","ن":"н n","ه":"х h","و":"в v","ي":"й y"};
function arab(text, uz){
  var V = {"\u064E":"a","\u064F":"u","\u0650":"i","\u064B":"an","\u064C":"un","\u064D":"in"}, k = uz ? 1 : 0, prev = "";
  var words = text.replace(/[.!؟]/g, "").split(" ").map(function(w, n){
    /* разбираем на пары: буква, удвоение, гласная (пусто: огласовки нет, 0: сукун) */
    var L = [], out = "", i; w.split("").forEach(function(c){ var t = L[L.length - 1]; if (c === "\u0651") t.d = 1; else if (c === "\u0652") t.v = 0; else if (V[c]) t.v = V[c]; else L.push({c:c, d:0, v:null}); });
    function put(v){ out += v; prev = v.slice(-1) || prev; }
    for (i = 0; i < L.length; i++){
      var x = L[i], c = x.c, nx = L[i + 1], v = x.v || "";
      if (c === "ا" && nx && nx.c === "ل" && !x.v && (i === 0 || i === 1 && L[0].v)){ /* артикль; перед солнечной буквой л не звучит */
        if (i === 0 && !(n && /[aiu]/.test(prev))) put("a"); if (nx.v === null && L[i + 2] && L[i + 2].d) i++; else if (nx.v === 0){ out += (uz ? "l" : "ль") + "-"; i++; } continue; }
      if (c === "ا"){ if (x.v) put(v); else if (i === 0) put("i"); continue; }
      if (c === "ى") continue;
      if (c === "آ"){ put("a"); continue; }
      if (c === "ة"){ if (v) put((uz ? "t" : "т") + v); continue; }
      if ("أإؤئء".indexOf(c) >= 0){ if (i && nx) out += "’"; put(v); continue; }
      if (c === "و" && x.v === null && !x.d && /u$/.test(prev) || c === "ي" && x.v === null && !x.d && /i$/.test(prev)) continue;
      var s = (AC[c] || c + " " + c).split(" ")[k];
      if (c === "و" && !v && /a$/.test(prev) && !uz) s = "у"; if (c === "ل" && x.v === 0 && !uz) s = "ль";
      if (x.d && !(c === "ي" && !v && !nx)) s = (s === "дж" || s === "sh") ? s + "-" + s : s + s;
      out += s; if (v) put(v); else prev = "";
    }
    return out;
  }).join(" ");
  if (uz) return words.replace(/’’/g, "’");
  return words.replace(/йa/g, "я").replace(/йu/g, "ю").replace(/a/g, "а").replace(/i/g, "и").replace(/u/g, "у").replace(/n/g, "н");
}
/* ---------- испанский по правилам чтения ---------- */
function span(t, uz){
  var s = t.toLowerCase().replace(/[.!?¡¿,]/g, "").replace(/á/g, "a").replace(/é/g, "e").replace(/í/g, "I").replace(/ó/g, "o").replace(/ú/g, "u");
  s = s.replace(/ch/g, "Ч").replace(/ll/g, "Й").replace(/ñ/g, "Н").replace(/x/g, "КС").replace(/qu(?=[ei])/g, "К").replace(/gu(?=[ei])/g, "Г").replace(/g(?=[ei])/g, "Х").replace(/ü/g, "u").replace(/j/g, "Х").replace(/c(?=[ei])/g, "С").replace(/z/g, "С").replace(/[ck]/g, "К").replace(/h/g, "").replace(/w/g, "u")
    .replace(/y(?=[aeiou])/g, "Й").replace(/y/g, "i").replace(/([ГКХpgdsnmtlrb])u(?=[aeioI])/g, "$1У").replace(/v/g, "b");
  function sub(m){ return s.replace(/./g, function(c){ return m[c] || c; }); }
  if (uz) return sub({I:"i","Ч":"ch","Й":"y","Н":"ny","К":"k","Г":"g","Х":"x","С":"s","У":"u"});
  s = s.replace(/Йa/g, "я").replace(/Йo/g, "йо").replace(/Йe/g, "йе").replace(/Йu/g, "ю").replace(/Нa/g, "нья").replace(/Нo/g, "ньо").replace(/Нu/g, "нью").replace(/Н/g, "нь").replace(/(^|[ aeou])e/g, "$1э").replace(/i(?=[ao])/g, "ь").replace(/ьa/g, "ья").replace(/([aeoэ])i(?![aeou])/g, "$1й");
  s = s.replace(/ХУe/g, "ХВэ");
  return sub({I:"и",a:"а",b:"б",d:"д",e:"е",f:"ф",g:"г",i:"и",l:"л",m:"м",n:"н",o:"о",p:"п",r:"р",s:"с",t:"т",u:"у","Ч":"ч","Й":"й","К":"к","Г":"г","Х":"х","С":"с","У":"у","В":"в"});
}
function pron(lg, w, uz){ return lg === "ar" ? arab(w, uz) : lg === "es" ? span(w, uz) : ""; }

/* ---------- острова ---------- */
var LG = {
  ar:{tag:["ar-SA","ar-001","ar-AE","ar-EG","ar"], abc:"ابتثجحخدذرزسشصضطظعغفقكلمنهوي", yes:["مُمْتَاز!","أَحْسَنْت!","جَيِّد!"], ic:"ع", c:"#1f9d6b", rtl:true},
  fr:{tag:["fr-FR","fr-CA","fr"], abc:"abcdefghijklmnopqrstuvwxyz", yes:["Excellent !","Très bien !","Bien joué !"], ic:"Fr", c:"#3565d8"},
  es:{tag:["es-ES","es-MX","es-US","es"], abc:"abcdefghijklmnñopqrstuvwxyz", yes:["¡Excelente!","¡Muy bien!","¡Buen trabajo!"], ic:"Es", c:"#d8572a"},
  pt:{tag:["pt-BR","pt-PT","pt"], abc:"abcdefghijklmnopqrstuvwxyz", yes:["Excelente!","Muito bem!","Bom trabalho!"], ic:"Pt", c:"#159a8c"}
};
var W = table(WORDS), Q = table(SENT), P = ABC.split("@");
function make(lg, n){
  var pre = lg + "-", list = [];
  function word(ic, w, ru, uz, kind, sen, en){ return [ic, w, ru, uz, kind, pron(lg, w), pron(lg, w, true), sen, lg === "ar" ? strip(w) : w.replace(ART[lg], ""), en]; }
  var B = P.filter(function(x){ return x.slice(0, 2) === lg; })[0].trim().split("\n").slice(1).map(function(l){ return l.split("|"); }), A0 = window.ISL[0], n0 = B.length, cnt = Math.ceil(n0 / (lg === "ar" ? 4 : 5)), at = 0, L = [];
  for (var i = 0; i < cnt; i++){
    var b = B.slice(at, at + Math.floor(n0 / cnt) + (i < n0 % cnt ? 1 : 0)), nm = lg === "ar" ? (at + 1) + "–" + (at + b.length) : b[0][0].toUpperCase() + "–" + b[b.length - 1][0].toUpperCase(); at += b.length;
    L.push({id:pre + "abc" + (L.length + 1), k:"w", t:{ru:"Буквы " + nm, uz:"Harflar " + nm, en:"Letters " + nm}, letters:b.map(function(x){ return x[0]; }), w:b.map(function(x){ return word(x[1], x[2], x[3], x[4], "", "", x[5]); })});
  }
  list.push({id:"abc", ic:lg === "ar" ? "🔤" : A0.ic, c:A0.c, t:A0.t, s:A0.s, L:L});
  window.ISL.slice(1).forEach(function(I){
    list.push({id:I.id, ic:I.ic, c:I.c, t:I.t, s:I.s, L:I.L.map(function(l){
      return {id:pre + l.id, k:l.k, t:l.t, w:l.w.map(function(w){ var t = W[l.id + ":" + w[1]] || W[w[1]], s = Q[l.id + ":" + w[1]]; return word(w[0], t[n + 1], w[2], w[3], w[4], s ? s[n + 1] : "", w[1]); })};
    })});
  });
  return list;
}
LG.of = function(sb){ return /^l-(ar|fr|es|pt)$/.test(sb || "") ? sb.slice(2) : ""; };
LG.all = ORD; LG.list = {};
ORD.forEach(function(lg, n){ LG.list[lg] = make(lg, n); });
window.LNGS = LG;
})();

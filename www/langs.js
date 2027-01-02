/* Hadija & Fox Academy — арабский, французский, испанский, португальский и немецкий отдельными разделами.
   Острова, темы, картинки и значения слов берутся из курса English (data.js, more.js), здесь только сами языки.
   Варианты: литературный арабский с огласовками, французский Франции, испанский Испании, португальский Бразилии, немецкий Германии.
   Слово урока: [картинка, слово, ru, uz, вид, произношение ru, uz, предложение, слово без артикля, en]. */
(function(){
"use strict";
/* en|ar|fr|es|pt|de; «урок:слово», если в этом уроке у английского слова другое значение */
var WORDS = `
cat|قِطَّة|le chat|el gato|o gato|die Katze
dog|كَلْب|le chien|el perro|o cachorro|der Hund
cow|بَقَرَة|la vache|la vaca|a vaca|die Kuh
horse|حِصَان|le cheval|el caballo|o cavalo|das Pferd
sheep|خَرُوف|le mouton|la oveja|a ovelha|das Schaf
rabbit|أَرْنَب|le lapin|el conejo|o coelho|das Kaninchen
lion|أَسَد|le lion|el león|o leão|der Löwe
elephant|فِيل|l’éléphant|el elefante|o elefante|der Elefant
monkey|قِرْد|le singe|el mono|o macaco|der Affe
bear|دُبّ|l’ours|el oso|o urso|der Bär
fox|ثَعْلَب|le renard|el zorro|a raposa|der Fuchs
zebra|حِمَار وَحْشِيّ|le zèbre|la cebra|a zebra|das Zebra
fish|سَمَكَة|le poisson|el pez|o peixe|der Fisch
apple|تُفَّاحَة|la pomme|la manzana|a maçã|der Apfel
banana|مَوْزَة|la banane|el plátano|a banana|die Banane
orange|بُرْتُقَالَة|l’orange|la naranja|a laranja|die Orange
grapes|عِنَب|le raisin|las uvas|as uvas|die Trauben
tomato|طَمَاطِم|la tomate|el tomate|o tomate|die Tomate
egg|بَيْضَة|l’œuf|el huevo|o ovo|das Ei
juice|عَصِير|le jus|el zumo|o suco|der Saft
ice cream|مُثَلَّجَات|la glace|el helado|o sorvete|das Eis
water|مَاء|l’eau|el agua|a água|das Wasser
bread|خُبْز|le pain|el pan|o pão|das Brot
milk|حَلِيب|le lait|la leche|o leite|die Milch
cake|كَعْكَة|le gâteau|la tarta|o bolo|der Kuchen
tea|شَاي|le thé|el té|o chá|der Tee
cheese|جُبْن|le fromage|el queso|o queijo|der Käse
mother|أُمّ|la mère|la madre|a mãe|die Mutter
father|أَب|le père|el padre|o pai|der Vater
sister|أُخْت|la sœur|la hermana|a irmã|die Schwester
brother|أَخ|le frère|el hermano|o irmão|der Bruder
baby|طِفْل|le bébé|el bebé|o bebê|das Baby
red|أَحْمَر|rouge|rojo|vermelho|rot
blue|أَزْرَق|bleu|azul|azul|blau
green|أَخْضَر|vert|verde|verde|grün
yellow|أَصْفَر|jaune|amarillo|amarelo|gelb
black|أَسْوَد|noir|negro|preto|schwarz
one|وَاحِد|un|uno|um|eins
two|اِثْنَان|deux|dos|dois|zwei
three|ثَلَاثَة|trois|tres|três|drei
four|أَرْبَعَة|quatre|cuatro|quatro|vier
five|خَمْسَة|cinq|cinco|cinco|fünf
six|سِتَّة|six|seis|seis|sechs
seven|سَبْعَة|sept|siete|sete|sieben
eight|ثَمَانِيَة|huit|ocho|oito|acht
nine|تِسْعَة|neuf|nueve|nove|neun
ten|عَشَرَة|dix|diez|dez|zehn
eye|عَيْن|l’œil|el ojo|o olho|das Auge
ear|أُذُن|l’oreille|la oreja|a orelha|das Ohr
nose|أَنْف|le nez|la nariz|o nariz|die Nase
mouth|فَم|la bouche|la boca|a boca|der Mund
hand|يَد|la main|la mano|a mão|die Hand
book|كِتَاب|le livre|el libro|o livro|das Buch
pen|قَلَم|le stylo|el bolígrafo|a caneta|der Kugelschreiber
pencil|قَلَم رَصَاص|le crayon|el lápiz|o lápis|der Bleistift
bag|حَقِيبَة|le sac|la mochila|a mochila|die Tasche
ruler|مِسْطَرَة|la règle|la regla|a régua|das Lineal
run|يَجْرِي|courir|correr|correr|rennen
swim|يَسْبَح|nager|nadar|nadar|schwimmen
sing|يُغَنِّي|chanter|cantar|cantar|singen
dance|يَرْقُص|danser|bailar|dançar|tanzen
read|يَقْرَأ|lire|leer|ler|lesen
write|يَكْتُب|écrire|escribir|escrever|schreiben
eat|يَأْكُل|manger|comer|comer|essen
drink|يَشْرَب|boire|beber|beber|trinken
sleep|يَنَام|dormir|dormir|dormir|schlafen
jump|يَقْفِز|sauter|saltar|pular|springen
hat|قُبَّعَة|le chapeau|el sombrero|o chapéu|der Hut
cap|طَاقِيَّة|la casquette|la gorra|o boné|die Mütze
dress|فُسْتَان|la robe|el vestido|o vestido|das Kleid
coat|مِعْطَف|le manteau|el abrigo|o casaco|der Mantel
scarf|وِشَاح|l’écharpe|la bufanda|o cachecol|der Schal
socks|جَوَارِب|les chaussettes|los calcetines|as meias|die Socken
shoes|حِذَاء|les chaussures|los zapatos|os sapatos|die Schuhe
jeans|جِينْز|le jean|los vaqueros|a calça jeans|die Jeans
gloves|قُفَّازَات|les gants|los guantes|as luvas|die Handschuhe
T-shirt|قَمِيص قَصِير|le tee-shirt|la camiseta|a camiseta|das T-Shirt
sun|شَمْس|le soleil|el sol|o sol|die Sonne
rain|مَطَر|la pluie|la lluvia|a chuva|der Regen
snow|ثَلْج|la neige|la nieve|a neve|der Schnee
wind|رِيح|le vent|el viento|o vento|der Wind
cloud|سَحَابَة|le nuage|la nube|a nuvem|die Wolke
rainbow|قَوْس قُزَح|l’arc-en-ciel|el arcoíris|o arco-íris|der Regenbogen
summer|صَيْف|l’été|el verano|o verão|der Sommer
winter|شِتَاء|l’hiver|el invierno|o inverno|der Winter
spring|رَبِيع|le printemps|la primavera|a primavera|der Frühling
autumn|خَرِيف|l’automne|el otoño|o outono|der Herbst
car|سَيَّارَة|la voiture|el coche|o carro|das Auto
bus|حَافِلَة|le bus|el autobús|o ônibus|der Bus
train|قِطَار|le train|el tren|o trem|der Zug
plane|طَائِرَة|l’avion|el avión|o avião|das Flugzeug
bike|دَرَّاجَة|le vélo|la bicicleta|a bicicleta|das Fahrrad
ship|سَفِينَة|le navire|el barco|o navio|das Schiff
taxi|سَيَّارَة أُجْرَة|le taxi|el taxi|o táxi|das Taxi
boat|قَارِب|le bateau|la barca|o barco|das Boot
helicopter|مِرْوَحِيَّة|l’hélicoptère|el helicóptero|o helicóptero|der Hubschrauber
rocket|صَارُوخ|la fusée|el cohete|o foguete|die Rakete
Hello!|مَرْحَبًا!|Salut !|¡Hola!|Olá!|Hallo!
Good morning!|صَبَاحُ الْخَيْر!|Bonjour !|¡Buenos días!|Bom dia!|Guten Morgen!
Good night!|تُصْبِحُ عَلَى خَيْر!|Bonne nuit !|¡Buenas noches!|Boa noite!|Gute Nacht!
Goodbye!|مَعَ السَّلَامَة!|Au revoir !|¡Adiós!|Tchau!|Auf Wiedersehen!
Thank you!|شُكْرًا!|Merci !|¡Gracias!|Obrigado!|Danke!
How are you?|كَيْفَ حَالُك؟|Comment ça va ?|¿Cómo estás?|Como você está?|Wie geht es dir?
I'm fine.|أَنَا بِخَيْر.|Ça va bien.|Estoy bien.|Estou bem.|Mir geht es gut.
What is your name?|مَا اسْمُك؟|Comment tu t’appelles ?|¿Cómo te llamas?|Qual é o seu nome?|Wie heißt du?
My name is Madina.|اِسْمِي مَدِينَة.|Je m’appelle Madina.|Me llamo Madina.|Meu nome é Madina.|Ich heiße Madina.
How old are you?|كَمْ عُمْرُك؟|Quel âge as-tu ?|¿Cuántos años tienes?|Quantos anos você tem?|Wie alt bist du?
I am eight.|عُمْرِي ثَمَانِي سَنَوَات.|J’ai huit ans.|Tengo ocho años.|Eu tenho oito anos.|Ich bin acht Jahre alt.
I like apples.|أُحِبُّ التُّفَّاح.|J’aime les pommes.|Me gustan las manzanas.|Eu gosto de maçãs.|Ich mag Äpfel.
I have a cat.|عِنْدِي قِطَّة.|J’ai un chat.|Tengo un gato.|Eu tenho um gato.|Ich habe eine Katze.
I can swim.|أَسْتَطِيعُ أَنْ أَسْبَح.|Je sais nager.|Sé nadar.|Eu sei nadar.|Ich kann schwimmen.
We go to school.|نَذْهَبُ إِلَى الْمَدْرَسَة.|Nous allons à l’école.|Vamos a la escuela.|Nós vamos à escola.|Wir gehen zur Schule.
frog|ضِفْدَع|la grenouille|la rana|a rã|der Frosch
duck|بَطَّة|le canard|el pato|o pato|die Ente
mouse|فَأْر|la souris|el ratón|o rato|die Maus
bird|طَائِر|l’oiseau|el pájaro|o pássaro|der Vogel
melon|شَمَّام|le melon|el melón|o melão|die Melone
carrot|جَزَرَة|la carotte|la zanahoria|a cenoura|die Karotte
grandmother|جَدَّة|la grand-mère|la abuela|a avó|die Großmutter
grandfather|جَدّ|le grand-père|el abuelo|o avô|der Großvater
family|عَائِلَة|la famille|la familia|a família|die Familie
chair|كُرْسِيّ|la chaise|la silla|a cadeira|der Stuhl
clock|سَاعَة|l’horloge|el reloj|o relógio|die Uhr
white|أَبْيَض|blanc|blanco|branco|weiß
brown|بُنِّيّ|marron|marrón|marrom|braun
purple|بَنَفْسَجِيّ|violet|morado|roxo|lila
computer|حَاسُوب|l’ordinateur|el ordenador|o computador|der Computer
teacher|مُعَلِّمَة|la maîtresse|la maestra|a professora|die Lehrerin
foot|قَدَم|le pied|el pie|o pé|der Fuß
tooth|سِنّ|la dent|el diente|o dente|der Zahn
face|وَجْه|le visage|la cara|o rosto|das Gesicht
leg|سَاق|la jambe|la pierna|a perna|das Bein
school|مَدْرَسَة|l’école|la escuela|a escola|die Schule
bed|سَرِير|le lit|la cama|a cama|das Bett
door|بَاب|la porte|la puerta|a porta|die Tür
window|نَافِذَة|la fenêtre|la ventana|a janela|das Fenster
sofa|أَرِيكَة|le canapé|el sofá|o sofá|das Sofa
lamp|مِصْبَاح|la lampe|la lámpara|a lâmpada|die Lampe
spoon|مِلْعَقَة|la cuillère|la cuchara|a colher|der Löffel
knife|سِكِّين|le couteau|el cuchillo|a faca|das Messer
plate|طَبَق|l’assiette|el plato|o prato|der Teller
cup|فِنْجَان|la tasse|la taza|a xícara|die Tasse
teapot|إِبْرِيق الشَّاي|la théière|la tetera|o bule|die Teekanne
soap|صَابُون|le savon|el jabón|o sabonete|die Seife
toothbrush|فُرْشَاة أَسْنَان|la brosse à dents|el cepillo de dientes|a escova de dentes|die Zahnbürste
bath|حَوْض الِاسْتِحْمَام|la baignoire|la bañera|a banheira|die Badewanne
shower|دُشّ|la douche|la ducha|o chuveiro|die Dusche
mirror|مِرْآة|le miroir|el espejo|o espelho|der Spiegel
box|صُنْدُوق|la boîte|la caja|a caixa|die Kiste
broom|مِكْنَسَة|le balai|la escoba|a vassoura|der Besen
basket|سَلَّة|le panier|la cesta|a cesta|der Korb
candle|شَمْعَة|la bougie|la vela|a vela|die Kerze
phone|هَاتِف|le téléphone|el teléfono|o telefone|das Telefon
shirt|قَمِيص|la chemise|la camisa|a camisa|das Hemd
shorts|بَنْطَلُون قَصِير|le short|los pantalones cortos|o short|die Shorts
boots|جَزْمَة|les bottes|las botas|as botas|die Stiefel
sandals|صَنْدَل|les sandales|las sandalias|as sandálias|die Sandalen
slippers|شِبْشِب|les pantoufles|las zapatillas|os chinelos|die Hausschuhe
ring|خَاتَم|la bague|el anillo|o anel|der Ring
watch|سَاعَة يَد|la montre|el reloj de pulsera|o relógio de pulso|die Armbanduhr
glasses|نَظَّارَة|les lunettes|las gafas|os óculos|die Brille
purse|مِحْفَظَة|le porte-monnaie|el monedero|a carteira|der Geldbeutel
tie|رَبْطَة عُنُق|la cravate|la corbata|a gravata|die Krawatte
Put on your coat.|اِلْبَسْ مِعْطَفَك.|Mets ton manteau.|Ponte el abrigo.|Vista o casaco.|Zieh deinen Mantel an.
Where are my shoes?|أَيْنَ حِذَائِي؟|Où sont mes chaussures ?|¿Dónde están mis zapatos?|Onde estão meus sapatos?|Wo sind meine Schuhe?
I like your dress.|يُعْجِبُنِي فُسْتَانُك.|J’aime ta robe.|Me gusta tu vestido.|Gosto do seu vestido.|Dein Kleid gefällt mir.
It is cold today.|الْجَوُّ بَارِدٌ الْيَوْم.|Il fait froid aujourd’hui.|Hoy hace frío.|Hoje está frio.|Heute ist es kalt.
I am ready.|أَنَا جَاهِز.|Je suis prêt.|Estoy listo.|Estou pronto.|Ich bin fertig.
house|بَيْت|la maison|la casa|a casa|das Haus
hospital|مُسْتَشْفَى|l’hôpital|el hospital|o hospital|das Krankenhaus
bank|بَنْك|la banque|el banco|o banco|die Bank
shop|مَتْجَر|le magasin|la tienda|a loja|das Geschäft
hotel|فُنْدُق|l’hôtel|el hotel|o hotel|das Hotel
museum|مُتْحَف|le musée|el museo|o museu|das Museum
castle|قَلْعَة|le château|el castillo|o castelo|das Schloss
mosque|مَسْجِد|la mosquée|la mezquita|a mesquita|die Moschee
factory|مَصْنَع|l’usine|la fábrica|a fábrica|die Fabrik
statue|تِمْثَال|la statue|la estatua|a estátua|die Statue
bridge|جِسْر|le pont|el puente|a ponte|die Brücke
road|طَرِيق|la route|la carretera|a estrada|die Straße
fountain|نَافُورَة|la fontaine|la fuente|a fonte|der Brunnen
park|حَدِيقَة|le parc|el parque|o parque|der Park
traffic light|إِشَارَة مُرُور|le feu|el semáforo|o semáforo|die Ampel
left|يَسَار|à gauche|a la izquierda|à esquerda|links
right|يَمِين|à droite|a la derecha|à direita|rechts
straight|إِلَى الْأَمَام|tout droit|todo recto|em frente|geradeaus
stop|قِفْ|stop|alto|pare|halt
map|خَرِيطَة|la carte|el mapa|o mapa|die Karte
truck|شَاحِنَة|le camion|el camión|o caminhão|der Lastwagen
tractor|جَرَّار|le tracteur|el tractor|o trator|der Traktor
ambulance|سَيَّارَة إِسْعَاف|l’ambulance|la ambulancia|a ambulância|der Krankenwagen
fire engine|سَيَّارَة إِطْفَاء|le camion de pompiers|el camión de bomberos|o carro de bombeiros|das Feuerwehrauto
police car|سَيَّارَة شُرْطَة|la voiture de police|el coche de policía|o carro de polícia|das Polizeiauto
tram|تَرَام|le tramway|el tranvía|o bonde|die Straßenbahn
motorbike|دَرَّاجَة نَارِيَّة|la moto|la moto|a moto|das Motorrad
scooter|سْكُوتَر|la trottinette|el patinete|o patinete|der Roller
metro|مِتْرُو|le métro|el metro|o metrô|die U-Bahn
canoe|زَوْرَق|le canoë|la canoa|a canoa|das Kanu
ticket|تَذْكِرَة|le billet|el billete|a passagem|die Fahrkarte
suitcase|حَقِيبَة سَفَر|la valise|la maleta|a mala|der Koffer
passport|جَوَاز سَفَر|le passeport|el pasaporte|o passaporte|der Reisepass
backpack|حَقِيبَة ظَهْر|le sac à dos|la mochila|a mochila|der Rucksack
compass|بُوصَلَة|la boussole|la brújula|a bússola|der Kompass
tree|شَجَرَة|l’arbre|el árbol|a árvore|der Baum
flower|زَهْرَة|la fleur|la flor|a flor|die Blume
leaf|وَرَقَة شَجَر|la feuille|la hoja|a folha|das Blatt
mushroom|فُطْر|le champignon|la seta|o cogumelo|der Pilz
cactus|صَبَّار|le cactus|el cactus|o cacto|der Kaktus
mountain|جَبَل|la montagne|la montaña|a montanha|der Berg
sea|بَحْر|la mer|el mar|o mar|das Meer
island|جَزِيرَة|l’île|la isla|a ilha|die Insel
desert|صَحْرَاء|le désert|el desierto|o deserto|die Wüste
volcano|بُرْكَان|le volcan|el volcán|o vulcão|der Vulkan
moon|قَمَر|la lune|la luna|a lua|der Mond
star|نَجْمَة|l’étoile|la estrella|a estrela|der Stern
planet|كَوْكَب|la planète|el planeta|o planeta|der Planet
lightning|بَرْق|l’éclair|el rayo|o raio|der Blitz
comet|مُذَنَّب|la comète|el cometa|o cometa|der Komet
sunny|مُشْمِس|ensoleillé|soleado|ensolarado|sonnig
rainy|مُمْطِر|pluvieux|lluvioso|chuvoso|regnerisch
windy|عَاصِف|venteux|ventoso|ventoso|windig
snowy|مُثْلِج|neigeux|nevado|nevado|verschneit
cloudy|غَائِم|nuageux|nublado|nublado|bewölkt
giraffe|زَرَافَة|la girafe|la jirafa|a girafa|die Giraffe
hippo|فَرَس النَّهْر|l’hippopotame|el hipopótamo|o hipopótamo|das Nilpferd
rhino|وَحِيد الْقَرْن|le rhinocéros|el rinoceronte|o rinoceronte|das Nashorn
leopard|نَمِر|le léopard|el leopardo|o leopardo|der Leopard
camel|جَمَل|le chameau|el camello|o camelo|das Kamel
wolf|ذِئْب|le loup|el lobo|o lobo|der Wolf
deer|غَزَال|le cerf|el ciervo|o veado|der Hirsch
hedgehog|قُنْفُذ|le hérisson|el erizo|o ouriço|der Igel
squirrel|سِنْجَاب|l’écureuil|la ardilla|o esquilo|das Eichhörnchen
boar|خِنْزِير بَرِّيّ|le sanglier|el jabalí|o javali|das Wildschwein
tiger|بَبْر|le tigre|el tigre|o tigre|der Tiger
snake|ثُعْبَان|le serpent|la serpiente|a cobra|die Schlange
crocodile|تِمْسَاح|le crocodile|el cocodrilo|o crocodilo|das Krokodil
lizard|سِحْلِيَّة|le lézard|el lagarto|o lagarto|die Eidechse
gorilla|غُورِيلَا|le gorille|el gorila|o gorila|der Gorilla
panda|بَانْدَا|le panda|el panda|o panda|der Panda
kangaroo|كَنْغَر|le kangourou|el canguro|o canguru|das Känguru
turtle|سُلَحْفَاة|la tortue|la tortuga|a tartaruga|die Schildkröte
bat|خُفَّاش|la chauve-souris|el murciélago|o morcego|die Fledermaus
whale|حُوت|la baleine|la ballena|a baleia|der Wal
dolphin|دُلْفِين|le dauphin|el delfín|o golfinho|der Delfin
shark|قِرْش|le requin|el tiburón|o tubarão|der Hai
octopus|أُخْطُبُوط|la pieuvre|el pulpo|o polvo|der Krake
crab|سَرَطَان الْبَحْر|le crabe|el cangrejo|o caranguejo|die Krabbe
eagle|نَسْر|l’aigle|el águila|a águia|der Adler
parrot|بَبْغَاء|le perroquet|el loro|o papagaio|der Papagei
owl|بُومَة|le hibou|el búho|a coruja|die Eule
penguin|بِطْرِيق|le manchot|el pingüino|o pinguim|der Pinguin
chicken|دَجَاجَة|la poule|la gallina|a galinha|das Huhn
butterfly|فَرَاشَة|le papillon|la mariposa|a borboleta|der Schmetterling
bee|نَحْلَة|l’abeille|la abeja|a abelha|die Biene
ant|نَمْلَة|la fourmi|la hormiga|a formiga|die Ameise
ladybird|دُعْسُوقَة|la coccinelle|la mariquita|a joaninha|der Marienkäfer
snail|حَلَزُون|l’escargot|el caracol|o caracol|die Schnecke
spider|عَنْكَبُوت|l’araignée|la araña|a aranha|die Spinne
seal|فُقْمَة|le phoque|la foca|a foca|die Robbe
potato|بَطَاطِس|la pomme de terre|la patata|a batata|die Kartoffel
onion|بَصَل|l’oignon|la cebolla|a cebola|die Zwiebel
cucumber|خِيَار|le concombre|el pepino|o pepino|die Gurke
corn|ذُرَة|le maïs|el maíz|o milho|der Mais
eggplant|بَاذِنْجَان|l’aubergine|la berenjena|a berinjela|die Aubergine
lemon|لَيْمُون|le citron|el limón|o limão|die Zitrone
pear|كُمَّثْرَى|la poire|la pera|a pera|die Birne
cherry|كَرَز|la cerise|la cereza|a cereja|die Kirsche
strawberry|فَرَاوِلَة|la fraise|la fresa|o morango|die Erdbeere
peach|خَوْخ|la pêche|el melocotón|o pêssego|der Pfirsich
pizza|بِيتْزَا|la pizza|la pizza|a pizza|die Pizza
soup|حَسَاء|la soupe|la sopa|a sopa|die Suppe
rice|أَرُزّ|le riz|el arroz|o arroz|der Reis
salad|سَلَطَة|la salade|la ensalada|a salada|der Salat
sandwich|شَطِيرَة|le sandwich|el bocadillo|o sanduíche|das Sandwich
honey|عَسَل|le miel|la miel|o mel|der Honig
salt|مِلْح|le sel|la sal|o sal|das Salz
butter|زُبْدَة|le beurre|la mantequilla|a manteiga|die Butter
cookie|بَسْكَوِيت|le biscuit|la galleta|o biscoito|der Keks
chocolate|شُوكُولَاتَة|le chocolat|el chocolate|o chocolate|die Schokolade
watermelon|بِطِّيخ|la pastèque|la sandía|a melancia|die Wassermelone
meat|لَحْم|la viande|la carne|a carne|das Fleisch
chips|بَطَاطِس مَقْلِيَّة|les frites|las patatas fritas|as batatas fritas|die Pommes
porridge|عَصِيدَة|la bouillie|las gachas|o mingau|der Brei
fo5:drink|مَشْرُوب|la boisson|la bebida|a bebida|das Getränk
doctor|طَبِيب|le médecin|el médico|o médico|der Arzt
cook|طَبَّاخ|le cuisinier|el cocinero|o cozinheiro|der Koch
farmer|فَلَّاح|le fermier|el granjero|o fazendeiro|der Bauer
pilot|طَيَّار|le pilote|el piloto|o piloto|der Pilot
builder|عَامِل بِنَاء|le maçon|el albañil|o pedreiro|der Bauarbeiter
firefighter|رَجُل إِطْفَاء|le pompier|el bombero|o bombeiro|der Feuerwehrmann
singer|مُغَنٍّ|le chanteur|el cantante|o cantor|der Sänger
artist|رَسَّام|le peintre|el pintor|o pintor|der Maler
scientist|عَالِم|le scientifique|el científico|o cientista|der Wissenschaftler
astronaut|رَائِد فَضَاء|l’astronaute|el astronauta|o astronauta|der Astronaut
hammer|مِطْرَقَة|le marteau|el martillo|o martelo|der Hammer
scissors|مِقَصّ|les ciseaux|las tijeras|a tesoura|die Schere
ladder|سُلَّم|l’échelle|la escalera|a escada|die Leiter
brush|فُرْشَاة|le pinceau|el pincel|o pincel|der Pinsel
camera|كَامِيرَا|l’appareil photo|la cámara|a câmera|die Kamera
jo4:teacher|مُعَلِّم|le professeur|el profesor|o professor|der Lehrer
programmer|مُبَرْمِج|le programmeur|el programador|o programador|der Programmierer
mechanic|مِيكَانِيكِيّ|le mécanicien|el mecánico|o mecânico|der Mechaniker
police officer|شُرْطِيّ|le policier|el policía|o policial|der Polizist
student|طَالِب|l’étudiant|el estudiante|o estudante|der Student
football|كُرَة الْقَدَم|le football|el fútbol|o futebol|der Fußball
basketball|كُرَة السَّلَّة|le basket|el baloncesto|o basquete|der Basketball
tennis|تِنِس|le tennis|el tenis|o tênis|das Tennis
volleyball|الْكُرَة الطَّائِرَة|le volley|el voleibol|o vôlei|der Volleyball
chess|شِطْرَنْج|les échecs|el ajedrez|o xadrez|das Schach
guitar|جِيتَار|la guitare|la guitarra|o violão|die Gitarre
piano|بِيَانُو|le piano|el piano|o piano|das Klavier
drum|طَبْل|le tambour|el tambor|o tambor|die Trommel
trumpet|بُوق|la trompette|la trompeta|o trompete|die Trompete
microphone|مِيكْرُوفُون|le micro|el micrófono|o microfone|das Mikrofon
kite|طَائِرَة وَرَقِيَّة|le cerf-volant|la cometa|a pipa|der Drachen
teddy|دُبّ مَحْشُوّ|le nounours|el osito|o ursinho|der Teddy
robot|رُوبُوت|le robot|el robot|o robô|der Roboter
puzzle|أُحْجِيَّة|le puzzle|el puzle|o quebra-cabeça|das Puzzle
yoyo|يُويُو|le yo-yo|el yoyó|o ioiô|das Jo-Jo
sp4:cup|كَأْس|la coupe|la copa|a taça|der Pokal
goal|هَدَف|le but|el gol|o gol|das Tor
game|لُعْبَة|le jeu|el juego|o jogo|das Spiel
swimming|سِبَاحَة|la natation|la natación|a natação|das Schwimmen
cycling|رُكُوب الدَّرَّاجَات|le cyclisme|el ciclismo|o ciclismo|das Radfahren
wake up|يَسْتَيْقِظ|se réveiller|despertarse|acordar|aufwachen
wash|يَغْسِل|se laver|lavarse|lavar-se|sich waschen
ve1:dress|يَلْبَس|s’habiller|vestirse|vestir-se|sich anziehen
ve1:cook|يَطْبُخ|cuisiner|cocinar|cozinhar|kochen
go|يَذْهَب|aller|ir|ir|gehen
draw|يَرْسُم|dessiner|dibujar|desenhar|zeichnen
count|يَعُدّ|compter|contar|contar|zählen
ask|يَسْأَل|demander|preguntar|perguntar|fragen
clean|يُنَظِّف|nettoyer|limpiar|limpar|putzen
help|يُسَاعِد|aider|ayudar|ajudar|helfen
ve3:watch|يُشَاهِد|regarder|mirar|assistir|schauen
call|يَتَّصِل|téléphoner|llamar|ligar|anrufen
walk|يَمْشِي|marcher|caminar|caminhar|spazieren
climb|يَتَسَلَّق|grimper|trepar|escalar|klettern
buy|يَشْتَرِي|acheter|comprar|comprar|kaufen
throw|يَرْمِي|lancer|lanzar|jogar|werfen
laugh|يَضْحَك|rire|reír|rir|lachen
happy|سَعِيد|content|feliz|feliz|froh
sad|حَزِين|triste|triste|triste|traurig
angry|غَاضِب|en colère|enfadado|bravo|wütend
scared|خَائِف|effrayé|asustado|assustado|ängstlich
tired|مُتْعَب|fatigué|cansado|cansado|müde
big|كَبِير|grand|grande|grande|groß
small|صَغِير|petit|pequeño|pequeno|klein
fast|سَرِيع|rapide|rápido|rápido|schnell
slow|بَطِيء|lent|lento|lento|langsam
tall|طَوِيل|haut|alto|alto|hoch
hot|سَاخِن|chaud|caliente|quente|heiß
cold|بَارِد|froid|frío|frio|kalt
sweet|حُلْو|sucré|dulce|doce|süß
sour|حَامِض|acide|ácido|azedo|sauer
spicy|حَارّ|épicé|picante|picante|scharf
Don't worry.|لَا تَقْلَقْ.|Ne t’inquiète pas.|No te preocupes.|Não se preocupe.|Mach dir keine Sorgen.
Well done!|أَحْسَنْت!|Bravo !|¡Muy bien!|Muito bem!|Gut gemacht!
I am sorry.|أَنَا آسِف.|Je suis désolé.|Lo siento.|Sinto muito.|Es tut mir leid.
Let's be friends.|لِنَكُنْ أَصْدِقَاء.|Soyons amis.|Seamos amigos.|Vamos ser amigos.|Lass uns Freunde sein.
You can do it!|أَنْتَ تَسْتَطِيع!|Tu peux le faire !|¡Tú puedes!|Você consegue!|Du schaffst das!
eleven|أَحَدَ عَشَر|onze|once|onze|elf
twelve|اِثْنَا عَشَر|douze|doce|doze|zwölf
thirteen|ثَلَاثَةَ عَشَر|treize|trece|treze|dreizehn
fourteen|أَرْبَعَةَ عَشَر|quatorze|catorce|quatorze|vierzehn
fifteen|خَمْسَةَ عَشَر|quinze|quince|quinze|fünfzehn
sixteen|سِتَّةَ عَشَر|seize|dieciséis|dezesseis|sechzehn
seventeen|سَبْعَةَ عَشَر|dix-sept|diecisiete|dezessete|siebzehn
eighteen|ثَمَانِيَةَ عَشَر|dix-huit|dieciocho|dezoito|achtzehn
nineteen|تِسْعَةَ عَشَر|dix-neuf|diecinueve|dezenove|neunzehn
twenty|عِشْرُون|vingt|veinte|vinte|zwanzig
thirty|ثَلَاثُون|trente|treinta|trinta|dreißig
forty|أَرْبَعُون|quarante|cuarenta|quarenta|vierzig
fifty|خَمْسُون|cinquante|cincuenta|cinquenta|fünfzig
eighty|ثَمَانُون|quatre-vingts|ochenta|oitenta|achtzig
hundred|مِئَة|cent|cien|cem|hundert
Monday|الِاثْنَيْن|lundi|lunes|segunda-feira|Montag
Tuesday|الثُّلَاثَاء|mardi|martes|terça-feira|Dienstag
Wednesday|الْأَرْبِعَاء|mercredi|miércoles|quarta-feira|Mittwoch
Thursday|الْخَمِيس|jeudi|jueves|quinta-feira|Donnerstag
Friday|الْجُمُعَة|vendredi|viernes|sexta-feira|Freitag
Saturday|السَّبْت|samedi|sábado|sábado|Samstag
Sunday|الْأَحَد|dimanche|domingo|domingo|Sonntag
morning|صَبَاح|le matin|la mañana|a manhã|der Morgen
evening|مَسَاء|le soir|la tarde|o anoitecer|der Abend
night|لَيْل|la nuit|la noche|a noite|die Nacht
week|أُسْبُوع|la semaine|la semana|a semana|die Woche
birthday|عِيد مِيلَاد|l’anniversaire|el cumpleaños|o aniversário|der Geburtstag
Can I help you?|هَلْ أُسَاعِدُك؟|Je peux vous aider ?|¿Puedo ayudarle?|Posso ajudar?|Kann ich Ihnen helfen?
I want two apples.|أُرِيدُ تُفَّاحَتَيْن.|Je veux deux pommes.|Quiero dos manzanas.|Quero duas maçãs.|Ich möchte zwei Äpfel.
How much is it?|بِكَمْ هَذَا؟|C’est combien ?|¿Cuánto cuesta?|Quanto custa?|Wie viel kostet das?
Can I pay by card?|هَلْ أَدْفَعُ بِالْبِطَاقَة؟|Je peux payer par carte ?|¿Puedo pagar con tarjeta?|Posso pagar com cartão?|Kann ich mit Karte zahlen?
Here you are.|تَفَضَّلْ.|Voilà.|Aquí tiene.|Aqui está.|Hier, bitte.
The menu, please.|الْقَائِمَةُ مِنْ فَضْلِك.|Le menu, s’il vous plaît.|El menú, por favor.|O cardápio, por favor.|Die Speisekarte, bitte.
I would like soup.|أُرِيدُ حَسَاءً.|Je voudrais de la soupe.|Quisiera una sopa.|Eu queria uma sopa.|Ich möchte eine Suppe.
It is delicious!|هَذَا لَذِيذ!|C’est délicieux !|¡Está delicioso!|Está delicioso!|Das schmeckt sehr gut!
Some water, please.|مَاءً مِنْ فَضْلِك.|De l’eau, s’il vous plaît.|Agua, por favor.|Água, por favor.|Ein Wasser, bitte.
The bill, please.|الْحِسَابُ مِنْ فَضْلِك.|L’addition, s’il vous plaît.|La cuenta, por favor.|A conta, por favor.|Die Rechnung, bitte.
Excuse me!|عَفْوًا!|Excusez-moi !|¡Perdone!|Com licença!|Entschuldigung!
Where is the bank?|أَيْنَ الْبَنْك؟|Où est la banque ?|¿Dónde está el banco?|Onde fica o banco?|Wo ist die Bank?
Turn left, please.|اِتَّجِهْ يَسَارًا مِنْ فَضْلِك.|Tournez à gauche, s’il vous plaît.|Gire a la izquierda, por favor.|Vire à esquerda, por favor.|Biegen Sie links ab, bitte.
Is it far?|هَلْ هُوَ بَعِيد؟|C’est loin ?|¿Está lejos?|É longe?|Ist es weit?
I am lost.|أَنَا تَائِه.|Je suis perdu.|Estoy perdido.|Estou perdido.|Ich habe mich verlaufen.
I feel ill.|أَنَا مَرِيض.|Je suis malade.|Me siento mal.|Estou doente.|Ich bin krank.
My head hurts.|رَأْسِي يُؤْلِمُنِي.|J’ai mal à la tête.|Me duele la cabeza.|Minha cabeça dói.|Mein Kopf tut weh.
I have a cold.|عِنْدِي زُكَام.|J’ai un rhume.|Estoy resfriado.|Estou resfriado.|Ich habe Schnupfen.
Take this medicine.|خُذْ هَذَا الدَّوَاء.|Prenez ce médicament.|Tome esta medicina.|Tome este remédio.|Nehmen Sie diese Medizin.
You need some rest.|تَحْتَاجُ إِلَى الرَّاحَة.|Il faut vous reposer.|Necesita descansar.|Você precisa descansar.|Sie brauchen Ruhe.
running|يَجْرِي الْآن|il court|corre|está correndo|er rennt
eating|نَأْكُلُ الْآن|nous mangeons|comemos|estamos comendo|wir essen
reading|تَقْرَأُ الْآن|elle lit|lee|está lendo|sie liest
dancing|يَرْقُصُونَ الْآن|ils dansent|bailan|estão dançando|sie tanzen
sleeping|تَنَامُ الْآن|il dort|duerme|está dormindo|er schläft
brushes|يُنَظِّفُ أَسْنَانَهُ|il se brosse|se cepilla|escova|er putzt
drinks|تَشْرَب|elle boit|bebe|bebe|sie trinkt
plays|يَلْعَب|il joue|juega|joga|er spielt
practises|تَتَدَرَّب|elle s’exerce|practica|pratica|sie übt
goes|يَذْهَبُ|il va|va|vai|er geht
went|ذَهَبْنَا|nous sommes allés|fuimos|fomos|wir sind gegangen
saw|رَأَيْتُ|j’ai vu|vi|vi|ich habe gesehen
ate|أَكَلَتْ|elle a mangé|comió|comeu|sie hat gegessen
gave|أَعْطَانِي|il a donné|dio|deu|er hat geschenkt
built|بَنَوْا|ils ont construit|construyeron|construíram|sie haben gebaut
will fly|سَنُسَافِر|nous volerons|volaremos|vamos voar|wir werden fliegen
will visit|سَأَزُور|je rendrai visite|visitaré|vou visitar|ich werde besuchen
will watch|سَيُشَاهِدُون|ils regarderont|verán|vão assistir|sie werden schauen
will bake|سَتَخْبِز|elle fera|hará|vai fazer|sie wird backen
will study|سَيَدْرُس|il étudiera|estudiará|vai estudar|er wird lernen
`;
/* предложения для уроков, где собирают фразу: урок:слово|ar|fr|es|pt|de */
var SENT = `
g1:run|أَنَا أَجْرِي بِسُرْعَة.|Je peux courir vite.|Puedo correr rápido.|Eu posso correr rápido.|Ich kann schnell rennen.
g1:swim|أَنَا أَسْبَحُ جَيِّدًا.|Je sais nager.|Yo sé nadar.|Eu sei nadar bem.|Ich kann gut schwimmen.
g1:sing|أَنَا أُغَنِّي أُغْنِيَة.|Je chante une chanson.|Canto una canción.|Eu canto uma música.|Wir singen ein Lied.
g1:dance|أَنَا أُحِبُّ الرَّقْص.|J’aime danser.|Me gusta bailar.|Eu gosto de dançar.|Ich möchte tanzen.
g1:read|أَنَا أَقْرَأُ كِتَابًا.|Je lis un livre.|Leo un libro.|Eu leio um livro.|Wir lesen ein Buch.
g2:write|أَنَا أَكْتُبُ رِسَالَة.|J’écris une lettre.|Escribo una carta.|Eu escrevo uma carta.|Wir schreiben einen Brief.
g2:eat|أَنَا آكُلُ تُفَّاحَة.|Je mange une pomme.|Como una manzana.|Eu como uma maçã.|Wir essen einen Apfel.
g2:drink|أَنَا أَشْرَبُ الْمَاء.|Je bois de l’eau.|Bebo agua fría.|Eu bebo água.|Wir trinken Wasser.
g2:sleep|أَنَا أَنَامُ جَيِّدًا.|Je dors bien.|Yo duermo bien.|Eu durmo bem.|Die Kinder schlafen gut.
g2:jump|أَنَا أَقْفِزُ عَالِيًا.|Je peux sauter haut.|Puedo saltar alto.|Eu posso pular alto.|Ich kann hoch springen.
g3:hat|هَذِهِ قُبَّعَةٌ جَمِيلَة.|C’est un beau chapeau.|Es un sombrero bonito.|É um chapéu bonito.|Das ist ein schöner Hut.
g3:cap|هَذِهِ طَاقِيَّةٌ زَرْقَاء.|C’est une casquette bleue.|Es una gorra azul.|É um boné azul.|Das ist eine blaue Mütze.
g3:dress|هَذَا فُسْتَانٌ جَمِيل.|C’est une belle robe.|Es un vestido bonito.|É um vestido bonito.|Das ist ein schönes Kleid.
g3:coat|هَذَا مِعْطَفٌ أَسْوَد.|C’est un manteau noir.|Es un abrigo negro.|É um casaco preto.|Das ist ein schwarzer Mantel.
g3:scarf|هَذَا وِشَاحٌ طَوِيل.|C’est une écharpe rouge.|Es una bufanda larga.|É um cachecol vermelho.|Das ist ein roter Schal.
g4:socks|هَذِهِ جَوَارِبُ بَيْضَاء.|Ce sont mes chaussettes.|Son mis calcetines.|São as minhas meias.|Das sind meine Socken.
g4:shoes|هَذَا حِذَاءٌ جَدِيد.|Ce sont mes chaussures.|Son mis zapatos.|São os meus sapatos.|Das sind meine Schuhe.
g4:jeans|هَذَا جِينْزٌ أَزْرَق.|C’est un jean bleu.|Son mis vaqueros.|É uma calça azul.|Das ist eine blaue Jeans.
g4:gloves|هَذِهِ قُفَّازَاتٌ دَافِئَة.|Ce sont mes gants.|Son mis guantes.|São as minhas luvas.|Das sind meine Handschuhe.
g4:T-shirt|هَذَا قَمِيصٌ أَحْمَر.|C’est un tee-shirt rouge.|Es una camiseta roja.|É uma camiseta vermelha.|Das ist ein rotes T-Shirt.
g5:sun|أَنَا أُحِبُّ الشَّمْس.|J’aime le soleil.|Me gusta el sol.|Eu gosto do sol.|Ich mag die Sonne.
g5:rain|أَنَا أُحِبُّ الْمَطَر.|J’aime la pluie.|Me gusta la lluvia.|Eu gosto da chuva.|Ich mag den Regen.
g5:snow|الثَّلْجُ أَبْيَضُ وَبَارِد.|La neige est blanche.|La nieve es blanca.|A neve é branca.|Der Schnee ist weiß.
g5:wind|الرِّيحُ قَوِيَّةٌ الْيَوْم.|Le vent est fort.|El viento es fuerte.|O vento está forte.|Der Wind ist stark.
g5:cloud|السَّحَابَةُ كَبِيرَةٌ وَبَيْضَاء.|Le nuage est blanc.|La nube es blanca.|A nuvem é branca.|Die Wolke ist weiß.
g6:rainbow|أَرَى قَوْسَ قُزَح.|Je vois un arc-en-ciel.|Veo un arcoíris.|Eu vejo um arco-íris.|Ich sehe einen Regenbogen.
g6:summer|الصَّيْفُ حَارٌّ جِدًّا.|En été il fait chaud.|En verano hace calor.|No verão faz calor.|Im Sommer ist es heiß.
g6:winter|الشِّتَاءُ بَارِدٌ جِدًّا.|En hiver il fait froid.|En invierno hace frío.|No inverno faz frio.|Im Winter ist es kalt.
g6:spring|أَنَا أُحِبُّ الرَّبِيع.|J’aime le printemps.|Me gusta la primavera.|Eu gosto da primavera.|Ich mag den Frühling.
g6:autumn|الْخَرِيفُ فَصْلٌ جَمِيل.|L’automne est très beau.|El otoño es bonito.|O outono é bonito.|Der Herbst ist sehr schön.
g7:car|السَّيَّارَةُ حَمْرَاءُ وَسَرِيعَة.|La voiture est rouge.|El coche es rojo.|O carro é vermelho.|Das Auto ist rot.
g7:bus|الْحَافِلَةُ كَبِيرَةٌ جِدًّا.|Le bus est grand.|El autobús es grande.|O ônibus é grande.|Der Bus ist groß.
g7:train|الْقِطَارُ طَوِيلٌ وَسَرِيع.|Le train est rapide.|El tren es rápido.|O trem é rápido.|Der Zug ist schnell.
g7:plane|الطَّائِرَةُ فِي السَّمَاء.|L’avion est dans le ciel.|El avión está en el cielo.|O avião está no céu.|Das Flugzeug ist am Himmel.
g7:bike|عِنْدِي دَرَّاجَةٌ جَدِيدَة.|J’ai un vélo neuf.|Tengo una bicicleta nueva.|Eu tenho uma bicicleta nova.|Ich habe ein neues Fahrrad.
g8:ship|السَّفِينَةُ فِي الْبَحْر.|Le navire est en mer.|El barco está en el mar.|O navio está no mar.|Das Schiff ist auf dem Meer.
g8:taxi|أَيْنَ سَيَّارَةُ الْأُجْرَة؟|Où est le taxi ?|¿Dónde está el taxi?|Onde está o táxi?|Wo ist das Taxi?
g8:boat|الْقَارِبُ صَغِيرٌ وَجَمِيل.|Le bateau est petit.|La barca es pequeña.|O barco é pequeno.|Das Boot ist klein.
g8:helicopter|أَرَى مِرْوَحِيَّةً كَبِيرَة.|Je vois un hélicoptère.|Veo un helicóptero grande.|Eu vejo um helicóptero.|Ich sehe einen Hubschrauber.
g8:rocket|الصَّارُوخُ سَرِيعٌ جِدًّا.|La fusée est très rapide.|El cohete es muy rápido.|O foguete é muito rápido.|Die Rakete ist sehr schnell.
ho4:box|الصُّنْدُوقُ كَبِيرٌ جِدًّا.|La boîte est grande.|La caja es grande.|A caixa é grande.|Die Kiste ist groß.
ho4:broom|الْمِكْنَسَةُ نَظِيفَةٌ الْآن.|Le balai est propre.|La escoba está limpia.|A vassoura está limpa.|Der Besen ist sauber.
ho4:basket|السَّلَّةُ مَلِيئَةٌ بِالتُّفَّاح.|Le panier est plein.|La cesta está llena.|A cesta está cheia.|Der Korb ist voll.
ho4:candle|الشَّمْعَةُ سَاخِنَةٌ جِدًّا.|La bougie est chaude.|La vela está caliente.|A vela está quente.|Die Kerze ist heiß.
ho4:phone|الْهَاتِفُ جَدِيدٌ وَجَمِيل.|Le téléphone est neuf.|El teléfono es nuevo.|O telefone é novo.|Das Telefon ist neu.
we3:dress|عِنْدَهَا فُسْتَانٌ أَحْمَر.|Elle a une robe rouge.|Ella tiene un vestido rojo.|Ela tem um vestido vermelho.|Sie trägt ein rotes Kleid.
we3:coat|أَلْبَسُ مِعْطَفًا دَافِئًا.|Je porte un manteau chaud.|Llevo un abrigo caliente.|Eu uso um casaco quente.|Ich trage einen warmen Mantel.
we3:cap|عِنْدَهُ طَاقِيَّةٌ زَرْقَاء.|Il a une casquette bleue.|Él tiene una gorra azul.|Ele tem um boné azul.|Er trägt eine blaue Mütze.
we3:socks|جَوَارِبِي بَيْضَاءُ وَجَدِيدَة.|Mes chaussettes sont blanches.|Mis calcetines son blancos.|Minhas meias são brancas.|Meine Socken sind weiß.
we3:shoes|حِذَائِي جَدِيدٌ وَجَمِيل.|Mes chaussures sont neuves.|Mis zapatos son nuevos.|Meus sapatos são novos.|Meine Schuhe sind neu.
ci4:left|اِتَّجِهْ يَسَارًا هُنَا.|Tourne à gauche ici.|Gira aquí a la izquierda.|Vire à esquerda aqui.|Geh hier nach links.
ci4:right|اِتَّجِهْ يَمِينًا عِنْدَ الْبَنْك.|Tourne à droite à la banque.|Gira a la derecha en el banco.|Vire à direita no banco.|Geh an der Bank nach rechts.
ci4:straight|اِمْشِ إِلَى الْأَمَام.|Va tout droit.|Sigue todo recto.|Siga em frente.|Geh immer geradeaus.
ci4:stop|قِفْ عِنْدَ الضَّوْءِ الْأَحْمَر.|Arrête-toi au feu rouge.|Para en el semáforo rojo.|Pare no sinal vermelho.|Halt an der roten Ampel!
ci4:map|اُنْظُرْ إِلَى الْخَرِيطَة.|Regarde la carte.|Mira el mapa.|Olhe o mapa.|Schau auf die Karte.
tr4:bus|أَذْهَبُ إِلَى الْمَدْرَسَةِ بِالْحَافِلَة.|Je vais à l’école en bus.|Voy a la escuela en autobús.|Eu vou à escola de ônibus.|Ich fahre mit dem Bus zur Schule.
tr4:train|الْقِطَارُ طَوِيلٌ جِدًّا.|Le train est très long.|El tren es muy largo.|O trem é muito longo.|Der Zug ist sehr lang.
tr4:plane|نُسَافِرُ إِلَى لَنْدَنَ بِالطَّائِرَة.|Nous allons à Londres en avion.|Vamos a Londres en avión.|Nós vamos a Londres de avião.|Wir reisen mit dem Flugzeug nach London.
tr4:bike|هُوَ يَرْكَبُ الدَّرَّاجَة.|Il sait faire du vélo.|Él sabe montar en bicicleta.|Ele sabe andar de bicicleta.|Er kann Fahrrad fahren.
tr4:taxi|تَرْكَبُ سَيَّارَةَ أُجْرَةٍ إِلَى الْبَيْت.|Elle rentre en taxi.|Ella vuelve a casa en taxi.|Ela volta para casa de táxi.|Sie fährt mit dem Taxi nach Hause.
na4:sunny|الْجَوُّ مُشْمِسٌ الْيَوْم.|Il fait beau aujourd’hui.|Hoy está soleado.|Hoje está ensolarado.|Heute ist es sonnig.
na4:rainy|كَانَ الْجَوُّ مُمْطِرًا أَمْس.|Il a plu hier.|Ayer fue un día lluvioso.|Ontem foi um dia chuvoso.|Gestern war es regnerisch.
na4:windy|الْجَوُّ عَاصِفٌ فِي الْخَرِيف.|Il y a du vent en automne.|Hace viento en otoño.|Venta muito no outono.|Im Herbst ist es windig.
na4:snowy|الْجَوُّ مُثْلِجٌ فِي الشِّتَاء.|Il neige en hiver.|Nieva en invierno.|Neva no inverno.|Im Winter ist alles verschneit.
na4:cloudy|الْجَوُّ غَائِمٌ هَذَا الصَّبَاح.|Le ciel est nuageux ce matin.|Esta mañana está nublado.|Esta manhã está nublada.|Heute Morgen ist es bewölkt.
zo4:panda|الْبَانْدَا تَأْكُلُ أَوْرَاقَ الشَّجَر.|Le panda mange des feuilles.|El panda come hojas.|O panda come folhas.|Der Panda frisst Blätter.
zo4:kangaroo|الْكَنْغَرُ يَقْفِزُ عَالِيًا.|Le kangourou saute haut.|El canguro salta muy alto.|O canguru pula muito alto.|Das Känguru springt hoch.
zo4:turtle|السُّلَحْفَاةُ بَطِيئَةٌ جِدًّا.|La tortue est très lente.|La tortuga es muy lenta.|A tartaruga é muito lenta.|Die Schildkröte ist sehr langsam.
zo4:elephant|الْفِيلُ كَبِيرٌ وَقَوِيّ.|L’éléphant est grand et fort.|El elefante es grande y fuerte.|O elefante é grande e forte.|Der Elefant ist groß und stark.
zo4:bat|الْخُفَّاشُ يَنَامُ فِي النَّهَار.|La chauve-souris dort le jour.|El murciélago duerme de día.|O morcego dorme de dia.|Die Fledermaus schläft am Tag.
oc4:fish|السَّمَكُ يَعِيشُ فِي الْبَحْر.|Les poissons vivent dans la mer.|Los peces viven en el mar.|Os peixes vivem no mar.|Der Fisch lebt im Meer.
oc4:duck|الْبَطَّةُ تَسْبَحُ فِي الْبُحَيْرَة.|Le canard nage dans le lac.|El pato nada en el lago.|O pato nada no lago.|Die Ente schwimmt im See.
oc4:bird|الطَّائِرُ يَعِيشُ فِي الشَّجَرَة.|L’oiseau vit dans un arbre.|El pájaro vive en un árbol.|O pássaro vive em uma árvore.|Der Vogel lebt im Baum.
oc4:spider|لِلْعَنْكَبُوتِ ثَمَانِي أَرْجُل.|L’araignée a huit pattes.|La araña tiene ocho patas.|A aranha tem oito patas.|Die Spinne hat acht Beine.
oc4:seal|الْفُقْمَةُ تُحِبُّ الْمَاءَ الْبَارِد.|Le phoque aime l’eau froide.|A la foca le gusta el agua fría.|A foca gosta de água fria.|Die Robbe mag kaltes Wasser.
fo5:watermelon|أُحِبُّ الْبِطِّيخَ فِي الصَّيْف.|J’aime la pastèque en été.|Me gusta la sandía en verano.|Eu gosto de melancia no verão.|Im Sommer mag ich Wassermelone.
fo5:meat|أَبِي يَطْبُخُ اللَّحْم.|Mon père cuisine de la viande.|Mi padre cocina carne.|Meu pai cozinha carne.|Mein Vater kocht Fleisch.
fo5:chips|نَأْكُلُ الْبَطَاطِسَ يَوْمَ الْأَحَد.|Nous mangeons des frites dimanche.|Comemos patatas fritas el domingo.|Comemos batatas fritas no domingo.|Am Sonntag essen wir Pommes.
fo5:porridge|آكُلُ الْعَصِيدَةَ فِي الصَّبَاح.|Je mange de la bouillie le matin.|Desayuno gachas por la mañana.|Eu como mingau de manhã.|Ich esse am Morgen Brei.
fo5:drink|هَلْ تُرِيدُ مَشْرُوبًا؟|Tu veux une boisson ?|¿Quieres una bebida?|Você quer uma bebida?|Möchtest du ein Getränk?
jo4:teacher|الْمُعَلِّمُ يَعْمَلُ فِي الْمَدْرَسَة.|Le professeur travaille à l’école.|El profesor trabaja en la escuela.|O professor trabalha na escola.|Der Lehrer arbeitet in der Schule.
jo4:programmer|الْمُبَرْمِجُ يَكْتُبُ الْأَلْعَاب.|Le programmeur crée des jeux.|El programador crea juegos.|O programador cria jogos.|Der Programmierer macht Spiele.
jo4:mechanic|الْمِيكَانِيكِيُّ يُصْلِحُ السَّيَّارَات.|Le mécanicien répare des voitures.|El mecánico repara coches.|O mecânico conserta carros.|Der Mechaniker repariert Autos.
jo4:police officer|الشُّرْطِيُّ يُسَاعِدُ النَّاس.|Le policier aide les gens.|El policía ayuda a la gente.|O policial ajuda as pessoas.|Der Polizist hilft den Menschen.
jo4:student|الطَّالِبُ يَقْرَأُ كُتُبًا كَثِيرَة.|L’étudiant lit beaucoup de livres.|El estudiante lee muchos libros.|O estudante lê muitos livros.|Der Student liest viele Bücher.
sp4:cup|فَرِيقُنَا يَفُوزُ بِالْكَأْس.|Notre équipe gagne la coupe.|Nuestro equipo gana la copa.|Nosso time ganha a taça.|Unser Team gewinnt den Pokal.
sp4:goal|هُوَ يُسَجِّلُ هَدَفًا جَمِيلًا.|Il marque un beau but.|Él marca un gol bonito.|Ele faz um gol bonito.|Er schießt ein schönes Tor.
sp4:game|أَلْعَبُ لُعْبَةً جَدِيدَة.|Je joue à un nouveau jeu.|Juego a un juego nuevo.|Eu jogo um jogo novo.|Ich spiele ein neues Spiel.
sp4:swimming|السِّبَاحَةُ مُفِيدَةٌ لَك.|La natation est bonne pour toi.|La natación es buena para ti.|A natação é boa para você.|Schwimmen ist gut für dich.
sp4:cycling|نُحِبُّ رُكُوبَ الدَّرَّاجَات.|Nous aimons le cyclisme.|Nos gusta el ciclismo.|Nós gostamos de ciclismo.|Wir mögen das Radfahren.
ve1:wake up|أَسْتَيْقِظُ فِي السَّابِعَة.|Je me réveille à sept heures.|Me despierto a las siete.|Eu acordo às sete.|Ich möchte früh aufwachen.
ve1:wash|أَغْسِلُ وَجْهِي وَيَدَيَّ.|Je me lave le visage.|Me lavo la cara.|Eu lavo o meu rosto.|Ich muss mich waschen.
ve1:dress|أَلْبَسُ مَلَابِسِي بِسُرْعَة.|Je m’habille très vite.|Me visto muy rápido.|Eu me visto muito rápido.|Ich kann mich schnell anziehen.
ve1:cook|أُمِّي تَطْبُخُ الْفُطُور.|Ma mère prépare le petit déjeuner.|Mi madre cocina el desayuno.|Minha mãe prepara o café da manhã.|Meine Mutter kocht das Frühstück.
ve1:go|أَذْهَبُ إِلَى الْمَدْرَسَةِ صَبَاحًا.|Je vais à l’école à huit heures.|Voy a la escuela a las ocho.|Eu vou à escola às oito.|Um acht Uhr gehen wir zur Schule.
ve2:read|نَقْرَأُ قِصَّةً جَمِيلَة.|Nous lisons une histoire.|Leemos un cuento.|Nós lemos uma história.|Wir lesen eine Geschichte.
ve2:write|أَكْتُبُ فِي دَفْتَرِي.|J’écris dans mon cahier.|Escribo en mi cuaderno.|Eu escrevo no meu caderno.|Wir schreiben ins Heft.
ve2:draw|هِيَ تَرْسُمُ بَيْتًا.|Elle dessine une maison.|Ella dibuja una casa.|Ela desenha uma casa.|Sie kann ein Haus zeichnen.
ve2:count|نَعُدُّ إِلَى مِئَة.|Nous comptons jusqu’à cent.|Contamos hasta cien.|Nós contamos até cem.|Wir zählen bis hundert.
ve2:ask|أَسْأَلُ الْمُعَلِّمَ سُؤَالًا.|Je pose une question au professeur.|Le pregunto a la maestra.|Eu pergunto à professora.|Wir fragen den Lehrer.
ve3:clean|أُنَظِّفُ غُرْفَتِي الْيَوْم.|Je nettoie ma chambre.|Limpio mi habitación.|Eu limpo o meu quarto.|Wir putzen das Zimmer.
ve3:help|أُسَاعِدُ أُمِّي فِي الْبَيْت.|J’aide ma mère à la maison.|Ayudo a mi madre en casa.|Eu ajudo a minha mãe em casa.|Ich möchte meiner Mutter helfen.
ve3:watch|نُشَاهِدُ فِيلْمًا جَدِيدًا.|Nous regardons un film.|Miramos una película.|Nós assistimos a um filme.|Wir schauen einen Film.
ve3:call|أَتَّصِلُ بِجَدَّتِي.|Je téléphone à ma grand-mère.|Llamo a mi abuela.|Eu ligo para a minha avó.|Ich möchte meine Großmutter anrufen.
ve3:sleep|الطِّفْلُ يَنَامُ كَثِيرًا.|Le bébé dort beaucoup.|El bebé duerme mucho.|O bebê dorme muito.|Babys schlafen viel.
ve4:walk|نَمْشِي فِي الْحَدِيقَة.|Nous marchons dans le parc.|Caminamos por el parque.|Nós caminhamos no parque.|Wir gehen im Park spazieren.
ve4:climb|الْوَلَدُ يَتَسَلَّقُ الشَّجَرَة.|Le garçon grimpe à l’arbre.|El niño trepa al árbol.|O menino sobe na árvore.|Die Jungen klettern auf den Baum.
ve4:buy|نَشْتَرِي الْخُبْزَ وَالْحَلِيب.|Nous achetons du pain et du lait.|Compramos pan y leche.|Nós compramos pão e leite.|Wir kaufen Brot und Milch.
ve4:throw|اِرْمِ الْكُرَةَ إِلَيَّ.|Lance-moi la balle.|Lánzame la pelota.|Jogue a bola para mim.|Sie werfen den Ball.
ve4:laugh|أَصْدِقَائِي يَضْحَكُونَ مَعًا.|Mes amis rient ensemble.|Mis amigos se ríen juntos.|Meus amigos riem juntos.|Meine Freunde lachen zusammen.
fe1:happy|أَنَا سَعِيدٌ جِدًّا.|Je suis très content.|Estoy muy feliz.|Eu estou muito feliz.|Ich bin sehr froh.
fe1:sad|لِمَاذَا أَنْتَ حَزِين؟|Pourquoi es-tu triste ?|¿Por qué estás triste?|Por que você está triste?|Warum bist du traurig?
fe1:angry|أَخِي غَاضِبٌ الْيَوْم.|Mon frère est en colère.|Mi hermano está enfadado.|Meu irmão está bravo.|Mein Bruder ist wütend.
fe1:scared|الْقِطَّةُ خَائِفَةٌ جِدًّا.|Le chat est effrayé.|El gato está asustado.|O gato está assustado.|Die Katze ist ängstlich.
fe1:tired|أَنَا مُتْعَبٌ الْيَوْم.|Je suis fatigué aujourd’hui.|Hoy estoy cansado.|Hoje eu estou cansado.|Heute bin ich müde.
fe2:big|الْحُوتُ كَبِيرٌ جِدًّا.|La baleine est très grande.|La ballena es muy grande.|A baleia é muito grande.|Der Wal ist sehr groß.
fe2:small|الْفَأْرُ صَغِيرٌ جِدًّا.|La souris est petite.|El ratón es pequeño.|O rato é pequeno.|Die Maus ist klein.
fe2:fast|الصَّارُوخُ سَرِيعٌ جِدًّا.|La fusée est rapide.|El cohete es rápido.|O foguete é rápido.|Die Rakete ist schnell.
fe2:slow|الْحَلَزُونُ بَطِيءٌ جِدًّا.|L’escargot est lent.|El caracol es lento.|O caracol é lento.|Die Schnecke ist langsam.
fe2:tall|الزَّرَافَةُ طَوِيلَةٌ جِدًّا.|La girafe est très haute.|La jirafa es muy alta.|A girafa é muito alta.|Der Berg ist sehr hoch.
fe3:hot|النَّارُ سَاخِنَةٌ جِدًّا.|Le feu est chaud.|El fuego está caliente.|O fogo é quente.|Das Feuer ist heiß.
fe3:cold|الثَّلْجُ بَارِدٌ جِدًّا.|La glace est froide.|El hielo está frío.|O gelo é frio.|Das Eis ist kalt.
fe3:sweet|الْحَلْوَى حُلْوَةٌ جِدًّا.|Le bonbon est sucré.|El caramelo es dulce.|A bala é doce.|Der Kuchen ist süß.
fe3:sour|اللَّيْمُونُ حَامِضٌ جِدًّا.|Le citron est acide.|El limón es ácido.|O limão é azedo.|Die Zitrone ist sauer.
fe3:spicy|الْفُلْفُلُ حَارٌّ جِدًّا.|Le piment est épicé.|El chile es picante.|A pimenta é picante.|Die Chilischote ist scharf.
nu5:morning|أَسْتَيْقِظُ فِي الصَّبَاح.|Je me lève le matin.|Me levanto por la mañana.|Eu me levanto de manhã.|Am Morgen stehe ich auf.
nu5:evening|نَقْرَأُ فِي الْمَسَاء.|Nous lisons le soir.|Leemos por la tarde.|Nós lemos ao anoitecer.|Am Abend lesen wir.
nu5:night|الْبُومَةُ تَطِيرُ فِي اللَّيْل.|Les hiboux volent la nuit.|Los búhos vuelan de noche.|As corujas voam à noite.|Eulen fliegen in der Nacht.
nu5:week|فِي الْأُسْبُوعِ سَبْعَةُ أَيَّام.|La semaine a sept jours.|La semana tiene siete días.|A semana tem sete dias.|Die Woche hat sieben Tage.
nu5:birthday|عِيدُ مِيلَادِي فِي مَايُو.|Mon anniversaire est en mai.|Mi cumpleaños es en mayo.|Meu aniversário é em maio.|Ich habe im Mai Geburtstag.
ti1:running|الْوَلَدُ يَجْرِي الْآن.|Le garçon court maintenant.|El niño corre ahora.|O menino está correndo agora.|Der Junge rennt jetzt.
ti1:eating|نَأْكُلُ الْغَدَاءَ الْآن.|Nous mangeons maintenant.|Ahora comemos juntos.|Nós estamos comendo agora.|Wir essen jetzt.
ti1:reading|هِيَ تَقْرَأُ كِتَابًا.|Elle lit un livre.|Ella lee un libro.|Ela está lendo um livro.|Sie liest ein Buch.
ti1:dancing|هُمْ يَرْقُصُونَ مَعًا.|Ils dansent ensemble.|Ellos bailan juntos.|Eles estão dançando juntos.|Sie tanzen zusammen.
ti1:sleeping|الْقِطَّةُ تَنَامُ الْآن.|Le chat dort maintenant.|El gato duerme ahora.|O gato está dormindo.|Die Katze schläft jetzt.
ti2:brushes|يُنَظِّفُ أَسْنَانَهُ كُلَّ يَوْم.|Il se brosse les dents chaque jour.|Se cepilla los dientes cada día.|Ele escova os dentes todo dia.|Er putzt jeden Tag die Zähne.
ti2:drinks|تَشْرَبُ الْحَلِيبَ كُلَّ صَبَاح.|Elle boit du lait chaque matin.|Ella bebe leche cada mañana.|Ela bebe leite toda manhã.|Sie trinkt jeden Morgen Milch.
ti2:plays|يَلْعَبُ كُرَةَ الْقَدَمِ بَعْدَ الْمَدْرَسَة.|Il joue au football après l’école.|Él juega al fútbol después de clase.|Ele joga futebol depois da escola.|Er spielt nach der Schule Fußball.
ti2:practises|تَتَدَرَّبُ عَلَى الْبِيَانُو.|Elle s’exerce au piano.|Ella practica el piano.|Ela pratica piano.|Sie übt Klavier.
ti2:goes|يَذْهَبُ إِلَى النَّوْمِ مُبَكِّرًا.|Il va au lit à neuf heures.|Él va a la cama a las nueve.|Ele vai para a cama às nove.|Er geht um neun Uhr ins Bett.
ti3:went|ذَهَبْنَا إِلَى الْحَدِيقَةِ أَمْس.|Nous sommes allés au parc hier.|Ayer fuimos al parque.|Ontem nós fomos ao parque.|Gestern sind wir in den Park gegangen.
ti3:saw|رَأَيْتُ قِرْدًا أَمْس.|J’ai vu un singe hier.|Ayer vi un mono.|Ontem eu vi um macaco.|Gestern habe ich einen Affen gesehen.
ti3:ate|هِيَ أَكَلَتِ الْمُثَلَّجَات.|Elle a mangé une glace.|Ella comió un helado.|Ela comeu um sorvete.|Sie hat ein Eis gegessen.
ti3:gave|أَبِي أَعْطَانِي هَدِيَّة.|Mon père m’a donné un cadeau.|Mi padre me dio un regalo.|Meu pai me deu um presente.|Mein Vater hat mir ein Buch geschenkt.
ti3:built|بَنَوْا قَلْعَةً كَبِيرَة.|Ils ont construit un grand château.|Construyeron un castillo grande.|Eles construíram um castelo grande.|Sie haben ein großes Schloss gebaut.
ti4:will fly|سَنُسَافِرُ إِلَى سَمَرْقَنْد.|Nous volerons vers Samarcande.|Volaremos a Samarcanda.|Nós vamos voar para Samarcanda.|Wir werden nach Samarkand fliegen.
ti4:will visit|سَأَزُورُ جَدَّتِي غَدًا.|Je rendrai visite à ma grand-mère.|Visitaré a mi abuela.|Eu vou visitar a minha avó.|Ich werde meine Großmutter besuchen.
ti4:will watch|سَيُشَاهِدُونَ فِيلْمًا غَدًا.|Ils regarderont un film.|Ellos verán una película.|Eles vão assistir a um filme.|Sie werden einen Film schauen.
ti4:will bake|سَتَخْبِزُ كَعْكَةً كَبِيرَة.|Elle fera un gâteau.|Ella hará una tarta.|Ela vai fazer um bolo.|Sie wird einen Kuchen backen.
ti4:will study|سَيَدْرُسُ هُوَ غَدًا.|Il étudiera demain.|Él estudiará mañana.|Ele vai estudar amanhã.|Er wird morgen lernen.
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
@de
a|🐵|der Affe|обезьяна|maymun|monkey
b|🍌|die Banane|банан|banan|banana
c|🤡|der Clown|клоун|kloun|clown
d|🐬|der Delfin|дельфин|delfin|dolphin
e|🐘|der Elefant|слон|fil|elephant
f|🐟|der Fisch|рыба|baliq|fish
g|🎸|die Gitarre|гитара|gitara|guitar
h|🐶|der Hund|собака|it|dog
i|🏝️|die Insel|остров|orol|island
j|🧥|die Jacke|куртка|kurtka|jacket
k|🐱|die Katze|кошка|mushuk|cat
l|🦁|der Löwe|лев|sher|lion
m|🌙|der Mond|луна|oy|moon
n|👃|die Nase|нос|burun|nose
o|👂|das Ohr|ухо|quloq|ear
p|🐧|der Pinguin|пингвин|pingvin|penguin
q|🟦|das Quadrat|квадрат|kvadrat|square
r|🤖|der Roboter|робот|robot|robot
s|☀️|die Sonne|солнце|quyosh|sun
t|🐯|der Tiger|тигр|yo‘lbars|tiger
u|⏰|die Uhr|часы|soat|clock
v|🐦|der Vogel|птица|qush|bird
w|💧|das Wasser|вода|suv|water
x|🎶|das Xylofon|ксилофон|ksilofon|xylophone
y|🧘|das Yoga|йога|yoga|yoga
z|🦓|das Zebra|зебра|zebra|zebra
ä|🍎|die Äpfel|яблоки|olmalar|apples
ö|🧴|das Öl|масло|yog‘|oil
ü|🚪|die Tür|дверь|eshik|door
ß|🦶|der Fuß|стопа|oyoq|foot
`;
var ORD = ["ar","fr","es","pt","de"], ART = {fr:/^(le |la |les |l’)/, es:/^(el |la |los |las )/, pt:/^(o |a |os |as )/, de:/^(der |die |das )/};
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
/* ---------- немецкий по правилам чтения; заимствованные слова списком ---------- */
var DX = {}; ("orange|оранжэ|oranje;orangen|оранжэн|oranjen;jeans|джинс|jins;t-shirt|ти-шёрт|ti-short;computer|компьютэр|kompyuter;baby|бэйби|beybi;clown|клаун|klaun;teddy|тэди|tedi;sandwich|зэнтвич|sentvich;puzzle|пазл|pazl;shorts|шортс|shorts;pommes|помэс|pomes;basketball|баскетбаль|basketbal;volleyball|волейбаль|voleybal;jo-jo|йо-йо|yo-yo;yoga|йога|yoga;pizza|пицца|pitsa;klavier|клавир|klavir;vulkan|вулькан|vulkan;taxi|такси|taksi;xylofon|ксюлофон|ksyulofon;museum|музэум|muzeum;chilischote|чилишотэ|chilishote;sandalen|зандален|zandalen;familie|фамилие|familiye;fuchs|фукс|fuks;sechs|зэкс|zeks;eichhörnchen|айххёрнхен|ayxxyornxen;u-bahn|у-бан|u-ban;frühling|фрюлинг|fryuling;geburtstag|гебуртстак|geburtstak;känguru|кэнгуру|kenguru;kaninchen|канинхен|kaninxen;gorilla|горилла|gorilla;polizeiauto|полицайауто|politsayauto;feuerwehrauto|фойервэрауто|foyerverauto;feuerwehrmann|фойервэрман|foyerverman;armbanduhr|армбантур|armbantur;uhr|ур|ur;ihnen|инэн|inen;hausschuhe|хаусшуэ|xausshue;schuhe|шуэ|shue;handschuhe|хантшуэ|xantshue;geradeaus|герадэаус|geradeaus;donnerstag|доннерстак|donnerstak;samstag|замстак|zamstak;dienstag|динстак|dinstak;reisepass|райзэпас|rayzepas;programmierer|програмирер|programirer;leopard|леопарт|leopart;statue|штатуэ|shtatue;fliegen|флиген|fligen;regnerisch|регнериш|regnerish;radfahren|ратфарен|ratfaren;motorrad|моторрат|motorrat;fahrrad|фаррат|farrat;mechaniker|механикер|mexaniker;marienkäfer|мариенкэфер|mariyenkefer;aubergine|обержинэ|oberjine;entschuldigung|энтшульдигунг|entshuldigung").split(";").forEach(function(l){ var p = l.split("|"); DX[p[0]] = p; });
function germ(t, uz){
  return t.toLowerCase().replace(/[.!?,]/g, "").split(" ").map(function(w){
    if (DX[w]) return DX[w][uz ? 2 : 1];
    var s = w.replace(/ee/g, "e").replace(/oo/g, "o").replace(/tsch/g, "Ч").replace(/sch/g, "Ш").replace(/^s(?=[tp])/, "Ш").replace(/(blei|früh|kranken|gegen|ge|ver|be|auf|auto|spei|zahn)st(?=[iüeare])/, function(x, a){ return /blei|früh|auf/.test(a) ? a + "Шt" : x; }).replace(/gespr/, "geШpr")
      .replace(/chs/g, "КС").replace(/([aou])ch/g, "$1Х").replace(/ch/g, "Ь").replace(/ck/g, "К").replace(/qu/g, "КВ").replace(/ph/g, "f").replace(/th/g, "t").replace(/tz/g, "Ц").replace(/z/g, "Ц").replace(/x/g, "КС").replace(/ig$/, "iЬ").replace(/ß/g, "С")
      .replace(/ie(?!n$|r[a-z]*n$)/g, "I").replace(/([aeiouäöüI])h(?![aou])/g, "$1").replace(/ei|ai/g, "Я").replace(/eu|äu/g, "О").replace(/ss/g, "СС").replace(/(^|[aeiouäöüIЯОlnrmbg])s(?=[aeiouäöüIЯО])/g, "$1З").replace(/s/g, "С").replace(/v/g, "f").replace(/w/g, "В").replace(/b$|b(?=[tС])/g, "p").replace(/d$/, "t").replace(/([^n])g$/, "$1k");
    s = s.replace(/ja/g, "Й1").replace(/ju/g, "Й2").replace(/je/g, "Й3").replace(/j/g, "Й");
    if (uz) return s.replace(/./g, function(c){ return ({"Ч":"ch","Ш":"sh","КС":"ks","К":"k","С":"s","Х":"x","Ь":"x","В":"v","Ц":"ts",I:"i","Я":"ay","О":"oy","З":"z","Й":"y","1":"a","2":"u","3":"e","ä":"e","ö":"yo","ü":"yu",h:"x",c:"k",y:"yu"})[c] || c; }).replace(/([sz])\1+/g, "$1$1");
    s = s.replace(/Й1/g, "я").replace(/Й2/g, "ю").replace(/Й3/g, "е").replace(/(^|[aouäöüIЯОi])e/g, "$1э");
    return s.replace(/./g, function(c){ return ({"Ч":"ч","Ш":"ш","К":"к","С":"с","Х":"х","Ь":"хь","В":"в","Ц":"ц",I:"и","Я":"ай","О":"ой","З":"з","Й":"й","ä":"э","ö":"ё","ü":"ю",a:"а",b:"б",c:"к",d:"д",e:"е",f:"ф",g:"г",h:"х",i:"и",k:"к",l:"л",m:"м",n:"н",o:"о",p:"п",r:"р",t:"т",u:"у",y:"ю"})[c] || c; }).replace(/л(?=[^аеёиоуэюял]|$)/g, "ль").replace(/хь(?=[ие])/g, "х");
  }).join(" ");
}
function pron(lg, w, uz){ return lg === "ar" ? arab(w, uz) : lg === "es" ? span(w, uz) : lg === "de" ? germ(w, uz) : ""; }

/* ---------- острова ---------- */
var LG = {
  ar:{tag:["ar-SA","ar-001","ar-AE","ar-EG","ar"], abc:"ابتثجحخدذرزسشصضطظعغفقكلمنهوي", yes:["مُمْتَاز!","أَحْسَنْت!","جَيِّد!"], ic:"ع", c:"#1f9d6b", rtl:true},
  fr:{tag:["fr-FR","fr-CA","fr"], abc:"abcdefghijklmnopqrstuvwxyz", yes:["Excellent !","Très bien !","Bien joué !"], ic:"Fr", c:"#3565d8"},
  es:{tag:["es-ES","es-MX","es-US","es"], abc:"abcdefghijklmnñopqrstuvwxyz", yes:["¡Excelente!","¡Muy bien!","¡Buen trabajo!"], ic:"Es", c:"#d8572a"},
  pt:{tag:["pt-BR","pt-PT","pt"], abc:"abcdefghijklmnopqrstuvwxyz", yes:["Excelente!","Muito bem!","Bom trabalho!"], ic:"Pt", c:"#159a8c"},
  de:{tag:["de-DE","de-AT","de-CH","de"], abc:"abcdefghijklmnopqrstuvwxyzäöüß", yes:["Ausgezeichnet!","Sehr gut!","Gut gemacht!"], ic:"De", c:"#b8860b"}
};
var W = table(WORDS), Q = table(SENT), P = ABC.split("@");
function make(lg, n){
  var pre = lg + "-", list = [];
  function word(ic, w, ru, uz, kind, sen, en){ return [ic, w, ru, uz, kind, pron(lg, w), pron(lg, w, true), sen, lg === "ar" ? strip(w) : w.replace(ART[lg], ""), en]; }
  var B = P.filter(function(x){ return x.slice(0, 2) === lg; })[0].trim().split("\n").slice(1).map(function(l){ return l.split("|"); }), A0 = window.ISL[0], n0 = B.length, cnt = Math.ceil(n0 / (lg === "ar" ? 4 : 5)), at = 0, L = [];
  for (var i = 0; i < cnt; i++){
    var b = B.slice(at, at + Math.floor(n0 / cnt) + (i < n0 % cnt ? 1 : 0)), nm = lg === "ar" ? (at + 1) + "–" + (at + b.length) : b[0][0].toUpperCase() + "–" + b[b.length - 1][0].replace(/[^ß]/, function(c){ return c.toUpperCase(); }); at += b.length;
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
LG.of = function(sb){ return /^l-(ar|fr|es|pt|de)$/.test(sb || "") ? sb.slice(2) : ""; };
LG.all = ORD; LG.list = {};
ORD.forEach(function(lg, n){ LG.list[lg] = make(lg, n); });
window.LNGS = LG;
})();

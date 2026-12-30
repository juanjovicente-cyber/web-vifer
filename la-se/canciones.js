/* t título · c tipo (inf, nav, cla, pop) · l letra tradicional · p pista · bpm velocidad · n notas "nota:tiempos" (R = silencio)
   Solo obras tradicionales o de dominio público. Las que no tienen notas salen únicamente en el modo Letra. */
const CANCIONES=[
{t:'Cumpleaños feliz',w:['happy birthday',/happy birthday(?! mr)/i],c:'inf',p:'Se canta con la luz apagada y termina con alguien soplando.',bpm:120,n:'G4:.75 G4:.25 A4 G4 C5 B4:2 G4:.75 G4:.25 A4 G4 D5 C5:2 G4:.75 G4:.25 G5 E5 C5 B4 A4 F5:.75 F5:.25 E5 C5 D5 C5:2'},
{t:'Estrellita, ¿dónde estás?',c:'inf',p:'Una nana que pregunta por algo que brilla en el cielo.',bpm:120,n:'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2'},
{t:'Martinillo (Frère Jacques)',c:'inf',l:'Suena la campana, suena la campana: din, don, dan.',bpm:130,n:'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 C4 G3 C4:2 C4 G3 C4:2'},
{t:'Mambrú se fue a la guerra',c:'inf',l:'¡Qué dolor, qué dolor, qué pena! No sé cuándo vendrá.',bpm:120,n:'C4:.5 E4 E4:.5 E4:.5 D4:.5 E4:.5 F4:1.5 E4 E4:.5 D4 D4:.5 D4:.5 C4:.5 D4:.5 E4:1.5 C4 C4:.5 E4 E4:.5 E4:.5 D4:.5 E4:.5 F4:1.5 A4 A4:.5 G4:.5 G4:.5 G4:.5 F4 D4:.5 C4:1.5'},
{t:'En la granja de Pepito',c:'inf',p:'Cada estrofa añade un animal, y todos hacen su ruido. Ía, ía, o.',bpm:150,n:'F4 F4 F4 C4 D4 D4 C4:2 A4 A4 G4 G4 F4:3 C4 F4 F4 F4 C4 D4 D4 C4:2 A4 A4 G4 G4 F4:3'},
{t:'El puente de Londres se va a caer',c:'inf',p:'Canción infantil inglesa sobre algo que se derrumba encima del Támesis.',bpm:140,n:'G4:1.5 A4:.5 G4 F4 E4 F4 G4:2 D4 E4 F4:2 E4 F4 G4:2 G4:1.5 A4:.5 G4 F4 E4 F4 G4:2 D4:2 G4:2 E4 C4:3'},
{t:'Canción de cuna de Brahms',c:'cla',p:'La nana que suena en casi todos los móviles de cuna.',bpm:85,n:'E4:.5 E4:.5 G4:2 E4:.5 E4:.5 G4:2 E4:.5 G4:.5 C5 B4:1.5 A4:.5 A4 G4 D4:.5 E4:.5 F4:2 D4:.5 E4:.5 F4:2 D4:.5 F4:.5 B4:.5 A4:.5 G4 B4 C5:2'},
{t:'Un elefante se balanceaba',c:'inf',l:'Como veía que resistía, fue a llamar a otro…'},
{t:'El patio de mi casa',c:'inf',l:'Cuando llueve se moja, como los demás.'},
{t:'Cinco lobitos',c:'inf',l:'Blancos y negros, detrás de la escoba.'},
{t:'Debajo un botón',c:'inf',l:'Que encontró Martín, había un ratón. ¡Ay, qué chiquitín!'},
{t:'Cucú, cantaba la rana',c:'inf',l:'Pasó un caballero, de capa y sombrero.'},
{t:'Tengo una muñeca vestida de azul',c:'inf',l:'La saqué a paseo, se me constipó.'},
{t:'Al pasar la barca',c:'inf',l:'Las niñas bonitas no pagan dinero.'},
{t:'Al corro de la patata',c:'inf',l:'Lo que comen los señores: naranjitas y limones.'},
{t:'Que llueva, que llueva',c:'inf',l:'Los pajaritos cantan, las nubes se levantan.'},
{t:'Antón Pirulero',c:'inf',l:'Cada cual que atienda su juego, y el que no lo atienda pagará una prenda.'},
{t:'Estaba el señor don Gato',c:'inf',l:'Sentadito en su tejado, ha recibido una carta.'},
{t:'El cocherito leré',c:'inf',l:'Me dijo anoche que si quería montar en coche.'},
{t:'Vamos a contar mentiras',c:'inf',l:'Por el mar corren las liebres, por el monte las sardinas.'},
{t:'¿Dónde están las llaves?',c:'inf',l:'En el fondo del mar, matarile, rile, rile.'},
{t:'Los pollitos dicen',c:'inf',l:'Cuando tienen hambre, cuando tienen frío.'},
{t:'Estaba la pájara pinta',c:'inf',l:'Sentadita en el verde limón.'},
{t:'Noche de paz',w:['Stille Nacht',/stille nacht|silent night/i],c:'nav',l:'Todo duerme en derredor.',bpm:95,n:'G4:1.5 A4:.5 G4 E4:3 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 B4:3 C5:2 C5 G4:3'},
{t:'Navidad, Navidad (Jingle Bells)',w:['Jingle Bells',/jingle bells/i],c:'nav',p:'Nació en América para un paseo en trineo, con cascabeles.',bpm:180,n:'E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4 F4 F4 F4:1.5 F4:.5 F4 E4 E4 E4:.5 E4:.5 E4 D4 D4 E4 D4:2 G4:2'},
{t:'Adeste fideles',w:['Adeste Fideles',/adeste fideles/i],c:'nav',l:'Venite, adoremus; venite, adoremus.',bpm:115,n:'C5 C5:2 G4 C5 D5:2 G4:2 E5 D5 E5 F5 E5:2 D5 C5 C5:2 B4 A4 B4 C5 D5 E5 B4:2 A4:1.5 G4:.5 G4:3'},
{t:'Feliz Navidad en inglés (We Wish You a Merry Christmas)',w:['We Wish You a Merry Christmas',/we wish you/i],c:'nav',p:'Villancico inglés que termina deseando también un próspero año nuevo.',bpm:160,n:'G4 C5 C5:.5 D5:.5 C5:.5 B4:.5 A4 A4 A4 D5 D5:.5 E5:.5 D5:.5 C5:.5 B4 G4 G4 E5 E5:.5 F5:.5 E5:.5 D5:.5 C5 A4 G4:.5 G4:.5 A4 D5 B4 C5:2'},
{t:'Oh, árbol de Navidad (O Tannenbaum)',w:['Tannenbaum',/tannenbaum/i],c:'nav',p:'Villancico alemán dedicado a algo verde que llenamos de bolas.',bpm:100,n:'C4 F4:.75 F4:.25 F4:1.5 G4:.5 A4:.75 A4:.25 A4:1.5 A4:.5 G4:.5 A4:.5 Bb4 E4 G4 F4:2'},
{t:'Ya es Navidad (Deck the Halls)',w:['Deck the Halls',/deck the hall/i],c:'nav',p:'Villancico galés lleno de «fa, la, la, la, la».',bpm:170,n:'G4:1.5 F4:.5 E4 D4 C4 D4 E4 C4 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4 B3 C4:2'},
{t:'Canción del adiós (Auld Lang Syne)',w:['Auld Lang Syne',/auld lang syne/i],c:'nav',p:'Canción escocesa de despedida. En medio mundo suena en Nochevieja.',bpm:105,n:'C4 F4:1.5 F4:.5 F4 A4 G4:1.5 F4:.5 G4 A4 F4:1.5 F4:.5 A4 C5 D5:3 D5 C5:1.5 A4:.5 A4 F4 G4:1.5 F4:.5 G4 A4 F4:1.5 D4:.5 D4 C4 F4:3'},
{t:'Campana sobre campana',c:'nav',l:'Asómate a la ventana, verás al Niño en la cuna.'},
{t:'Los peces en el río',c:'nav',l:'La Virgen se está peinando entre cortina y cortina.'},
{t:'Ya vienen los Reyes Magos',c:'nav',l:'Caminito de Belén. ¡Olé, olé, Holanda y olé!'},
{t:'Fum, fum, fum',c:'nav',l:'Veinticinco de diciembre… ha nacido por amor el Niño Dios.'},
{t:'Himno a la alegría',w:['Ode to Joy',/ode to joy|anthem of europe|european anthem/i],c:'cla',p:'La compuso Beethoven y es el himno de Europa.',bpm:130,n:'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:2'},
{t:'Para Elisa',w:['Für Elise',/f(ü|u|ue)r elise/i],c:'cla',p:'La pieza de Beethoven que toca todo el que empieza piano.',bpm:140,n:'E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4 R:.5 C4:.5 E4:.5 A4:.5 B4 R:.5 E4:.5 G#4:.5 B4:.5 C5 R:.5 E4:.5 E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4 R:.5 C4:.5 E4:.5 A4:.5 B4 R:.5 E4:.5 C5:.5 B4:.5 A4:2'},
{t:'Quinta sinfonía de Beethoven',c:'cla',p:'Cuatro golpes: así llama el destino a la puerta.',bpm:200,n:'G4:.5 G4:.5 G4:.5 Eb4:3 R:.5 F4:.5 F4:.5 F4:.5 D4:3 R:.5 G4:.5 G4:.5 G4:.5 Eb4:.5 Ab4:.5 Ab4:.5 Ab4:.5 G4:.5 Eb5:.5 Eb5:.5 Eb5:.5 C5:2'},
{t:'La primavera de Vivaldi',c:'cla',p:'Violines de Venecia para la estación de las flores.',bpm:105,n:'E4 G#4 G#4 G#4 F#4:.5 E4:.5 B4:3 B4:.5 A4:.5 G#4 G#4 G#4 F#4:.5 E4:.5 B4:3 B4:.5 A4:.5 G#4 A4:.5 B4:.5 A4 G#4 F#4:2'},
{t:'Marcha del toreador (Carmen)',w:['Toreador',/toreador/i],c:'cla',p:'Ópera francesa, pero pasa en Sevilla y sale un torero.',bpm:115,n:'C5 D5:.75 C5:.25 A4 A4 A4:.75 G4:.25 A4:.75 Bb4:.25 A4:2 Bb4 G4:.75 C5:.25 A4:2 F4 D4:.75 G4:.25 C4:2'},
{t:'Obertura de Guillermo Tell',w:['William Tell',/william tell/i],c:'cla',p:'Música a todo galope para el arquero de la manzana.',bpm:140,n:'G4:.25 G4:.25 G4:.5 G4:.25 G4:.25 G4:.5 G4:.25 G4:.25 C5:.5 D5:.5 E5:.5 G4:.25 G4:.25 G4:.5 G4:.25 G4:.25 C5:.5 E5:.25 E5:.25 D5:.5 B4:.5 G4:.5 G4:.25 G4:.25 G4:.5 G4:.25 G4:.25 G4:.5 G4:.25 G4:.25 C5:.5 D5:.5 E5:.5 C5:.25 E5:.25 G5 F5:.25 E5:.25 D5:.25 C5:.5 E5:.5 C5:.5'},
{t:'La donna è mobile',w:['donna mobile',/donna .{1,2} ?mobile/i],c:'cla',p:'Verdi, tenor y mucho pulmón. Dice que la mujer es voluble.',bpm:80,n:'E5:.5 E5:.5 E5:.5 G5:.75 F5:.25 D5:.5 D5:.5 D5:.5 D5:.5 F5:.75 E5:.25 C5:.5 R:.5 E5:.5 E5:.5 E5:.5 G5:.75 F5:.25 D5:.5 D5:.5 D5:.5 D5:.5 F5:.75 E5:.25 C5:.5'},
{t:'Cancán de Offenbach',w:['can-can Offenbach',/can-?can/i],c:'cla',p:'París, faldas y piernas muy arriba.',bpm:190,n:'C4:2 D4:.5 F4:.5 E4:.5 D4:.5 G4 G4 G4:.5 A4:.5 E4:.5 F4:.5 D4 D4 D4:.5 F4:.5 E4:.5 D4:.5 C4:.5 C5:.5 B4:.5 A4:.5 G4:.5 F4:.5 E4:.5 D4:.5 C4:2'},
{t:'El lago de los cisnes',c:'cla',p:'Ballet de Chaikovski con muchas plumas blancas.',bpm:90,n:'E5:2 A4:.5 B4:.5 C5:.5 D5:.5 E5:1.5 C5:.5 E5:1.5 C5:.5 E5:1.5 A4:.5 C5:.5 A4:.5 F4:.5 C5:.5 A4:3'},
{t:'El Danubio azul',w:['Blue Danube',/blue danube|blauen donau/i],c:'cla',p:'El vals de Strauss del concierto de Año Nuevo.',bpm:165,n:'C4 C4 E4 G4 G4 G5 G5 R E5 E5 R R C4 C4 E4 G4 G4 G5 G5 R F5 F5 R R B3 B3 D4 A4 A4 A5 A5 R F5 F5 R R B3 B3 D4 A4 A4 A5 A5 R E5 E5'},
{t:'Marcha nupcial',w:['Bridal Chorus',/bridal chorus/i],c:'cla',p:'Todos se giran para ver entrar a alguien de blanco.',bpm:90,n:'C4 F4:.75 F4:.25 F4:2 C4 G4:.75 E4:.25 F4:2 C4 F4:.75 Bb4:.25 Bb4 A4:.5 G4:.5 F4 E4:.75 F4:.25 G4:2'},
{t:'Marcha turca de Mozart',w:['Turkish March Mozart',/mozart.*turkish|turkish.*mozart|alla turca/i],c:'cla',p:'Mozart al piano, imitando a los soldados de Estambul.',bpm:125,n:'B4:.25 A4:.25 G#4:.25 A4:.25 C5:.5 R:.5 D5:.25 C5:.25 B4:.25 C5:.25 E5:.5 R:.5 F5:.25 E5:.25 D#5:.25 E5:.25 B5:.25 A5:.25 G#5:.25 A5:.25 B5:.25 A5:.25 G#5:.25 A5:.25 C6'},
{t:'Pequeña serenata nocturna',c:'cla',p:'La serenata más famosa de Mozart.',bpm:135,n:'G4 R:.5 D4:.5 G4 R:.5 D4:.5 G4:.5 D4:.5 G4:.5 B4:.5 D5 R C5 R:.5 A4:.5 C5 R:.5 A4:.5 C5:.5 A4:.5 F#4:.5 A4:.5 D4'},
{t:'Minueto en sol',c:'cla',p:'Baile de salón con peluca, del cuaderno de Anna Magdalena Bach.',bpm:125,n:'D5 G4:.5 A4:.5 B4:.5 C5:.5 D5 G4 G4 E5 C5:.5 D5:.5 E5:.5 F#5:.5 G5 G4 G4'},
{t:'En la gruta del rey de la montaña',w:['Hall of the Mountain King',/mountain king/i],c:'cla',p:'Empieza de puntillas y acaba con los trols persiguiéndote. Es de Grieg.',bpm:135,n:'A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 C4:.5 E4 D#4:.5 B3:.5 D#4 D4:.5 Bb3:.5 D4 A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 C4:.5 E4:.5 A4:.5 G4:.5 E4:.5 C4:.5 E4:.5 G4:2'},
{t:'La cucaracha',w:['La Cucaracha',/cucaracha/i],c:'pop',l:'Ya no puede caminar, porque le faltan las dos patitas de atrás.',bpm:150,n:'C4:.5 C4:.5 C4:.5 F4:1.5 A4 C4:.5 C4:.5 C4:.5 F4:1.5 A4:2.5 F4 F4:.5 E4 E4:.5 D4:.5 D4:.5 C4:2.5 C4:.5 C4:.5 C4:.5 E4:1.5 G4 C4:.5 C4:.5 C4:.5 E4:1.5 G4:2.5 C5 D5:.5 C5 Bb4:.5 A4:.5 G4:.5 F4:2'},
{t:'La Marsellesa',w:['La Marseillaise',/marseillaise/i],c:'pop',p:'Un himno que se canta con un gallo en el pecho.',bpm:112,n:'G4:.25 G4:.75 G4:.25 C5 C5 D5 D5 G5:1.5 E5:.5 C5 E5:.75 C5:.25 A4 F5:2 D5:.75 B4:.25 C5:2'},
{t:'When the Saints Go Marching In',w:['Saints Go Marching In',/saints go marching/i],c:'pop',p:'Nueva Orleans, trompetas y santos desfilando.',bpm:180,n:'C4 E4 F4 G4:4 R C4 E4 F4 G4:4 R C4 E4 F4 G4:2 E4:2 C4:2 E4:2 D4:4'},
{t:'Oh! Susanna',w:['Oh Susanna',/oh.{0,3}susanna/i],c:'pop',p:'Un vaquero de Alabama con un banjo en la rodilla.',bpm:170,n:'C4:.5 D4:.5 E4 G4 G4:1.5 A4:.5 G4 E4 C4:1.5 D4:.5 E4 E4 D4 C4 D4:3 C4:.5 D4:.5 E4 G4 G4:1.5 A4:.5 G4 E4 C4:1.5 D4:.5 E4 E4 D4 D4 C4:3'},
{t:'The Entertainer (ragtime de El golpe)',w:['The Entertainer Joplin',/entertainer/i],c:'pop',p:'Piano de cine mudo. Sonaba con Paul Newman y Robert Redford.',bpm:150,n:'D4:.5 D#4:.5 E4:.5 C5 E4:.5 C5 E4:.5 C5:2.5 C5:.5 D5:.5 D#5:.5 E5:.5 C5:.5 D5:.5 E5 B4:.5 D5 C5:2'},
{t:'Cielito lindo',c:'pop',l:'Canta y no llores, porque cantando se alegran los corazones.'},
{t:'Asturias, patria querida',c:'pop',l:'Tengo de subir al árbol, tengo de coger la flor.'},
{t:'Eres alta y delgada',c:'pop',l:'Como tu madre, morena salada.'},
{t:'La Adelita',c:'pop',l:'Si se fuera con otro, la seguiría por tierra y por mar.'}
];
/* Solo para «Grabaciones reales»: w = [qué buscar en Wikimedia Commons, qué debe poner en el nombre del archivo] */
const GRABADAS=[
{t:'La cabalgata de las valquirias',w:['Ride of the Valkyries',/valkyries|walk.renritt/i]},
{t:'Claro de luna de Debussy',w:['Clair de lune Debussy',/clair de lune/i]},
{t:'Canon de Pachelbel',w:['Pachelbel Canon',/pachelbel.*[ck]anon|[ck]anon.*pachelbel/i]},
{t:'Tocata y fuga de Bach',w:['Toccata and Fugue D minor Bach',/toccata.*(565|d minor)/i]},
{t:'Marcha Radetzky',w:['Radetzky March',/radetzky/i]},
{t:'El vuelo del moscardón',w:['Flight of the Bumblebee',/bumble ?bee/i]},
{t:'Obertura 1812',w:['1812 Overture',/1812/i]},
{t:'Aleluya de Händel',w:['Hallelujah Chorus Handel',/hallelujah/i]},
{t:'Greensleeves',w:['Greensleeves',/greensleeves/i]},
{t:'Amazing Grace',w:['Amazing Grace',/amazing grace/i]},
{t:'Barras y estrellas',w:['Stars and Stripes Forever',/stripes forever/i]},
{t:'O sole mio',w:['O sole mio',/sole mio/i]},
{t:'Habanera de Carmen',w:['Habanera Carmen',/habanera/i]},
{t:'Cielito lindo',w:['Cielito Lindo',/cielito lindo/i]},
{t:'Ave María de Schubert',w:['Ave Maria Schubert',/ave maria/i]},
{t:'Himno de España (Marcha Real)',w:['Marcha Real',/marcha real/i]},
{t:'Suspiros de España',w:['Suspiros de España',/suspiros de espa/i]},
{t:'Asturias de Albéniz',w:['Asturias Albeniz',/asturias|leyenda/i]},
{t:'Recuerdos de la Alhambra',w:['Recuerdos de la Alhambra',/recuerdos de la alhambra/i]},
{t:'Funiculì, funiculà',w:['Funiculi Funicula',/funicul/i]},
{t:'Santa Lucía napolitana',w:['Santa Lucia Neapolitan',/santa lucia/i]},
{t:'La paloma',w:['La Paloma Yradier',/la paloma/i]},
{t:'Kalinka',w:['Kalinka',/kalinka/i]},
{t:'Así habló Zaratustra',w:['Also sprach Zarathustra Strauss',/zarathustra/i]},
{t:'Gymnopédie de Satie',w:['Gymnopedie Satie',/gymnop/i]},
{t:'Nocturno de Chopin',w:['Chopin Nocturne Op 9 No 2',/nocturne.*(9|e.flat)/i]}
];
/* Modo Tararear: solo títulos. Se pueden añadir o quitar líneas. */
const FAMOSAS=`La Macarena – Los del Río
Despacito – Luis Fonsi
Bailando – Enrique Iglesias
Waka Waka – Shakira
La bicicleta – Carlos Vives y Shakira
Vivir mi vida – Marc Anthony
La camisa negra – Juanes
Color esperanza – Diego Torres
Corazón partío – Alejandro Sanz
Hijo de la luna – Mecano
Me cuesta tanto olvidarte – Mecano
Entre dos tierras – Héroes del Silencio
Chica de ayer – Nacha Pop
La chispa adecuada – Héroes del Silencio
Escuela de calor – Radio Futura
Mediterráneo – Joan Manuel Serrat
Y nos dieron las diez – Joaquín Sabina
19 días y 500 noches – Joaquín Sabina
Libre – Nino Bravo
Un beso y una flor – Nino Bravo
Mi gran noche – Raphael
Escándalo – Raphael
Eres tú – Mocedades
La vida sigue igual – Julio Iglesias
Soy un truhán, soy un señor – Julio Iglesias
Como una ola – Rocío Jurado
Se nos rompió el amor – Rocío Jurado
Fiesta – Raffaella Carrà
Hay que venir al sur – Raffaella Carrà
Porompompero – Manolo Escobar
Mi carro – Manolo Escobar
Y viva España – Manolo Escobar
Paquito el chocolatero – Pasodoble
Suspiros de España – Pasodoble
Bamboleo – Gipsy Kings
Volando voy – Kiko Veneno / Camarón
Bulería, bulería – David Bisbal
Ave María – David Bisbal
Antes muerta que sencilla – María Isabel
Aserejé – Las Ketchup
Sobreviviré – Mónica Naranjo
A quién le importa – Alaska y Dinarama
Ni tú ni nadie – Alaska y Dinarama
Bailar pegados – Sergio Dalma
Resistiré – Dúo Dinámico
Quince años tiene mi amor – Dúo Dinámico
La flaca – Jarabe de Palo
Rosas – La Oreja de Van Gogh
La playa – La Oreja de Van Gogh
20 de enero – La Oreja de Van Gogh
Dulce locura – La Oreja de Van Gogh
Zapatillas – El Canto del Loco
Princesas – Pereza
Copenhague – Vetusta Morla
Que la detengan – David Civera
Tu calorro – Estopa
La raja de tu falda – Estopa
Marinero de luces – Isabel Pantoja
La barbacoa – Georgie Dann
El chiringuito – Georgie Dann
Los pajaritos – María Jesús y su acordeón
La bomba – King Africa
Danza Kuduro – Don Omar y Lucenzo
Gasolina – Daddy Yankee
La gozadera – Gente de Zona
SloMo – Chanel
Zorra – Nebulossa
Tití me preguntó – Bad Bunny
Malamente – Rosalía
Despechá – Rosalía
Oye cómo va – Santana
La bamba – Ritchie Valens
Guantanamera – Celia Cruz
La vida es un carnaval – Celia Cruz
Bésame mucho – Consuelo Velázquez
El rey – Vicente Fernández
Yellow Submarine – The Beatles
Hey Jude – The Beatles
We Will Rock You – Queen
Bohemian Rhapsody – Queen
We Are the Champions – Queen
Dancing Queen – ABBA
Mamma Mia – ABBA
Thriller – Michael Jackson
Billie Jean – Michael Jackson
Eye of the Tiger – Survivor
The Final Countdown – Europe
YMCA – Village People
I Will Survive – Gloria Gaynor
Stayin' Alive – Bee Gees
Highway to Hell – AC/DC
Smoke on the Water – Deep Purple
Seven Nation Army – The White Stripes
Happy – Pharrell Williams
Shape of You – Ed Sheeran
Flowers – Miley Cyrus
Viva la vida – Coldplay
All I Want for Christmas Is You – Mariah Carey
Baby Shark – Pinkfong
La vaca lechera – Canción popular
Hola, don Pepito – Los Payasos de la Tele
La gallina Turuleca – Los Payasos de la Tele
Susanita tiene un ratón – Los Payasos de la Tele
Había una vez un circo – Los Payasos de la Tele`.split('\n');

/* Éxitos conocidos por pistas, para el modo «Éxitos con pistas»: h = [difícil, media, fácil]. Sin letra ni música. */
const EXITOS=[
['La Macarena','Es de los noventa y se baila casi sin moverse del sitio.','Un brazo, luego el otro, manos a la cabeza y media vuelta.','La cantan Los del Río.'],
['Despacito','Es de 2017 y su vídeo se grabó en un barrio de San Juan de Puerto Rico.','El título pide no tener ninguna prisa.','La canta Luis Fonsi con Daddy Yankee.'],
['Waka Waka','Sonó en todo el mundo durante el verano de 2010.','Es la canción del Mundial de Sudáfrica, el que ganó España.','La canta Shakira.'],
['Aserejé','Fue la canción del verano de 2002 y tenía su propio baile.','El estribillo no significa nada: imita un rap en inglés.','La cantan tres hermanas cordobesas, Las Ketchup.'],
['Hijo de la luna','Es de los ochenta y cuenta una leyenda triste.','Sale una mujer gitana, un niño muy blanco y un astro que quiere ser madre.','Es de Mecano.'],
['Mediterráneo','Es de 1971 y muchas encuestas la eligen mejor canción española.','Está dedicada a un mar.','La canta Joan Manuel Serrat.'],
['Resistiré','Es de los ochenta, pero volvió con fuerza en 2020.','La gente la cantaba en los balcones durante el confinamiento.','Es del Dúo Dinámico.'],
['Libre','Es de los setenta y su título tiene una sola palabra.','Habla de volar sin ataduras, como un pájaro.','La canta Nino Bravo.'],
['Mi gran noche','Es de los sesenta y todavía suena en todas las bodas.','También da título a una película de Álex de la Iglesia.','La canta Raphael.'],
['Eres tú','Quedó segunda en Eurovisión en 1973.','El título son dos palabras y se lo dice a otra persona.','La cantan Mocedades.'],
['Corazón partío','Es de 1997 y tiene aire flamenco.','El título habla de un desamor que lo ha dejado roto.','La canta Alejandro Sanz.'],
['La flaca','Es de los noventa y nació de un viaje a Cuba.','El título describe a una mujer delgada.','Es de Jarabe de Palo.'],
['Chica de ayer','Es un himno de la movida madrileña, de 1980.','El título junta a una joven y el pasado.','Es de Nacha Pop, con Antonio Vega.'],
['A quién le importa','Es de los ochenta y es un himno a ser uno mismo.','El título es una pregunta para quienes critican.','Es de Alaska y Dinarama.'],
['Bamboleo','Es de los ochenta: rumba con muchas guitarras y muchas palmas.','El título es un balanceo.','Es de los Gipsy Kings.'],
['Color esperanza','Es de 2001 y se canta en colegios y actos solidarios.','El título pinta de un tono optimista.','La canta el argentino Diego Torres.'],
['La camisa negra','Es de un cantante colombiano y sonó mucho en 2005.','El título es una prenda, y va de luto.','La canta Juanes.'],
['Antes muerta que sencilla','Ganó un festival para niños en 2004.','Va de una niña muy presumida.','La canta María Isabel, de Ayamonte.'],
['Danza Kuduro','Es de 2010 y mezcla español y portugués.','Suena en una película de coches de Fast and Furious.','La cantan Don Omar y Lucenzo.'],
['Gasolina','Con ella el reguetón llegó a medio mundo.','El título se compra por litros.','La canta Daddy Yankee.'],
['SloMo','Quedó tercera en Eurovisión en 2022.','El título significa «cámara lenta», abreviado y en inglés.','La canta Chanel.'],
['Zorra','Fue a Eurovisión en 2024 y dio mucho que hablar.','El título es un animal, y también un insulto que quieren cambiar de sentido.','Es de Nebulossa.'],
['Malamente','Es de 2018 y mezcla flamenco y sonido urbano.','El título es un adverbio: las cosas no van bien.','La canta Rosalía.'],
['Despechá','Fue canción del verano en 2022, con aire de merengue.','El título habla de alguien dolida que sale a bailar.','La canta Rosalía.'],
['Bailar pegados','Fue a Eurovisión en 1991.','El título explica cómo se bailan las lentas.','La canta Sergio Dalma.'],
['La bamba','Viene de una canción tradicional de Veracruz.','En 1958 la convirtió en rock un chico de diecisiete años.','La versión famosa es de Ritchie Valens.'],
['Paquito el chocolatero','Es un pasodoble de 1937 y no necesita letra.','Todos en fila, agarrados, adelante y atrás.','El título lleva un nombre propio y un oficio muy dulce.'],
['Los pajaritos','Se baila moviendo los codos como si fueran alas.','No falta en hoteles de playa y banquetes.','La toca María Jesús con su acordeón.'],
['La barbacoa','Fue canción del verano en los noventa.','El título es una comida al aire libre, con brasas.','La canta Georgie Dann.'],
['Susanita tiene un ratón','La cantaban en la tele unos payasos.','Su protagonista come chocolate y turrón.','La niña del título tiene un roedor de mascota.'],
['Hola, don Pepito','La cantaban en la tele unos payasos.','Son dos señores que se saludan muy educados.','El otro señor se llama don José.'],
['We Will Rock You','Es de 1977 y suena en los estadios.','Empieza con dos pisotones y una palmada.','Es de Queen.'],
['Bohemian Rhapsody','Dura casi seis minutos y en medio hay una ópera.','También da título a una película de 2018.','Es de Queen.'],
['Yellow Submarine','Es de los sesenta y también es una película de dibujos.','El título es una nave de color amarillo que va bajo el agua.','Es de los Beatles.'],
['Dancing Queen','Es de los setenta y viene de Suecia.','Su protagonista tiene diecisiete años y es la reina de la pista.','Es de ABBA.'],
['Thriller','Su vídeo dura casi catorce minutos.','Hay zombis bailando y una chaqueta roja.','La canta Michael Jackson.'],
['The Final Countdown','Es de 1986 y empieza con unos teclados inconfundibles.','El título es una cuenta atrás.','Es del grupo sueco Europe.'],
['YMCA','Es de 1978 y se baila haciendo letras con los brazos.','El título son cuatro letras.','Es de Village People, los del indio, el policía y el obrero.'],
['Eye of the Tiger','Es de 1982 y se usa para entrenar.','Suena en la tercera película de Rocky.','El título es el ojo de un felino con rayas.'],
['Happy','Es de 2013 y salió en Gru 2.','El título es una emoción, en inglés, y se acompaña con palmas.','La canta Pharrell Williams.'],
['All I Want for Christmas Is You','Es de 1994 y vuelve cada diciembre.','Solo pide un regalo, y es una persona.','La canta Mariah Carey.'],
['My Heart Will Go On','Es de 1997 y empieza con una flauta.','Suena en una película con un barco y un iceberg.','La canta Céline Dion.'],
['Viva la vida','Es de 2008; el título está en español, pero la letra en inglés.','El título viene de un cuadro de Frida Kahlo.','Es de Coldplay.'],
['Baby Shark','Los niños pequeños la piden una y otra vez.','Sale toda la familia, y todos tienen muchos dientes.','El título es la cría de un tiburón.'],
['Flowers','Es de 2023 y habla de quererse a uno mismo.','El título es algo que se compra en una floristería.','La canta Miley Cyrus.']
].map(([t,...h])=>({t,h,c:'exi'}));

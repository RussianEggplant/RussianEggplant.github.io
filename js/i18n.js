/* Mango Egg site translations: English, Español, Português, Français, Deutsch, Русский.
   The site's language choice is shared with the three games. */
(function () {
  var LANGS = [['en', 'English'], ['es', 'Español'], ['pt', 'Português'], ['fr', 'Français'], ['de', 'Deutsch'], ['ru', 'Русский']];
  var CODES = LANGS.map(function (l) { return l[0]; });

  /* English text → [es, pt, fr, de, ru] */
  var D = {
    /* menu + hero */
    'GAMES': ['JUEGOS', 'JOGOS', 'JEUX', 'SPIELE', 'ИГРЫ'],
    'ABOUT': ['SOBRE MÍ', 'SOBRE', 'À PROPOS', 'ÜBER MICH', 'ОБО МНЕ'],
    'LINKS': ['ENLACES', 'LINKS', 'LIENS', 'LINKS', 'ССЫЛКИ'],
    'SIGN IN': ['INICIAR SESIÓN', 'ENTRAR', 'CONNEXION', 'ANMELDEN', 'ВОЙТИ'],
    'MY ACCOUNT': ['MI CUENTA', 'MINHA CONTA', 'MON COMPTE', 'MEIN KONTO', 'МОЙ АККАУНТ'],
    'GAME DEV · CO-FOUNDER OF MANGO EGG': ['DESARROLLADOR DE JUEGOS · COFUNDADOR DE MANGO EGG', 'DEV DE JOGOS · COFUNDADOR DA MANGO EGG', 'DÉVELOPPEUR DE JEUX · COFONDATEUR DE MANGO EGG', 'SPIELENTWICKLER · MITGRÜNDER VON MANGO EGG', 'РАЗРАБОТЧИК ИГР · СООСНОВАТЕЛЬ MANGO EGG'],
    'I make small pixel games you can play right in your browser: dungeons, towers and falling blocks, all lit by lantern light.': [
      'Hago pequeños juegos de píxeles que puedes jugar directamente en tu navegador: mazmorras, torres y bloques que caen, todo a la luz de una linterna.',
      'Faço pequenos jogos em pixel que você joga direto no navegador: masmorras, torres e blocos caindo, tudo à luz de lanterna.',
      'Je crée de petits jeux en pixel art jouables directement dans ton navigateur : donjons, tours et blocs qui tombent, le tout éclairé à la lanterne.',
      'Ich mache kleine Pixelspiele, die du direkt im Browser spielen kannst: Dungeons, Türme und fallende Blöcke, alles im Licht einer Laterne.',
      'Я делаю небольшие пиксельные игры, в которые можно играть прямо в браузере: подземелья, башни и падающие блоки при свете фонаря.'],
    'PLAY MY GAMES': ['JUGAR MIS JUEGOS', 'JOGAR MEUS JOGOS', 'JOUER À MES JEUX', 'MEINE SPIELE', 'ИГРАТЬ'],
    '▶ PRESS START': ['▶ PULSA START', '▶ APERTE START', '▶ APPUIE SUR START', '▶ START DRÜCKEN', '▶ НАЖМИ СТАРТ'],
    /* Lanternfall */
    'FEATURED · WINDOWS DESKTOP GAME': ['DESTACADO · JUEGO PARA WINDOWS', 'DESTAQUE · JOGO PARA WINDOWS', 'À LA UNE · JEU POUR WINDOWS', 'IM FOKUS · SPIEL FÜR WINDOWS', 'ГЛАВНОЕ · ИГРА ДЛЯ WINDOWS'],
    'A DESCENT INTO THE DARK': ['UN DESCENSO A LA OSCURIDAD', 'UMA DESCIDA À ESCURIDÃO', 'UNE DESCENTE DANS LES TÉNÈBRES', 'EIN ABSTIEG INS DUNKEL', 'СПУСК ВО ТЬМУ'],
    'A turn-based RPG where you only live one life. A meteor has fallen, and the evil forces of Osgannoth are stirring in the dark beneath the kingdom. Can you save it?': [
      'Un RPG por turnos donde solo tienes una vida. Ha caído un meteorito y las fuerzas malignas de Osgannoth despiertan en la oscuridad bajo el reino. ¿Podrás salvarlo?',
      'Um RPG por turnos em que você só tem uma vida. Um meteoro caiu e as forças malignas de Osgannoth despertam na escuridão sob o reino. Você consegue salvá-lo?',
      'Un RPG au tour par tour où tu n’as qu’une seule vie. Une météorite est tombée et les forces maléfiques d’Osgannoth s’éveillent dans les ténèbres sous le royaume. Sauras-tu le sauver ?',
      'Ein rundenbasiertes RPG, in dem du nur ein Leben hast. Ein Meteor ist eingeschlagen, und die bösen Mächte von Osgannoth regen sich im Dunkel unter dem Königreich. Kannst du es retten?',
      'Пошаговая RPG, где у тебя только одна жизнь. Упал метеорит, и злые силы Осганнота пробуждаются во тьме под королевством. Сможешь ли ты его спасти?'],
    'Lanternfall is a top-down dungeon crawler where nothing moves until you do. Every step, fight or escape is your call, and one death ends it all, so think before you act.': [
      'Lanternfall es un dungeon crawler con vista cenital donde nada se mueve hasta que tú lo haces. Cada paso, combate o huida depende de ti, y una sola muerte lo acaba todo, así que piensa antes de actuar.',
      'Lanternfall é um dungeon crawler visto de cima em que nada se move até você se mover. Cada passo, luta ou fuga é decisão sua, e uma morte acaba com tudo, então pense antes de agir.',
      'Lanternfall est un dungeon crawler en vue de dessus où rien ne bouge tant que tu ne bouges pas. Chaque pas, combat ou fuite est ton choix, et une seule mort met fin à tout : réfléchis avant d’agir.',
      'Lanternfall ist ein Dungeon-Crawler von oben, in dem sich nichts bewegt, bis du es tust. Jeder Schritt, Kampf oder Fluchtversuch ist deine Entscheidung, und ein Tod beendet alles – also denk nach, bevor du handelst.',
      'Lanternfall — подземелье с видом сверху, где ничто не движется, пока не двинешься ты. Каждый шаг, бой или побег — твой выбор, а одна смерть заканчивает всё, так что думай, прежде чем действовать.'],
    'DOWNLOAD FOR WINDOWS': ['DESCARGAR PARA WINDOWS', 'BAIXAR PARA WINDOWS', 'TÉLÉCHARGER POUR WINDOWS', 'FÜR WINDOWS LADEN', 'СКАЧАТЬ ДЛЯ WINDOWS'],
    '3 CLASSES': ['3 CLASES', '3 CLASSES', '3 CLASSES', '3 KLASSEN', '3 КЛАССА'],
    'Play as a Warrior, Mage or Rogue. Each class fights its own way.': ['Juega como Guerrero, Mago o Pícaro. Cada clase lucha a su manera.', 'Jogue como Guerreiro, Mago ou Ladino. Cada classe luta do seu jeito.', 'Joue Guerrier, Mage ou Voleur. Chaque classe se bat à sa façon.', 'Spiele als Krieger, Magier oder Schurke. Jede Klasse kämpft auf ihre eigene Art.', 'Играй за Воина, Мага или Разбойника. Каждый класс сражается по-своему.'],
    'SPECIALIZE AT LV 10': ['ESPECIALÍZATE EN NV 10', 'ESPECIALIZE NO NV 10', 'SPÉCIALISE-TOI AU NIV. 10', 'SPEZIALISIERUNG AB STUFE 10', 'СПЕЦИАЛИЗАЦИЯ НА 10 УР.'],
    'Reach level 10 and pick your path. Three specializations per class, each with its own abilities and playstyle.': ['Llega al nivel 10 y elige tu camino. Tres especializaciones por clase, cada una con sus propias habilidades y estilo de juego.', 'Chegue ao nível 10 e escolha seu caminho. Três especializações por classe, cada uma com habilidades e estilo próprios.', 'Atteins le niveau 10 et choisis ta voie. Trois spécialisations par classe, chacune avec ses capacités et son style de jeu.', 'Erreiche Stufe 10 und wähle deinen Weg. Drei Spezialisierungen pro Klasse, jede mit eigenen Fähigkeiten und Spielstil.', 'Достигни 10 уровня и выбери свой путь. По три специализации на класс, у каждой свои умения и стиль игры.'],
    'GO DEEPER': ['MÁS PROFUNDO', 'MAIS FUNDO', 'TOUJOURS PLUS BAS', 'TIEFER HINAB', 'ВСЁ ГЛУБЖЕ'],
    'Fight goblins, rats, bats and dragonkin floor by floor, and face the bosses waiting deeper in the dark.': ['Lucha contra goblins, ratas, murciélagos y dracónidos piso a piso, y enfréntate a los jefes que esperan en lo más profundo.', 'Enfrente goblins, ratos, morcegos e dracônicos andar por andar, e encare os chefes que esperam nas profundezas.', 'Affronte gobelins, rats, chauves-souris et drakéides étage après étage, et les boss qui t’attendent dans les profondeurs.', 'Kämpfe Etage für Etage gegen Goblins, Ratten, Fledermäuse und Drachenbrut und stelle dich den Bossen, die tief im Dunkel warten.', 'Сражайся с гоблинами, крысами, летучими мышами и драконидами этаж за этажом и с боссами, что ждут глубже во тьме.'],
    "THE ELDER'S QUESTS": ['LAS MISIONES DEL ANCIANO', 'AS MISSÕES DO ANCIÃO', 'LES QUÊTES DE L’ANCIEN', 'DIE QUESTS DES ÄLTESTEN', 'ЗАДАНИЯ СТАРЕЙШИНЫ'],
    'Visit the Elder and his crystal ball for quests that earn extra XP on your way down.': ['Visita al Anciano y su bola de cristal para conseguir misiones que dan XP extra en tu descenso.', 'Visite o Ancião e sua bola de cristal para pegar missões que dão XP extra na descida.', 'Rends visite à l’Ancien et à sa boule de cristal pour des quêtes qui rapportent de l’XP en plus.', 'Besuche den Ältesten und seine Kristallkugel für Quests, die dir unterwegs Extra-EP bringen.', 'Загляни к Старейшине и его хрустальному шару за заданиями, дающими дополнительный опыт.'],
    'GET LANTERNFALL': ['CONSIGUE LANTERNFALL', 'PEGUE LANTERNFALL', 'OBTENIR LANTERNFALL', 'LANTERNFALL HOLEN', 'ПОЛУЧИТЬ LANTERNFALL'],
    "For Windows. It updates itself, so you'll always have the latest version.": ['Para Windows. Se actualiza solo, así que siempre tendrás la última versión.', 'Para Windows. Ele se atualiza sozinho, então você sempre terá a versão mais nova.', 'Pour Windows. Il se met à jour tout seul : tu auras toujours la dernière version.', 'Für Windows. Es aktualisiert sich selbst, du hast also immer die neueste Version.', 'Для Windows. Обновляется сам, так что у тебя всегда будет последняя версия.'],
    'DOWNLOAD .EXE': ['DESCARGAR .EXE', 'BAIXAR .EXE', 'TÉLÉCHARGER .EXE', '.EXE LADEN', 'СКАЧАТЬ .EXE'],
    /* games */
    'READY': ['LISTO', 'PRONTO', 'PRÊT', 'BEREIT', 'ГОТОВО'],
    'IN THE WORKS': ['EN DESARROLLO', 'EM PRODUÇÃO', 'EN COURS', 'IN ARBEIT', 'В РАБОТЕ'],
    'COMING SOON': ['PRÓXIMAMENTE', 'EM BREVE', 'BIENTÔT', 'BALD', 'СКОРО'],
    'PLAY': ['JUGAR', 'JOGAR', 'JOUER', 'SPIELEN', 'ИГРАТЬ'],
    'Grab the key, beat the 10-second clock. Bosses, 30+ skins and an Endless Climb mode.': ['Agarra la llave y vence al reloj de 10 segundos. Jefes, más de 30 skins y un modo Ascenso Infinito.', 'Pegue a chave e vença o relógio de 10 segundos. Chefes, mais de 30 skins e um modo Escalada Infinita.', 'Attrape la clé et bats le chrono de 10 secondes. Des boss, plus de 30 skins et un mode Ascension Infinie.', 'Schnapp dir den Schlüssel und schlag die 10-Sekunden-Uhr. Bosse, über 30 Skins und ein Endlos-Aufstieg-Modus.', 'Хватай ключ и успей за 10 секунд. Боссы, 30+ скинов и режим бесконечного подъёма.'],
    'Carry your lantern up an endless tower while the darkness rises behind you.': ['Lleva tu linterna por una torre infinita mientras la oscuridad sube tras de ti.', 'Leve sua lanterna por uma torre sem fim enquanto a escuridão sobe atrás de você.', 'Monte ta lanterne au sommet d’une tour sans fin pendant que les ténèbres montent derrière toi.', 'Trag deine Laterne einen endlosen Turm hinauf, während die Dunkelheit hinter dir steigt.', 'Неси фонарь вверх по бесконечной башне, пока за тобой поднимается тьма.'],
    'Falling-block puzzles meet RPG fights. Every line you clear hits the monster. Climb floors, beat bosses, unlock heroes.': ['Puzles de bloques que caen con combates de RPG. Cada línea que completas golpea al monstruo. Sube pisos, vence jefes y desbloquea héroes.', 'Quebra-cabeça de blocos caindo com lutas de RPG. Cada linha que você limpa acerta o monstro. Suba andares, vença chefes, libere heróis.', 'Des blocs qui tombent et des combats de RPG. Chaque ligne effacée frappe le monstre. Monte les étages, bats les boss, débloque des héros.', 'Fallende Blöcke treffen auf RPG-Kämpfe. Jede Reihe, die du räumst, trifft das Monster. Steig auf, besiege Bosse, schalte Helden frei.', 'Падающие блоки и RPG-бои. Каждая собранная линия бьёт монстра. Поднимайся по этажам, побеждай боссов, открывай героев.'],
    /* about + footer */
    'WHO I AM': ['QUIÉN SOY', 'QUEM SOU', 'QUI JE SUIS', 'WER ICH BIN', 'КТО Я'],
    "I'm RussianEggplant. I build retro-style pixel games, and when I'm not making games I'm beatboxing or stacking Tetris blocks.": ['Soy RussianEggplant. Hago juegos de píxeles de estilo retro y, cuando no estoy haciendo juegos, hago beatbox o apilo bloques de Tetris.', 'Eu sou RussianEggplant. Faço jogos em pixel com estilo retrô e, quando não estou fazendo jogos, estou fazendo beatbox ou empilhando blocos de Tetris.', 'Je suis RussianEggplant. Je crée des jeux en pixel art au style rétro, et quand je ne fais pas de jeux, je fais du beatbox ou j’empile des blocs de Tetris.', 'Ich bin RussianEggplant. Ich baue Pixelspiele im Retro-Stil, und wenn ich keine Spiele mache, beatboxe ich oder stapele Tetris-Blöcke.', 'Я RussianEggplant. Делаю пиксельные игры в ретро-стиле, а когда не делаю игры — битбоксю или складываю блоки в Тетрисе.'],
    'Mango Egg is the game studio I run with my brother. Every one of our games opens with the same credit: a Mango Egg game.': ['Mango Egg es el estudio de juegos que llevo con mi hermano. Todos nuestros juegos empiezan con el mismo crédito: un juego de Mango Egg.', 'Mango Egg é o estúdio de jogos que eu toco com meu irmão. Todos os nossos jogos abrem com o mesmo crédito: um jogo da Mango Egg.', 'Mango Egg est le studio de jeux que je dirige avec mon frère. Tous nos jeux s’ouvrent sur la même mention : un jeu Mango Egg.', 'Mango Egg ist das Spielestudio, das ich mit meinem Bruder führe. Jedes unserer Spiele beginnt mit demselben Abspann: ein Mango-Egg-Spiel.', 'Mango Egg — игровая студия, которую я веду вместе с братом. Каждая наша игра начинается с одной и той же надписи: игра Mango Egg.'],
    'DOWNLOAD LANTERNFALL': ['DESCARGAR LANTERNFALL', 'BAIXAR LANTERNFALL', 'TÉLÉCHARGER LANTERNFALL', 'LANTERNFALL LADEN', 'СКАЧАТЬ LANTERNFALL'],
    '© 2026 RUSSIANEGGPLANT · A MANGO EGG GAME DEV': ['© 2026 RUSSIANEGGPLANT · DESARROLLADOR DE MANGO EGG', '© 2026 RUSSIANEGGPLANT · DEV DA MANGO EGG', '© 2026 RUSSIANEGGPLANT · DÉVELOPPEUR CHEZ MANGO EGG', '© 2026 RUSSIANEGGPLANT · ENTWICKLER BEI MANGO EGG', '© 2026 RUSSIANEGGPLANT · РАЗРАБОТЧИК MANGO EGG'],
    '▶ PLAY PUBLIC DOMAIN BRAWL': ['▶ JUGAR PUBLIC DOMAIN BRAWL', '▶ JOGAR PUBLIC DOMAIN BRAWL', '▶ JOUER À PUBLIC DOMAIN BRAWL', '▶ PUBLIC DOMAIN BRAWL SPIELEN', '▶ ИГРАТЬ В PUBLIC DOMAIN BRAWL'],
    'A MANGO EGG GAME DEV': ['DESARROLLADOR DE MANGO EGG', 'DEV DA MANGO EGG', 'DÉVELOPPEUR CHEZ MANGO EGG', 'ENTWICKLER BEI MANGO EGG', 'РАЗРАБОТЧИК MANGO EGG'],
    'LANGUAGE': ['IDIOMA', 'IDIOMA', 'LANGUE', 'SPRACHE', 'ЯЗЫК'],
    /* high scores */
    'HIGH SCORES': ['RÉCORDS', 'RECORDES', 'MEILLEURS SCORES', 'BESTENLISTE', 'РЕКОРДЫ'],
    'LOADING...': ['CARGANDO...', 'CARREGANDO...', 'CHARGEMENT...', 'LÄDT...', 'ЗАГРУЗКА...'],
    'NO SCORES YET. BE THE FIRST!': ['AÚN NO HAY RÉCORDS. ¡SÉ EL PRIMERO!', 'AINDA SEM RECORDES. SEJA O PRIMEIRO!', 'PAS ENCORE DE SCORES. SOIS LE PREMIER !', 'NOCH KEINE PUNKTE. SEI DER ERSTE!', 'РЕКОРДОВ ПОКА НЕТ. БУДЬ ПЕРВЫМ!'],
    'SCORES UNAVAILABLE RIGHT NOW': ['RÉCORDS NO DISPONIBLES AHORA', 'RECORDES INDISPONÍVEIS AGORA', 'SCORES INDISPONIBLES POUR L’INSTANT', 'BESTENLISTE GERADE NICHT VERFÜGBAR', 'РЕКОРДЫ СЕЙЧАС НЕДОСТУПНЫ'],
    'Deepest Floor': ['Piso más profundo', 'Andar mais fundo', 'Étage le plus bas', 'Tiefste Etage', 'Самый глубокий этаж'],
    'Endless Climb': ['Ascenso infinito', 'Escalada infinita', 'Ascension infinie', 'Endlos-Aufstieg', 'Бесконечный подъём'],
    'Furthest Climb': ['Ascenso más alto', 'Maior escalada', 'Plus haute ascension', 'Höchster Aufstieg', 'Самый высокий подъём'],
    'Total Embers': ['Brasas totales', 'Brasas totais', 'Braises totales', 'Glut gesamt', 'Всего угольков'],
    'Endless Score': ['Puntuación infinita', 'Pontuação infinita', 'Score infini', 'Endlos-Punkte', 'Бесконечный счёт'],
    'YOUR HIGH SCORE NAME': ['TU NOMBRE PARA RÉCORDS', 'SEU NOME NOS RECORDES', 'TON NOM POUR LES SCORES', 'DEIN NAME FÜR DIE BESTENLISTE', 'ТВОЁ ИМЯ В РЕКОРДАХ'],
    'SAVE': ['GUARDAR', 'SALVAR', 'ENREGISTRER', 'SPEICHERN', 'СОХРАНИТЬ'],
    'SAVED! Your next new best will be posted as {name}.': ['¡GUARDADO! Tu próximo récord se publicará como {name}.', 'SALVO! Seu próximo recorde será publicado como {name}.', 'ENREGISTRÉ ! Ton prochain record sera publié sous le nom {name}.', 'GESPEICHERT! Dein nächster Rekord wird als {name} gepostet.', 'СОХРАНЕНО! Следующий рекорд будет опубликован как {name}.'],
    "That name isn't allowed. Try another one.": ['Ese nombre no está permitido. Prueba otro.', 'Esse nome não é permitido. Tente outro.', 'Ce nom n’est pas autorisé. Essaie-en un autre.', 'Dieser Name ist nicht erlaubt. Versuch einen anderen.', 'Это имя запрещено. Попробуй другое.'],
    "That name isn't allowed. Try another one:": ['Ese nombre no está permitido. Prueba otro:', 'Esse nome não é permitido. Tente outro:', 'Ce nom n’est pas autorisé. Essaie-en un autre :', 'Dieser Name ist nicht erlaubt. Versuch einen anderen:', 'Это имя запрещено. Попробуй другое:'],
    'SIGNED IN AS': ['SESIÓN INICIADA COMO', 'CONECTADO COMO', 'CONNECTÉ EN TANT QUE', 'ANGEMELDET ALS', 'ВЫ ВОШЛИ КАК'],
    'Your new bests post automatically.': ['Tus nuevos récords se publican solos.', 'Seus novos recordes são publicados sozinhos.', 'Tes nouveaux records sont publiés automatiquement.', 'Deine neuen Rekorde werden automatisch gepostet.', 'Твои новые рекорды публикуются автоматически.'],
    'Account': ['Cuenta', 'Conta', 'Compte', 'Konto', 'Аккаунт'],
    'NEW BEST! Enter a name for the online high scores:': ['¡NUEVO RÉCORD! Escribe un nombre para los récords en línea:', 'NOVO RECORDE! Digite um nome para os recordes online:', 'NOUVEAU RECORD ! Entre un nom pour les scores en ligne :', 'NEUER REKORD! Gib einen Namen für die Online-Bestenliste ein:', 'НОВЫЙ РЕКОРД! Введи имя для онлайн-таблицы:'],
    'Have an account?': ['¿Tienes cuenta?', 'Tem uma conta?', 'Tu as un compte ?', 'Du hast ein Konto?', 'Есть аккаунт?'],
    'Sign in': ['Inicia sesión', 'Entre', 'Connecte-toi', 'Melde dich an', 'Войди'],
    'to post with your claimed name ★': ['para publicar con tu nombre reservado ★', 'para publicar com seu nome registrado ★', 'pour publier avec ton nom réservé ★', 'um mit deinem eigenen Namen zu posten ★', 'чтобы публиковать под своим именем ★'],
    'NOT NOW': ['AHORA NO', 'AGORA NÃO', 'PAS MAINTENANT', 'NICHT JETZT', 'НЕ СЕЙЧАС'],
    '"{name}" is claimed by a player. Sign in or pick another:': ['"{name}" ya pertenece a un jugador. Inicia sesión o elige otro:', '"{name}" já pertence a um jogador. Entre ou escolha outro:', '« {name} » appartient à un joueur. Connecte-toi ou choisis-en un autre :', '„{name}“ gehört schon einem Spieler. Melde dich an oder wähle einen anderen:', '«{name}» уже занято игроком. Войди или выбери другое:'],
    '"{name}" belongs to a player account. Sign in or pick another name.': ['"{name}" pertenece a una cuenta. Inicia sesión o elige otro nombre.', '"{name}" pertence a uma conta. Entre ou escolha outro nome.', '« {name} » appartient à un compte. Connecte-toi ou choisis un autre nom.', '„{name}“ gehört zu einem Konto. Melde dich an oder wähle einen anderen Namen.', '«{name}» принадлежит аккаунту. Войди или выбери другое имя.'],
    '★ SCORE POSTED: {score} · {cat} as {name}': ['★ RÉCORD PUBLICADO: {score} · {cat} como {name}', '★ RECORDE PUBLICADO: {score} · {cat} como {name}', '★ SCORE PUBLIÉ : {score} · {cat} par {name}', '★ PUNKTE GEPOSTET: {score} · {cat} als {name}', '★ РЕКОРД ОПУБЛИКОВАН: {score} · {cat} — {name}'],
    "Couldn't post your score right now. It'll try again later.": ['No se pudo publicar tu récord ahora. Se intentará más tarde.', 'Não deu para publicar seu recorde agora. Vamos tentar de novo depois.', 'Impossible de publier ton score pour l’instant. Nouvel essai plus tard.', 'Dein Rekord konnte gerade nicht gepostet werden. Es wird später erneut versucht.', 'Не удалось опубликовать рекорд. Попробуем позже.'],
    '★ POST MY SCORE': ['★ PUBLICAR MI RÉCORD', '★ PUBLICAR MEU RECORDE', '★ PUBLIER MON SCORE', '★ MEINEN REKORD POSTEN', '★ ОПУБЛИКОВАТЬ РЕКОРД'],
    /* quit box */
    'QUIT GAME?': ['¿SALIR DEL JUEGO?', 'SAIR DO JOGO?', 'QUITTER LE JEU ?', 'SPIEL BEENDEN?', 'ВЫЙТИ ИЗ ИГРЫ?'],
    'Head back to the games on the website?': ['¿Volver a los juegos de la web?', 'Voltar para os jogos no site?', 'Retourner aux jeux sur le site ?', 'Zurück zu den Spielen auf der Website?', 'Вернуться к играм на сайте?'],
    'YES, QUIT': ['SÍ, SALIR', 'SIM, SAIR', 'OUI, QUITTER', 'JA, BEENDEN', 'ДА, ВЫЙТИ'],
    'NO, STAY': ['NO, QUEDARME', 'NÃO, FICAR', 'NON, RESTER', 'NEIN, BLEIBEN', 'НЕТ, ОСТАТЬСЯ'],
    'Enter = quit · Esc = stay': ['Enter = salir · Esc = quedarse', 'Enter = sair · Esc = ficar', 'Entrée = quitter · Échap = rester', 'Enter = beenden · Esc = bleiben', 'Enter — выйти · Esc — остаться'],
    /* account page */
    '◀ BACK TO GAMES': ['◀ VOLVER A LOS JUEGOS', '◀ VOLTAR AOS JOGOS', '◀ RETOUR AUX JEUX', '◀ ZURÜCK ZU DEN SPIELEN', '◀ НАЗАД К ИГРАМ'],
    'PLAYER ACCOUNT': ['CUENTA DE JUGADOR', 'CONTA DE JOGADOR', 'COMPTE JOUEUR', 'SPIELERKONTO', 'АККАУНТ ИГРОКА'],
    'Claim a username so nobody else can post scores with it. Your scores get a ★ on the high score boards. You can still play without an account.': ['Reserva un nombre de usuario para que nadie más publique récords con él. Tus récords llevarán una ★ en las tablas. Puedes jugar igual sin cuenta.', 'Registre um nome de usuário para ninguém mais publicar recordes com ele. Seus recordes ganham uma ★ nas tabelas. Você ainda pode jogar sem conta.', 'Réserve un pseudo pour que personne d’autre ne publie de scores avec. Tes scores auront une ★ dans les classements. Tu peux toujours jouer sans compte.', 'Sichere dir einen Benutzernamen, damit niemand sonst damit Punkte posten kann. Deine Rekorde bekommen einen ★ in der Bestenliste. Spielen kannst du auch ohne Konto.', 'Займи имя, чтобы никто другой не мог публиковать под ним рекорды. Твои рекорды получат ★ в таблицах. Играть можно и без аккаунта.'],
    'Loading…': ['Cargando…', 'Carregando…', 'Chargement…', 'Lädt…', 'Загрузка…'],
    'EMAIL': ['CORREO', 'E-MAIL', 'E-MAIL', 'E-MAIL', 'ПОЧТА'],
    'PASSWORD': ['CONTRASEÑA', 'SENHA', 'MOT DE PASSE', 'PASSWORT', 'ПАРОЛЬ'],
    'Forgot password?': ['¿Olvidaste tu contraseña?', 'Esqueceu a senha?', 'Mot de passe oublié ?', 'Passwort vergessen?', 'Забыли пароль?'],
    'CREATE ACCOUNT': ['CREAR CUENTA', 'CRIAR CONTA', 'CRÉER UN COMPTE', 'KONTO ERSTELLEN', 'СОЗДАТЬ АККАУНТ'],
    'USERNAME': ['NOMBRE DE USUARIO', 'NOME DE USUÁRIO', 'PSEUDO', 'BENUTZERNAME', 'ИМЯ ПОЛЬЗОВАТЕЛЯ'],
    '3–12 letters, numbers, _ or -': ['3–12 letras, números, _ o -', '3–12 letras, números, _ ou -', '3 à 12 lettres, chiffres, _ ou -', '3–12 Buchstaben, Zahlen, _ oder -', '3–12 букв, цифр, _ или -'],
    'Feel free to use a throwaway email.': ['Puedes usar un correo desechable.', 'Pode usar um e-mail descartável.', 'Tu peux utiliser une adresse jetable.', 'Du kannst gern eine Wegwerf-E-Mail nutzen.', 'Можно использовать одноразовую почту.'],
    'At least 8 characters': ['Al menos 8 caracteres', 'Pelo menos 8 caracteres', 'Au moins 8 caractères', 'Mindestens 8 Zeichen', 'Минимум 8 символов'],
    'PICK YOUR USERNAME': ['ELIGE TU NOMBRE DE USUARIO', 'ESCOLHA SEU NOME DE USUÁRIO', 'CHOISIS TON PSEUDO', 'WÄHLE DEINEN BENUTZERNAMEN', 'ВЫБЕРИ ИМЯ'],
    'CLAIM IT': ['RESERVARLO', 'REGISTRAR', 'LE RÉSERVER', 'SICHERN', 'ЗАНЯТЬ'],
    'SIGN OUT': ['CERRAR SESIÓN', 'SAIR', 'DÉCONNEXION', 'ABMELDEN', 'ВЫЙТИ'],
    'Your new bests in all three games post automatically with a ★.': ['Tus nuevos récords en los tres juegos se publican solos con una ★.', 'Seus novos recordes nos três jogos são publicados sozinhos com uma ★.', 'Tes nouveaux records dans les trois jeux sont publiés automatiquement avec une ★.', 'Deine neuen Rekorde in allen drei Spielen werden automatisch mit ★ gepostet.', 'Твои новые рекорды во всех трёх играх публикуются автоматически со ★.'],
    'CHANGE USERNAME': ['CAMBIAR NOMBRE', 'MUDAR NOME', 'CHANGER DE PSEUDO', 'NAMEN ÄNDERN', 'СМЕНИТЬ ИМЯ'],
    'NEW USERNAME': ['NUEVO NOMBRE', 'NOVO NOME', 'NOUVEAU PSEUDO', 'NEUER NAME', 'НОВОЕ ИМЯ'],
    'Your old scores move to the new name.': ['Tus récords anteriores pasan al nuevo nombre.', 'Seus recordes antigos passam para o novo nome.', 'Tes anciens scores passent au nouveau pseudo.', 'Deine alten Rekorde wandern zum neuen Namen.', 'Старые рекорды перейдут на новое имя.'],
    'SET A NEW PASSWORD': ['NUEVA CONTRASEÑA', 'NOVA SENHA', 'NOUVEAU MOT DE PASSE', 'NEUES PASSWORT', 'НОВЫЙ ПАРОЛЬ'],
    'NEW PASSWORD': ['NUEVA CONTRASEÑA', 'NOVA SENHA', 'NOUVEAU MOT DE PASSE', 'NEUES PASSWORT', 'НОВЫЙ ПАРОЛЬ'],
    'SAVE PASSWORD': ['GUARDAR CONTRASEÑA', 'SALVAR SENHA', 'ENREGISTRER', 'PASSWORT SPEICHERN', 'СОХРАНИТЬ ПАРОЛЬ'],
    'WELCOME, ★': ['BIENVENIDO, ★', 'BEM-VINDO, ★', 'BIENVENUE, ★', 'WILLKOMMEN, ★', 'ДОБРО ПОЖАЛОВАТЬ, ★'],
    'CONTINUE': ['CONTINUAR', 'CONTINUAR', 'CONTINUER', 'WEITER', 'ПРОДОЛЖИТЬ'],
    'Use 3–12 letters, numbers, _ or -.': ['Usa 3–12 letras, números, _ o -.', 'Use 3–12 letras, números, _ ou -.', 'Utilise 3 à 12 lettres, chiffres, _ ou -.', 'Nutze 3–12 Buchstaben, Zahlen, _ oder -.', 'Используй 3–12 букв, цифр, _ или -.'],
    'Wrong email or password.': ['Correo o contraseña incorrectos.', 'E-mail ou senha incorretos.', 'E-mail ou mot de passe incorrect.', 'Falsche E-Mail oder falsches Passwort.', 'Неверная почта или пароль.'],
    'Confirm your email first. Check your inbox for the link.': ['Primero confirma tu correo. Busca el enlace en tu bandeja.', 'Confirme seu e-mail primeiro. Veja o link na sua caixa de entrada.', 'Confirme d’abord ton e-mail. Le lien est dans ta boîte de réception.', 'Bestätige zuerst deine E-Mail. Der Link ist in deinem Postfach.', 'Сначала подтверди почту. Ссылка во входящих.'],
    'That email already has an account. Sign in instead.': ['Ese correo ya tiene cuenta. Inicia sesión.', 'Esse e-mail já tem conta. Entre nela.', 'Cet e-mail a déjà un compte. Connecte-toi plutôt.', 'Diese E-Mail hat schon ein Konto. Melde dich an.', 'На эту почту уже есть аккаунт. Войди.'],
    'That username is already taken.': ['Ese nombre de usuario ya está ocupado.', 'Esse nome de usuário já está em uso.', 'Ce pseudo est déjà pris.', 'Dieser Benutzername ist schon vergeben.', 'Это имя уже занято.'],
    'Too many tries right now. Wait a bit and try again.': ['Demasiados intentos. Espera un poco y vuelve a probar.', 'Tentativas demais agora. Espere um pouco e tente de novo.', 'Trop d’essais pour le moment. Attends un peu et réessaie.', 'Zu viele Versuche. Warte kurz und versuch es nochmal.', 'Слишком много попыток. Подожди немного и попробуй снова.'],
    "Email resets aren't switched on yet. Message RussianEggplant for help.": ['Los restablecimientos por correo aún no están activos. Escribe a RussianEggplant para pedir ayuda.', 'A redefinição por e-mail ainda não está ativa. Fale com RussianEggplant para ajuda.', 'La réinitialisation par e-mail n’est pas encore active. Écris à RussianEggplant pour de l’aide.', 'Zurücksetzen per E-Mail ist noch nicht aktiv. Schreib RussianEggplant für Hilfe.', 'Сброс по почте пока не включён. Напиши RussianEggplant за помощью.'],
    'Type your email above first, then tap Forgot password.': ['Escribe tu correo arriba y luego toca ¿Olvidaste tu contraseña?', 'Digite seu e-mail acima e depois toque em Esqueceu a senha?', 'Entre ton e-mail ci-dessus, puis touche Mot de passe oublié ?', 'Gib oben deine E-Mail ein und tippe dann auf Passwort vergessen?', 'Сначала введи почту выше, затем нажми «Забыли пароль?»'],
    'If that email has an account, a reset link is on its way.': ['Si ese correo tiene cuenta, el enlace ya va en camino.', 'Se esse e-mail tiver conta, o link está a caminho.', 'Si cet e-mail a un compte, un lien est en route.', 'Wenn diese E-Mail ein Konto hat, ist ein Link unterwegs.', 'Если на эту почту есть аккаунт, ссылка уже в пути.'],
    'Password needs at least 8 characters.': ['La contraseña necesita al menos 8 caracteres.', 'A senha precisa de pelo menos 8 caracteres.', 'Le mot de passe doit faire au moins 8 caractères.', 'Das Passwort braucht mindestens 8 Zeichen.', 'Пароль должен быть не короче 8 символов.'],
    'Almost done! Check your email and tap the confirm link, then sign in. Your username is saved for you.': ['¡Casi listo! Revisa tu correo, toca el enlace de confirmación y luego inicia sesión. Tu nombre queda guardado.', 'Quase pronto! Veja seu e-mail, toque no link de confirmação e depois entre. Seu nome fica guardado.', 'Presque fini ! Ouvre ton e-mail, touche le lien de confirmation, puis connecte-toi. Ton pseudo est gardé pour toi.', 'Fast fertig! Öffne deine E-Mail, tippe auf den Bestätigungslink und melde dich dann an. Dein Name ist für dich reserviert.', 'Почти готово! Открой почту, нажми ссылку подтверждения и войди. Имя сохранено за тобой.'],
    "That's already your username.": ['Ese ya es tu nombre de usuario.', 'Esse já é seu nome de usuário.', 'C’est déjà ton pseudo.', 'Das ist schon dein Benutzername.', 'Это уже твоё имя.'],
    'Saved! You are now {name}.': ['¡Guardado! Ahora eres {name}.', 'Salvo! Agora você é {name}.', 'Enregistré ! Tu es maintenant {name}.', 'Gespeichert! Du bist jetzt {name}.', 'Сохранено! Теперь ты {name}.'],
    'Password saved!': ['¡Contraseña guardada!', 'Senha salva!', 'Mot de passe enregistré !', 'Passwort gespeichert!', 'Пароль сохранён!'],
    "Couldn't connect right now. Try again in a bit.": ['No se pudo conectar. Inténtalo en un rato.', 'Não deu para conectar agora. Tente daqui a pouco.', 'Connexion impossible pour l’instant. Réessaie un peu plus tard.', 'Gerade keine Verbindung. Versuch es gleich nochmal.', 'Не удалось подключиться. Попробуй чуть позже.'],
    'MY BEST SCORES': ['MIS MEJORES RÉCORDS', 'MEUS MELHORES RECORDES', 'MES MEILLEURS SCORES', 'MEINE BESTEN REKORDE', 'МОИ ЛУЧШИЕ РЕКОРДЫ'],
    'No score yet': ['Sin récord aún', 'Sem recorde ainda', 'Pas encore de score', 'Noch kein Rekord', 'Рекорда пока нет'],
    'Something went wrong. Try again.': ['Algo salió mal. Inténtalo de nuevo.', 'Algo deu errado. Tente de novo.', 'Un problème est survenu. Réessaie.', 'Etwas ist schiefgelaufen. Versuch es nochmal.', 'Что-то пошло не так. Попробуй снова.']
  };

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function ok(c) { return CODES.indexOf(c) >= 0 ? c : null; }

  /* inside a game, follow that game's own language setting */
  function gameLang() {
    var p = location.pathname;
    try {
      if (p.indexOf('tiny-dungeon-dash') >= 0) return ok((JSON.parse(get('tdd_meta') || '{}') || {}).lang);
      if (p.indexOf('stack-slayer') >= 0) return ok(JSON.parse(get('stackslayer_lang') || 'null'));
      if (p.indexOf('lantern-climb') >= 0) return ok((JSON.parse(get('lc_save') || '{}') || {}).lang);
    } catch (e) {}
    return null;
  }
  function lang() {
    return gameLang() || ok(get('me_lang')) || ok((navigator.language || 'en').slice(0, 2).toLowerCase()) || 'en';
  }

  function t(en, vars) {
    var L = lang(), i = CODES.indexOf(L) - 1, s = en;
    if (i >= 0 && D[en] && D[en][i]) s = D[en][i];
    if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }

  /* translate the page: text nodes and alt/aria-label/placeholder whose English text is in the dictionary */
  var orig = new WeakMap(), origAttr = new WeakMap();
  function apply(root) {
    var L = lang(), i = CODES.indexOf(L) - 1;
    document.documentElement.lang = L;
    var w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { var p = n.parentNode && n.parentNode.nodeName; return /^(SCRIPT|STYLE|TEXTAREA)$/.test(p) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    });
    var n;
    while ((n = w.nextNode())) {
      var en = orig.has(n) ? orig.get(n) : n.nodeValue;
      var key = en.trim();
      if (!D[key]) continue;
      if (!orig.has(n)) orig.set(n, en);
      n.nodeValue = i >= 0 ? en.replace(key, D[key][i]) : en;
    }
    var els = (root || document.body).querySelectorAll('[aria-label],[placeholder]');
    Array.prototype.forEach.call(els, function (el) {
      ['aria-label', 'placeholder'].forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var m = origAttr.get(el) || {}; if (!(a in m)) m[a] = el.getAttribute(a); origAttr.set(el, m);
        var en = m[a]; el.setAttribute(a, i >= 0 && D[en] ? D[en][i] : en);
      });
    });
  }

  /* choosing a language on the site also switches the three games */
  function setLang(c) {
    if (!ok(c)) return;
    set('me_lang', c);
    try { var m = JSON.parse(get('tdd_meta') || '{}') || {}; m.lang = c; set('tdd_meta', JSON.stringify(m)); } catch (e) {}
    set('stackslayer_lang', JSON.stringify(c));
    try { var s = JSON.parse(get('lc_save') || '{}') || {}; s.lang = c; set('lc_save', JSON.stringify(s)); } catch (e) {}
    apply();
    document.dispatchEvent(new CustomEvent('me-lang', { detail: c }));
  }

  /* a <select> picker placed wherever an element with id="lang-pick" exists */
  function picker() {
    var host = document.getElementById('lang-pick');
    if (!host) return;
    var cur = ok(get('me_lang')) || lang();
    host.innerHTML = '<label for="lang-sel" class="lang-lbl">' + t('LANGUAGE') + '</label><select id="lang-sel">' +
      LANGS.map(function (l) { return '<option value="' + l[0] + '"' + (l[0] === cur ? ' selected' : '') + '>' + l[1] + '</option>'; }).join('') + '</select>';
    host.querySelector('select').onchange = function () { setLang(this.value); host.querySelector('.lang-lbl').textContent = t('LANGUAGE'); };
  }

  window.MEi18n = { t: t, lang: lang, apply: apply, setLang: setLang, langs: LANGS };
  function start() { if (location.pathname.indexOf('/games/') >= 0) return; picker(); apply(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

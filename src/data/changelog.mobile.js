/**
 * Uniquement les changements disponibles dans l'APK, entrée la plus récente en tête. Rien n'est
 * recopié du desktop : une fonction commune se rédige dans chaque journal.
 * type ∈ "new" | "improved" | "fixed" ; premiumOnly: true → visible avec un abonnement actif.
 */
export const MOBILE_CHANGELOG = [
  {
    version: "1.12.1",
    date: "10 décembre 2026",
    tagline: "Les films de tes séries, enfin à leur place.",
    items: [
      {
        type: "fixed",
        highlight: true,
        icon: "pointer",
        title: "Films d'une franchise",
        text: "Toucher un film dans l'onglet Franchise ouvre bien ce film, plus les épisodes de la série.",
      },
      {
        type: "new",
        highlight: true,
        icon: "search",
        title: "Films dans la recherche",
        text: "Chercher une série propose aussi ses films (par ex. « Detective Conan — Films »), qui s'ouvrent directement.",
      },
      {
        type: "fixed",
        icon: "image",
        title: "Noms des films",
        text: "Chaque film affiche son vrai nom, plus le titre et l'image d'un épisode de la série.",
      },
      {
        type: "fixed",
        icon: "skip",
        title: "Titre dans le lecteur",
        text: "Un film s'affiche « Film 2 — son nom », plus « S13 EP2 ».",
      },
    ],
  },
  {
    version: "1.12.0",
    date: "6 décembre 2026",
    tagline: "La Watch Party pensée pour le téléphone, un lecteur plus complet.",
    items: [
      {
        type: "improved",
        highlight: true,
        icon: "users",
        title: "Watch Party sur téléphone",
        text: "Salon en onglets, plein écran avec le chat par-dessus la vidéo.",
      },
      {
        type: "new",
        highlight: true,
        icon: "pointer",
        title: "Cadenas dans le lecteur",
        text: "Verrouille l'écran pendant un épisode : plus de touche par erreur.",
      },
      {
        type: "new",
        highlight: true,
        icon: "skip",
        title: "x2 en restant appuyé",
        text: "Garde le doigt à droite de l'image pour passer en x2, relâche pour revenir.",
      },
      {
        type: "new",
        icon: "zap",
        title: "Vitesse et avance rapide",
        text: "Le bouton « 1x » du lecteur règle la vitesse et l'avance rapide, de 5 à 85 s.",
      },
      {
        type: "new",
        icon: "history",
        title: "Import AniList et MyAnimeList",
        text: "Une barre montre l'avancement de l'import en direct, étape par étape.",
      },
      {
        type: "new",
        icon: "book",
        title: "Chapitres lus",
        text: "Dans le choix des chapitres, ceux déjà lus sont marqués « Lu », le chapitre commencé « En cours ».",
      },
      {
        type: "fixed",
        icon: "home",
        title: "Listes et accueil",
        text: "Tes listes et les rangées de l'accueil défilent au doigt. Un appui long déplace une carte.",
      },
      {
        type: "fixed",
        icon: "zap",
        title: "Téléchargements en veille",
        text: "Un téléchargement continue quand l'écran s'éteint.",
      },
      {
        type: "fixed",
        icon: "home",
        title: "Animes de la semaine",
        text: "Un anime encore en diffusion ne repasse plus en « Terminé » quand tu es à jour.",
      },
      {
        type: "fixed",
        icon: "history",
        title: "Reprendre",
        text: "La section ne disparaît plus quand tes derniers épisodes vus sont ceux d'animes terminés.",
      },
      {
        type: "fixed",
        icon: "zap",
        title: "Lien expiré",
        text: "Un épisode resté ouvert longtemps récupère tout seul un lien neuf, sans message d'erreur.",
      },
      {
        type: "improved",
        icon: "zap",
        title: "Lecteurs filtrés",
        text: "Les lecteurs se chargent mieux quand ta box ou ton opérateur filtre certains sites.",
      },
      {
        type: "fixed",
        icon: "home",
        title: "Boutons de navigation",
        text: "Les boutons Retour, Accueil et Applis ne recouvrent plus l'app.",
      },
      {
        type: "fixed",
        icon: "skip",
        title: "Avancer dans l'épisode",
        text: "Sauter à un autre moment ne renvoie plus au début de l'épisode.",
      },
    ],
  },
  {
    version: "1.11.0",
    date: "18 novembre 2026",
    tagline: "La Watch Party arrive sur mobile.",
    items: [
      {
        type: "new",
        highlight: true,
        icon: "users",
        title: "Watch Party sur mobile",
        text: "Crée ou rejoins un salon depuis le menu Plus.",
      },
      {
        type: "improved",
        highlight: true,
        icon: "home",
        title: "Pages plus propres",
        text: "Mangas, tier lists, historique, hors ligne retravaillés.",
      },
      {
        type: "improved",
        icon: "zap",
        title: "Tier lists",
        text: "Les rangées se déplacent en place.",
      },
    ],
  },
  {
    version: "1.10.1",
    date: "18 novembre 2026",
    tagline: "Lecture et téléchargements sur un nouveau moteur.",
    items: [
      {
        type: "new",
        highlight: true,
        icon: "zap",
        title: "Un nouveau moteur",
        text: "Lecture et téléchargements plus robustes.",
      },
      {
        type: "new",
        highlight: true,
        icon: "users",
        title: "Watch Party refaite",
        text: "Salon façon Twitch, hôte géré par le serveur.",
      },
      {
        type: "improved",
        highlight: true,
        icon: "home",
        title: "Fiches plus rapides",
        text: "Épisodes et scans chargés dès l’ouverture.",
      },
      {
        type: "new",
        icon: "history",
        title: "Téléchargements fusionnés",
        text: "Un seul fichier vidéo par épisode, avec une notification à la fin.",
      },
      {
        type: "new",
        icon: "tierlist",
        title: "Tier lists",
        text: "Animes, personnages et musiques, vue en liste.",
      },
      {
        type: "new",
        icon: "book",
        title: "Accueil mangas",
        text: "À la une, derniers chapitres en liste et tendances.",
      },
      {
        type: "new",
        icon: "profile",
        title: "Profils",
        text: "Le dernier profil se rouvre pendant 12 h.",
      },
      {
        type: "improved",
        icon: "search",
        title: "Recherche et Équipe",
        text: "La recherche suit la page (auteurs à part). Page Équipe refaite.",
      },
      {
        type: "fixed",
        icon: "image",
        title: "Galerie d’une fiche",
        text: "L’image enregistrée se télécharge de nouveau correctement.",
      },
      {
        type: "fixed",
        icon: "skip",
        title: "Épisodes en x2",
        text: "Comptés comme vus, et plus de statut « Terminé » à tort.",
      },
      {
        type: "fixed",
        icon: "trophy",
        title: "Bannière de fiche",
        text: "Bascule sur une autre source si la première ne charge pas.",
      },
      {
        type: "fixed",
        icon: "book",
        title: "Lecture des scans",
        text: "La page ne tremble plus et la fin du chapitre ne reste plus noire.",
      },
      {
        type: "fixed",
        icon: "history",
        title: "Anciens téléphones",
        text: "La fusion des épisodes téléchargés ne plante plus sous Android 8 et avant.",
      },
    ],
  },
  {
    version: "1.9.1",
    date: "31 octobre 2026",
    items: [
      {
        type: "fixed",
        text: "Code de profil oublié : le code reçu par e-mail est vérifié dès que tu le saisis.",
      },
    ],
  },
  {
    version: "1.9.0",
    date: "31 octobre 2026",
    items: [
      {
        type: "new",
        text: "Les profils arrivent : jusqu’à 3 par compte, 4 avec Nartya + et 5 avec Ultimate. Chacun a ses favoris, ses listes, sa progression et ses notes. Ton compte actuel devient ton premier profil : rien n’est perdu.",
      },
      {
        type: "new",
        text: "Personnalise chaque profil : son nom, son avatar (personnages d’anime et de manga, acteurs et actrices, artistes, mascottes Nartya) et un code à 4 chiffres pour le protéger.",
      },
      {
        type: "new",
        text: "« Qui est là ? » à l’ouverture de l’app. Pour changer de profil : Paramètres › Compte.",
      },
      {
        type: "new",
        text: "Code de profil oublié ? Reçois un code par e-mail pour en choisir un nouveau.",
      },
      {
        type: "improved",
        text: "L’app s’ouvre directement, sans animation au lancement.",
      },
    ],
  },
  {
    version: "1.8.1",
    date: "28 octobre 2026",
    items: [
      {
        type: "new",
        text: "Donne ton avis sur Nartya : une note de 1 à 5 étoiles, et un commentaire si tu veux. On ne te le demande qu’une fois, pour toutes les apps Nartya.",
      },
      {
        type: "new",
        text: "Une barre « Rechercher un manga… » sur l’accueil Mangas, pour trouver un manga ou un webtoon directement.",
      },
      {
        type: "improved",
        text: "Un manga que tu commences à lire se range tout seul « En cours » dans l’onglet Mangas de tes listes.",
      },
      {
        type: "fixed",
        text: "Tes épisodes téléchargés ne disparaissent plus de « Hors ligne ». Ceux qui avaient disparu alors qu’ils prenaient encore de la place reviennent dans la liste.",
      },
      {
        type: "fixed",
        text: "Te déconnecter de Nartya ne te déconnecte plus de tes autres appareils ni des autres apps Nartya.",
      },
      {
        type: "fixed",
        text: "Un compte suspendu voit de nouveau l’écran qui explique le motif et la durée, au lieu d’une page vide.",
      },
    ],
  },
  {
    version: "1.7.0",
    date: "28 octobre 2026",
    items: [
      {
        type: "new",
        text: "Fiches auteur et studio : touche le studio ou l’auteur sur la fiche d’un anime pour voir toutes ses œuvres.",
      },
      {
        type: "new",
        text: "Nouvel onglet « Franchise » sur la fiche d’un anime : toutes ses saisons, films, spin-off et épisodes spéciaux dans l’ordre de sortie, avec les mangas liés.",
      },
      {
        type: "new",
        text: "Compte à rebours sur la fiche : le temps qu’il reste avant le prochain épisode, et le jour du prochain chapitre.",
      },
      {
        type: "new",
        text: "Le calendrier affiche aussi les sorties de scans de la semaine : choisis Animes, Scans ou Tout en haut de la page.",
      },
      {
        type: "new",
        text: "« Reprendre » a un onglet « Nouveaux épisodes » : les épisodes sortis depuis ton dernier visionnage ne se mélangent plus à ce que tu regardes déjà.",
      },
      {
        type: "new",
        text: "Choisis jusqu’à 8 thèmes préférés dans les Paramètres (« Mes thèmes ») : ils deviennent des rangées « Parce que tu aimes … » sur l’accueil des animes et des mangas.",
      },
      {
        type: "fixed",
        text: "Un épisode téléchargé reprend maintenant là où tu t’étais arrêté, même sans connexion.",
      },
    ],
  },
  {
    version: "1.6.0",
    date: "22 octobre 2026",
    items: [
      {
        type: "improved",
        text: "Si ton compte Discord était déjà lié, Nartya te demande une seule fois de te reconnecter avec Discord.",
      },
      {
        type: "fixed",
        text: "La mise à jour depuis l’app ne bloque plus sur « Signature APK absente » sur certains téléphones.",
      },
    ],
  },
  {
    version: "1.5.0",
    date: "22 octobre 2026",
    items: [
      {
        type: "new",
        text: "Lie tes comptes AniList et MyAnimeList dans les Paramètres : les épisodes que tu regardes, tes statuts, tes notes et tes chapitres lus y sont reportés tout seuls. Tu peux aussi importer ta liste AniList ou MyAnimeList dans Nartya, ou envoyer ta liste Nartya là-bas.",
      },
      {
        type: "new",
        text: "Nouveau bouton « Recommander » sur la fiche des animes : les animes les plus recommandés du mois forment la rangée « Recommandé par la communauté » sur l’accueil.",
      },
      {
        type: "new",
        text: "Classement : nouvel onglet « Chapitres lus », et des classements du jour, du mois et de l’année en plus de la semaine.",
      },
      {
        type: "new",
        text: "Tier lists : tu peux répondre à un message du chat, les réponses se rangent en fil sous le message.",
      },
      {
        type: "new",
        text: "Paramètres → Apparence → « Ambiance du profil partout » : l’ambiance de ton profil (pluie, neige, pétales…) s’affiche en fond de toute l’app.",
      },
      {
        type: "improved",
        text: "L’ambiance selon l’heure est plus marquée : matin clair, après-midi d’automne, coucher de soleil, puis lanternes la nuit.",
      },
      {
        type: "improved",
        text: "En créant une tier list, le titre et la description sont deux champs bien distincts : plus de risque de taper le titre au mauvais endroit.",
      },
    ],
  },
  {
    version: "1.4.0",
    date: "21 octobre 2026",
    items: [
      {
        type: "new",
        text: "Grosse nouveauté : les Tier lists ! Classe tes animes dans tes propres rangées (texte, couleurs et nombre au choix), publie ta tier list, et la communauté peut voter 👍/👎 et en discuter dans son chat. Tu peux aussi refaire la tier list d’un autre à ta sauce, ou la télécharger en image.",
      },
      {
        type: "new",
        text: "Nouvelle page Historique, dans le menu « Plus » : tout ce que tu as regardé ou lu, classé par jour, avec un bouton pour reprendre.",
      },
      {
        type: "new",
        text: "Favoris et Mes listes ont maintenant un onglet Animes et un onglet Mangas.",
      },
      {
        type: "new",
        text: "Nouveau réglage « Ambiance selon l’heure » dans Paramètres → Apparence : la lueur de fond suit l’aube, le jour, le coucher de soleil et la nuit.",
      },
      {
        type: "new",
        text: "Le lecteur de scans se lit aussi dans le sens manga, de droite à gauche, en pages horizontales.",
      },
      {
        type: "new",
        text: "Dans « Éditer » sur ton profil, choisis l’affiche de chaque anime de ton podium parmi les visuels de sa galerie.",
      },
      {
        type: "new",
        text: "Un bouton cadenas dans le lecteur fige l’écran dans le sens actuel, même allongé sur le côté.",
      },
      {
        type: "fixed",
        text: "La carte de profil et les visuels de la Galerie s’enregistrent maintenant dans Images › Nartya.",
      },
      {
        type: "improved",
        text: "Les titres des mangas sont plus faciles à reconnaître, et « Langue des titres » s’applique aussi aux mangas.",
      },
      {
        type: "fixed",
        text: "La vitesse de lecture choisie (x2 par exemple) reste appliquée à l’épisode suivant.",
      },
      {
        type: "fixed",
        text: "Calendrier : le jour souligné suit maintenant le jour choisi, et celui que tu fais défiler. Un point indique aujourd’hui.",
      },
    ],
  },
  {
    version: "1.3.0",
    date: "20 octobre 2026",
    items: [
      {
        type: "new",
        text: "La recherche a un onglet Mangas, qui trouve aussi les mangas et webtoons sans anime.",
      },
      {
        type: "new",
        text: "Choisis la langue des titres dans Paramètres → Apparence : d’origine, romaji ou anglais.",
      },
      {
        type: "new",
        text: "Au dernier épisode d’une saison, le bouton suivant et le compte à rebours enchaînent directement sur la saison d’après.",
      },
      {
        type: "new",
        text: "Filtre Tout / VF / VOSTFR dans le calendrier : ton choix est gardé.",
      },
      {
        type: "new",
        text: "Ton profil affiche le nombre de chapitres de scans que tu as lus.",
      },
      {
        type: "new",
        text: "Tu choisis l’ordre de ton podium dans « Éditer » sur ton profil.",
      },
      {
        type: "new",
        text: "Nouveau réglage « Succès pendant la lecture » dans Paramètres → Lecture : une petite carte dans le coin, à la fin de l’épisode, ou l’animation en grand.",
      },
      {
        type: "improved",
        text: "Une confirmation s’affiche avant de retirer un anime ou un scan de « Reprendre ».",
      },
      {
        type: "improved",
        text: "Quand tu finis le dernier épisode d’un anime terminé, il se range tout seul dans tes animes terminés.",
      },
      {
        type: "improved",
        text: "Dans l’activité de ton profil, un épisode ouvre la fiche de l’anime au lieu de lancer la lecture.",
      },
      {
        type: "fixed",
        text: "Un anime rangé dans « Terminé » ne revient plus dans « Reprendre » quand tu marques des épisodes vus, sauf si un nouvel épisode sort.",
      },
    ],
  },
  {
    version: "1.2.1",
    date: "10 octobre 2026",
    items: [
      {
        type: "new",
        text: "Halloween s’invite sur Nartya pendant tout le mois d’octobre : une intro inédite (orage, pleine lune, nuée de chauves-souris) et une icône d’app avec le renard coiffé de son chapeau de sorcière.",
      },
      {
        type: "fixed",
        text: "Le podium et l’activité de ton profil affichent de nouveau la bonne affiche pour certains animes, comme Demon Slayer.",
      },
    ],
  },
  {
    version: "1.2.0",
    date: "5 octobre 2026",
    items: [
      {
        type: "new",
        text: "Nartya change de visage : nouveau renard, nouvelle icône et nouvelle identité (encre, corail et blanc, titres inclinés, contours francs, boutons en relief) sur toute l’app.",
      },
      {
        type: "new",
        text: "Ton profil prend sa place au centre de la barre du bas, avec ta photo. « Hors ligne » passe dans le menu « Plus » et revient dans la barre quand tu n’as plus de connexion.",
      },
      {
        type: "new",
        text: "Ton classement : une carte affiche ta position exacte sur chaque vue du classement.",
      },
      {
        type: "improved",
        text: "La page de profil occupe tout l’écran, sans bandes de fond sur les côtés, en haut ou en bas.",
      },
      {
        type: "improved",
        text: "Paramètres → Téléchargements : l’emplacement des épisodes est expliqué, sans boutons inutiles.",
      },
      {
        type: "fixed",
        text: "Le bouton retour ne recouvre plus le titre des pages comme Signalements, Aide, Amis, Équipe ou Statut des services.",
      },
    ],
  },
  {
    version: "1.1.0",
    date: "4 octobre 2026",
    items: [
      {
        type: "new",
        text: "Picture-in-Picture : quitte l’app pendant un épisode et la vidéo continue dans une petite fenêtre. Le bouton PiP du lecteur fonctionne aussi.",
      },
      {
        type: "new",
        text: "Le lecteur suit le sens de ton téléphone : regarde en paysage ou en portrait, comme tu préfères.",
      },
      {
        type: "new",
        text: "Nouvelle page de profil : rang, activité, succès, calendrier de visionnage et anime préférés, avec tes couleurs, ton fond, tes parures et ta carte Nartya à partager.",
      },
      {
        type: "new",
        text: "Mode anti-spoiler, onglet Galerie sur les fiches anime et mode rapide pour ouvrir les fiches plus vite (Paramètres → Mode no beauty).",
      },
      {
        type: "new",
        text: "Signalements suivis : échange avec l’équipe depuis le menu « Plus ».",
      },
      {
        type: "new",
        text: "Une courte intro animée t’accueille à l’ouverture de l’app. Paramètres → Lecture → Intro Nartya pour la couper.",
      },
      {
        type: "improved",
        text: "Si la connexion coupe pendant un épisode, la lecture reprend toute seule au même endroit avant de passer à une autre source.",
      },
      {
        type: "improved",
        text: "Les épisodes démarrent plus vite, et le choix des sources se trouve dans les réglages du lecteur (Paramètres → Contrôles avancés du lecteur).",
      },
      {
        type: "fixed",
        text: "Les menus du lecteur se ferment en touchant à côté, et les boutons cachés ne se déclenchent plus par erreur. Le bouton plein écran, inutile sur téléphone, disparaît.",
      },
      {
        type: "fixed",
        text: "L’épisode 0 d’une saison lançait l’épisode 1, et la progression s’enregistre aussi sur les épisodes spéciaux.",
      },
    ],
  },
  {
    version: "1.0.5",
    date: "26 août 2026",
    items: [
      {
        type: "fixed",
        text: "L’image de l’épisode pouvait rester noire en cours de lecture sur certains téléphones Xiaomi/POCO, tant qu’aucun contrôle n’était affiché à l’écran. Le correctif de la version précédente ne suffisait pas.",
      },
      {
        type: "fixed",
        text: "Le bouton « Reprendre » d’un anime pouvait annoncer un mauvais numéro de saison (ex. « Saison 6 ») quand l’anime a des films ou des rediffusions spéciales entre deux saisons.",
      },
      {
        type: "fixed",
        text: "Impossible de confirmer le recadrage d’une nouvelle photo de profil ou bannière : la fenêtre de recadrage s’affichait derrière celle d’édition du profil.",
      },
    ],
  },
  {
    version: "1.0.4",
    date: "26 août 2026",
    items: [
      {
        type: "fixed",
        text: "L’image de l’épisode pouvait aussi rester noire en cours de lecture (pas seulement au lancement) tant qu’aucun contrôle n’était affiché à l’écran, sur certains téléphones Xiaomi.",
      },
    ],
  },
  {
    version: "1.0.3",
    date: "26 août 2026",
    items: [
      {
        type: "fixed",
        text: "L’image de l’épisode pouvait rester invisible au lancement sur certains téléphones Xiaomi/POCO, le temps qu’un contrôle apparaisse à l’écran.",
      },
      {
        type: "fixed",
        text: "En plein écran, l’heure et les boutons du téléphone pouvaient rester affichés par-dessus le lecteur au lieu de disparaître.",
      },
      {
        type: "fixed",
        text: "Un bandeau blanc pouvait apparaître brièvement en haut de l’app, notamment en scrollant tout en haut d’une page.",
      },
      {
        type: "fixed",
        text: "Sur tablette, le menu de navigation en bas de l’écran pouvait être invisible, rendant l’app difficile à utiliser.",
      },
      {
        type: "new",
        text: "Le zoom au pincement (pinch-to-zoom) est disponible en lisant un scan, pour une lecture plus confortable — il ne fait plus tourner la page par erreur.",
      },
      {
        type: "fixed",
        text: "Reprendre un épisode déjà téléchargé pendant qu’on le regardait en streaming ne remet plus la lecture à zéro.",
      },
      {
        type: "new",
        text: "Autoskip intro/ending arrive sur mobile : saute automatiquement l’opening et l’ending depuis les réglages, parfait pour les marathons.",
      },
      {
        type: "fixed",
        text: "L’écran pouvait rester allumé plus longtemps que nécessaire après une mise en pause.",
      },
      {
        type: "improved",
        text: "La qualité vidéo en mode Auto est plus stable sur un réseau instable, au lieu d’osciller sans arrêt entre deux qualités.",
      },
      {
        type: "fixed",
        text: "Sur tablette, la progression d’un téléchargement de saison pouvait s’afficher sur la mauvaise saison si on changeait de saison entre-temps.",
      },
      {
        type: "improved",
        text: "Le passage en mode hors ligne est signalé par une simple notification au lieu d’un bandeau qui restait affiché en permanence, y compris par-dessus le lecteur.",
      },
    ],
  },
  {
    version: "1.0.2",
    date: "22 août 2026",
    items: [
      {
        type: "fixed",
        text: "La flèche de retour ne répondait plus une fois un épisode lancé — elle fonctionne à nouveau normalement.",
      },
      {
        type: "fixed",
        text: "Choisir une qualité vidéo plus basse pendant la lecture est maintenant bien respecté, y compris en plein écran.",
      },
      {
        type: "fixed",
        text: "Le bouton « Passer l’intro » restait parfois affiché sans réagir au tap — il disparaît et fonctionne comme prévu.",
      },
      {
        type: "fixed",
        text: "Le sélecteur d’épisodes pouvait rester bloqué, impossible à fermer ou à utiliser.",
      },
      {
        type: "fixed",
        text: "Un crash pouvait survenir en annulant un téléchargement sur certains appareils (notamment Redmi).",
      },
      {
        type: "fixed",
        text: "La connexion avec Discord pouvait rester coincée dans le navigateur au lieu de revenir dans l’application.",
      },
      {
        type: "fixed",
        text: "La qualité choisie pour un téléchargement hors ligne n’était pas toujours respectée.",
      },
      {
        type: "new",
        text: "Le mode Picture-in-Picture (PiP) est maintenant disponible pour continuer à regarder en réduisant le lecteur.",
      },
      {
        type: "new",
        text: "Il est maintenant possible de sélectionner plusieurs épisodes d’un coup pour les télécharger, plutôt qu’un par un.",
      },
    ],
  },
  {
    version: "1.0.1",
    date: "21 août 2026",
    items: [
      {
        type: "fixed",
        text: "Le téléchargement d’un épisode ne provoque plus de fermeture de l’application sur les APK release Android.",
      },
      {
        type: "improved",
        text: "Le lecteur tactile distingue maintenant les gestes volontaires : maintenir puis glisser permet de chercher dans l’épisode, tandis que le double tap avance ou recule sans faire clignoter les contrôles.",
      },
      {
        type: "improved",
        text: "La qualité vidéo s’adapte plus progressivement au débit mobile et le lecteur conserve davantage d’avance afin de réduire les chargements pendant un épisode.",
      },
    ],
  },
  {
    version: "1.0.0",
    date: "21 août 2026",
    items: [
      {
        type: "new",
        text: "Le journal des nouveautés est maintenant disponible directement dans le menu Plus, avec un indicateur discret quand une mise à jour apporte du nouveau.",
      },
      {
        type: "improved",
        text: "Les confirmations apparaissent désormais dans une seule notification discrète en bas de l’écran. Le dernier message remplace le précédent et peut être balayé vers le bas.",
      },
      {
        type: "new",
        text: "Un appui long sur un épisode ou une carte d’anime ouvre maintenant sa feuille d’actions Android, avec une légère vibration de confirmation.",
      },
      {
        type: "improved",
        text: "Les épisodes déjà vus sont plus faciles à reconnaître et leurs descriptions profitent de davantage d’espace, sans alourdir la liste.",
      },
      {
        type: "fixed",
        text: "Le hero et les carrousels de l’accueil sont maintenant parfaitement alignés : plus d’interstice entre deux images pendant un balayage ni de contenu collé au bord gauche.",
      },
      {
        type: "fixed",
        text: "Continuer en tant que visiteur ouvre maintenant correctement l’accueil au lieu de rester bloqué sur le chargement.",
      },
      {
        type: "fixed",
        text: "Les sessions de connexion sont désormais exclues des sauvegardes Android afin qu’aucun jeton de compte ne soit restauré sur un autre appareil.",
      },
    ],
  },
];

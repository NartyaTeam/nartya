/**
 * Affiché par <WhatsNew /> après une mise à jour. Une entrée par version, la plus récente en
 * tête, rédigée pour l'utilisateur.
 * type ∈ "new" | "improved" | "fixed" ; premiumOnly: true → visible avec un abonnement actif.
 */
export const CHANGELOG = [
  {
    version: "1.42.0",
    date: "9 décembre 2026",
    tagline: "Personnalisation, notes privées, navigation et DNS améliorés.",
    items: [
      {
        type: "new",
        highlight: true,
        icon: "palette",
        title: "Thèmes et personnalisation",
        text: "Cinq thèmes globaux, six accents, interface compacte, taille de texte, bordures et grain.",
      },
      {
        type: "new",
        highlight: true,
        icon: "notes",
        title: "Notes personnelles privées",
        text: "Ajoute des notes privées éditables et datées sur chaque fiche d'anime, manga ou webtoon.",
      },
      {
        type: "new",
        highlight: true,
        icon: "bell",
        title: "Alertes suites et VF",
        text: "Notifications à la sortie d'une suite ou lorsqu'un épisode de ta bibliothèque passe en VF.",
      },
      {
        type: "new",
        icon: "download",
        title: "Téléchargements intelligents",
        text: "Choix 480p à Max depuis la saison, téléchargement auto et poursuite fenêtre fermée.",
      },
      {
        type: "new",
        icon: "pip",
        title: "PiP par glissement",
        text: "Glisse vers le bas sur le lecteur pour basculer en fenêtre flottante Picture-in-Picture.",
      },
      {
        type: "new",
        icon: "calendar",
        title: "Badges dans Terminés",
        text: "Date de sortie de la suite dans Terminés et date dynamique selon la saison choisie.",
      },
      {
        type: "new",
        icon: "clock",
        title: "Êtes-vous toujours là ?",
        text: "Délai réglable en minutes : sans réponse ou sur Non, met en pause et ferme l'app.",
      },
      {
        type: "improved",
        icon: "clock",
        title: "Temps et épisodes hors ligne",
        text: "Les épisodes vus ajoutent leur durée et les épisodes hors ligne comptent sur le profil.",
      },
      {
        type: "improved",
        icon: "sidebar",
        title: "Navigation et découverte",
        text: "Menu épinglable en 1 clic, raccourcis Ctrl+1..4 et découverte adaptée hors bibliothèque.",
      },
      {
        type: "fixed",
        icon: "check",
        title: "Marquage en masse fiabilisé",
        text: "Marquage par lots (+5, +12, saison entière, Maj+clic) dédupliqué avec barre de suivi.",
      },
      {
        type: "fixed",
        icon: "zap",
        title: "Résolution DNS sans VPN",
        text: "Priorité aux résolveurs DoH non filtrés, IPv4 d'abord et relance auto sur erreur réseau.",
      },
    ],
  },
  {
    version: "1.41.3",
    date: "6 décembre 2026",
    tagline: "Lecture plus stable, import AniList suivi en direct.",
    items: [
      {
        type: "new",
        highlight: true,
        icon: "history",
        title: "Import AniList et MyAnimeList",
        text: "Une barre montre l'avancement de l'import en direct, étape par étape.",
      },
      {
        type: "new",
        highlight: true,
        icon: "book",
        title: "Chapitres lus",
        text: "Dans le choix des chapitres, ceux déjà lus sont marqués « Lu », le chapitre commencé « En cours ».",
      },
      {
        type: "fixed",
        highlight: true,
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
        icon: "pointer",
        title: "Diffusion sur la TV",
        text: "Chercher un appareil où diffuser l'épisode ne ferme plus l'app.",
      },
      {
        type: "fixed",
        icon: "skip",
        title: "Avancer dans l'épisode",
        text: "Sauter à un autre moment ne renvoie plus au début de l'épisode.",
      },
      {
        type: "fixed",
        icon: "image",
        title: "Anime4K",
        text: "L'image ne reste plus figée pendant que le son continue.",
      },
      {
        type: "fixed",
        icon: "zap",
        title: "Linux : plein écran",
        text: "Le bouton plein écran du lecteur ne ferme plus l'app.",
      },
      {
        type: "fixed",
        icon: "image",
        title: "Linux : image grise",
        text: "Fini l'image grise où seuls les mouvements s'affichaient.",
      },
    ],
  },
  {
    version: "1.41.2",
    date: "19 novembre 2026",
    tagline: "Correctif Mac.",
    items: [
      {
        type: "fixed",
        icon: "zap",
        title: "Mac",
        text: "L'app s'ouvre de nouveau normalement au lieu de rester sur un écran noir.",
      },
    ],
  },
  {
    version: "1.41.1",
    date: "18 novembre 2026",
    tagline: "Correctifs après le passage à la nouvelle base.",
    items: [
      {
        type: "fixed",
        icon: "users",
        title: "Watch Party",
        text: "Créer ou rejoindre un salon fonctionne de nouveau.",
      },
      {
        type: "fixed",
        icon: "zap",
        title: "Linux",
        text: "Lancer un épisode ne rend plus la fenêtre noire sur Fedora, Nobara et les distributions proches.",
      },
    ],
  },
  {
    version: "1.41.0",
    date: "17 novembre 2026",
    tagline: "Première version sur la nouvelle base Tauri.",
    notice:
      "Il se peut que tes réglages aient été réinitialisés : jette un œil à Paramètres. Ton compte et tes profils sont conservés.",
    items: [
      {
        type: "new",
        highlight: true,
        icon: "feather",
        title: "Un socle plus léger",
        text: "L’installeur passe de 149 Mo à 38 Mo.",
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
        icon: "zap",
        title: "Fiches plus rapides",
        text: "Épisodes et scans chargés dès l’ouverture.",
      },
      {
        type: "new",
        icon: "tierlist",
        title: "Tier lists",
        text: "Animes, personnages et musiques, vue en liste, classement au clavier.",
      },
      {
        type: "new",
        icon: "book",
        title: "Accueil mangas",
        text: "À la une, derniers chapitres en liste et tendances. Zoom souris et clavier dans les scans.",
      },
      {
        type: "new",
        icon: "discord",
        title: "Présence Discord",
        text: "L’affiche de l’anime en grand, le logo Nartya en petit.",
      },
      {
        type: "new",
        icon: "profile",
        title: "Profils",
        text: "Le dernier profil se rouvre pendant 12 h. Un bouton rouge te déconnecte.",
      },
      {
        type: "new",
        icon: "search",
        title: "Recherche et Équipe",
        text: "La recherche suit la page (auteurs à part). Page Équipe refaite.",
      },
      {
        type: "improved",
        icon: "home",
        title: "Accueil instantané",
        text: "Gardé 6 h sur disque, hero plus varié, Retour sans flash noir.",
      },
      {
        type: "improved",
        icon: "shuffle",
        title: "Moins de requêtes",
        text: "Progression et listes d’épisodes envoyées par lots.",
      },
      {
        type: "improved",
        icon: "sidebar",
        title: "Interface allégée",
        text: "Sélecteur de sources, bandeau de nouveauté et cadeaux de palier retirés.",
      },
      {
        type: "fixed",
        icon: "trophy",
        title: "Classements",
        text: "Bien rafraîchis, et plus de statut « Terminé » à tort.",
      },
      {
        type: "fixed",
        icon: "skip",
        title: "Épisodes en x2 et x.001",
        text: "Comptés comme vus. Volume réglable à la molette.",
      },
      {
        type: "fixed",
        icon: "image",
        title: "Bannière de fiche",
        text: "Bascule sur une autre source si la première ne charge pas.",
      },
      {
        type: "fixed",
        icon: "pointer",
        title: "Survol des cartes",
        text: "Ne clignote plus.",
      },
    ],
  },
  {
    version: "1.40.1",
    date: "31 octobre 2026",
    items: [
      {
        type: "fixed",
        text: "Code de profil oublié : le code reçu par e-mail est vérifié dès que tu le saisis.",
      },
    ],
  },
  {
    version: "1.40.0",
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
        text: "« Qui est là ? » à l’ouverture de l’app, et un bouton pour changer de profil en bas de la barre latérale.",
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
    version: "1.39.1",
    date: "28 octobre 2026",
    items: [
      {
        type: "new",
        text: "Donne ton avis sur Nartya : une note de 1 à 5 étoiles, et un commentaire si tu veux. On ne te le demande qu’une fois, pour toutes les apps Nartya.",
      },
      {
        type: "improved",
        text: "Un manga que tu commences à lire se range tout seul « En cours » dans l’onglet Mangas de tes listes.",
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
    version: "1.38.0",
    date: "28 octobre 2026",
    items: [
      {
        type: "new",
        text: "Fiches auteur et studio : clique sur le studio ou l’auteur d’un anime pour voir toutes ses œuvres, ou tape son nom dans la barre de recherche.",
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
        text: "Recherche : nouveaux formats (OAV, ONA, spécial, format court), origine des scans (manga ou manhwa / manhua) et plus de 50 thèmes précis (vengeance, boucle temporelle, anti-héros…). Les thèmes d’un anime sont aussi cliquables sur sa fiche.",
      },
      {
        type: "new",
        text: "Choisis jusqu’à 8 thèmes préférés dans les Paramètres (« Mes thèmes ») : ils deviennent des rangées « Parce que tu aimes … » sur l’accueil des animes et des mangas.",
      },
      {
        type: "improved",
        text: "La barre de recherche trouve aussi les mangas qui n’ont pas d’anime, dans une section « Scans ».",
      },
      {
        type: "fixed",
        text: "Un épisode téléchargé reprend maintenant là où tu t’étais arrêté, même sans connexion.",
      },
    ],
  },
  {
    version: "1.37.0",
    date: "25 octobre 2026",
    items: [
      {
        type: "improved",
        text: "Beaucoup plus d’épisodes se lancent du premier coup : Nartya va chercher les vidéos chez de nouveaux hébergeurs, souvent en 1080p, et passe tout seul au suivant si le premier ne répond pas.",
      },
      {
        type: "improved",
        text: "Les sources qui ne marchaient plus ont disparu de la liste : il ne reste que celles qui se lancent vraiment.",
      },
      {
        type: "improved",
        text: "Les sources sont maintenant nommées dans l’ordre où Nartya les essaie (Source A, B, C…). Ta source prioritaire est conservée, seule sa lettre a pu changer ; si elle faisait partie des sources retirées, elle repasse sur « Automatique ».",
      },
    ],
  },
  {
    version: "1.36.1",
    date: "24 octobre 2026",
    items: [
      {
        type: "fixed",
        text: "Le lecteur ne reste plus bloqué sur un écran noir qui se recharge sans fin quand un passage de l’épisode est abîmé chez l’hébergeur : la lecture reprend juste après, ou passe sur une autre source.",
      },
      {
        type: "fixed",
        text: "Après un épisode qui avait planté, les autres épisodes du même lecteur se lancent de nouveau sans avoir à redémarrer Nartya.",
      },
    ],
  },
  {
    version: "1.36.0",
    date: "22 octobre 2026",
    items: [
      {
        type: "improved",
        text: "Si ton compte Discord était déjà lié, Nartya te demande une seule fois de te reconnecter avec Discord.",
      },
    ],
  },
  {
    version: "1.35.0",
    date: "22 octobre 2026",
    items: [
      {
        type: "new",
        text: "Watch Party : un salon peut maintenant être public. Il s’affiche dans « Salons publics » sur la page Watch Party, et n’importe quel membre le rejoint en un clic, sans code.",
      },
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
      {
        type: "fixed",
        text: "Watch Party : un salon tout juste créé garde bien son épisode et sa file d’attente si l’hôte s’en va et qu’un autre membre prend le relais.",
      },
    ],
  },
  {
    version: "1.34.0",
    date: "21 octobre 2026",
    items: [
      {
        type: "new",
        text: "Grosse nouveauté : les Tier lists ! Classe tes animes dans tes propres rangées (texte, couleurs et nombre au choix), publie ta tier list, et la communauté peut voter 👍/👎 et en discuter dans son chat. Tu peux aussi refaire la tier list d’un autre à ta sauce, ou la télécharger en image.",
      },
      {
        type: "new",
        text: "Nouvelle page Historique, dans Bibliothèque : tout ce que tu as regardé ou lu, classé par jour, avec un bouton pour reprendre.",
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
        text: "Nouveau filtre « Autres séries » dans la Recherche, avec des séries comme Avatar : Les Sept Refuges.",
      },
      {
        type: "improved",
        text: "Les épisodes regardés en Watch Party comptent maintenant dans ton profil et dans « Reprendre ».",
      },
      {
        type: "improved",
        text: "Dans les filtres de la Recherche, les genres sont rangés en deux niveaux : « Genres », puis « Thèmes ».",
      },
      {
        type: "improved",
        text: "Les titres des mangas sont plus faciles à reconnaître, et « Langue des titres » s’applique aussi aux mangas.",
      },
      {
        type: "improved",
        text: "Le statut Discord affiche le nouveau logo de Nartya.",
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
    version: "1.33.0",
    date: "20 octobre 2026",
    items: [
      {
        type: "new",
        text: "Nouveau filtre « Note » dans la Recherche : n’affiche que les animes notés 6+, 7+ ou 8+, et la note apparaît sur les cartes.",
      },
      {
        type: "new",
        text: "Choisis la langue des titres dans Paramètres → Apparence : d’origine, romaji ou anglais.",
      },
      {
        type: "new",
        text: "Au dernier épisode d’une saison, le bouton suivant, le compte à rebours et l’aperçu enchaînent directement sur la saison d’après.",
      },
      {
        type: "new",
        text: "Filtre Tout / VF / VOSTFR dans le calendrier : ton choix est gardé, et une carte ouvre la fiche dans la langue filtrée.",
      },
      {
        type: "new",
        text: "Ton profil affiche le nombre de chapitres de scans que tu as lus.",
      },
      {
        type: "new",
        text: "Tu choisis l’ordre de ton podium : dans « Éditer » sur ton profil, les 5 premiers favoris à la une montent sur le podium.",
      },
      {
        type: "new",
        text: "Nouveau réglage « Succès pendant la lecture » dans Paramètres → Lecture : une petite carte dans le coin, à la fin de l’épisode, ou l’animation en grand comme avant.",
      },
      {
        type: "new",
        text: "Pendant un téléchargement, tu vois la taille estimée de l’épisode et le temps restant.",
      },
      {
        type: "improved",
        text: "Dans la barre de recherche, les flèches ↑/↓ parcourent les suggestions et Entrée ouvre la fiche.",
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
        text: "Dans l’activité de ton profil, un épisode ouvre la fiche de l’anime, sur la bonne saison, au lieu de lancer la lecture.",
      },
      {
        type: "fixed",
        text: "Un anime rangé dans « Terminé » ne revient plus dans « Reprendre » quand tu marques des épisodes vus, sauf si un nouvel épisode sort.",
      },
    ],
  },
  {
    version: "1.32.1",
    date: "10 octobre 2026",
    items: [
      {
        type: "new",
        text: "Halloween s’invite sur Nartya pendant tout le mois d’octobre : une intro inédite (orage, pleine lune, nuée de chauves-souris) et un renard coiffé de son chapeau de sorcière, dans l’app comme sur l’icône.",
      },
      {
        type: "fixed",
        text: "Le podium et l’activité de ton profil affichent de nouveau la bonne affiche pour certains animes, comme Demon Slayer.",
      },
    ],
  },
  {
    version: "1.32.0",
    date: "5 octobre 2026",
    items: [
      {
        type: "new",
        text: "Nartya change de visage : nouveau renard, nouvelle icône et nouvelle identité (encre, corail et blanc, titres inclinés, contours francs, boutons en relief) sur toute l’app.",
      },
      {
        type: "new",
        text: "Ton classement : une carte affiche ta position exacte sur chaque vue du classement.",
      },
      {
        type: "improved",
        text: "Accueil, fiches anime, barre d’outils des épisodes, lecteur vidéo, intro et fenêtre « Quoi de neuf » repensés pour la nouvelle identité.",
      },
      {
        type: "fixed",
        text: "Le survol des listes déroulantes est plus net, et l’écran de chargement des pages s’affiche correctement.",
      },
    ],
  },
  {
    version: "1.31.1",
    date: "4 octobre 2026",
    items: [
      {
        type: "improved",
        text: "Si la connexion coupe pendant un épisode, la lecture reprend toute seule au même endroit sur la même source, avant de passer à une autre.",
      },
      {
        type: "fixed",
        text: "La page de profil ne déborde plus dans une fenêtre étroite, même avec un pseudo très long.",
      },
    ],
  },
  {
    version: "1.31.0",
    date: "3 octobre 2026",
    items: [
      {
        type: "new",
        text: "Clés d’API : crée ta propre clé pour utiliser le catalogue Nartya dans tes outils. Paramètres → Clés d’API, avec un compte Discord lié. Documentation sur nartya.app/api.",
      },
      {
        type: "new",
        text: "Nartya est open source : le code de l’app est public sur GitHub.",
      },
      {
        type: "fixed",
        text: "Watch party : quand l’hôte quitte le salon, un autre participant reprend bien la main.",
      },
      {
        type: "fixed",
        text: "Les infobulles des Paramètres ne sont plus coupées.",
      },
    ],
  },
  {
    version: "1.30.0",
    date: "1er octobre 2026",
    items: [
      {
        type: "new",
        text: "Une courte intro animée t’accueille à l’ouverture de l’app. Paramètres → Lecture → Intro Nartya pour la couper.",
      },
      {
        type: "new",
        text: "Raccourcis clavier : Ctrl+F pour chercher, Ctrl+J pour les téléchargements, Ctrl+M pour tes listes et Ctrl+K pour les mangas.",
      },
      {
        type: "new",
        text: "Une carte « Nouvel épisode » de l’accueil ouvre la fiche directement sur cet épisode.",
      },
      {
        type: "new",
        text: "Fini la limite d’appareils : ton compte peut être connecté partout en même temps.",
      },
      {
        type: "improved",
        text: "Les épisodes démarrent plus vite.",
      },
      {
        type: "improved",
        text: "Si un hébergeur lâche pendant un téléchargement, l’app continue sur une autre source.",
      },
      {
        type: "improved",
        text: "Aide & FAQ entièrement mise à jour : connexion par e-mail, mode visiteur, iPhone, téléchargements…",
      },
      {
        type: "improved",
        text: "Le clic droit dans le lecteur n’ouvre plus de menu inutile.",
      },
      {
        type: "fixed",
        text: "L’épisode 0 d’une saison lançait l’épisode 1.",
      },
      {
        type: "fixed",
        text: "La progression s’enregistre aussi sur les épisodes spéciaux.",
      },
      {
        type: "fixed",
        text: "Un téléchargement repris garde sa qualité au lieu de repartir en qualité minimale.",
      },
      {
        type: "fixed",
        text: "Anime4K : l’image ne reste plus figée après un retour en arrière dans l’épisode.",
      },
      {
        type: "fixed",
        text: "Taille des chapitres de scan mieux estimée avant téléchargement, et sécurité renforcée.",
      },
    ],
  },
  {
    version: "1.29.1",
    date: "27 septembre 2026",
    items: [
      {
        type: "fixed",
        text: "Le profil des autres membres profite enfin de la nouvelle page de profil, comme le tien.",
      },
    ],
  },
  {
    version: "1.29.0",
    date: "27 septembre 2026",
    items: [
      {
        type: "new",
        text: "Nouvelle page de profil : rang, activité, succès, calendrier de visionnage et anime préférés.",
      },
      {
        type: "new",
        text: "Profil personnalisable : couleurs, fond, parures et carte Nartya à partager.",
      },
      {
        type: "new",
        text: "Signalements suivis : échange avec l’équipe et consulte l’état des services dans l’app.",
      },
      {
        type: "new",
        text: "Recherche manga et nouveaux filtres.",
      },
      {
        type: "new",
        text: "Mode anti-spoiler : floute les vignettes des épisodes non vus, depuis la liste des épisodes.",
      },
      {
        type: "new",
        text: "Onglet Galerie sur les fiches anime, avec téléchargement des visuels.",
      },
      {
        type: "new",
        text: "Mode rapide pour ouvrir les fiches plus vite. Paramètres → Mode no beauty.",
      },
      {
        type: "new",
        text: "Page Équipe.",
      },
      {
        type: "improved",
        text: "Lecteur simplifié, avec un aperçu de l’épisode suivant.",
      },
      {
        type: "improved",
        text: "Le choix des sources se trouve dans les réglages du lecteur. Paramètres → Contrôles avancés du lecteur.",
      },
      {
        type: "improved",
        text: "Cast vers la TV plus fiable, pilotable depuis la télécommande.",
      },
      {
        type: "improved",
        text: "Salons de visionnage mieux synchronisés.",
      },
      {
        type: "improved",
        text: "Logos officiels des séries sur l’accueil et les fiches.",
      },
      {
        type: "improved",
        text: "Rang et parure affichés dans les commentaires.",
      },
      {
        type: "improved",
        text: "Installation plus légère d’environ 40 Mo.",
      },
      {
        type: "improved",
        text: "Le parrainage prend fin, remplacé bientôt par un système de crédits.",
      },
      {
        type: "fixed",
        text: "Corrections d’affichage et de chargement sur les fiches, le lecteur, l’accueil et les scans.",
      },
      {
        type: "fixed",
        text: "Sécurité renforcée. macOS 12 n’est plus pris en charge.",
      },
    ],
  },
  {
    version: "1.28.1",
    date: "27 août 2026",
    items: [
      {
        type: "fixed",
        text: "Le recadrage de la photo de profil et de la bannière fonctionne de nouveau correctement dans l’éditeur de profil.",
      },
      {
        type: "fixed",
        text: "Les Watch Parties restent mieux synchronisées et reprennent plus facilement après une coupure.",
      },
      {
        type: "fixed",
        text: "Anime4K peut de nouveau être activé sur certaines configurations Linux équipées d’un GPU NVIDIA récent.",
      },
    ],
  },
  {
    version: "1.27.0",
    date: "25 août 2026",
    items: [
      {
        type: "new",
        text: "On est 3000 : Ultimate t'est offert pendant 1 mois. Réclame-le depuis la fenêtre au lancement.",
      },
      {
        type: "new",
        text: "Autoskip intro/ending : saute automatiquement l'opening et l'ending, parfait pour les marathons.",
      },
      {
        type: "new",
        text: "Un bandeau d'avertissement façon Netflix (Violence, Scènes suggestives…) s'affiche au lancement d'un anime.",
      },
      {
        type: "new",
        text: "Les chapitres de scans se téléchargent maintenant pour une lecture hors ligne.",
      },
      {
        type: "new",
        text: "Nouveaux onglets « Recommandations » et « Musiques » sur la fiche anime.",
      },
      {
        type: "improved",
        text: "Le saut d'intro/ending couvre beaucoup plus d'épisodes qu'avant.",
      },
      {
        type: "improved",
        text: "Le détail d'un anime dans « Mes listes » fait peau neuve : dates modifiables, accès direct à la fiche, retrait plus simple.",
      },
      {
        type: "improved",
        text: "Tri manuel par glisser-déposer sur tes listes et tes favoris.",
      },
      {
        type: "improved",
        text: "Les fiches anime s'ouvrent nettement plus vite.",
      },
      {
        type: "improved",
        text: "La vitrine Premium quitte l'app desktop : ça se gère depuis le Hub désormais.",
      },
      {
        type: "fixed",
        text: "Un anime ne se marque plus « En cours » après un simple coup d'œil.",
      },
      {
        type: "fixed",
        text: "Fini les redirections aléatoires vers Téléchargements au démarrage.",
      },
      {
        type: "fixed",
        text: "Le bouton Retour du lecteur de scans fonctionne enfin normalement.",
      },
      {
        type: "fixed",
        text: "Le classement reflète maintenant le vrai visionnage, plus le marquage manuel.",
      },
      {
        type: "fixed",
        text: "Mauvais visuel affiché sur certains films (Demon Slayer) : corrigé.",
      },
      {
        type: "fixed",
        text: "L'affiche et la bannière ne restent plus collées à l'anime précédent.",
      },
      {
        type: "fixed",
        text: "Anime4K et l'accélération GPU refonctionnent sous Linux.",
      },
    ],
  },
  {
    version: "1.26.0",
    date: "16 août 2026",
    items: [
      {
        type: "improved",
        text: "Un épisode téléchargé pour le hors-ligne tient maintenant dans un seul fichier vidéo, prêt à être copié ou partagé, au lieu de dizaines de petits fichiers.",
      },
      {
        type: "fixed",
        text: "Les téléchargements qui restaient bloqués aux alentours de 99% se terminent maintenant correctement. En cas d’échec, un message clair s’affiche à la place d’une erreur technique.",
      },
      {
        type: "fixed",
        text: "Tes épisodes déjà téléchargés restent accessibles hors ligne, même sans connexion internet ni session active.",
      },
      {
        type: "fixed",
        text: "La lecture ne saccade plus quand la fenêtre de Nartya perd le focus, par exemple en mode PiP ou sur un second écran.",
      },
      {
        type: "fixed",
        text: "La jaquette et le résumé affichés suivent maintenant la saison que tu regardes, quand ils diffèrent de la fiche générale de l’anime.",
      },
      {
        type: "fixed",
        text: "Le tri des saisons fonctionne maintenant correctement pour les anime dont les saisons portent un nom d’arc plutôt qu’un numéro (comme JoJo’s Bizarre Adventure).",
      },
      {
        type: "fixed",
        text: "Le bouton Retour du lecteur de manga ne te renvoie plus dans un chapitre déjà lu : il retrouve la page consultée juste avant d’ouvrir le manga.",
      },
    ],
  },
  {
    version: "1.25.0",
    date: "14 août 2026",
    items: [
      {
        type: "new",
        text: "Tu peux maintenant noter chaque anime de 1 à 5 étoiles. La moyenne Nartya apparaît sur la fiche à partir de cinq notes, juste à côté de celle d’AniList.",
      },
      {
        type: "new",
        text: "Quand un membre participe aux commentaires, sa note pour l’anime s’affiche à côté de son pseudo : pratique pour comprendre son point de vue en un coup d’œil.",
      },
      {
        type: "improved",
        text: "Le sélecteur range désormais les saisons dans l’ordre, puis les sagas, les films et enfin les contenus spéciaux. Les longues listes deviennent beaucoup plus simples à parcourir.",
      },
      {
        type: "improved",
        text: "Dans « Marquer vus », le choix de l’épisode profite maintenant de commandes plus nettes et mieux intégrées au style de Nartya.",
      },
      {
        type: "fixed",
        text: "Les commentaires restent accessibles sur les fiches qui ne proposent encore aucun épisode, au lieu de se retrouver cachés avec l’onglet de lecture.",
      },
      {
        type: "fixed",
        text: "L’épisode annoncé comme « bientôt disponible » tient maintenant compte de la langue choisie et ne s’affiche plus plusieurs épisodes trop loin en VF.",
      },
      {
        type: "fixed",
        text: "L’accès aux sources et aux services Nartya devient plus fiable sur les réseaux dont le DNS bloque certaines adresses, tout en conservant une solution de secours sur les réseaux qui refusent le DNS sécurisé.",
      },
      {
        type: "fixed",
        text: "Anime4K se désactive proprement si le pilote graphique redémarre ou après une sortie de veille, plutôt que de laisser le lecteur noir ou figé.",
      },
      {
        type: "improved",
        text: "L’ancienne option de liaison Discord a été retirée de l’app desktop : la gestion du compte passe désormais par Nartya Hub.",
      },
    ],
  },
  {
    version: "1.24.0",
    date: "12 août 2026",
    items: [
      {
        type: "fixed",
        text: "Les fonctions liées au profil, au parrainage et aux demandes de retrait ont été reconnectées à la nouvelle infrastructure pour retrouver un fonctionnement normal.",
      },
      {
        type: "improved",
        text: "Les synchronisations en arrière-plan ont été allégées afin de réduire les ralentissements pendant les périodes chargées.",
      },
    ],
  },
  {
    version: "1.23.0",
    date: "9 août 2026",
    items: [
      {
        type: "new",
        text: "Une nouvelle page Recherche réunit le catalogue anime et tous ses filtres : titre, genres, format et nombre d'épisodes se combinent maintenant au même endroit.",
      },
      {
        type: "improved",
        text: "Les Réglages ont été entièrement réorganisés pour être plus lisibles, avec un aperçu de tes préférences et un accès rapide à chaque rubrique.",
      },
      {
        type: "new",
        text: "Tu peux désormais lier Discord à ton compte e-mail sans perdre ta progression, puis choisir séparément d'importer ta photo de profil ou ta bannière.",
      },
      {
        type: "new",
        text: "Anime4K arrive dans le lecteur pour tous les utilisateurs : améliore la netteté et les détails des animes en temps réel, choisis la qualité source à verrouiller et profite de plusieurs modes d'upscale depuis la roue des réglages.",
      },
      {
        type: "improved",
        text: "Le sélecteur d'épisodes devient plus grand et plus lisible : miniatures, descriptions, progression et épisode en cours sont mieux mis en valeur, y compris en plein écran.",
      },
      {
        type: "fixed",
        text: "Changer de saison n'affiche plus brièvement les épisodes de la saison précédente, et les commandes personnalisées du lecteur gardent maintenant la bonne taille en plein écran.",
      },
      {
        type: "improved",
        text: "Les fiches anime affichent maintenant leur logo officiel détouré lorsqu'il est disponible, avec le titre habituel en repli.",
      },
      {
        type: "improved",
        text: "Tu peux maintenant choisir combien d'épisodes se téléchargent simultanément afin de préserver ta connexion pendant la lecture, dans la limite de ton forfait.",
      },
      {
        type: "improved",
        text: "L'accueil conserve maintenant son dernier catalogue pendant sept jours : il s'affiche immédiatement au démarrage et reste disponible si le service met du temps à répondre.",
      },
      {
        type: "new",
        text: "Sur les pages longues, un bouton apparaît après le défilement pour revenir instantanément en haut de la page — une suggestion de la communauté.",
      },
      {
        type: "fixed",
        text: "Un contrôle réseau momentanément indisponible ne fait plus basculer l'app au hasard en mode hors ligne.",
      },
      {
        type: "fixed",
        text: "Les titres, descriptions et images d'épisodes sont de nouveau associés à la bonne saison ou partie, notamment sur Bleach, Boruto, Seven Deadly Sins et les listes sans fillers.",
      },
      {
        type: "improved",
        text: "Lorsqu'un épisode annoncé n'est toujours pas disponible après sa date prévue, sa fiche indique désormais clairement le retard et rappelle la date initiale.",
      },
    ],
  },
  {
    version: "1.22.1",
    date: "4 août 2026",
    items: [
      {
        type: "fixed",
        text: "Le son est de retour sur les sources qui en manquaient. La vidéo se lançait normalement mais restait muette sur une partie des sources — Source A notamment. Le partage vers un Chromecast était touché par le même défaut.",
      },
    ],
  },
  {
    version: "1.22.0",
    date: "4 août 2026",
    items: [
      {
        type: "fixed",
        text: "Tes épisodes téléchargés sont de nouveau accessibles sans connexion. Lancée hors ligne, l'app te renvoyait vers l'écran de connexion et ta bibliothèque devenait inatteignable — précisément au moment où elle sert le plus.",
      },
      {
        type: "fixed",
        text: "Le badge « Nouveau » ne se déclenche plus à tort. Terminer le premier épisode d'un anime fini depuis des années faisait remonter son épisode 2 en tête de « Reprendre » comme une nouveauté. Seuls les épisodes réellement sortis depuis ton dernier visionnage sont signalés.",
      },
      {
        type: "new",
        text: "Les animes diffusés ailleurs ont enfin leur place. Pour Wakfu ou Le Collège Noir, l'onglet Épisodes te renvoie maintenant vers le diffuseur officiel — France TV, ADN, Crunchyroll… — au lieu de disparaître, avec la mention « gratuit » quand c'est le cas.",
      },
      {
        type: "improved",
        text: "Les sources du lecteur portent désormais des noms neutres et stables — « Source A », « Source B »… — l'étoile marquant celle qu'on recommande. Si tu avais choisi une source prioritaire dans les Paramètres, elle repasse sur « Automatique » : à re-choisir une fois.",
      },
      {
        type: "improved",
        text: "Télécharger une saison entière ne s'essouffle plus en cours de route. Sur les longues saisons, les derniers épisodes échouaient parfois à s'ajouter ; ils partent maintenant à un rythme que le serveur suit jusqu'au bout.",
      },
      {
        type: "new",
        text: "Inscription mieux protégée : une vérification anti-robot discrète, et les mots de passe connus pour figurer dans des fuites publiques sont refusés. Ton mot de passe ne quitte jamais ton appareil pour cette vérification.",
      },
    ],
  },
  {
    version: "1.21.0",
    date: "30 juillet 2026",
    items: [
      {
        type: "new",
        text: "Films & Séries quitte l'app anime et devient Nartya Movies, une application à part entière à installer depuis le Hub. Ta liste et ta progression t'y attendent : tout est lié à ton compte, rien n'est perdu.",
      },
      {
        type: "fixed",
        text: "Quand une source vidéo lâche en pleine lecture, Nartya bascule maintenant tout seul sur une autre et reprend exactement là où tu en étais. Le message « la lecture a échoué » n'apparaît plus que si toutes les sources de l'épisode sont tombées.",
      },
      {
        type: "improved",
        text: "Beaucoup moins de coupures : les hébergeurs les plus rapides sont désormais essayés en premier, et la qualité s'ajuste toute seule quand une source ne suit pas le rythme.",
      },
      {
        type: "improved",
        text: "« Qualité de lecture » devient un plafond plutôt qu'une qualité imposée : l'app peut descendre en dessous pour garder une image fluide, au lieu de s'obstiner et de charger toutes les cinq secondes.",
      },
      {
        type: "fixed",
        text: "Un hébergeur qui ne fonctionnait plus du tout n'est plus proposé dans le lecteur, et ceux qui sont en panne passent en fin de liste au lieu d'être essayés en premier.",
      },
    ],
  },
  {
    version: "1.20.0",
    date: "30 juillet 2026",
    items: [
      {
        type: "new",
        text: "Les succès arrivent : quatre familles de badges (Oiseau de nuit, Flamme du marathon, Le temps s'écoule, Jusqu'au bout), chacune avec trois paliers. Épingle tes préférés sur ton profil et retrouve toute ta collection dans le nouvel onglet « Succès ».",
      },
      {
        type: "new",
        text: "Nouvelle page « Prochainement » : le calendrier des sorties de la saison en cours et de la saison prochaine, en un coup d'œil.",
      },
      {
        type: "new",
        text: "Le genre se précise désormais sur tes favoris, pour un tri plus fin de ta collection.",
      },
      {
        type: "improved",
        text: "Films & Séries passe sur une nouvelle infrastructure de streaming : meilleure qualité vidéo sur davantage de titres, et « Ma liste » suit désormais ton compte au lieu de rester coincée sur un seul appareil.",
      },
    ],
  },
  {
    version: "1.19.0",
    date: "25 juillet 2026",
    items: [
      {
        type: "new",
        text: "Chaque anime, film et série a désormais son espace de discussion : réponses, likes, édition de ton message, et un tag spoiler qui floute le texte tant qu'on ne clique pas dessus.",
      },
      {
        type: "new",
        text: "Dans un commentaire, tape « @ » pour citer un épisode précis : il devient un lien cliquable avec sa vignette, qui emmène directement au bon endroit.",
      },
      {
        type: "new",
        text: "Nouvelle page Communauté : recherche de membres, demandes d'amis, et une pastille dans le menu quand quelqu'un t'ajoute. Tes amis s'affichent sur ton profil.",
      },
      {
        type: "new",
        text: "Ton profil indique si tu es en ligne, ou quand tu étais actif pour la dernière fois. Désactivable dans les options du profil, comme la liste d'amis.",
      },
      {
        type: "new",
        text: "Ton profil compte ses visites, dans l'app comme sur le site. Une visite par personne et par jour, et les tiennes ne comptent pas.",
      },
      {
        type: "new",
        text: "La progression est enfin sauvegardée côté Films & Séries : section « Reprendre » sur l'accueil, barre de progression et coche « vu » sur les épisodes, comme sur les animes.",
      },
      {
        type: "new",
        text: "Une cloche apparaît dans l'app quand l'équipe publie une annonce, avec l'historique complet.",
      },
      {
        type: "new",
        text: "Tu choisis le cadrage de ta bannière de profil au moment de l'importer, au lieu de subir un recadrage automatique.",
      },
      {
        type: "new",
        text: "La page Premium affiche la date de fin de ton abonnement et les jours restants.",
      },
      {
        type: "improved",
        text: "Les vignettes et les titres d'épisodes des animes sont plus fiables et couvrent davantage de séries.",
      },
      {
        type: "improved",
        text: "Un anime que tu avais fini remonte en tête de « Reprendre » dès qu'un nouvel épisode sort, avec un badge « Nouveau » — plus besoin d'aller le rechercher à la main.",
      },
      {
        type: "fixed",
        text: "Sur Windows, le plein écran pouvait afficher une bande noire d'un côté et rogner l'image de l'autre, surtout sur les écrans en mise à l'échelle.",
      },
      {
        type: "fixed",
        text: "La flèche droite pouvait enchaîner plusieurs épisodes d'un coup en fin de lecture.",
      },
      {
        type: "fixed",
        text: "La page Téléchargements pouvait rester définitivement noire après l'annulation d'épisodes, et le rester même après réinstallation. Le problème se répare tout seul au prochain lancement.",
      },
      {
        type: "fixed",
        text: "Plus de déconnexions surprises quand l'app et le Hub rafraîchissaient ta session en même temps. Changer d'avatar ou de bannière ne peut plus te déconnecter non plus.",
      },
    ],
  },
  {
    version: "1.18.1",
    date: "23 juillet 2026",
    items: [
      {
        type: "improved",
        text: "Sur l'écran de connexion, le Nartya Hub s'ouvre maintenant automatiquement — plus besoin de cliquer sur « Ouvrir Nartya Hub ».",
      },
      {
        type: "improved",
        text: "La déconnexion a rejoint Paramètres > Compte, avec une confirmation avant de fermer ta session.",
      },
      {
        type: "fixed",
        text: "Une connexion faite dans le Hub pendant que l'app attendait pouvait ne jamais être détectée. L'app se met maintenant automatiquement au premier plan une fois connectée.",
      },
      {
        type: "fixed",
        text: "Dans le rail replié, la pastille de notifications pouvait chevaucher l'avatar ou déborder du menu.",
      },
    ],
  },
  {
    version: "1.18.0",
    date: "22 juillet 2026",
    items: [
      {
        type: "new",
        text: "On est 1000 : Ultimate t'est offert pendant 7 jours si ton compte existait avant l'annonce. Une fenêtre te propose de le réclamer au lancement — rien à faire, rien à payer.",
      },
      {
        type: "fixed",
        text: "Sur Mac, le Nartya Hub annonçait qu'aucune version de l'app n'était disponible et refusait de l'installer. L'app est de nouveau proposée, avec une version adaptée à chaque type de Mac — Apple Silicon comme Intel.",
      },
    ],
  },
  {
    version: "1.17.0",
    date: "22 juillet 2026",
    items: [
      {
        type: "new",
        text: "Ta connexion se fait maintenant depuis le Nartya Hub : connecte-toi une fois là-bas et toutes tes apps suivent, sans avoir à te reconnecter dans chacune.",
      },
      {
        type: "new",
        text: "Les scans que tu lis apparaissent dans l'activité de ton profil, avec le chapitre atteint.",
      },
      {
        type: "new",
        text: "Chaque épisode affiche désormais sa vignette, sa durée et sa note — y compris sur les longues sagas comme One Piece, où les images manquaient jusqu'ici.",
      },
      {
        type: "improved",
        text: "Le menu latéral se range en catégories repliables : plus court, plus lisible, et il retient ce que tu as replié.",
      },
      {
        type: "improved",
        text: "Téléchargements : les épisodes se téléchargent dans l'ordre, et une saison entière peut être annulée d'un coup.",
      },
      {
        type: "fixed",
        text: "L'activité du profil oubliait les scans dont tu n'avais pas dépassé la première page : ils s'affichent tous.",
      },
      {
        type: "fixed",
        text: "Le bouton d'installation du hub menait à une page inexistante.",
      },
    ],
  },
  {
    version: "1.16.1",
    date: "18 juillet 2026",
    items: [
      {
        type: "new",
        text: "Nartya Hub est arrivé : le launcher qui réunit toutes les apps Nartya au même endroit — installe, lance et met à jour tes apps depuis une seule fenêtre. Installe-le pour continuer à recevoir les mises à jour de l'application.",
      },
      {
        type: "new",
        text: "Connexion unique : une seule connexion dans le hub et toutes tes apps Nartya démarrent déjà connectées, sans avoir à te reconnecter app par app.",
      },
      {
        type: "improved",
        text: "Le hub reconnaît automatiquement l'application déjà installée sur ton PC : aucune réinstallation, il prend simplement le relais pour les mises à jour.",
      },
    ],
  },
  {
    version: "1.15.0",
    date: "17 juillet 2026",
    items: [
      {
        type: "new",
        text: "Classement hebdomadaire : basculez entre « Cette semaine » et « Depuis toujours » pour voir qui est le plus actif sur la semaine en cours (le classement repart à zéro chaque lundi).",
      },
      {
        type: "new",
        text: "Nouveau bandeau communauté sur l'accueil pour rejoindre le Discord (support, annonces, suggestions).",
      },
      {
        type: "improved",
        text: "Le pseudo affiché sur votre profil est désormais éditable et ne se réinitialise plus tout seul à la reconnexion.",
      },
      {
        type: "improved",
        text: "Bandeau Premium repensé sur l'accueil : argumentaire clair pour les non-abonnés, message de remerciement pour les abonnés.",
      },
      {
        type: "improved",
        text: "Vérifications de connexion (bannissement, limite d'appareils) allégées pour une app plus réactive et plus économe en réseau.",
      },
      {
        type: "fixed",
        text: "La suppression d'un compte déconnecte désormais immédiatement l'appareil et coupe l'accès à l'application.",
      },
      {
        type: "fixed",
        text: "Le temps de visionnage et les épisodes réellement vus sont désormais comptabilisés plus fidèlement.",
      },
    ],
  },
  {
    version: "1.14.0",
    date: "17 juillet 2026",
    items: [
      {
        type: "new",
        text: "Classement de la communauté : découvrez les membres les plus assidus (temps de visionnage, épisodes vus, animes suivis) et visitez leur profil d'un simple clic.",
      },
      {
        type: "new",
        text: "Watch Party : invitez vos amis avec un simple lien — ils rejoignent automatiquement le salon.",
      },
      {
        type: "improved",
        text: "Marquez toute une saison (ou jusqu'à un épisode donné) comme vue en un clic, au lieu de cocher chaque épisode un par un.",
      },
      {
        type: "improved",
        text: "Photo de profil : recadrez et zoomez votre avatar avant de l'enregistrer.",
      },
      {
        type: "improved",
        text: "Films & Séries : accédez directement à une page précise du catalogue, sans avancer page par page.",
      },
      {
        type: "fixed",
        text: "Profil : « Aucune » retire de nouveau correctement l'ambiance animée et l'emblème kanji.",
      },
    ],
  },
  {
    version: "1.13.2",
    date: "16 juillet 2026",
    items: [
      {
        type: "new",
        text: "Connexion par e-mail et mot de passe, en plus de Discord — avec un mode visiteur pour découvrir l'app sans compte.",
      },
      {
        type: "new",
        text: "Nartya Premium : abonnement Plus et Ultimate, avec cosmétiques et avantages exclusifs.",
      },
      {
        type: "new",
        text: "Ambiances animées Premium : personnalisez votre app et votre profil avec un thème immersif.",
      },
      {
        type: "fixed",
        text: "Lecteur : la vidéo pouvait rester figée sur certaines configurations — la qualité s'adapte désormais automatiquement.",
      },
    ],
  },
  {
    version: "1.13.1",
    date: "14 juillet 2026",
    items: [
      {
        type: "improved",
        text: "Films & Séries : naviguez entre épisodes directement depuis le lecteur, grâce à un sélecteur de saisons et d'épisodes accessible même en plein écran, et aux boutons épisode précédent/suivant.",
      },
      {
        type: "improved",
        text: "Lecteur d'anime : changez manuellement de source (hébergeur) quand une source est cassée ou mal étiquetée, et changez de source ou de langue sans perdre votre progression.",
      },
      {
        type: "improved",
        text: "Le plein écran reste actif quand vous passez à l'épisode suivant : plus besoin de le réactiver à chaque changement.",
      },
      {
        type: "improved",
        text: "Démarrage des épisodes plus rapide : les sources sont désormais essayées en parallèle, fini les longues attentes quand une source est lente.",
      },
      {
        type: "improved",
        text: "Meilleure prise en charge des animes proposant plusieurs doublages (VF 1, VF 2…) : drapeaux et libellés corrects, et choix de la langue plus fiable.",
      },
      {
        type: "fixed",
        text: "Films & Séries : correction de séries qui affichaient par erreur les épisodes d'une œuvre sans rapport.",
      },
      {
        type: "fixed",
        text: "Films & Séries : les versions françaises sont proposées en priorité et les sources illisibles sont écartées automatiquement.",
      },
    ],
  },
  {
    version: "1.13.0",
    date: "13 juillet 2026",
    items: [
      {
        type: "new",
        text: "Nouvel espace Films & Séries (BÊTA) : Nartya ne se limite plus aux animes ! Un tout nouveau catalogue de films et de séries, avec sa propre navigation. Basculez d'un univers à l'autre depuis la barre latérale (petite animation au passage), parcourez, regardez en streaming avec plusieurs sources et langues (VF/VOSTFR), et retrouvez vos titres dans une liste et un profil dédiés à cet univers. ⚠️ Votre liste Films & Séries est pour l'instant enregistrée localement sur votre appareil : ne désinstallez pas Nartya, au risque de la perdre.",
      },
      {
        type: "new",
        text: "Profil repensé : ajoutez une bannière et une photo de profil personnalisées, une bio, choisissez un pseudo public et une couleur d'accent, et mettez vos animes préférés en avant. Votre activité de visionnage et vos statistiques s'affichent automatiquement.",
      },
      {
        type: "new",
        text: "Partagez votre profil : chaque membre a désormais un lien public nartya.app/u/votre-pseudo qui ouvre son profil directement dans le navigateur, avec un bouton « Voir dans l'app ». Copiez-le depuis votre profil via le bouton Partager.",
      },
      {
        type: "new",
        text: "Confidentialité du profil : masquez votre activité, vos favoris ou rendez tout votre profil privé depuis « Éditer ».",
      },
      {
        type: "new",
        text: "Téléchargement d'une saison entière : téléchargez tous les épisodes d'une saison d'un anime en une seule fois pour les regarder hors ligne.",
      },
      {
        type: "new",
        text: "Scans : la lecture de scans arrive ! Accédez-y depuis le nouvel onglet « Scans » sur la page d'un anime.",
      },
      {
        type: "new",
        text: "Calendrier des sorties : consultez les prochains épisodes et suivez un anime (depuis le calendrier ou sa page) pour être notifié dès qu'un nouvel épisode est disponible.",
      },
      {
        type: "new",
        text: "Qualité vidéo : choisissez la qualité de votre épisode dans les options du lecteur (uniquement quand plusieurs qualités sont disponibles).",
      },
      {
        type: "new",
        text: "Chromecast (expérimental) : envoyez votre épisode sur un appareil compatible Chromecast. En cas de bug, n'hésitez pas à nous le signaler.",
      },
      {
        type: "improved",
        text: "Recherche améliorée : nouveaux filtres, notamment par nombre d'épisodes.",
      },
      {
        type: "improved",
        text: "Affichage des images corrigé : beaucoup moins d'affiches pixelisées ou cassées.",
      },
      {
        type: "improved",
        text: "Accueil : fin des doublons dans le grand carrousel du haut, et une sélection d'animes plus variée.",
      },
      {
        type: "improved",
        text: "Lecture plus fluide (moins de saccades) et divers correctifs de performance.",
      },
      {
        type: "fixed",
        text: "Renforcements de sécurité côté téléchargements et lecture locale.",
      },
    ],
  },
  {
    version: "1.12.1",
    date: "5 juillet 2026",
    items: [
      {
        type: "fixed",
        text: "Correction d'un problème de connexion avec Discord : certains comptes restaient bloqués sur la page « Échec de la connexion » et n'arrivaient pas à se connecter. La connexion fonctionne désormais pour tous les comptes.",
      },
    ],
  },
  {
    version: "1.12.0",
    date: "5 juillet 2026",
    items: [
      {
        type: "new",
        text: "Mes listes : classez vos animes par statut (En cours, À voir, Terminé, Abandonné) depuis « Ma collection ». Les dates de début et de fin se remplissent toutes seules au fil de votre visionnage.",
      },
      {
        type: "new",
        text: "Recherche et genres : une barre de recherche en haut de l'app et la navigation par genre pour explorer plus facilement le catalogue.",
      },
      {
        type: "new",
        text: "Sauvegarde de votre collection : exportez vos favoris, listes et progression dans un fichier, et restaurez-les quand vous voulez (dans les Réglages).",
      },
      {
        type: "new",
        text: "Nouvelle page d'aide (FAQ) dans le menu Studio : les réponses aux questions les plus courantes sur Nartya.",
      },
      {
        type: "improved",
        text: "Accueil repensé et section « Reprendre » plus claire : retirez un anime de « Reprendre » d'un clic, et choisissez combien d'éléments y afficher.",
      },
      {
        type: "improved",
        text: "Boost audio réglable dans les Réglages : montez le volume au-delà de 100 % pour les épisodes au son trop faible.",
      },
      {
        type: "fixed",
        text: "Correction du menu de choix du statut dans « Mes listes », qui n'était pas cliquable.",
      },
    ],
  },
  {
    version: "1.11.0",
    date: "2 juillet 2026",
    items: [
      {
        type: "new",
        text: "Parrainage : invitez vos amis sur Nartya et gagnez 0,20 € par personne. Retrouvez votre lien perso et vos gains dans la nouvelle page « Affiliation » (menu de gauche).",
      },
      {
        type: "new",
        text: "Suivi de vos filleuls en temps réel : voyez qui a rejoint grâce à vous et l'avancement de la validation de chaque invitation.",
      },
      {
        type: "new",
        text: "Retrait des gains : dès 15 € accumulés, demandez votre versement en un clic directement depuis la page Affiliation.",
      },
    ],
  },
  {
    version: "1.10.1",
    date: "28 juin 2026",
    items: [
      {
        type: "new",
        text: "Transparence renforcée : chaque version de Nartya est désormais analysée automatiquement par plus de 70 antivirus (VirusTotal) et publiée avec une empreinte de vérification. Vous pouvez contrôler vous-même ce que vous téléchargez depuis notre site.",
      },
    ],
  },
  {
    version: "1.10.0",
    date: "28 juin 2026",
    items: [
      {
        type: "new",
        text: "Nouvelle page Réglages (dans le menu de gauche) pour personnaliser l'application selon vos envies.",
      },
      {
        type: "new",
        text: "Choisissez la couleur de l'app : plusieurs ambiances prêtes à l'emploi, ou votre propre couleur sur mesure.",
      },
      {
        type: "new",
        text: "Langue par défaut : la langue que vous préférez (VOSTFR, VF…) est désormais sélectionnée automatiquement à l'ouverture d'un anime.",
      },
      {
        type: "new",
        text: "Source vidéo préférée : choisissez la source à essayer en premier — en cas de souci, l'app bascule toute seule sur une autre.",
      },
      {
        type: "new",
        text: "Qualité de téléchargement : choisissez la qualité de vos épisodes hors ligne. Une qualité plus légère se lit plus facilement sur les appareils peu puissants (Chromebook, ancien PC) et prend moins de place.",
      },
      {
        type: "new",
        text: "Vous gardez la main : activez ou désactivez la lecture automatique de l'épisode suivant, l'affichage de votre activité sur Discord, et un mode performance qui allège les animations sur les machines modestes.",
      },
      {
        type: "fixed",
        text: "Téléchargements plus fiables : un épisode ne reste plus bloqué en cours de téléchargement.",
      },
    ],
  },
  {
    version: "1.9.0",
    date: "27 juin 2026",
    items: [
      {
        type: "new",
        text: "Lecture automatique de l'épisode suivant : à la fin d'un épisode, un bouton avec décompte enchaîne tout seul sur le suivant — vous pouvez l'annuler ou lancer la suite immédiatement.",
      },
      {
        type: "new",
        text: "Avance et recul rapides au clavier : les flèches ← et → sautent de 10 secondes (avec un indicateur à l'écran), et la touche F passe en plein écran.",
      },
      {
        type: "improved",
        text: "Réglage du volume simplifié : le boost (jusqu'à 300 %) est maintenant intégré directement à la barre de volume — plus besoin de passer par les réglages. Vous pouvez aussi ajuster le son à la molette, et votre niveau est mémorisé.",
      },
      {
        type: "improved",
        text: "L'épisode suivant se précharge avant la fin du précédent pour démarrer quasi instantanément.",
      },
      {
        type: "fixed",
        text: "Le double-clic pour passer en plein écran ne met plus la lecture en pause.",
      },
      {
        type: "fixed",
        text: "Le lecteur ne propose plus de « reprendre » un épisode que vous n'avez jamais regardé.",
      },
      {
        type: "fixed",
        text: "Un bouton retour reste accessible même lorsqu'une source vidéo ne se charge pas (avant, on pouvait rester bloqué sur la page).",
      },
    ],
  },
  {
    version: "1.8.2",
    date: "24 juin 2026",
    items: [
      {
        type: "improved",
        text: "Téléchargements hors ligne plus rapides : la meilleure source est choisie automatiquement et le téléchargement est accéléré.",
      },
      {
        type: "fixed",
        text: "Le bouton d'annulation d'un téléchargement répond désormais au premier clic.",
      },
      {
        type: "fixed",
        text: "La source vidéo et la langue choisies sont conservées quand vous revenez à la fiche de l'anime depuis le lecteur (au lieu de repasser sur « auto »).",
      },
      {
        type: "improved",
        text: "« Reprendre » passe directement à l'épisode suivant quand vous avez terminé un épisode, au lieu de reproposer celui déjà vu.",
      },
      {
        type: "fixed",
        text: "Photo de profil Discord : si vous changez d'avatar, elle se met à jour dans l'application au lieu de rester cassée.",
      },
    ],
  },
  {
    version: "1.8.1",
    date: "23 juin 2026",
    items: [
      {
        type: "fixed",
        text: "L'application s'ouvre désormais correctement sur Chromebook (ChromeOS) : la fenêtre restait invisible et l'app se fermait toute seule au démarrage.",
      },
    ],
  },
  {
    version: "1.8.0",
    date: "21 juin 2026",
    items: [
      {
        type: "new",
        text: "Boost audio dans le lecteur : montez le son au-delà de 100 % (jusqu'à 300 %) via les réglages ⚙️ — pratique sur Chromebook ou les appareils dont le volume paraît un peu faible.",
      },
      {
        type: "fixed",
        text: "Le « Quoi de neuf » ne s'affiche plus avant la connexion : il apparaît désormais une fois que vous êtes connecté.",
      },
    ],
  },
  {
    version: "1.7.1",
    date: "21 juin 2026",
    items: [
      {
        type: "fixed",
        text: "Connexion Discord réparée : après « Connexion réussie » dans le navigateur, vous êtes désormais bien connecté dans l'application.",
      },
    ],
  },
  {
    version: "1.7.0",
    date: "20 juin 2026",
    items: [
      {
        type: "improved",
        text: "Ouverture de l'application plus rapide et plus fiable : votre compte (pseudo, avatar) est retrouvé instantanément au démarrage.",
      },
    ],
  },
  {
    version: "1.6.1",
    date: "20 juin 2026",
    items: [
      {
        type: "fixed",
        text: "La présence Discord (l'anime que vous regardez sur votre profil) fonctionne désormais dans l'application installée, et plus seulement en interne.",
      },
      {
        type: "improved",
        text: "Démarrage hors ligne quasi instantané : l'app ne patiente plus à l'ouverture sans connexion.",
      },
      {
        type: "fixed",
        text: "Quand la connexion revient, l'app se resynchronise toute seule : votre profil (pseudo, avatar) et les sections du catalogue réapparaissent sans avoir à la redémarrer.",
      },
    ],
  },
  {
    version: "1.6.0",
    date: "20 juin 2026",
    items: [
      {
        type: "new",
        text: "Présence Discord : l'anime que vous regardez s'affiche automatiquement sur votre profil Discord (épisode et saison compris).",
      },
      {
        type: "new",
        text: "Deux boutons sur la présence Discord : « Regarder cet anime » (ouvre directement la fiche dans l'app) et « Visiter le site ».",
      },
      {
        type: "improved",
        text: "Chargement du catalogue nettement plus rapide et fiable au démarrage, grâce à un cache plus malin côté serveur.",
      },
      {
        type: "improved",
        text: "Ouverture de l'application accélérée : l'accueil ne patiente plus après la connexion.",
      },
      {
        type: "fixed",
        text: "Fini l'écran « impossible de charger le catalogue » sur un simple ralentissement : l'app retente automatiquement avant d'abandonner.",
      },
    ],
  },
  {
    version: "1.5.0",
    date: "20 juin 2026",
    items: [
      {
        type: "new",
        text: "Téléchargez vos épisodes pour les regarder hors ligne, où que vous soyez et sans connexion.",
      },
      {
        type: "new",
        text: "Mode hors ligne : une bibliothèque dédiée regroupe vos épisodes téléchargés (par anime) et les lance même sans internet.",
      },
      {
        type: "improved",
        text: "Les téléchargements choisissent automatiquement la source la plus rapide pour réduire l'attente.",
      },
      {
        type: "fixed",
        text: "La saison sélectionnée est désormais conservée quand vous revenez en arrière depuis le lecteur.",
      },
    ],
  },
  {
    version: "1.4.0",
    date: "19 juin 2026",
    items: [
      {
        type: "new",
        text: "Watch Party : regardez vos animes en même temps que vos amis, en temps réel, depuis n'importe où.",
      },
      {
        type: "new",
        text: "Chaque participant peut choisir sa langue (VF / VOSTFR) indépendamment — la lecture attend que tout le monde soit prêt avant de démarrer.",
      },
      {
        type: "new",
        text: "Chat en direct intégré au salon : réactions emoji flottantes, messages système (arrivée / départ), et historique de session.",
      },
      {
        type: "new",
        text: "Options du salon pour l'hôte : attente au changement de langue, attente d'un nouveau participant, réglage du délai de synchronisation accepté.",
      },
      {
        type: "improved",
        text: "Page d'accueil Watch Party repensée : reprenez un épisode en cours à plusieurs avec les mêmes vignettes et barres de progression que la page principale.",
      },
      {
        type: "improved",
        text: "Installeur Windows : affiche désormais une interface d'installation visible avec barre de progression au lieu de s'exécuter silencieusement.",
      },
    ],
  },
  {
    version: "1.3.0",
    date: "18 juin 2026",
    items: [
      {
        type: "new",
        text: "Un récapitulatif « Quoi de neuf » apparaît désormais après chaque mise à jour pour vous présenter les nouveautés.",
      },
    ],
  },
  {
    version: "1.2.1",
    date: "18 juin 2026",
    items: [
      {
        type: "fixed",
        text: "Connexion Discord réparée sur Chromebook et certaines configurations Linux (la fenêtre d'autorisation ne ramenait pas toujours vers l'application).",
      },
    ],
  },
  {
    version: "1.2.0",
    date: "18 juin 2026",
    items: [
      {
        type: "new",
        text: "Barre latérale repliable : gardez seulement les icônes pour gagner de l'espace, ou dépliez-la d'un clic.",
      },
      {
        type: "new",
        text: "Sélecteur d'épisodes et choix de la langue (VF / VOSTFR) directement dans le lecteur.",
      },
      {
        type: "fixed",
        text: "Correction d'artefacts d'affichage et de la grille des favoris.",
      },
    ],
  },
];

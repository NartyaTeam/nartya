/**
 * Uniquement les changements disponibles sur iPhone, entrée la plus récente en tête. Rien n'est
 * recopié d'Android : une fonction commune se rédige dans chaque journal.
 * type ∈ "new" | "improved" | "fixed" ; premiumOnly: true → visible avec un abonnement actif.
 */
export const IOS_CHANGELOG = [
  {
    version: "1.10.1",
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
    version: "1.10.0",
    date: "6 décembre 2026",
    tagline: "Un lecteur plus complet, les tier lists et l'accueil mangas.",
    items: [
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
        highlight: true,
        icon: "tierlist",
        title: "Tier lists",
        text: "Classe tes animes, personnages et musiques, avec une vue en liste.",
      },
      {
        type: "new",
        icon: "book",
        title: "Accueil mangas",
        text: "À la une, derniers chapitres en liste et tendances.",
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
        type: "improved",
        icon: "zap",
        title: "Fiches plus rapides",
        text: "Épisodes et scans chargés dès l'ouverture de la fiche.",
      },
      {
        type: "improved",
        icon: "home",
        title: "Pages plus propres",
        text: "Mangas, tier lists, historique et hors ligne retravaillés.",
      },
      {
        type: "improved",
        icon: "search",
        title: "Recherche et Équipe",
        text: "La recherche suit la page (auteurs à part). Page Équipe refaite.",
      },
      {
        type: "improved",
        icon: "profile",
        title: "Profils",
        text: "Le dernier profil se rouvre pendant 12 h.",
      },
      {
        type: "fixed",
        icon: "home",
        title: "Listes et accueil",
        text: "Tes listes et les rangées de l'accueil défilent au doigt. Un appui long déplace une carte.",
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
        type: "fixed",
        icon: "skip",
        title: "Épisodes en x2",
        text: "Comptés comme vus, et plus de statut « Terminé » à tort.",
      },
      {
        type: "fixed",
        icon: "image",
        title: "Bannière de fiche",
        text: "Bascule sur une autre source si la première ne charge pas.",
      },
      {
        type: "fixed",
        icon: "book",
        title: "Lecture des scans",
        text: "La page ne tremble plus et la fin du chapitre ne reste plus noire.",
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
        text: "Pendant un AirPlay, la télécommande de l’Apple TV et le centre de contrôle pilotent la lecture : pause, avance ou recul de 10 s, épisode suivant ou précédent, avec le titre et l’affiche de l’anime.",
      },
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
        text: "Le lecteur suit le sens de ton iPhone : regarde en paysage ou en portrait, comme tu préfères.",
      },
      {
        type: "improved",
        text: "Picture-in-Picture : lance-le avec son bouton dans le lecteur, puis quitte l’app : la vidéo continue dans sa petite fenêtre.",
      },
      {
        type: "improved",
        text: "Si la connexion coupe pendant un épisode, la lecture reprend toute seule au même endroit avant de passer à une autre source.",
      },
      {
        type: "new",
        text: "Une courte intro animée t’accueille à l’ouverture de l’app. Paramètres → Lecture → Intro Nartya pour la couper.",
      },
      {
        type: "fixed",
        text: "Fini les erreurs « Aucune source » après une pause, une mise en veille ou une coupure réseau : plus besoin de relancer l’app.",
      },
      {
        type: "fixed",
        text: "Les menus du lecteur se ferment en touchant à côté, et les boutons cachés ne se déclenchent plus par erreur. Le bouton plein écran, inutile sur iPhone, disparaît.",
      },
      {
        type: "fixed",
        text: "La page de profil s’affiche enfin correctement sur iPhone.",
      },
      {
        type: "fixed",
        text: "L’épisode 0 d’une saison lançait l’épisode 1, et la progression s’enregistre aussi sur les épisodes spéciaux.",
      },
    ],
  },
  {
    version: "1.0.0",
    date: "29 septembre 2026",
    items: [
      {
        type: "new",
        text: "Nartya arrive sur iPhone : tout le catalogue d’anime en VF et VOSTFR, avec ta progression et tes listes synchronisées avec tes autres appareils.",
      },
      {
        type: "new",
        text: "Lecteur plein écran en paysage : glisse sur le bord gauche pour la luminosité, sur le bord droit pour le volume, et touche deux fois pour avancer ou reculer.",
      },
      {
        type: "new",
        text: "Téléchargements hors ligne des épisodes et des chapitres de scans. Si tu quittes l’app pendant un téléchargement, il reprend tout seul à ton retour.",
      },
      {
        type: "new",
        text: "Lecture des scans, connexion par e-mail ou avec Discord, et mode visiteur pour découvrir l’app sans compte.",
      },
    ],
  },
];

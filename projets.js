/*
  LISTE DES PROJETS
  -----------------
  C'est le seul fichier à modifier pour ajouter, retirer ou réordonner un projet.
  Les projets s'affichent dans cet ordre (le plus récent en premier).

  Champs :
    id          identifiant dans l'adresse (lettres, chiffres, tirets) : project.html#mon-projet
    titre       nom du projet
    annee       sert à regrouper la liste par année
    type        une ligne courte affichée dans la liste
    infos       petites lignes à droite du texte : [libellé, valeur]
    texte       une ou deux phrases, pas plus
    couverture  image utilisée dans la liste (et sur l'accueil)
    media       ce qu'on voit en haut de la page projet, au choix :
                  { youtube: "ID" }                 vidéo YouTube (l'ID est après watch?v=)
                  { video: "https://...mp4" }       fichier vidéo (Cloudinary)
                  { image: "img/photo.jpg" }        une photo
                  { image: "img/photo.jpg", vertical: true }   capture d'un reel
    galerie     (facultatif) photos affichées sous le texte, une par une
    liens       (facultatif) [texte du lien, adresse]

  Pour les photos : python3 outils/preparer-images.py chemin/vers/photos/*.jpg
  puis utiliser le fichier créé dans img/.
*/

const PROJETS = [
  {
    id: "pinch-zoom",
    titre: "Pinch Zoom",
    annee: 2026,
    type: "Plugin pour DaVinci Resolve",
    infos: [["Date", "Décembre 2026"], ["Rôle", "Idée et direction"], ["Développé avec", "Claude"]],
    texte: "Une petite app Mac qui ajoute le pinch-to-zoom du trackpad à la timeline de DaVinci Resolve, comme dans Final Cut. La vitesse se règle depuis une palette, dans le menu de Resolve.",
    couverture: "img/pinch-zoom.jpg",
    alt: "Logo de Pinch Zoom : deux clips de timeline s'écartent d'une tête de lecture, sur fond orangé",
    media: { image: "img/pinch-zoom.jpg" },
    galerie: ["img/pinch-zoom-palette.jpg", "img/pinch-zoom-symbole.jpg", "img/pinch-zoom-couleurs.jpg"]
  },
  {
    id: "fin-de-saison-2026",
    titre: "Fin de saison, La Rosière",
    annee: 2026,
    type: "Vidéo pour les réseaux",
    infos: [["Année", "2026"], ["Rôle", "Vidéaste, montage"], ["Client", "La Rosière"]],
    texte: "La vidéo de clôture de l'hiver : on retrouve le dernier skieur de la saison, et on donne rendez-vous pour l'été.",
    couverture: "https://res.cloudinary.com/dtwelbtjt/video/upload/v1777920765/On_a_trouve%CC%81_le_dernier_skieur_de_la_saison_Et_on_vous_donne_de%CC%81ja%CC%80_rendez-vous_le_27-06_pour_pas_buam0l.jpg",
    media: { video: "https://res.cloudinary.com/dtwelbtjt/video/upload/v1777920765/On_a_trouve%CC%81_le_dernier_skieur_de_la_saison_Et_on_vous_donne_de%CC%81ja%CC%80_rendez-vous_le_27-06_pour_pas_buam0l.mp4" },
    liens: [["Voir sur Instagram", "https://www.instagram.com/p/DXRvruFBJb7/"]]
  },
  {
    id: "equipe-de-france",
    titre: "Équipe de France",
    annee: 2026,
    type: "Photographie",
    infos: [["Année", "2026"], ["Rôle", "Photographe"]],
    texte: "Une série de photos de l'équipe de France de ski.",
    couverture: "img/dsc06773.jpg",
    alt: "Skieur de l'équipe de France, un sommet enneigé derrière lui",
    media: { image: "img/dsc06773.jpg" },
    galerie: ["img/dsc0620.jpg", "img/dsc06712.jpg", "img/dsc06790.jpg", "img/dsc07352.jpg", "img/dsc06830.jpg"],
    liens: [["Voir sur Instagram", "https://www.instagram.com/p/DXFDVnFjEyZ/"]]
  },
  {
    id: "freeride-qualifier-2026",
    titre: "Freeride Qualifier 4*",
    annee: 2026,
    type: "Prise de vue",
    infos: [["Année", "2026"], ["Rôle", "Vidéaste"]],
    texte: "Les images tournées pendant le Freeride Qualifier 4 étoiles.",
    couverture: "https://i.ytimg.com/vi/YR2tEMqG_XM/hqdefault.jpg",
    media: { youtube: "YR2tEMqG_XM" },
    liens: [["Voir sur YouTube", "https://www.youtube.com/watch?v=YR2tEMqG_XM"]]
  },
  {
    id: "trail-blanc-2026",
    titre: "Trail Blanc La Rosière",
    annee: 2026,
    type: "Récap vidéo",
    infos: [["Année", "2026"], ["Client", "La Rosière TV"]],
    texte: "Le trail d'hiver de la station : 5, 10 et 20 km sur des sentiers enneigés, entre passages roulants et sections techniques.",
    couverture: "https://i.ytimg.com/vi/wIfZ9nyZeyE/maxresdefault.jpg",
    media: { youtube: "wIfZ9nyZeyE" },
    liens: [["Voir sur YouTube", "https://www.youtube.com/watch?v=wIfZ9nyZeyE"]]
  },
  {
    id: "coucou-la-rosiere",
    titre: "Coucou La Rosière",
    annee: 2026,
    type: "Websérie",
    infos: [["Année", "2026"], ["Rôle", "Montage de certains épisodes"], ["Client", "Office de Tourisme de La Rosière"]],
    texte: "Une websérie qui répond, sur le terrain, aux questions que les visiteurs se posent sur la station.",
    couverture: "https://i.ytimg.com/vi/1dzWt-Lpazg/hqdefault.jpg",
    media: { youtube: "1dzWt-Lpazg" },
    liens: [["Voir la playlist", "https://youtube.com/playlist?list=PLpfTe4TMtOb6Gc78HHqN_CNoQy7m0mUf0"]]
  },
  {
    id: "explore-savoie",
    titre: "Explore Savoie, La Rosière",
    annee: 2025,
    type: "Guide et photos de coulisses",
    infos: [["Date", "Décembre 2025"], ["Rôle", "Guide, photographe de plateau"], ["Client", "Explore Savoie"]],
    texte: "Un épisode de la série Explore Savoie avec Virginie Guilhaume et Marie Bochet, entre ski transfrontalier et coucher de soleil. J'ai guidé l'équipe et photographié les coulisses.",
    couverture: "img/explore-savoie-0-10.jpg",
    alt: "Tournage d'Explore Savoie sur les pistes, devant les sommets",
    media: { image: "img/explore-savoie-0-10.jpg" },
    galerie: ["img/explore-savoie-0-04.jpg", "img/explore-savoie-0-05.jpg", "img/explore-savoie-0-06.jpg", "img/explore-savoie-0-07.jpg"],
    liens: [["Voir sur Instagram", "https://www.instagram.com/p/DUae6VzjM4x/"]]
  },
  {
    id: "matins-nostalgie",
    titre: "Les Matins Nostalgie",
    annee: 2025,
    type: "Photographie",
    infos: [["Date", "Janvier 2025"], ["Client", "La Rosière et Nostalgie"]],
    texte: "Deux matinales de Philippe et Sandy en direct de la station, de 6 h à 10 h : invités, tubes et glisse.",
    couverture: "img/dsc05358.jpg",
    alt: "Studio radio Nostalgie installé à la station, horloge du direct à 08:39",
    media: { image: "img/dsc05331.jpg" },
    galerie: ["img/dsc05358.jpg", "img/dsc05333.jpg", "img/dsc05407.jpg", "img/dsc05366.jpg"],
    liens: [["Voir sur Instagram", "https://www.instagram.com/p/DTuiAOXjNbM/"]]
  },
  {
    id: "site-officiel-la-rosiere",
    titre: "Site officiel de La Rosière",
    annee: 2025,
    type: "Contenu web",
    infos: [["Date", "Novembre 2025"], ["Client", "Office de Tourisme de La Rosière"]],
    texte: "Je fournis en continu les photos et vidéos du site larosiere.net et des réseaux de la station : ambiance, événements, paysages.",
    couverture: "img/la-rosiere-site-v2.jpg",
    alt: "Page d'accueil du site larosiere.net",
    media: { video: "https://res.cloudinary.com/dtwelbtjt/video/upload/v1770566403/Record_Website_tqbcxb.mp4" },
    liens: [["Voir larosiere.net", "https://www.larosiere.net/"]]
  },
  {
    id: "dameuse",
    titre: "Dameuse, La Rosière",
    annee: 2025,
    type: "Reel Instagram",
    infos: [["Date", "Novembre 2025"], ["Client", "La Rosière"]],
    texte: "Les dameuses au travail, de nuit, pendant les chutes de neige qui ont laissé 110 cm sur la station.",
    couverture: "img/dameuse.jpg",
    alt: "Une dameuse éclaire la piste de nuit sous la neige",
    media: { image: "img/dameuse.jpg", vertical: true },
    liens: [["Voir le reel sur Instagram", "https://www.instagram.com/p/DRg9kC3jLbK/"]]
  },
  {
    id: "vue-drone",
    titre: "Vue drone, La Rosière",
    annee: 2025,
    type: "Reel Instagram",
    infos: [["Date", "Octobre 2025"], ["Client", "La Rosière"]],
    texte: "Le village sous la première neige, filmé au drone en début de saison.",
    couverture: "img/drone.jpg",
    alt: "Chalet enneigé sous un ciel bleu, vu du drone",
    media: { image: "img/drone.jpg", vertical: true },
    liens: [["Voir le reel sur Instagram", "https://www.instagram.com/p/DQbXCKjDFbG/"]]
  },
  {
    id: "tour-de-l-avenir-2025",
    titre: "Tour de l'Avenir 2025",
    annee: 2025,
    type: "Reportage photo et vidéo",
    infos: [["Date", "Août 2025"], ["Rôle", "Photographe, vidéaste"], ["Client", "Tour de l'Avenir"]],
    texte: "Au plus près du peloton de la plus grande course cycliste espoirs au monde, pour en garder l'effort et les émotions.",
    couverture: "img/dsc05861.jpg",
    alt: "Cycliste en maillot rouge dans la montée, montagnes derrière",
    media: { video: "https://res.cloudinary.com/dtwelbtjt/video/upload/v1770934153/Tour_de_avenir_summary_q9e7jp.mp4" },
    galerie: ["img/dsc05861.jpg", "img/dsc05419.jpg", "img/dsc05715.jpg", "img/dsc05508.jpg", "img/dsc05543.jpg", "img/dsc05398.jpg", "img/dsc05402.jpg", "img/dsc05423.jpg"]
  },
  {
    id: "last-man-riding",
    titre: "Last Man Riding",
    annee: 2025,
    type: "Récap vidéo",
    infos: [["Année", "2025"], ["Client", "La Rosière TV"]],
    texte: "Les meilleurs moments de l'édition 2025 à La Rosière : chutes, style et endurance.",
    couverture: "https://i.ytimg.com/vi/wraUG-eyWt4/maxresdefault.jpg",
    media: { youtube: "wraUG-eyWt4" },
    liens: [["Voir sur YouTube", "https://www.youtube.com/watch?v=wraUG-eyWt4"]]
  },
  {
    id: "tennis",
    titre: "Tennis, La Rosière",
    annee: 2025,
    type: "Reel Instagram",
    infos: [["Date", "Juin 2025"], ["Client", "La Rosière"]],
    texte: "Un reel pour les courts de tennis de la station, gratuits en début d'été.",
    couverture: "img/tennis.jpg",
    alt: "Une vache dans l'herbe, l'été à La Rosière",
    media: { image: "img/tennis.jpg", vertical: true },
    liens: [["Voir le reel sur Instagram", "https://www.instagram.com/p/DKj1WIZsjii/"]]
  },
  {
    id: "tour-de-l-abitibi-2024",
    titre: "Tour de l'Abitibi 2024",
    annee: 2024,
    type: "Caméra moto",
    infos: [["Année", "2024"], ["Rôle", "Caméraman moto"], ["Partenaire", "TVGO"]],
    texte: "Une semaine à moto dans la course, pour la deuxième année de suite, à filmer pour TVGO.",
    couverture: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/859133208608647.66f1bd54e0d03.jpg",
    media: { image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/851c89208608647.66f1bd54e1545.jpg" }
  },
  {
    id: "reussir-autrement",
    titre: "Réussir autrement",
    annee: 2024,
    type: "Portraits vidéo",
    infos: [["Année", "2024"], ["Client", "Priorité Jeunesse"], ["Lieu", "Rouyn-Noranda"]],
    texte: "Les portraits vidéo des quatre lauréates des bourses de Priorité Jeunesse.",
    couverture: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/dc0890205601801.66bdcf8489032.png",
    media: { image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/dc0890205601801.66bdcf8489032.png" }
  },
  {
    id: "davinci",
    titre: "DaVinci, l'expérience",
    annee: 2024,
    type: "Installation interactive",
    infos: [["Année", "2024"], ["Cadre", "Projet de maîtrise, UQAT"], ["Avec", "Alexandre Demers-Roberge"]],
    texte: "Une installation où l'on discute par écrit avec DaVinci, une IA à l'esthétique des années 80, de l'IA, de l'environnement et de l'éducation. Présentée au RIMA, à la Nuit Blanche de Rouyn-Noranda et sur Radio-Canada.",
    couverture: "img/davinci.jpg",
    alt: "Une personne devant l'écran de DaVinci, dans une salle sombre",
    media: { youtube: "EP2LviKEXy4" },
    liens: [["Voir l'entrevue", "https://www.youtube.com/watch?v=rMDX8-5Z21k"]]
  },
  {
    id: "table-foret",
    titre: "Table Forêt",
    annee: 2024,
    type: "Vidéo 360°",
    infos: [["Année", "2024"], ["Client", "UQAT et Table Forêt"]],
    texte: "Une vidéo à 360° qui plonge le spectateur au cœur des métiers de la forêt.",
    couverture: "https://mir-s3-cdn-cf.behance.net/projects/max_808/494d1f205603283.Y3JvcCwxNDE5LDExMTAsMTU0LDA.png",
    media: { youtube: "jrSsYcqClmI" },
    liens: [["Voir sur YouTube", "https://www.youtube.com/watch?v=jrSsYcqClmI"]]
  },
  {
    id: "grwm",
    titre: "GRWM",
    annee: 2022,
    type: "Court métrage",
    infos: [["Année", "2022"], ["Rôle", "Directeur photo"], ["Réalisation", "Etienne Jacques"]],
    texte: "Une jeune youtubeuse rêve de partir en Australie avec sa mère, jusqu'à ce qu'un drame menace ses plans. Primé au Salt House Creative IFF et au Sydney Indie Short Festival.",
    couverture: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d37350197104915.662a83d294937.jpg",
    media: { image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/d37350197104915.662a83d294937.jpg" }
  }
];

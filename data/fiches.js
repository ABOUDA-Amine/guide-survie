/* =============================================================
   LES FICHES DU GUIDE
 
   Chaque fiche est un bloc entre accolades { }, séparé du suivant
   par une virgule. Pour en ajouter une, copiez ce modèle :

     {
       titre: "Le titre de votre fiche",
       categorie: "Vie pratique",
       texte: "Votre conseil, en une ou deux phrases.",
       auteur: "Votre prénom"
     },

   Catégories disponibles :
     "Vie pratique"   "Études"   "Transport"   "Bons plans"

   ATTENTION
     - Ne supprimez ni le crochet [ du début, ni le ]; de la fin.
     - Chaque bloc se termine par une virgule, accolade comprise : },
     - Si votre texte contient une apostrophe, tout va bien :
       les guillemets utilisés ici sont des guillemets droits ".
   ============================================================= */

const FICHES = [

{
    titre: "La salle de travail du premier",
    categorie: "Études",
    texte: "Silencieuse jusqu'à 16h, beaucoup moins après. Si vous avez un partiel à réviser, venez le matin.",
    auteur: "L'équipe pédagogique"
  },
{
    titre: "Actualité gaming",
    categorie: "Jeux vidéos",
    texte: "GTA VI devra sortir plus tôt sur pc à cause des différents émulateurs et des fichiers .exe qui sont en train d'être testés.",
    auteur: "Chagour Hedi"
  },
{
    titre: "Marchand de jus",
    categorie: "Bons plans",
    texte: "Toujours penser à se rafraîchir à 10h.",
    auteur: "Chagour Hedi"
  },
{
    titre: "Faites les asso!",
    categorie: "Vie sociale",
    texte: "Intégrer des clubs comme le Rotaract vous donnera beaucoup d'éxpérience et de relations.",
    auteur: "Adli"
  },


{
    titre: "Faire du sport",
    categorie: "Vie pratiques",
    texte: "Le sport est très important pour rester en bonne santé.",
    auteur: "Chagour Hedi"
  },
{
    titre: "Révisions efficaces",
    categorie: "Etudes",
    texte: "Favoriser le travail en groupe pour une révision plus efficace.",
    auteur: "Chagour Hedi"
  },

  {
    titre: "Le distributeur du deuxième",
    categorie: "Vie pratique",
    texte: "Il rend la monnaie. Celui du rez-de-chaussée, non. L'information vaut son pesant de pièces jaunes.",
    auteur: "L'équipe pédagogique"
  },
{
    titre: "La ponctualité",
    categorie: "Rigueur",
    texte: "Réviser de manière rigoureuse et sérieuse pour être prêt le jour de l'examen",
    auteur: "MALOUCHE Med Amine"
},
{
    titre: "Les révisions collectifs",
    categorie: "Études",
    texte: "Toujours penser à réviser en groupe à la bibliotèque pendant la pause.",
    auteur: "MALOUCHE Med Amine"
},
 {
    titre: "Covoiturage",
    categorie: "Transport",
    texte: "Toujours essayer de trouver une personne pour partager le transport",
    auteur: "MALOUCHE Med Amine"
  },

 {
    titre: "La vie d'étudiant",
    categorie: "Bon plans",
    texte: "Toujours pensé à entrer dans des clubs pour enrichir notre dossier",
    auteur: "MALOUCHE Med Amine"
  },

  {
    titre: "Le premier rang n'est pas un piège",
    catégorie : "Etudes",
    texte: "On y comprend mieux, on y pose plus de questions, et on y sort avec moins de choses à revoir le soir.",
    auteur: "L'équipe pédagogique"
},

  {
    titre: "Assiduité",
    categorie: "Discipline",
    texte: "N'oubliez pas que vous disposez d'un nombre d'absence limité pour chaque matiere, evitez donc l'absentéisme .",
    auteur: "ABOUDA Amine"
},
  {
    titre: "Les bavards",
    categorie: "Discipline",
    texte: "Ne bavardez pas durant les cours, notamment les cours de maths, car c'est dérangeant pour le prof et les élèves qui essayent d'écouter .",
    auteur: "ABOUDA Amine"
},
  {
    titre: "L'entraide",
    categorie: "Études",
    texte: "Il faut toujours aider les camarades en difficulté, on a pas forcément tous le meme niveau, et pour ceux qui nécessitent de l'aide, n'hésitez jamais à demander .",
    auteur: "ABOUDA Amine"
},

  {
    titre: "Manger sans se ruiner",
    categorie: "Bons plans",
    texte: "Les sandwicheries de la rue derrière sont deux fois moins chères qu'en face du campus, à cinq minutes à pied.",
    auteur: "L'équipe pédagogique"
},

  {
    titre: "Voyages",
    categorie: "Souvenirs",
    texte: "Pensez  toujours à immortaliser vos moments lorsque vous partez en voyage mais faites le de manière equilibré, c'est-à-dire qu'il ne faut pas abuser.",
    auteur: "Hatem Bouslama"
  },

  {
    titre: "Révisions",
    categorie: "Vie pratique",
    texte: "Se rendre à la bibliothèque nous permet de mieux réviser.",
    auteur: "Hatem Bouslama"
  },

  {
    titre: "Nourriture",
    categorie: "Bons plans",
    texte: "Pensez toujours à avoir des tickets resto avec vous.",
    auteur: "Hatem Bouslama"
  },

  {
    titre: "Jeux vidéos",
    categorie: "Bons plans",
    texte: "Pensez à faire des cadeaux sur steam afin d'obtenir des points de compte.",
    auteur: "Hatem Bouslama"
  },


  {
    titre: "Poser sa question tout de suite",
    categorie: "Études",
    texte: "Une incompréhension non traitée en cours devient une heure de travail le soir. Le calcul est vite fait.",
    auteur: "L'équipe pédagogique"
  },

  // ===== AJOUTEZ VOS FICHES CI-DESSOUS =====
  {
    titre: "Démarches administratives : à qui s'adresser",
    categorie: "Vie pratique",
    texte: "Pour un certificat de scolarité, une attestation ou une justification d'absence, rendez-vous au service de la scolarité avec votre carte d'étudiant. Pensez à faire vos demandes quelques jours à l'avance, surtout en période de rentrée ou d'examens.",
    auteur: "Mehdi Zitouna-étudiant"
  },
  {
    titre: "Les addicts du ping pong",
    categorie: "Pause",
    texte: "N'oubliez pas l'heure en se faisant emporter par les parties de ping pong durant les 15min de recrées, c'est vraiment addictif.",
    auteur: "Abouda Amine-étudiant"
  },

  {
    titre: "Repos",
    categorie: "Productivité",
    texte: "Il faut toujours penser à se reposer",
    auteur: "Malouche Med Amine-étudiant"
  },

  {
    titre: "Conseil de Master Wu",
    categorie: "Procastination",
    texte: "Il ne faut jamais remettre le travail d'aujourd'hui à demain.",
    auteur: "Hatem Bouslama-étudiant"
  },
  {
    titre: "Le dauphin Chagour",
    categorie: "Les dangers de l'Ego",
    texte: "Abouda a toutt le temps raison",
    auteur: "Chagour Hedi-étudiant"
  },
  {
    titre: "Le bonus de Tutorat",
    categorie: "Amélioration de note",
    texte: "Il faut être présent de maniere active à tous les cours de tutorat car c'est très utile; ça permet d'avoir un bonus dans la moyenne et ca permet aussi de s'améliorer",
    auteur: "ABOUDA Amine-étudiant"
  },  
 // ===== FIN DE VOS FICHES =====

];

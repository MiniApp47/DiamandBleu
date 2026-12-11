/* DIAMANT BLEU — catalogue GitHub Pages, ouverture des demandes sur WhatsApp. Aucun panel, aucune API. */
(() => {
  "use strict";
  /* ==============================================================
     💎 AJOUTER TES CATÉGORIES ET PRODUITS DIRECTEMENT ICI
     ==============================================================
     Même structure que ton ancien bot : catégorie > farms > produits.

     Pour ajouter des produits :
     1. Copie le MODÈLE ci-dessous dans le tableau de ta région.
     2. Remplace les noms, liens images/vidéos, et tarifs.
     3. Tu peux ajouter autant de catégories, farms et produits que voulu.
     4. Enregistre script.js et mets-le à jour sur GitHub.

     Les produits et les médias existants restent dans les deux tableaux.

     MODÈLE À DÉCOMMENTER ET COLLER ENTRE [ ET ] :

     {
       id: "MA_CATEGORIE",
       name: "Ma catégorie",
       quality: "Collection premium",
       image: "assets/categories/ma-categorie.jpg",
       farms: [
         {
           id: "ma-farm",
           name: "Ma Farm",
           image: "assets/categories/logo-farm.png",
           products: [
             {
               id: "mon-produit-01",
               name: "Mon produit",
               farm: "Ma Farm",
               type: "Ma gamme",
               image: "assets/produits/produit1.jpg",
               images: ["assets/produits/produit2.jpg"],
               videos: ["assets/produits/video1.mp4", "assets/produits/video2.mp4"],
               description: `Ma description sur plusieurs lignes.
Tous les détails de mon produit.`,
               tarifs: [
                 { weight: "1 unité", price: 20 },
                 { weight: "3 unités", price: 50 },
                 { weight: "5 unités", price: 75 }
               ],
               featured: true,  // Afficher à la une
               stock: null,     // null = non géré, 0 = rupture de stock
               active: true
             }
           ]
         }
       ]
     },

     Tu peux aussi mettre "products: [...]" directement dans une
     catégorie, sans "farms", comme dans tes anciens scripts.
  */

  // ==============================================================
  // 💎 BOUTIQUE DIAMANT BLEU IDF — MODIFIE SEULEMENT CE TABLEAU
  // ==============================================================
  const appData = [
    {
      id: "Bonbons",
      name: "Bonbons 🍬",
      type: "Bonbons",
      quality: "Bonbons 🍬",
      image: "CategB.png", // Ton image de catégorie Weed

      products: [
        {
          id: "MARGARITA BAR 🍪🟢",
          flag: "🇺🇸",
          name: "MARGARITA BAR 🍪🟢",
          farm: "🟢🍪 COOKIES",
          promoEligible: true,
          type: "Bonbons 🍬",
          sousCategorie: "bonbon",
          image: "ProductMGB.jpg",
          images: ["ProductMGB1.jpg","ProductMGB2.jpg"],
          video: "",
          description: `🟢🍪 COOKIES – MARGARITA BAR 🍪🟢
Delta 9 Gummies – Infused

📋 Caractéristiques indiquées sur le sachet :
🍬 10 gummies par sachet
🧪 10 mg par gummies
📦 100 mg par sachet
🍀 extrait de Margarita bar 37%thc 🔥
⚖️ Poids net : 50 g
🔞 Interdit aux mineurs`,
          tarifs: [
            { weight: "1 paquet", price: 20.0 },
            { weight: "3 paquets", price: 50.0 },
          ],
        },
        {
          id: "CEREAL MILK 🍪🔵",
          flag: "🇺🇸",
          name: "CEREAL MILK 🍪🔵",
          farm: "🔵🍪 COOKIES",
          promoEligible: true,
          type: "Bonbons 🍬",
          sousCategorie: "bonbon",
          image: "ProductCML.jpg",
          images: ["ProductCML1.jpg","ProductCML2.jpg"],
          video: "",
          description: `🔵🍪 COOKIES – CEREAL MILK 🍪🔵
Delta 9 Gummies – Infused

📋 Caractéristiques du produit :
🍬 10 gummies par sachet
🧪 10 mg le gummies de 5g 🤝
⚖️ 100 mg au total par sachet
📦 Poids net : 50 g
🌿 Extrait de Céreal milk 🇺🇸
📍Cali cookies dispencary 🔥🤝
🔞 Interdit aux mineurs`,
          tarifs: [
            { weight: "1 paquet", price: 20.0 },
            { weight: "3 paquets", price: 50.0 },
          ],
        },
        {
          id: "LONDON POUND CAKE 75 🍰🇺🇸",
          flag: "🇺🇸",
          name: "LONDON POUND CAKE 75 🍰🇺🇸",
          farm: "🇺🇸🍰 COOKIES",
          promoEligible: true,
          type: "Bonbons 🍬",
          sousCategorie: "bonbon",
          image: "ProductLDN.jpg",
          images: ["ProductLDN1.jpg","ProductLDN2.jpg"],
          video: "",
          description: `🇺🇸🍰COOKIES – LONDON POUND CAKE 75 🍰🇺🇸
━━━━━━━━━━━━━━
🇺🇸 California Dispensary Style

📦 FICHE PRODUIT
🍪 Marque : Cookies
🟡 Référence : London Pound Cake 75
🌿 Gamme : London pound cake 39% thc 🔥📍
🍬 Format : 10 gummies de 5g 
🧪 Dosage 10 mg par gummies
⚖️ Total : 100 mg par pack
📦 Poids net : 50 g`,
          tarifs: [
            { weight: "1 paquet", price: 20.0 },
            { weight: "3 paquets", price: 50.0 },
          ],
        },
      ],
    },
    {
      id: "Weed",
      name: "Weed 🌿",
      type: "Weed",
      quality: "Weed 🌿",
      image: "CategW.jpg", // Ton image de catégorie Weed

      products: [
        {
          id: "🍭 ZKITTLEZ",
          flag: "🇺🇸",
          name: "🍭 ZKITTLEZ",
          farm: "🌈🍬 MOE GREEN’S 🍬🌈",
          promoEligible: true,
          type: "Weed 🌿",
          sousCategorie: "jars-us",
          image: "ProductZK.jpg",
          images: ["ProductZK1.jpg"],
          video: "VideoZK.mov",
          description: `🌈🍬 MOE GREEN’S 🍬🌈
🇺🇸 SAN FRANCISCO — CALIFORNIA

🏆 CALI TOP SHELF A+ 💎

🍭 STRAIN : ZKITTLEZ
🌿 GÉNÉTIQUE : HYBRIDE À DOMINANCE INDICA

🍬 PROFIL AROMATIQUE
La Zkittlez est réputée pour ses arômes gourmands de bonbons fruités, mêlant fruits tropicaux, agrumes et notes sucrées légèrement acidulées. 🍊🍍

💜 ASPECT DE LA FLEUR
❄️ Têtes compactes, généreusement recouvertes de trichomes brillants.
💜 Magnifiques nuances violettes et vertes.
🧡 Pistils orangés bien visibles.
💎 Aspect givré et particulièrement résineux.

✨ COLLECTION TOP SHELF
📦 FORMAT : BAG 3,5G

🌈 MOE GREEN’S — ZKITTLEZ 💎`,
          tarifs: [
            { weight: "Bags de 3,5g", price: 50.0 },
            { weight: "5 bags", price: 200.0 },
            { weight: "10 bags", price: 360.0 },
          ],
        },
      ],
    },
    {
      id: "Hash",
      name: "Hash 🌷",
      type: "Hash",
      quality: "Hash 🌷",
      image: "CategH.jpg", // Ton image de catégorie Weed

      products: [
          {
          id: "💣💜 GLITTER BOMB 💜💣",
          flag: "🇺🇸",
          name: "💣💜 GLITTER BOMB 💜💣",
          farm: "💎 DIAMANT BLEU × SULLY THERPS 💎",
          promoEligible: true,
          type: "Fresh Frozen 🧊",
          sousCategorie: "frozen",
          bestSellerVariant: "10g", // Exemple réglable manuellement
          image: "ProductGB.png",
          // images: ["ProductGB1.jpg"],
          video: "VideoGB.mov",
          description: `💣💜 GLITTER BOMB 💜💣
💎DIAMANT BLEU × SULLY THERPS💎
🎄 BÛCHETTE DE NOËL – FORMAT SCELLÉ 10G 🎄

🇺🇸 COMPOUND GÉNÉTIQUE
🧬
Grape Gas #10 × OGKB Blueberry Headband.

🍇 IDENTITÉ AROMATIQUE
🫐 Notes de myrtille.
🍇 Arômes de raisin.
🍬 Nuances fruitées et sucrées.
⛽ Notes gazeuses.
🌿 Fond terreux et épicé.
✨ Une lignée américaine reconnaissable par son association de notes de fruits noirs, de raisin et de gaz. 
💙 DIAMANT BLEU × SULLY THERPS ❤️`,
          tarifs: [
            { weight: "5g", price: 60.0 },
            { weight: "10g", price: 120.0 },
            { weight: "25g", price: 250.0 },
            { weight: "50g", price: 380.0 },
            { weight: "100g", price: 650.0 },
          ],
        },
          {
          id: "🍑🧡 MOROCCAN PEACH 🧡🍑",
          flag: "🇺🇸",
          name: "🍑🧡 MOROCCAN PEACH 🧡🍑",
          farm: "💎 DIAMANT BLEU × SULLY THERPS 💎",
          promoEligible: true,
          type: "Fresh Frozen 🧊",
          sousCategorie: "frozen",
          bestSellerVariant: "10g", // Exemple réglable manuellement
          image: "ProductMP.jpg",
          images: ["ProductMP1.jpg"],
          video: "VideoMP.mov",
          description: `🍑🧡 MOROCCAN PEACH 🧡🍑

💎DIAMANT BLEU × SULLY THERPS💎
🎄 BÛCHETTE DE NOËL – FORMAT SCELLÉ 10G 🎄

🇺🇸 UNE GÉNÉTIQUE AUX ORIGINES AMÉRICAINES
🧬Lemon Tree × Barbara Bud × Skorange.

🍑 IDENTITÉ AROMATIQUE
🍑 Notes de pêche mûre.
🍋 Nuances citronnées.
🍊 Touches fruitées et acidulées.
🍬 Notes douces et sucrées.
🌿 Une touche épicée en arrière-plan.
✨ Une lignée reconnue pour son identité aromatique fruitée, dominée par les notes de pêche et d'agrumes. 
💙 DIAMANT BLEU × SULLY THERPS ❤`,
          tarifs: [
            { weight: "5g", price: 60.0 },
            { weight: "10g", price: 120.0 },
            { weight: "25g", price: 250.0 },
            { weight: "50g", price: 380.0 },
            { weight: "100g", price: 650.0 },
          ],
        },
          {
          id: "🦞💙 BLUE LOBSTER 💙🦞",
          flag: "🇺🇸",
          name: "🦞💙 BLUE LOBSTER 💙🦞",
          farm: "💎 DIAMANT BLEU × SULLY THERPS 💎",
          promoEligible: true,
          dernierAjout: true,
          type: "Fresh Frozen 🧊",
          sousCategorie: "frozen",
          bestSellerVariant: "10g", // Exemple réglable manuellement
          image: "ProductBL.jpg",
          images: ["ProductBL1.jpg"],
          video: "VideoBL.mov",
          description: `💎 DIAMANT BLEU × SULLY THERPS 💎

🎅 COLLECTION SPÉCIALE – BÛCHETTES DE NOËL 🎄

✨ FORMAT SCELLÉ 10G ✨
🦞💙 BLUE LOBSTER 💙🦞

🇺🇸 UNE GÉNÉTIQUE AUX ORIGINES AMÉRICAINES

🧬 Apples & Bananas × Eye Candy.

🍇 IDENTITÉ AROMATIQUE
🫐 Univers fruité et baies sauvages.
🍬 Nuances douces et sucrées.
🍇 Notes de raisin.
⛽ Une touche gazeuse.
🌿 Des nuances terreuses en arrière-plan.

💎 L’ESPRIT BLUE LOBSTER

Une génétique américaine à l’identité aromatique fruitée et gourmande, présentée dans notre collection spéciale de Noël.

❤️‍🔥 DIAMANT BLEU × SULLY THERPS
🎁 ÉDITION SPÉCIALE – 10G`,
          tarifs: [
            { weight: "5g", price: 60.0 },
            { weight: "10g", price: 120.0 },
            { weight: "25g", price: 250.0 },
            { weight: "50g", price: 380.0 },
            { weight: "100g", price: 650.0 },
          ],
        },
        {
          id: "⛽ Sour Diesel × Jack Herer 🍋",
          flag: "🇺🇸",
          name: "⛽ Sour Diesel × Jack Herer 🍋",
          farm: "🔴 DRY TECH × GOLDEN FARMS 🔴",
          promoEligible: true,
          type: "Static ⭐",
          sousCategorie: "static-sift",
          image: "ProductSD.jpg",
          images: ["ProductSD1.jpg"],
          video: "VideoSD.mov",
          description: `🔴 DRY TECH × GOLDEN FARMS 🔴
⛽ Sour Diesel × Jack Herer 🍋
🧬 Static Sift
⚖️ Format : Olive de 10 g
🧬 Static Sift
🌱 Génétique :
Deux génétiques historiques, associées à des notes de diesel, d'agrumes, de pin et d'épices.
🔬 Caractéristiques du hash :
Extérieur sec et cassant, cœur crémeux à l'ouverture. Aucune sensation de gras ni mauvaise odeur constatée.
❄️ Transporté au frais, non avalé selon les informations communiquées.
❤️ Note personnelle : 16/10 — Curing comme je les aime !`,
          tarifs: [
            { weight: "5g", price: 80.0 },
            { weight: "1 olive", price: 130.0 },
            { weight: "2 olive", price: 250.0 },
          ],
        },
        {
          id: "🍇 Purple Haze × White Widow 🕸️",
          flag: "🇺🇸",
          name: "🍇 Purple Haze × White Widow 🕸️",
          farm: "🔴 DRY TECH × GOLDEN FARMS 🔴",
          promoEligible: true,
          type: "Static ⭐",
          sousCategorie: "static-sift",
          image: "ProductPH.jpg",
          images: ["ProductPH1.jpg"],
          video: "VideoPH.mov",
          description: `🔴 DRY TECH × GOLDEN FARMS 🔴
🍇 Purple Haze × White Widow 🕸️
🧬 Static Sift
⚖️ Format : Olive de 10 g
🧬 Static Sift
🌱 Génétique :
Une association de génétiques aux nuances aromatiques potentiellement fruitées, florales, boisées et terreuses.
🔬 Caractéristiques du hash :
Une résine compacte qui casse à l'extérieur et révèle une texture crémeuse à cœur. Maturation soignée, sans sensation huileuse constatée.
❄️ Transporté au frais, non avalé selon les informations communiquées.
❤️ Note personnelle : 16/10 — Un curing comme je les aime !`,
          tarifs: [
            { weight: "5g", price: 80.0 },
            { weight: "1 olive", price: 130.0 },
            { weight: "2 olive", price: 250.0 },
          ],
        },
        {
          id: "BRUCE BANNER 🟢",
          flag: "🇺🇸",
          name: "BRUCE BANNER 🟢",
          farm: "🎩 WILLY WONKA THERPS",
          promoEligible: true,
          type: "Jaune cremeux 🏷️",
          sousCategorie: "jaune-cremeux",
          image: "ProductBB.jpg",
          images: ["ProductBB1.jpg"],
          video: "VideoBB.mp4",
          description: `✨ Édition : New Season 2026
🧬 Génétique de référence : Lemon Cherry Gelato (LCG).
🍒 Profil aromatique de la variété : cerise sucrée, notes citronnées, nuances florales et fond légèrement épicé et diesel.
🍋 Terpènes associés : limonène et caryophyllène.                                                    💎 Disponible chez DIAMANT BLEU 🔵
🎩 Willy Wonka Therps — New Season 2026`,
          tarifs: [
            { weight: "25g", price: 100.0 },
            { weight: "50g", price: 170.0 },
            { weight: "100g", price: 320.0 },
          ],
        },
        {
          id: "CHERRY BOMBERS 🍒",
          flag: "🇺🇸",
          name: "CHERRY BOMBERS 🍒",
          farm: "🎩 WILLY WONKA THERPS",
          promoEligible: true,
          type: "Jaune cremeux 🏷️",
          sousCategorie: "jaune-cremeux",
          image: "ProductCB.jpg",
          images: ["ProductCB1.jpg"],
          video: "VideoCB.mov",
          description: `✨ Édition : New Season 2026
🧬 Génétique de référence : Lemon Cherry Gelato (LCG).
🍒 Profil aromatique de la variété : cerise sucrée, notes citronnées, nuances florales et fond légèrement épicé et diesel.
🍋 Terpènes associés : limonène et caryophyllène.                                                    💎 Disponible chez DIAMANT BLEU 🔵
🎩 Willy Wonka Therps — New Season 2026`,
          tarifs: [
            { weight: "25g", price: 100.0 },
            { weight: "50g", price: 170.0 },
            { weight: "100g", price: 320.0 },
          ],
        },
        {
          id: "🥛🍪 CINNAMON MILK #002 🍪🥛",
          flag: "🇺🇸",
          name: "🥛🍪 CINNAMON MILK #002 🍪🥛",
          farm: "👑 STATIC PLATES — SEASON II 👑",
          promoEligible: true,
          type: "Static ⭐",
          sousCategorie: "static-sift",
          image: "ProductCI.jpg",
          images: ["ProductCI1.jpg"],
          video: "VideoCI.mov",
          description: `💎 DIAMANT BLEU PRÉSENTE 💎

👑 STATIC PLATES — SEASON II 👑

🥛🍪 CINNAMON MILK #002 🍪🥛
⭐ FOUNDERS COLLECTION

🔥 HASH PREMIUM — STATIC SIFT

💎 Résine riche en trichomes, à la texture brillante et généreuse, travaillée avec précision.

🍯 Profil aromatique : cannelle, lait crémeux et biscuit sucré, avec des notes épicées et gourmandes.

🇺🇸 Génétique Cookies USA
🇺🇸 Savoir-faire d’inspiration américaine
🇮🇹 Production italienne
🔬 Calibrage : 139u / 73u
⚖️ Format : 100G
👑 Édition : Season II — Founders Collection

💎 DIAMANT BLEU — DEPUIS 2015 💎`,
          tarifs: [
            { weight: "5g", price: 80.0 },
            { weight: "10g", price: 150.0 },
            { weight: "50g", price: 480.0 },
          ],
        },
        {
          id: "🍏🍌 APPLES BANANAS 🍌🍏",
          flag: "🇺🇸",
          name: "🍏🍌 APPLES BANANAS 🍌🍏",
          farm: "👑 STATIC PLATES — SEASON II 👑",
          promoEligible: true,
          type: "Static ⭐",
          sousCategorie: "static-sift",
          image: "ProductAB.jpg",
          images: ["ProductAB1.jpg"],
          video: "VideoAB.mov",
          description: `💎 DIAMANT BLEU PRÉSENTE 💎

👑 STATIC PLATES — SEASON II 👑

🍏🍌 APPLES BANANAS — FOUNDERS COLLECTION 🍌🍏

🔥 HASH PREMIUM — STATIC SIFT

💛 Une résine haut de gamme élaborée selon la technique du Static Sift, permettant une séparation minutieuse des trichomes pour obtenir une matière affinée et concentrée.

🍏 Profil aromatique : notes fruitées de pomme et de banane, accompagnées de nuances sucrées et crémeuses, caractéristiques de la génétique Apples & Bananas.

🇺🇸 Génétique Cookies USA
🇺🇸 Savoir-faire américain
🇮🇹 Production italienne
🔬 Calibrage : 139u / 73u
⚖️ Format : 50G
👑 Édition : Season II — Founders Collection

💎 DIAMANT BLEU — DEPUIS 2015 💎`,
          tarifs: [
            { weight: "5g", price: 80.0 },
            { weight: "10g", price: 150.0 },
            { weight: "50g", price: 480.0 },
          ],
        },
        {
          id: "🌸 PINK ROZAY #002 🌸",
          flag: "🇺🇸",
          name: "🌸 PINK ROZAY #002 🌸",
          farm: "👑 STATIC PLATES — SEASON II 👑",
          promoEligible: true,
          type: "Static ⭐",
          sousCategorie: "static-sift",
          image: "ProductPR.jpg",
          images: ["ProductPR1.jpg"],
          video: "VideoPR.mov",
          description: `💎 DIAMANT BLEU PRÉSENTE 💎

👑 STATIC PLATES — SEASON II 👑

🌸 PINK ROZAY #002 🌸

🔥 HASH PREMIUM — STATIC SIFT

💗 Une résine haut de gamme, travaillée selon la technique du Static Sift, permettant une séparation minutieuse des trichomes pour obtenir une matière affinée et concentrée.

🌹 Profil aromatique : notes florales, fruitées et légèrement sucrées, caractéristiques de la génétique Pink Rozay.

🇺🇸 Génétique & savoir-faire USA
🇮🇹 Production italienne
🔬 Calibrage : 139u / 73u
⚖️ Format : 50G
👑 Édition : Season II

💎 DIAMANT BLEU — DEPUIS 2015 💎`,
          tarifs: [
            { weight: "5g", price: 80.0 },
            { weight: "10g", price: 150.0 },
            { weight: "50g", price: 480.0 },
          ],
        },
        {
          id: "Strawberry Banana 🍌",
          flag: "🇺🇸",
          name: "Strawberry Banana 🍌",
          farm: "Melt Bob 🤡",
          promoEligible: true,
          type: "Fresh Frozen 🧊",
          sousCategorie: "frozen",
          bestSellerVariant: "10g", // Exemple réglable manuellement
          image: "ProductSG2.jpg",
          images: ["ProductSG.jpg", "ProductSG1.jpg"],
          video: "VideoSG.mov",
          description: `🧊💎 MELT MOB 💎🧊
🍓 Strain : Strawberry Banana 🍌
❄️ Catégorie : Fresh Frozen
🥶 Process : Cold Cured
🧬 Génétique : Banana Kush × Strawberry Bubble Gum
🌈 PROFIL TERPÉNIQUE
Une génétique à dominante indica caractérisée par un profil aromatique fruité, crémeux et tropical.
🍓 Fraise : notes gourmandes, sucrées et légèrement acidulées.
🍌 Banane : nuances douces et crémeuses.
🍬 Bubble-gum : touches aromatiques de bonbon fruité.
🌴 Tropical : nuances exotiques et légèrement terreuses.
🔬 PRINCIPAUX TERPÈNES ASSOCIÉS
🟡 Limonène — notes d'agrumes.
🟢 Myrcène — nuances fruitées et terreuses.
🟠 Caryophyllène — touches boisées et épicées.
━━━━━━━━━━━━━━
🇺🇸 GENETICS CALIFORNIA
🇲🇦 PRODUCT OF MOROCCO
━━━━━━━━━━━━━━`,
          tarifs: [
            { weight: "5g", price: 60.0 },
            { weight: "10g", price: 120.0 },
            { weight: "25g", price: 250.0 },
            { weight: "50g", price: 380.0 },
            { weight: "100g", price: 650.0 },
          ],
        },
        /*  {
          id: "Black Maple 💣",
          flag: "🇺🇸",
          name: "Black Maple 💣",
          farm: "Melt Bob 🤡",
          promoEligible: true,
          type: "Fresh Frozen 🧊",
          sousCategorie: "frozen",
          image: "ProductBM.jpg",
          images: ["ProductBM1.jpg"],
          video: "VideoBM.mov",
          description:
            "💎🔥 Considérée par de nombreux connaisseurs comme l’une des meilleures expressions de l’Amnesia, la Amnesia Core Cut est une sélection d’élite recherchée pour son profil terpénique puissant et son effet cérébral particulièrement intense. 🔥💎\n\n ✨ Les effets\n\n 🚀 Montée rapide et énergique\n 😄 Euphorie marquée\n 🧠 Stimulation mentale puissante\n 🎨 Créativité et concentration accrues\n 🗣️ Effet social apprécié des amateurs de sativas\n\n 👃 Les arômes\n\n 🍊 Agrumes frais et zestés\n 🌿 Notes Haze classiques\n 🌶️ Légères touches épicées et encensées\n\n 🌱 Pourquoi elle est si recherchée ? \n\n • Sélection réputée pour sa stabilité \n • Profil aromatique particulièrement intense \n • Forte production de résine ✨ \n • Expression fidèle de l’esprit Amnesia « old school » \n • Très appréciée des amateurs de Haze européennes\n\n 🏆 Pour les connaisseurs\n La Core Cut est souvent citée parmi les meilleures coupes d’Amnesia grâce à son équilibre entre puissance, saveurs citronnées explosives et effet mental clair. Beaucoup la considèrent comme une référence lorsqu’on parle de vraie Amnesia de haut niveau.\n\n ⭐ En résumé :\n Une Amnesia premium, ultra citronnée, résineuse et cérébrale, recherchée par les amateurs de Haze authentiques et les passionnés de génétiques européennes. 🔥⚡🧠💎🌿",
          tarifs: [
            { weight: "5g", price: 60.0 },
            { weight: "10g", price: 110.0 },
            { weight: "25g", price: 210.0 },
            { weight: "50g", price: 330.0 },
            { weight: "100g", price: 600.0 },
          ],
        }, */
        {
          id: "Grape gazoline ⛽",
          flag: "🇺🇸",
          name: "Grape gazoline ⛽",
          farm: "Melt Bob 🤡",
          promoEligible: true,
          type: "Fresh Frozen 🧊",
          sousCategorie: "frozen",
          image: "ProductGG2.jpg",
          images: ["ProductGG.jpg", "ProductGG1.jpg"],
          video: "VideoGG.mov",
          description: `🧊💎 MELT MOB 💎🧊
🍇 Strain : Grape Gasoline
❄️ Catégorie : Fresh Frozen
🥶 Process : Cold Cured
🧬 Génétique : Grape Pie × Jet Fuel Gelato
🇺🇸 Breeder : Compound Genetics
🌈 PROFIL AROMATIQUE DE LA STRAIN
La Grape Gasoline est une génétique hybride associant les caractéristiques fruitées de la Grape Pie aux nuances de carburant de la Jet Fuel Gelato.
🍇 Raisin noir — notes fruitées et sucrées.
⛽ Gasoline — nuances caractéristiques de diesel.
🫐 Fruits rouges — touches de baies et de fruits mûrs.
🌿 Notes terreuses — fond végétal et légèrement épicé.
🔬 PRINCIPAUX TERPÈNES ASSOCIÉS
🟢 Myrcène — nuances terreuses et herbacées.
🟡 Limonène — notes d'agrumes.
🟠 Caryophyllène — nuances boisées et poivrées.
Ces caractéristiques correspondent au profil général de la génétique Grape Gasoline. 

━━━━━━━━━━━━━━
🇺🇸 GENETICS CALIFORNIA
🇲🇦 PRODUCT OF MOROCCO (origine indiquée)`,
          tarifs: [
            { weight: "5g", price: 60.0 },
            { weight: "10g", price: 120.0 },
            { weight: "25g", price: 250.0 },
            { weight: "50g", price: 380.0 },
            { weight: "100g", price: 650.0 },
          ],
        },
        {
          id: "Papaya 🥭",
          flag: "🇺🇸",
          name: "Papaya 🥭",
          farm: "Melt Bob 🤡",
          promoEligible: true,
          type: "Fresh Frozen 🧊",
          sousCategorie: "frozen",
          image: "ProductP2.jpg",
          images: ["ProductP.jpg", "ProductP1.jpg"],
          video: "VideoP.mov",
          description: `🧊💎 MELT MOB 💎🧊

🥭 Strain : Papaya
❄️ Catégorie : Fresh Frozen
🥶 Process : Cold Cured
🧬 Génétique : Papaya

🌈 PROFIL TERPÉNIQUE

La Papaya est une génétique reconnue pour son profil aromatique tropical, fruité et onctueux, avec une signature particulièrement gourmande et exotique.

🥭 Papaye mûre : notes sucrées, juteuses et intensément fruitées.
🍍 Fruits tropicaux : nuances exotiques rappelant la mangue et l’ananas.
🍬 Douceur crémeuse : fond rond, suave et légèrement bonbonné.
🌿 Touches végétales légères : une finition fraîche qui équilibre l’ensemble.

🔬 PRINCIPAUX TERPÈNES ASSOCIÉS

🟡 Limonène — notes fruitées et éclatantes.
🟢 Myrcène — profil tropical, doux et rond.
🟠 Caryophyllène — légère profondeur épicée et structurée.

━━━━━━━━━━━━━━
🇺🇸 GENETICS CALIFORNIA
🇲🇦 PRODUCT OF MOROCCO
━━━━━━━━━━━━━━`,
          tarifs: [
            { weight: "5g", price: 60.0 },
            { weight: "10g", price: 120.0 },
            { weight: "25g", price: 250.0 },
            { weight: "50g", price: 380.0 },
            { weight: "100g", price: 650.0 },
          ],
        },
        {
          id: "permanent marker🍀🧠",
          flag: "🇺🇸",
          name: "PERMANENT MARKER 🖍️",
          farm: "Melt Bob 🤡",
          promoEligible: true,
          type: "Fresh Frozen 🧊",
          sousCategorie: "frozen",
          image: "ProductPM2.jpg",
          images: ["ProductPM.jpg", "ProductPM1.jpg"],
          video: "VideoPM.mov",
          description: `🧊💎 MELT MOB 💎🧊

🖊️ Strain : Permanent Marker
❄️ Catégorie : Fresh Frozen
🥶 Process : Cold Cured
🧬 Génétique : généralement associée à Biscotti × Sherb Bx × Jealousy

🌈 PROFIL TERPÉNIQUE

La Permanent Marker est une génétique reconnue pour son profil aromatique intense, moderne et très expressif, mêlant des notes sucrées, florales, crémeuses et gazy avec une signature olfactive marquée.

🍬 Bonbon sucré — ouverture gourmande et légèrement crémeuse.
🖊️ Marker / encre — note distinctive, puissante et reconnaissable.
⛽ Gas — fond lourd, profond et bien présent.
🌸 Touches florales — nuances fines qui équilibrent le profil.
🍪 Nuances crémeuses et biscuitées — finition ronde, dense et complexe.

🔬 PRINCIPAUX TERPÈNES ASSOCIÉS

🟡 Limonène — éclat fruité et frais.
🟠 Caryophyllène — profondeur épicée et structurée.
🟢 Myrcène — rondeur aromatique et fond terreux.
🟣 Linalol — légères touches florales.

━━━━━━━━━━━━━━
🇺🇸 GENETICS CALIFORNIA
🇲🇦 PRODUCT OF MOROCCO
━━━━━━━━━━━━━━`,
          tarifs: [
            { weight: "5g", price: 60.0 },
            { weight: "10g", price: 120.0 },
            { weight: "25g", price: 250.0 },
            { weight: "50g", price: 380.0 },
            { weight: "100g", price: 650.0 },
          ],
        },
      ],
    },
    {
      id: "Weed",
      name: "Weed 🌿",
      type: "Weed",
      quality: "Weed 🌿",
      image: "CategW.jpg", // Ton image de catégorie Weed

      products: [
        {
          id: "🍭 ZKITTLEZ",
          flag: "🇺🇸",
          name: "🍭 ZKITTLEZ",
          farm: "🌈🍬 MOE GREEN’S 🍬🌈",
          promoEligible: true,
          type: "Weed 🌿",
          sousCategorie: "jars-us",
          image: "ProductZK.jpg",
          images: ["ProductZK1.jpg"],
          video: "VideoZK.mov",
          description: `🌈🍬 MOE GREEN’S 🍬🌈
🇺🇸 SAN FRANCISCO — CALIFORNIA

🏆 CALI TOP SHELF A+ 💎

🍭 STRAIN : ZKITTLEZ
🌿 GÉNÉTIQUE : HYBRIDE À DOMINANCE INDICA

🍬 PROFIL AROMATIQUE
La Zkittlez est réputée pour ses arômes gourmands de bonbons fruités, mêlant fruits tropicaux, agrumes et notes sucrées légèrement acidulées. 🍊🍍

💜 ASPECT DE LA FLEUR
❄️ Têtes compactes, généreusement recouvertes de trichomes brillants.
💜 Magnifiques nuances violettes et vertes.
🧡 Pistils orangés bien visibles.
💎 Aspect givré et particulièrement résineux.

✨ COLLECTION TOP SHELF
📦 FORMAT : BAG 3,5G

🌈 MOE GREEN’S — ZKITTLEZ 💎`,
          tarifs: [
            { weight: "Bags de 3,5g", price: 50.0 },
            { weight: "5 bags", price: 200.0 },
            { weight: "10 bags", price: 360.0 },
          ],
        },
        {
          id: "MAD BERRY 🍓",
          flag: "🇺🇸",
          name: "MAD BERRY 🍓",
          farm: "🍓💜 MOE GREEN’S 💜🍓",
          promoEligible: true,
          type: "Weed 🌿",
          sousCategorie: "jars-us",
          image: "ProductMB.jpg",
          images: ["ProductMB1.jpg"],
          video: "VideoMB.mov",
          description: `🍓💜 MOE GREEN’S 💜🍓
🇺🇸 SAN FRANCISCO — CALIFORNIA

🏆 CALI TOP SHELF A+ 💎

🍇 STRAIN : MAD BERRY 🍓

💜 Un univers explosif de fruits rouges et de baies sauvages, avec une ambiance gourmande, sucrée et intensément fruitée. 🍒🫐

✨ COLLECTION PREMIUM
📦 FORMAT : BAG 3,5G
🇺🇸 CALIFORNIA EDITION

💎 MOE GREEN’S — MAD BERRY 🍇`,
          tarifs: [
            { weight: "Bags de 3,5g", price: 50.0 },
            { weight: "5 bags", price: 200.0 },
            { weight: "10 bags", price: 360.0 },
          ],
        },
        {
          id: "BUBBLE GUM 🍭",
          flag: "🇺🇸",
          name: "BUBBLE GUM 🍭",
          farm: "🍬💗 MOE GREEN’S 💗🍬",
          promoEligible: true,
          type: "Weed 🌿",
          sousCategorie: "jars-us",
          image: "ProductBG.jpg",
          images: ["ProductBG1.jpg"],
          video: "VideoBG.mov",
          description: `🍬💗 MOE GREEN’S 💗🍬
🇺🇸 SAN FRANCISCO — CALIFORNIA

💎 CALI TOP SHELF A+ 🏆

🫧 STRAIN : BUBBLE GUM 🍭

💗 Un univers gourmand aux inspirations bubble-gum, avec des notes sucrées et fruitées qui rappellent les bonbons de notre enfance. 🍬🍓

✨ COLLECTION PREMIUM
📦 FORMAT : BAG 3,5G
🇺🇸 CALIFORNIA EDITION

💎 MOE GREEN’S — BUBBLE GUM 💗`,
          tarifs: [
            { weight: "Bags de 3,5g", price: 50.0 },
            { weight: "5 bags", price: 200.0 },
            { weight: "10 bags", price: 360.0 },
          ],
        },
      ],
    },
  ];

  // ==============================================================
  // 🌊 BOUTIQUE DIAMANT BLEU BRETAGNE — TABLEAU INDÉPENDANT
  // ==============================================================
  const appDataBretagne = [];

  // INFOS DE CHAQUE SHOP : modifiables ici aussi.
  const shopSettings = {
    idf: {
      announcement: "DIAMANT BLEU · ÎLE-DE-FRANCE",
      subtitle: "Le prestige a une signature.",
      info: "Bienvenue chez Diamant Bleu Île-de-France.",
      delivery_fee: 0,
      pickup_fee: 0,
      postal_fee: 0,
      contact_telegram: "",
      contact_whatsapp: "https://wa.me/33671893855",
      contact_instagram: "",
      contact_signal: "",
      contact_snapchat: "",
    },
    bretagne: {
      announcement: "DIAMANT BLEU · BRETAGNE",
      subtitle: "Le prestige a une signature.",
      info: "Bienvenue chez Diamant Bleu Bretagne.",
      delivery_fee: 0,
      pickup_fee: 0,
      postal_fee: 0,
      contact_telegram: "",
      contact_whatsapp: "https://wa.me/33671893855",
      contact_instagram: "",
      contact_signal: "",
      contact_snapchat: "",
    },
  };

  /* ==============================================================
     💎 RÉGLAGES ACCUEIL / NOËL
     - Pour épingler une nouveauté, ajoute `dernierAjout: true,` dans
       sa fiche. Les fiches épinglées passent avant les autres.
     - Sinon, l'ordre du code prévaut : en HAUT = plus récent.
     - Pour une référence précise, tu peux aussi la saisir ici :
       `selectionDerniersAjouts: ["Nom exact du produit"],`
     - Par produit : `bestSellerVariant: "10g",` met le badge sur
       CETTE variante, pas sur tous les prix.
     - Les avis validés sont lus depuis notre API HTTPS DuckDNS.
     =============================================================== */
  const ACCUEIL = {
    selectionDerniersAjouts: [], // noms ou ID de produit, max 4 (par région, voir ci-dessous)
    selectionDerniersAjoutsBretagne: [],
    nombreDerniersAjouts: 4,
  };
  const NOEL = {
    actif: true, // passer à false après les fêtes
    titre: "Le coffret des fêtes",
    sousTitre: "30 surprises · tasse · Clipper",
    offert: true, // mettre à false si le pack n'est plus offert
    notification: true, // notification après l'animation d'entrée, 1 fois par session / région
    calendrierJours: 30, // 15 journées chocolat + 15 journées produit
    joursChocolat: 15,
    image: "", // facultatif : ex. "assets/pack-noel.jpg" si tu ajoutes une photo
    idProduit: "", // facultatif : ID ou nom d'une fiche produit de ton catalogue
  };

  document.documentElement.classList.toggle("db-christmas", NOEL.actif);

  const REGIONS = {
    idf: { name: "ÎLE-DE-FRANCE", logo: "assets/diamant-idf.jpg" },
    bretagne: { name: "BRETAGNE", logo: "assets/diamant-bretagne.jpg" },
  };

  /* ==============================================================
     💎 NAVIGATION PREMIUM — MODIFIABLES SANS CHANGER LES PRODUITS

     Les produits restent dans appData (IDF) / appDataBretagne.
     Pour les ranger précisément, ajoute dans UNE fiche produit :
       sousCategorie: "static-sift",

     Identifiants disponibles :
       TOP SHELF : bags-es, bags-ca-th, jars-us, coffee-nl
       HASH      : jaune-cremeux, cali-mousse, dry-filtered,
                   frozen, static-sift, wpff-extraction

     Tu peux aussi saisir le libellé complet à la place de l'ID.
     Les anciens produits sont reconnus par leur type/description,
     sans toucher aux images, vidéos, descriptions ou tarifs.
     =============================================================== */
  const SHOP_GROUPS = [
    {
      id: "bonbon",
      name: "Gummies 🍬",
      number: "01",
      symbol: "✦",
      tagline: "Gummies, bonbons et friandises premium",
      subs: [
        {
          id: "bonbon",
          name: "Gummies 🍬",
          note: "",
          symbol: "✦",
        },
      ],
    },
    {
      id: "top-shelf",
      name: "Top Shelf Premium",
      number: "02",
      symbol: "✧",
      tagline: "Fleurs, bags, jars & sélections internationales",
      subs: [
        {
          id: "bags-es",
          name: "Bags & pochettes 🇪🇸",
          note: "ESPAGNE",
          symbol: "✦",
        },
        {
          id: "bags-ca-th",
          name: "Bags & pochettes 🇨🇦🇹🇭",
          note: "CANADA · THAÏLANDE",
          symbol: "◇",
        },
        {
          id: "jars-us",
          name: "Jars & bags 🇺🇸",
          note: "ÉTATS-UNIS",
          symbol: "✧",
        },
        { id: "coffee-nl", name: "Coffee 🇳🇱", note: "PAYS-BAS", symbol: "☼" },
      ],
    },
    {
      id: "hash-premium",
      name: "Hash Premium",
      number: "03",
      symbol: "◆",
      tagline: "Collections, extractions & textures premium",
      subs: [
        {
          id: "jaune-cremeux",
          name: "Jaune crémeux 🇲🇦",
          note: "MAROC",
          symbol: "✦",
        },
        { id: "cali-mousse", name: "Cali mousse 🇺🇸", note: "USA", symbol: "◇" },
        {
          id: "dry-filtered",
          name: "Dry / filtered 🇲🇦🇪🇸",
          note: "MAROC · ESPAGNE",
          symbol: "✧",
        },
        {
          id: "frozen",
          name: "Frozen / Fresh Frozen 🇲🇦🇺🇸",
          note: "FROZEN",
          symbol: "❄",
        },
        {
          id: "static-sift",
          name: "Static Sift / Double Static 🇲🇦🇺🇸",
          note: "STATIC",
          symbol: "✺",
        },
        {
          id: "wpff-extraction",
          name: "WPFF / Extraction 🇺🇸🇹🇭🇳🇱",
          note: "EXTRACTION",
          symbol: "◈",
        },
      ],
    },
  ];
  const normalizeShopText = (text) =>
    String(text ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const shopGroupById = (id) => SHOP_GROUPS.find((g) => g.id === id);
  const shopSubById = (group, sub) =>
    shopGroupById(group)?.subs.find((s) => s.id === sub);

  function categorizeProduct(raw, cat) {
    // Le champ explicite a toujours priorité sur la détection automatique.
    const explicit =
      raw.sousCategorie ??
      raw.sousCategorieId ??
      raw.sous_categorie ??
      raw.shopSubcategory ??
      "";
    const wanted = normalizeShopText(explicit);
    for (const group of SHOP_GROUPS) {
      const sub = group.subs.find(
        (s) =>
          wanted &&
          (normalizeShopText(s.id) === wanted ||
            normalizeShopText(s.name) === wanted),
      );
      if (sub) return { shop_group: group.id, shop_sub: sub.id };
    }
    const groupHint = normalizeShopText(
      raw.groupe ??
        raw.collection ??
        cat.groupe ??
        cat.collection ??
        cat.name ??
        cat.id,
    );
    const typeHint = normalizeShopText(raw.type ?? "");
    const hash =
      /(hash|resine|static|frozen|dry|filtered|filtre|mousse|wpff|extract)/.test(
        groupHint + " " + typeHint,
      );
    const group = hash ? "hash-premium" : "top-shelf";
    // Sources supplémentaires utiles pour les anciens articles sans champ sousCategorie.
    const hint = normalizeShopText(
      [raw.type, raw.subcategory, raw.farm, raw.name, raw.description].join(
        " ",
      ),
    );
    let sub = "";
    if (group === "hash-premium") {
      if (/wpff|extraction|rosin|live rosin/.test(typeHint))
        sub = "wpff-extraction";
      else if (/static|double static/.test(typeHint)) sub = "static-sift";
      else if (/frozen/.test(typeHint)) sub = "frozen";
      else if (/dry|filtr|120u|3x filtre/.test(typeHint)) sub = "dry-filtered";
      else if (/cali mousse/.test(typeHint)) sub = "cali-mousse";
      else if (/jaune|cremeux/.test(typeHint)) sub = "jaune-cremeux";
      else if (/static/.test(hint)) sub = "static-sift";
      else if (/fresh frozen|frozen/.test(hint)) sub = "frozen";
    } else {
      if (/coffee|holland|pays bas|amsterdam/.test(typeHint)) sub = "coffee-nl";
      else if (/espagn|espana|spain/.test(typeHint)) sub = "bags-es";
      else if (/canad|thailand|thai/.test(typeHint)) sub = "bags-ca-th";
      else if (
        /(jar|bag|weed|fleur)/.test(typeHint) &&
        /(california|san francisco|cali top shelf|usa|etats unis)/.test(hint)
      )
        sub = "jars-us";
    }
    return { shop_group: group, shop_sub: sub || "a-classer" };
  }

  // Le site convertit automatiquement ton ancien format appData
  // en fiches produits, variantes, galeries et farms filtrables.
  function convertAppData(region) {
    const rawCategories = region === "bretagne" ? appDataBretagne : appData;
    const categories = [],
      products = [];
    const seenProducts = new Set();
    const list = Array.isArray(rawCategories) ? rawCategories : [];
    const mediaType = (url) =>
      /\.(mp4|mov|webm)(?:[?#]|$)/i.test(url) ? "video" : "image";

    const pushProduct = (raw, cat, farm, index) => {
      if (!raw || typeof raw !== "object" || raw.active === false) return;
      const tariffs = Array.isArray(raw.tarifs)
        ? raw.tarifs
        : Array.isArray(raw.variants)
          ? raw.variants
          : [];
      const variants = tariffs
        .map((t) => ({
          label: String(t.weight ?? t.label ?? t.quantity ?? "").trim(),
          price: Number(String(t.price ?? "").replace(",", ".")),
        }))
        .filter((v) => v.label && Number.isFinite(v.price) && v.price >= 0);
      if (!variants.length && Number.isFinite(Number(raw.price))) {
        variants.push({ label: "1 unité", price: Number(raw.price) });
      }
      if (!variants.length) {
        console.warn(
          "Diamant Bleu : tarifs manquants pour",
          raw.name || raw.id,
        );
        return;
      }

      const media = [],
        used = new Set();
      const addMedia = (item) => {
        const url = String(
          typeof item === "string" ? item : (item?.url ?? ""),
        ).trim();
        if (!url || used.has(url)) return;
        used.add(url);
        media.push({ type: mediaType(url), url });
      };
      addMedia(raw.image);
      if (Array.isArray(raw.images)) raw.images.forEach(addMedia);
      addMedia(raw.video);
      if (Array.isArray(raw.videos)) raw.videos.forEach(addMedia);
      if (Array.isArray(raw.media)) raw.media.forEach(addMedia);
      const farmId = String(farm?.id ?? "direct");
      const rawId = String(raw.id ?? raw.name ?? `produit-${index}`);
      const id = `${cat.id}::${farmId}::${rawId}`;
      if (seenProducts.has(id)) {
        console.warn("Diamant Bleu : ID produit en double", id);
        return;
      }
      seenProducts.add(id);
      const section = categorizeProduct(raw, cat);
      products.push({
        id,
        ...section,
        category_id: cat.id,
        farm_id: farm ? farmId : "",
        farm: String(raw.farm ?? farm?.name ?? ""),
        name: String(raw.name ?? rawId),
        subcategory: String(raw.type ?? raw.subcategory ?? farm?.name ?? ""),
        description: String(raw.description ?? ""),
        badge: String(raw.badge ?? raw.badgeText ?? ""),
        featured: Boolean(
          raw.featured ?? raw.isFeatured ?? raw.miseEnAvant ?? false,
        ),
        active: true,
        // Date facultative : dateAjout: "2026-11-25" dans la fiche produit.
        dateAjout: String(raw.dateAjout ?? raw.ajouteLe ?? raw.addedAt ?? ""),
        // Les premières fiches du code sont considérées comme les plus récentes.
        sourceIndex: products.length,
        dernierAjout: raw.dernierAjout === true || raw.nouveaute === true,
        bestSellerVariant: String(
          raw.bestSellerVariant ?? raw.bestSeller ?? "",
        ).trim(),
        stock:
          raw.stock === undefined || raw.stock === null || raw.stock === ""
            ? null
            : Number.isFinite(Number(raw.stock))
              ? Number(raw.stock)
              : null,
        variants,
        media,
      });
    };

    list.forEach((raw, i) => {
      if (!raw || typeof raw !== "object") return;
      const cat = {
        id: String(raw.id ?? `categorie-${i}`),
        name: String(raw.name ?? raw.id ?? `Catégorie ${i + 1}`),
        subtitle: String(raw.subtitle ?? raw.quality ?? ""),
        image: String(raw.image ?? ""),
        farms: [],
      };
      categories.push(cat);
      if (Array.isArray(raw.products))
        raw.products.forEach((p, j) => pushProduct(p, cat, null, j));
      if (Array.isArray(raw.farms))
        raw.farms.forEach((fm, fi) => {
          if (!fm || typeof fm !== "object") return;
          const farm = {
            id: String(fm.id ?? `farm-${fi}`),
            name: String(fm.name ?? fm.id ?? `Farm ${fi + 1}`),
            image: String(fm.image ?? fm.logo ?? ""),
          };
          cat.farms.push(farm);
          if (Array.isArray(fm.products))
            fm.products.forEach((p, j) => pushProduct(p, cat, farm, j));
        });
    });
    return { settings: { ...shopSettings[region] }, categories, products };
  }

  const WHATSAPP_NUMBER = "33671893855"; // WhatsApp de la boutique, sans + ni espaces.
  const tg = window.Telegram?.WebApp || null;
  const $ = (s, root = document) => root.querySelector(s);
  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch],
    );
  const fmt = (v) =>
    new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(Number(v) || 0);
  const money = (v) => Number(v || 0);
  const safeUrl = (url) => {
    try {
      const x = new URL(url, document.baseURI);
      return ["https:", "http:"].includes(x.protocol) ? x.href : "";
    } catch {
      return "";
    }
  };
  const emptyCatalog = {
    settings: {
      announcement: "DIAMANT BLEU · MAISON DE SÉLECTION",
      subtitle: "Le prestige a une signature.",
      info: "Bienvenue chez Diamant Bleu.",
      delivery_fee: 0,
      pickup_fee: 0,
      postal_fee: 0,
      contact_telegram: "",
      contact_whatsapp: "https://wa.me/33671893855",
      contact_instagram: "",
      contact_signal: "",
      contact_snapchat: "",
    },
    categories: [],
    products: [],
  };
  const loadJSON = (key) => {
    try {
      return JSON.parse(localStorage.getItem("db_" + key));
    } catch {
      return null;
    }
  };
  const state = {
    region: "",
    catalog: emptyCatalog,
    loading: true,
    error: "",
    route: "home",
    category: "all", // compatibilité avec les anciennes fiches
    farm: "all",
    shopGroup: "",
    shopSubcat: "",
    query: "",
    sort: "recent",
    favorites: new Set(),
    approvedReviews: [],
    noelOpened: new Set(),
    cart: [],
    galleryIndex: 0,
    activeProduct: null,
    activeVariant: 0,
    quantity: 1,
    checkout: {
      fulfillment: "delivery",
      address: "",
      notes: "",
      phone: "",
      name: "",
    },
  };
  const products = () => state.catalog.products || [];
  const productById = (id) =>
    products().find((p) => String(p.id) === String(id));
  const catById = (id) =>
    (state.catalog.categories || []).find((c) => String(c.id) === String(id));
  const fromPrice = (p) =>
    Math.min(
      ...(p.variants || [])
        .map((v) => money(v.price))
        .filter((v) => Number.isFinite(v) && v >= 0)
        .concat([Infinity]),
    );
  function saveLocal() {
    try {
      localStorage.setItem(
        "db_" + state.region + "_favorites",
        JSON.stringify([...state.favorites]),
      );
      localStorage.setItem(
        "db_" + state.region + "_cart",
        JSON.stringify(state.cart),
      );
    } catch {}
  }
  function pulse() {
    try {
      tg?.HapticFeedback?.impactOccurred("light");
    } catch {}
  }
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"), 3500);
  }
  function mediaOf(p) {
    return (p?.media || [])
      .filter((m) => m?.url && safeUrl(m.url))
      .map((m) => ({ ...m, url: safeUrl(m.url) }));
  }
  function imgOrPlaceholder(p, cls = "") {
    const m = mediaOf(p).find((x) => x.type === "image");
    return m
      ? `<img class="${cls}" src="${esc(m.url)}" alt="${esc(p.name)}" loading="lazy">`
      : '<span class="product-placeholder" aria-hidden="true">◆</span>';
  }
  function imageOf(c) {
    return c.image && safeUrl(c.image)
      ? `<img src="${esc(safeUrl(c.image))}" alt="" loading="lazy">`
      : "";
  }
  function categoryCard(c) {
    return `<button class="category-card reveal" data-category="${esc(c.id)}">${imageOf(c)}<span class="cat-symbol">◆</span><div class="cat-content"><small>DIAMANT BLEU · ${esc(REGIONS[state.region]?.name || "COLLECTION")}</small><h3>${esc(c.name)}</h3><span>${esc(c.subtitle || "Découvrir la collection")}　→</span></div></button>`;
  }
  function productCard(p) {
    const fav = state.favorites.has(p.id),
      unavailable =
        p.stock !== null && p.stock !== undefined && Number(p.stock) <= 0;
    const best = (p.variants || []).find(
      (v) =>
        p.bestSellerVariant &&
        normalizeShopText(v.label) === normalizeShopText(p.bestSellerVariant),
    );
    return `<article class="product-card reveal"><div class="product-visual" data-product="${esc(p.id)}" role="button" tabindex="0" aria-label="Voir ${esc(p.name)}">${imgOrPlaceholder(p)}${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ""}<button class="fav-btn ${fav ? "liked" : ""}" data-like="${esc(p.id)}" aria-label="${fav ? "Retirer des" : "Ajouter aux"} favoris"><svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg></button></div><div class="product-info"><div class="product-topline">${esc(p.subcategory || catById(p.category_id)?.name || "DIAMANT BLEU")}</div><h3>${esc(p.name)}</h3><div class="price">${fmt(fromPrice(p))} <small>à partir de</small></div>${best ? `<span class="db-bestseller-hint">★ Best-seller : ${esc(best.label)} · ${fmt(best.price)}</span>` : ""}<button class="btn btn-outline" data-product="${esc(p.id)}" ${unavailable ? "disabled" : ""}>${unavailable ? "Rupture de stock" : "Découvrir la pièce"}　→</button></div></article>`;
  }
  function empty(title, body) {
    return `<div class="empty"><div class="empty-symbol">◆</div><h3>${esc(title)}</h3><p>${esc(body)}</p><button class="btn btn-outline" data-route="shop">Explorer les collections</button></div>`;
  }
  function collectionGrid(items) {
    return items.length
      ? `<div class="products-grid">${items.map(productCard).join("")}</div>`
      : empty(
          "Aucun produit pour le moment",
          "La sélection sera bientôt disponible.",
        );
  }
  function newestProducts(items = products()) {
    // Pas de tri par date implicite : ajouter une fiche EN HAUT de sa catégorie
    // suffit à la placer avant les produits plus anciens.
    return [...items].sort(
      (a, b) => (a.sourceIndex ?? 0) - (b.sourceIndex ?? 0),
    );
  }
  function homeLatestProducts(all) {
    const setting =
      state.region === "bretagne"
        ? ACCUEIL.selectionDerniersAjoutsBretagne
        : ACCUEIL.selectionDerniersAjouts;
    const matches = (term) =>
      all.find(
        (p) => p.id === term || p.name === term || p.id.endsWith("::" + term),
      );
    const selection = [];
    const seen = new Set();
    const add = (p) => {
      if (p && !seen.has(p.id)) {
        seen.add(p.id);
        selection.push(p);
      }
    };
    setting.forEach((term) => add(matches(String(term))));
    newestProducts(all)
      .filter((p) => p.dernierAjout)
      .forEach(add);
    // Compléter strictement par l'ordre du fichier : le premier produit
    // de chaque catégorie reste toujours le plus récent dans sa famille.
    newestProducts(all).forEach(add);
    return selection.slice(0, Math.max(1, ACCUEIL.nombreDerniersAjouts));
  }

  // ⭐ AVIS VALIDÉS — UNE SEULE LIGNE À CHANGER APRÈS CRÉATION DE DUCKDNS :
  // Remplacer VOTRE-SOUS-DOMAINE par le nom choisi sur duckdns.org.
  const REVIEW_API_URL = "https://diamanblue.duckdns.org/avis-valides.json";
  let reviewsFetchGeneration = 0;
  async function loadApprovedReviews() {
    const currentRegion = state.region;
    const requestId = ++reviewsFetchGeneration;
    if (REVIEW_API_URL.includes("VOTRE-SOUS-DOMAINE")) {
      state.approvedReviews = [];
      return; // configuration DuckDNS à compléter ; aucune erreur visuelle
    }
    try {
      const url = `${REVIEW_API_URL}?region=${encodeURIComponent(currentRegion)}&v=${Date.now()}`;
      const response = await fetch(url, { cache: "no-store", mode: "cors" });
      if (!response.ok)
        throw new Error(`Avis indisponibles (${response.status})`);
      const json = await response.json();
      if (!Array.isArray(json.reviews))
        throw new Error("Format des avis invalide");
      if (
        requestId !== reviewsFetchGeneration ||
        currentRegion !== state.region
      )
        return;
      // L'API retourne les plus récents EN PREMIER.
      state.approvedReviews = json.reviews
        .filter(
          (r) =>
            r &&
            r.region === currentRegion &&
            (r.target === "general" || r.target === "product") &&
            Number.isInteger(r.rating) &&
            r.rating >= 1 &&
            r.rating <= 5 &&
            typeof r.text === "string",
        )
        .slice(0, 500);
    } catch (error) {
      if (
        requestId !== reviewsFetchGeneration ||
        currentRegion !== state.region
      )
        return;
      console.info(
        "Avis publics temporairement indisponibles :",
        error.message,
      );
      state.approvedReviews = [];
    }
    if (["reviews", "home", "info"].includes(state.route)) render();
    if ($("#product-dialog")?.open && state.activeProduct)
      renderProductDialog();
  }
  function reviewsPreview(target, productId) {
    return (state.approvedReviews || []).filter(
      (r) =>
        r.target === target &&
        (target === "general" || r.product_id === productId),
    );
  }
  function renderReviewCard(r) {
    const rating = Math.max(1, Math.min(5, Number(r.rating) || 1));
    return `<article class="db-review-card reveal"><div class="db-review-head"><strong>${esc(r.nickname || "Client")}</strong><span aria-label="${rating} étoiles sur 5">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</span></div><p>${esc(r.text)}</p><small>Avis vérifié par la Maison</small></article>`;
  }
  function renderReviews() {
    const general = reviewsPreview("general", "");
    return `<div class="container db-reviews-page"><div class="page-head"><span class="eyebrow">DIAMANT BLEU · VOTRE PAROLE</span><h1 class="page-title">Les avis</h1><p>Les avis sont vérifiés avant publication, sans modification de leur contenu.</p></div>
      <div class="db-review-actions"><button class="btn btn-gold" data-review-general>✦ DONNER MON AVIS</button><button class="btn btn-outline" data-route="shop">Voir les collections →</button></div>
      <div class="db-review-list">${general.length ? general.map(renderReviewCard).join("") : '<div class="db-no-review">Pas encore d’avis général publié.</div>'}</div>
      <div class="db-review-note">Pour laisser un avis sur un produit précis, ouvrez sa fiche dans le Shop et choisissez « Donner mon avis ».</div></div>`;
  }
  function renderNoelSection() {
    if (!NOEL.actif) return "";
    const product = products().find(
      (p) =>
        NOEL.idProduit &&
        (p.id === NOEL.idProduit || p.name === NOEL.idProduit),
    );
    const count = Math.max(0, Math.min(30, Number(NOEL.calendrierJours) || 30));
    const chocolates = Math.max(
      0,
      Math.min(count, Number(NOEL.joursChocolat) || 15),
    );
    const img = safeUrl(NOEL.image);
    // Illustration intégrée, aucun nouveau fichier à ajouter sur GitHub.
    const calendarMini = Array.from(
      { length: count },
      (_, i) => `<span>${String(i + 1).padStart(2, "0")}</span>`,
    ).join("");
    const art = img
      ? `<div class="db-gift-photo"><img src="Calend.jpg" alt="Coffret des fêtes Diamant Bleu" loading="lazy"></div>`
      : `<div class="db-gift-art" aria-hidden="true"><div class="db-gift-aura"></div><span class="db-gift-twinkle twinkle-a">✧</span><span class="db-gift-twinkle twinkle-b">✦</span><span class="db-gift-twinkle twinkle-c">✧</span><div class="db-gift-calendar-art"><div class="db-gift-calendar-top"><span>✦ DIAMANT BLEU</span><b>ÉDITION NOËL</b></div><div class="db-gift-calendar-mini">${calendarMini}</div><span class="db-gift-calendar-foot">30 ATTENTIONS · 1 COFFRET</span></div><div class="db-gift-accessories"><span class="db-gift-accessory">☕ <small>TASSE</small></span><span class="db-gift-accessory">✦ <small>CLIPPER</small></span></div></div>`;
    const offerLabel = NOEL.offert ? "PACK CADEAU OFFERT" : "COFFRET DES FÊTES";
    return `<section id="db-noel-offer" class="db-noel-section reveal" aria-label="${offerLabel}">
      <div class="db-noel-content">
        <div class="db-noel-topline"><span class="db-noel-eyebrow">✧ LA SÉLECTION DE NOËL · DIAMANT BLEU</span>${NOEL.offert ? '<span class="db-gift-offered">✦ OFFERT</span>' : ""}</div>
        <div class="db-noel-title-wrap"><span class="db-noel-kicker">UN NOËL SIGNÉ DIAMANT BLEU</span><h2>${esc(NOEL.titre)}</h2><p class="db-noel-slogan">Un cadeau qui ne ressemble à aucun autre.</p></div>
        <p class="db-noel-lead">Un coffret à découvrir pour les fêtes : un calendrier de <strong>${count} cases</strong>, accompagné d’une <strong>tasse</strong> et d’un <strong>Clipper</strong>.</p>
        <div class="db-gift-contents" aria-label="Contenu du coffret"><div><span>✧</span><b>${count} cases</b><small>CALENDRIER</small></div><div><span>🍫</span><b>${chocolates} jours</b><small>CHOCOLAT</small></div><div><span>✦</span><b>${count - chocolates} jours</b><small>SURPRISE PRODUIT</small></div></div>
        <div class="db-noel-actions">${product ? `<button type="button" class="btn db-noel-cta" data-product="${esc(product.id)}">DÉCOUVRIR LE PACK <span aria-hidden="true">↗</span></button>` : `<button type="button" class="btn db-noel-cta" data-noel-calendar>VOIR LES 30 CASES <span aria-hidden="true">↗</span></button>`}<span class="db-gift-small-print">${NOEL.offert ? "Cadeau proposé pour les fêtes · modalités et disponibilité à confirmer auprès de la boutique." : "Édition spéciale des fêtes."}</span></div>
        <details class="db-noel-calendar" id="db-noel-calendar"><summary>Explorer le calendrier des ${count} cases <span aria-hidden="true">⌄</span></summary><div class="db-noel-doors">${Array.from({ length: count }, (_, i) => `<button type="button" class="db-noel-door ${state.noelOpened.has(i + 1) ? "is-open" : ""}" data-noel-door="${i + 1}" data-noel-kind="${i % 2 === 0 ? "choco" : "produit"}" aria-pressed="${state.noelOpened.has(i + 1)}" aria-label="Ouvrir la case ${i + 1}">${state.noelOpened.has(i + 1) ? (i % 2 === 0 ? "🍫" : "🎁") : i + 1}</button>`).join("")}</div><small>Aperçu symbolique des ${count} surprises : ${chocolates} chocolat et ${count - chocolates} produit. Le contenu exact de chaque case reste une surprise.</small></details>
      </div>
      <div class="db-noel-visual">${art}<span class="db-noel-visual-caption">LA MAGIE DES FÊTES, VERSION DIAMANT BLEU</span></div>
    </section>`;
  }

  // Notification événementielle : uniquement après le choix de région et la fin du chargement.
  const noelNotifShown = new Set();
  function closeNoelNotification() {
    const dialog = $("#db-noel-notification");
    if (dialog?.open) dialog.close();
  }
  function maybeShowNoelNotification() {
    if (
      !NOEL.actif ||
      !NOEL.notification ||
      !state.region ||
      state.loading ||
      state.error
    )
      return;
    const region = state.region;
    const key = `db_noel_2026_seen_${region}`;
    if (noelNotifShown.has(key)) return;
    try {
      if (sessionStorage.getItem(key) === "1") return;
    } catch {}
    setTimeout(
      () => {
        if (
          state.region !== region ||
          state.route !== "home" ||
          introInProgress
        )
          return;
        const dialog = $("#db-noel-notification");
        if (!dialog || dialog.open) return;
        noelNotifShown.add(key);
        try {
          sessionStorage.setItem(key, "1");
        } catch {}
        const detail = $("#db-noel-pop-detail");
        if (detail)
          detail.textContent = `${NOEL.calendrierJours} cases · ${NOEL.joursChocolat} jours chocolat · ${Math.max(0, NOEL.calendrierJours - NOEL.joursChocolat)} jours surprise produit`;
        const label = $("#db-noel-pop-offer");
        if (label)
          label.textContent = NOEL.offert
            ? "✦ PACK CADEAU OFFERT"
            : "✦ COFFRET DES FÊTES";
        dialog.showModal();
      },
      reduceMotion() ? 200 : 900,
    );
  }

  function openReviewDialog(product = null) {
    const dialog = $("#review-dialog");
    if (!dialog || !state.region) return;
    if ($("#product-dialog")?.open) $("#product-dialog").close();
    $("#review-target-label").textContent = product
      ? `Produit : ${product.name}`
      : "Avis général sur la boutique";
    $("#review-target-id").value = product?.id || "";
    $("#review-form").reset();
    $("#review-warning").hidden = true;
    if (!dialog.open) dialog.showModal();
  }
  function submitReview(event) {
    event.preventDefault();
    const form = event.target;
    if (!form.reportValidity()) return;
    const nickname = form.elements.nickname.value.trim();
    const rating = Number(form.elements.rating.value);
    const text = form.elements.review.value.trim();
    const productId = form.elements.product_id.value;
    if (
      nickname.length < 2 ||
      nickname.length > 35 ||
      text.length < 15 ||
      text.length > 650 ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5
    ) {
      $("#review-warning").textContent =
        "Merci de compléter un pseudo, une note et un texte d’au moins 15 caractères.";
      $("#review-warning").hidden = false;
      return;
    }
    if (productId && !productById(productId)) return;
    // WebApp.sendData est réservé aux Mini Apps ouvertes via le clavier du bot.
    if (
      typeof tg?.sendData !== "function" ||
      new URLSearchParams(location.search).get("via") !== "keyboard"
    ) {
      $("#review-warning").textContent =
        "Pour envoyer ton avis, ouvre Diamant Bleu avec le bouton 💎 du clavier dans le bot Telegram (pas depuis un lien navigateur).";
      $("#review-warning").hidden = false;
      return;
    }
    const payload = JSON.stringify({
      kind: "diamant_bleu_review",
      version: 1,
      region: state.region,
      target: productId ? "product" : "general",
      product_id: productId,
      nickname,
      rating,
      text,
    });
    if (new TextEncoder().encode(payload).length > 4096) {
      $("#review-warning").textContent = "Avis trop long pour Telegram.";
      $("#review-warning").hidden = false;
      return;
    }
    try {
      tg.sendData(payload); // l'application Telegram se ferme après cet envoi
    } catch {
      $("#review-warning").textContent =
        "Impossible d'envoyer l'avis. Réouvre la Mini App depuis le bot Telegram.";
      $("#review-warning").hidden = false;
    }
  }

  function renderHome() {
    const all = products();
    const latest = homeLatestProducts(all);
    const grouped = SHOP_GROUPS.map((g) => {
      const collection = newestProducts(
        all.filter((p) => p.shop_group === g.id),
      );
      const availableSubs = visibleShopSubs(g).filter((s) =>
        collection.some((p) => p.shop_sub === s.id),
      );
      return `<section class="db-home-family reveal" aria-label="${esc(g.name)}">
        <header class="db-home-family-header"><div><span class="eyebrow">COLLECTION ${esc(g.number)} · ${collection.length} RÉFÉRENCE${collection.length > 1 ? "S" : ""}</span>
        <h3>${esc(g.name)}</h3></div><button class="db-inline-link" type="button" data-shop-group="${g.id}">EXPLORER ↗</button></header>
        ${availableSubs.length ? `<div class="db-home-mini-subs">${availableSubs.map((s) => `<button type="button" data-shop-parent="${g.id}" data-shop-subcat="${s.id}">${esc(s.name)} <b>${countShop(g.id, s.id)}</b></button>`).join("")}</div>` : `<p class="db-home-soon">Collection en préparation · À découvrir prochainement</p>`}
        ${collection.length ? `<div class="products-grid db-home-family-products">${collection.slice(0, 4).map(productCard).join("")}</div>` : ""}
      </section>`;
    }).join("");
    return `<section class="hero db-hero-slim"><div class="hero-inner">
      <span class="hero-badge">✦ LA MAISON DU PRESTIGE ✦</span>
      <img class="hero-logo" src="${REGIONS[state.region]?.logo || REGIONS.idf.logo}" alt="Emblème Diamant Bleu">
      <h1>DIAMANT <span>BLEU</span></h1><div class="hero-region-name">${esc(REGIONS[state.region]?.name || "")}</div>
      <p class="hero-sub">${esc(state.catalog.settings?.subtitle || "Le prestige a une signature.")}</p>
      <div class="hero-actions"><button class="btn btn-gold" data-route="shop">VOIR LES COLLECTIONS　→</button></div>
      </div><div class="hero-cutline">◆　EXCLUSIVITÉ · DISTINCTION　◆</div></section>
      <div class="container db-home-content">
        <section id="home-latest" class="db-home-latest db-featured-section">
          <header class="db-fast-heading"><div><span class="eyebrow">✦ JUSTE ARRIVÉ</span><h2>Derniers <em>ajouts</em></h2>
          <p>Découvrez les dernières pièces intégrées à notre sélection.</p></div>
          <button class="db-inline-link" data-route="shop">TOUT VOIR ↗</button></header>
          ${latest.length ? `<div class="products-grid db-home-products">${latest.map(productCard).join("")}</div>` : `<div class="db-home-soon db-home-empty">Les premières pièces arrivent prochainement.</div>`}
        </section>
        ${renderNoelSection()}
        <section class="db-home-reviews db-featured-section reveal"><header class="db-fast-heading"><div><span class="eyebrow">VOTRE EXPÉRIENCE</span><h2>Les avis de la Maison</h2><p>Retours publiés après vérification.</p></div><button class="db-inline-link" type="button" data-route="reviews">LIRE / DONNER UN AVIS ↗</button></header>
          ${reviewsPreview("general", "").slice(0, 2).map(renderReviewCard).join("") || '<p class="db-no-review">Aucun avis publié pour cette boutique.</p>'}
        </section>
        <section class="db-home-collections db-featured-section"><div class="db-fast-heading"><div><span class="eyebrow">SÉLECTIONS PAR UNIVERS</span><h2>À chaque pièce <em>sa collection</em></h2>
        <p>Les références sont regroupées par famille, sans mélange.</p></div></div>
        <div class="db-home-families">${grouped}</div></section>
      </div>`;
  }

  // Afficher d’abord les rubriques disponibles ; les rubriques vides restent repliées.
  // Aucun produit n'est mélangé avec une autre famille dans le Shop.
  function visibleShopSubs(group) {
    const base = [...group.subs];
    if (
      products().some(
        (p) => p.shop_group === group.id && p.shop_sub === "a-classer",
      )
    ) {
      base.push({
        id: "a-classer",
        name: "Autres références à classer",
        note: "À RANGER DANS SCRIPT.JS",
        symbol: "◇",
      });
    }
    return base;
  }
  function countShop(groupId, subId = "") {
    return products().filter(
      (p) => p.shop_group === groupId && (!subId || p.shop_sub === subId),
    ).length;
  }
  function renderShopGroupCard(g) {
    const selected = state.shopGroup === g.id;
    const count = countShop(g.id);
    return `<button type="button" class="db-fast-tab ${selected ? "active" : ""} ${count ? "" : "is-empty"}" data-shop-group="${g.id}" aria-pressed="${selected}">
      <span aria-hidden="true" class="db-tab-gem">${g.symbol}</span><span>${esc(g.name)}</span><b>${count}</b></button>`;
  }
  function renderShopSection(g) {
    const subs = visibleShopSubs(g).filter((s) => countShop(g.id, s.id) > 0);
    if (!subs.length) return "";
    return `<section class="db-fast-subsection" data-shop-section="${g.id}" aria-label="${esc(g.name)}">
      <div class="db-fast-subhead"><strong>${esc(g.name)}</strong><span>${countShop(g.id)} pièces</span></div>
      <div class="db-fast-sub-list">${subs
        .map((s) => {
          const active = state.shopGroup === g.id && state.shopSubcat === s.id;
          return `<button class="db-fast-subchip ${active ? "active" : ""}" type="button" data-shop-subcat="${s.id}" data-shop-parent="${g.id}" aria-pressed="${active}">
          <span>${esc(s.name)}</span><b>${countShop(g.id, s.id)}</b><span aria-hidden="true">↗</span></button>`;
        })
        .join("")}</div></section>`;
  }
  function renderEmptyShopCategories(groups = SHOP_GROUPS) {
    const empty = groups.flatMap((g) =>
      visibleShopSubs(g)
        .filter((s) => countShop(g.id, s.id) === 0)
        .map((s) => ({ g, s })),
    );
    if (!empty.length) return "";
    return `<details class="db-empty-drawer"><summary>✦ ${empty.length} sous-catégorie${empty.length > 1 ? "s" : ""} en préparation <span>Afficher ↕</span></summary>
      <div class="db-empty-pills">${empty.map(({ g, s }) => `<button type="button" data-shop-parent="${g.id}" data-shop-subcat="${s.id}"><small>${esc(g.name)}</small>${esc(s.name)} <span>À venir</span></button>`).join("")}</div></details>`;
  }

  function filteredProducts() {
    const q = normalizeShopText(state.query);
    let list = products().filter((p) => {
      if (state.shopGroup && p.shop_group !== state.shopGroup) return false;
      if (state.shopSubcat && p.shop_sub !== state.shopSubcat) return false;
      if (state.farm !== "all" && String(p.farm_id) !== state.farm)
        return false;
      if (!q) return true;
      const g = shopGroupById(p.shop_group);
      const sub = shopSubById(p.shop_group, p.shop_sub);
      return normalizeShopText(
        [p.name, p.farm, p.subcategory, p.description, g?.name, sub?.name].join(
          " ",
        ),
      ).includes(q);
    });
    if (state.sort === "price_up")
      list.sort((a, b) => fromPrice(a) - fromPrice(b));
    else if (state.sort === "price_down")
      list.sort((a, b) => fromPrice(b) - fromPrice(a));
    else if (state.sort === "az")
      list.sort((a, b) => a.name.localeCompare(b.name, "fr"));
    else if (state.sort === "featured")
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    else list = newestProducts(list);
    return list;
  }
  function shopFarmFilter(list) {
    const farmMap = new Map();
    for (const p of list) {
      if (!p.farm_id || p.farm_id === "direct") continue;
      if (!farmMap.has(String(p.farm_id)))
        farmMap.set(String(p.farm_id), p.farm || p.farm_id);
    }
    if (!farmMap.size) return "";
    return `<div class="db-farm-panel"><span class="db-filter-label">AFFINER PAR FARM</span><div class="db-farm-tabs">
       <button data-farm="all" class="db-farm-chip ${state.farm === "all" ? "active" : ""}">Toutes les farms</button>
       ${[...farmMap].map(([id, name]) => `<button data-farm="${esc(id)}" class="db-farm-chip ${state.farm === id ? "active" : ""}">${esc(name)}</button>`).join("")}
    </div></div>`;
  }
  function renderShop() {
    const all = products();
    const groupsWithItems = SHOP_GROUPS.filter((g) => countShop(g.id) > 0);
    const shownGroups = state.shopGroup
      ? SHOP_GROUPS.filter((g) => g.id === state.shopGroup)
      : groupsWithItems;
    return `<div class="container db-shop db-shop-fast">
      <header class="db-shop-intro db-intro-small"><div class="eyebrow">DIAMANT BLEU / ${esc(REGIONS[state.region]?.name || "COLLECTIONS")}</div>
      <h1 class="page-title">La <em>boutique</em></h1><p>Les produits d'abord, les catégories pour affiner.</p></header>
      <nav class="db-fast-tabs" aria-label="Collections principales">
        <button class="db-fast-tab ${!state.shopGroup ? "active" : ""}" type="button" data-shop-reset aria-pressed="${!state.shopGroup}"><span class="db-tab-gem" aria-hidden="true">✦</span><span>Tout voir</span><b>${all.length}</b></button>
        ${SHOP_GROUPS.map(renderShopGroupCard).join("")}</nav>
      <div class="db-fast-categories">${shownGroups.map(renderShopSection).join("")}</div>
      ${renderEmptyShopCategories(state.shopGroup ? SHOP_GROUPS.filter((g) => g.id === state.shopGroup) : SHOP_GROUPS)}
      <div class="db-shop-tools db-tools-fast"><div class="shop-toolbar">
        <div class="search-field"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></svg>
          <input id="shop-search" type="search" autocomplete="off" placeholder="Rechercher une pièce, une farm…" value="${esc(state.query)}" aria-label="Rechercher un produit"></div>
        <select class="form-select" id="shop-sort" aria-label="Trier les produits">
          <option value="recent" ${state.sort === "recent" ? "selected" : ""}>Derniers ajouts</option>
          <option value="featured" ${state.sort === "featured" ? "selected" : ""}>À la une</option>
          <option value="price_up" ${state.sort === "price_up" ? "selected" : ""}>Prix croissant</option>
          <option value="price_down" ${state.sort === "price_down" ? "selected" : ""}>Prix décroissant</option>
          <option value="az" ${state.sort === "az" ? "selected" : ""}>Nom A à Z</option>
        </select></div></div>
      <section id="shop-results" class="db-shop-results db-results-fast" tabindex="-1" aria-label="Produits disponibles"></section>
    </div>`;
  }
  function updateShopResults() {
    const el = $("#shop-results");
    if (!el) return;
    const all = filteredProducts();
    const group = shopGroupById(state.shopGroup);
    const sub =
      shopSubById(state.shopGroup, state.shopSubcat) ||
      (state.shopSubcat === "a-classer"
        ? { name: "Autres références à classer" }
        : null);
    const heading = sub?.name || group?.name || "Les pièces disponibles";
    if (!all.length) {
      el.innerHTML = `<header class="db-fast-heading db-result-spotlight"><div><span class="eyebrow">VOTRE SÉLECTION</span><h2>${esc(heading)}</h2></div></header>
        <div class="db-home-soon db-no-products"><strong>${products().length ? "Aucune pièce dans cette sélection" : "Catalogue en préparation"}</strong><p>${products().length ? "Choisissez une autre catégorie ou effacez votre recherche." : "Les produits seront bientôt visibles ici."}</p>${products().length ? '<button type="button" class="db-inline-link" data-shop-reset>VOIR TOUTES LES PIÈCES ↗</button>' : ""}</div>`;
      return;
    }
    if (sub) {
      const base = products().filter(
        (p) =>
          p.shop_group === state.shopGroup && p.shop_sub === state.shopSubcat,
      );
      el.innerHTML = `<header class="db-fast-heading db-result-spotlight"><div><span class="eyebrow">${esc(group?.name || "COLLECTION")}</span><h2>${esc(heading)}</h2><p>${all.length} pièce${all.length > 1 ? "s" : ""}</p></div><button class="db-inline-link" type="button" data-shop-reset>TOUT VOIR ↗</button></header>
        ${shopFarmFilter(base)}<div class="products-grid">${all.map(productCard).join("")}</div>`;
    } else {
      const blocks = [];
      for (const g of SHOP_GROUPS) {
        if (group && group.id !== g.id) continue;
        for (const s of visibleShopSubs(g)) {
          const portion = all.filter(
            (p) => p.shop_group === g.id && p.shop_sub === s.id,
          );
          if (!portion.length) continue;
          blocks.push(`<section class="db-product-lane"><header class="db-product-lane-header"><div><span class="eyebrow">${esc(g.name)} · ${portion.length} pièce${portion.length > 1 ? "s" : ""}</span><h3>${esc(s.name)}</h3></div>
             <button type="button" class="db-inline-link" data-shop-parent="${g.id}" data-shop-subcat="${s.id}">VOIR ↗</button></header>
             <div class="products-grid">${portion.map(productCard).join("")}</div></section>`);
        }
      }
      el.innerHTML = `<div class="db-results-summary"><span>✦ ${all.length} pièce${all.length > 1 ? "s" : ""} disponible${all.length > 1 ? "s" : ""}</span><small>Par collection · sans mélange</small></div>${blocks.join("")}`;
    }
    revealCards();
  }

  function renderFavorites() {
    return `<div class="container"><div class="page-head"><div class="eyebrow">VOTRE SÉLECTION</div><h1 class="page-title">Mes favoris</h1><p>Les pièces qui ont retenu votre attention.</p></div>${collectionGrid(products().filter((p) => state.favorites.has(p.id)))}</div>`;
  }
  function cartLines() {
    return state.cart
      .map((entry) => {
        const p = productById(entry.id),
          v = p?.variants?.[entry.variant];
        return p && v
          ? { ...entry, p, v, subtotal: money(v.price) * entry.qty }
          : null;
      })
      .filter(Boolean);
  }
  function cartTotal() {
    return cartLines().reduce((sum, x) => sum + x.subtotal, 0);
  }
  function deliveryFee() {
    const key = {
      delivery: "delivery_fee",
      pickup: "pickup_fee",
      postal: "postal_fee",
    }[state.checkout.fulfillment];
    return Math.max(0, money(state.catalog.settings?.[key] || 0));
  }
  function renderSummary(checkout = false) {
    const fee = checkout ? deliveryFee() : 0;
    return `<div class="summary glass"><h3>Votre sélection</h3><div class="sum-row"><span>Articles (${state.cart.reduce((n, x) => n + x.qty, 0)})</span><strong>${fmt(cartTotal())}</strong></div>${checkout ? `<div class="sum-row"><span>Frais indicatifs</span><strong>${fmt(fee)}</strong></div>` : ""}<div class="sum-total"><span>Total indicatif</span><span>${fmt(cartTotal() + fee)}</span></div>${!checkout ? `<button class="btn btn-gold btn-block" data-route="checkout" ${state.cart.length ? "" : "disabled"}>FAIRE UNE DEMANDE　→</button>` : ""}<small>Les disponibilités et les prix seront confirmés manuellement après réception de la demande.</small></div>`;
  }
  function renderCart() {
    const lines = cartLines();
    return `<div class="container"><div class="page-head"><div class="eyebrow">VOTRE SÉLECTION</div><h1 class="page-title">Le panier</h1></div>${!lines.length ? empty("Votre écrin est vide", "Ajoutez vos produits préférés au panier.") : `<div class="cart-layout"><div class="cart-list">${lines.map(({ p, v, qty, variant, subtotal }) => `<div class="cart-item"><div class="cart-thumb">${imgOrPlaceholder(p)}</div><div><h3>${esc(p.name)}</h3><p>${esc(v.label)}</p><strong>${fmt(subtotal)}</strong></div><div class="cart-item-right"><button class="remove-btn" data-remove="${esc(p.id)}" data-variant="${variant}">Retirer ✕</button><div class="mini-qty"><button data-cart-qty="-1" data-id="${esc(p.id)}" data-variant="${variant}">−</button>${qty}<button data-cart-qty="1" data-id="${esc(p.id)}" data-variant="${variant}">+</button></div></div></div>`).join("")}<button class="btn btn-outline" data-route="shop">← Continuer mes découvertes</button></div>${renderSummary()}</div>`}</div>`;
  }
  function renderCheckout() {
    if (!cartLines().length)
      return empty("Panier vide", "Ajoute d’abord des produits.");
    return `<div class="container"><div class="page-head"><div class="eyebrow">DERNIÈRE ÉTAPE</div><h1 class="page-title">Finaliser votre demande</h1><p>Votre récapitulatif s'ouvrira directement sur WhatsApp, prêt à être envoyé à la boutique.</p></div><div class="checkout-layout"><form id="checkout-form" class="checkout-fields glass"><div class="eyebrow">01 / MODE DE RÉCEPTION</div><h3>Comment souhaitez-vous recevoir votre sélection ?</h3><div class="radio-options">${[
      ["delivery", "🚚", "Livraison"],
      ["pickup", "📍", "Retrait"],
      ["postal", "📦", "Expédition"],
    ]
      .map(
        ([v, emoji, label]) =>
          `<label class="radio-card"><input name="fulfillment" type="radio" value="${v}" ${state.checkout.fulfillment === v ? "checked" : ""}><b>${emoji}</b>${label}</label>`,
      )
      .join(
        "",
      )}</div><div class="eyebrow">02 / COORDONNÉES</div><div class="field"><label for="cust-name">Nom ou pseudo</label><input class="form-input" name="name" id="cust-name" maxlength="100" required placeholder="Votre nom" value="${esc(state.checkout.name)}"></div><div class="field"><label for="cust-phone">Téléphone de contact</label><input class="form-input" name="phone" id="cust-phone" maxlength="40" required placeholder="Numéro joignable" value="${esc(state.checkout.phone)}"></div><div class="field" id="address-field" ${state.checkout.fulfillment === "pickup" ? "hidden" : ""}><label for="cust-address">Adresse de livraison / expédition</label><textarea class="form-textarea" id="cust-address" name="address" maxlength="500" ${state.checkout.fulfillment === "pickup" ? "" : "required"} placeholder="Adresse, code postal, ville">${esc(state.checkout.address)}</textarea></div><div class="field"><label for="cust-notes">Précisions (facultatif)</label><textarea class="form-textarea" id="cust-notes" name="notes" maxlength="300" placeholder="Précisions de commande">${esc(state.checkout.notes)}</textarea></div><div id="quote-notice" class="notice">💬 WhatsApp s'ouvrira avec votre message prérempli. Vérifiez-le, puis appuyez sur <b>Envoyer</b> dans WhatsApp. <a id="whatsapp-fallback" class="whatsapp-fallback" href="https://wa.me/33671893855" target="_blank" rel="noopener noreferrer" hidden>Si WhatsApp ne s'ouvre pas, toucher ici ↗</a></div><button class="btn btn-gold btn-block" type="submit" id="order-submit">💬 OUVRIR WHATSAPP AVEC MA DEMANDE　✦</button><p class="muted" style="font-size:11px;line-height:1.8">Aucun paiement n'est réalisé ici. La demande n'est transmise que lorsque vous appuyez sur Envoyer dans WhatsApp ; elle doit ensuite être confirmée par la boutique.</p></form><div id="checkout-summary">${renderSummary(true)}</div></div></div>`;
  }
  /* ════════════════════════════════════════════════════════════════
     PAGE INFOS PRESTIGE — avis d'abord, réseaux clairement identifiés.
     Les liens sont lus depuis shopSettings (par région) ; aucune URL inventée.
     ════════════════════════════════════════════════════════════════ */
  function contactButtons() {
    const s = state.catalog.settings || {};
    const networks = [
      {
        name: "WhatsApp",
        key: "contact_whatsapp",
        icon: "💬",
        detail: "Écrivez directement à notre équipe",
        action: "OUVRIR WHATSAPP",
        tone: "whatsapp",
      },
      {
        name: "Telegram",
        key: "contact_telegram",
        icon: "✈️",
        detail: "Retrouvez notre canal ou notre contact",
        action: "OUVRIR TELEGRAM",
        tone: "telegram",
      },
      {
        name: "Instagram",
        key: "contact_instagram",
        icon: "📸",
        detail: "Photos et actualités de la Maison",
        action: "VOIR INSTAGRAM",
        tone: "instagram",
      },
      {
        name: "Signal",
        key: "contact_signal",
        icon: "🔒",
        detail: "Notre contact sur Signal",
        action: "OUVRIR SIGNAL",
        tone: "signal",
      },
      {
        name: "Snapchat",
        key: "contact_snapchat",
        icon: "👻",
        detail: "Suivez nos nouveautés sur Snapchat",
        action: "VOIR SNAPCHAT",
        tone: "snapchat",
      },
    ];
    // Les vrais liens d'abord : tous les réseaux restent identifiables,
    // mais une carte sans adresse ne se présente jamais comme cliquable.
    return networks
      .map((network) => ({ ...network, href: safeUrl(s[network.key] || "") }))
      .sort((a, b) => Number(Boolean(b.href)) - Number(Boolean(a.href)))
      .map(({ name, icon, detail, action, tone, href }) => {
        const body = `<span class="db-social-icon" aria-hidden="true">${icon}</span>
          <span class="db-social-copy"><strong>${name}</strong><small>${detail}</small></span>
          <span class="db-social-action">${href ? `${action} <span aria-hidden="true">↗</span>` : "LIEN À VENIR"}</span>`;
        return href
          ? `<a class="db-social-card db-social-${tone} is-linked reveal" href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${name} : ouvrir le lien externe">${body}</a>`
          : `<div class="db-social-card db-social-${tone} is-pending reveal" aria-label="${name} : lien pas encore disponible">${body}</div>`;
      })
      .join("");
  }
  function renderInfo() {
    const s = state.catalog.settings || {};
    const general = reviewsPreview("general", "");
    const reviewCount = general.length;
    const avg = reviewCount
      ? general.reduce((sum, review) => sum + Number(review.rating || 0), 0) /
        reviewCount
      : null;
    const latest = general[0];
    const regionName = REGIONS[state.region]?.name || "DIAMANT BLEU";
    const countLabel =
      reviewCount === 1 ? "avis général publié" : "avis généraux publiés";
    return `<div class="container db-info-prestige">
      <section class="db-info-reviews-hero reveal" aria-label="Avis clients — accès rapide">
        <div class="db-info-review-intro">
          <span class="db-info-kicker">✦ LA MAISON DIAMANT BLEU · ${esc(regionName)} ✦</span>
          <span class="db-info-review-label"><span aria-hidden="true">★</span> VOTRE AVIS COMPTE</span>
          <h1>Vos avis, <em>notre signature.</em></h1>
          <p>Partagez votre expérience ou découvrez les retours déjà publiés. Chaque avis est soumis à validation avant d'apparaître ici.</p>
          <div class="db-info-review-meta">
            <span class="db-info-review-total"><strong>${reviewCount}</strong><span>${countLabel}</span></span>
            ${avg !== null ? `<span class="db-info-review-average"><strong>★ ${avg.toFixed(1).replace(".", ",")}/5</strong><small>Moyenne des avis publiés</small></span>` : `<span class="db-info-review-average db-info-awaiting"><strong>✧ Vos retours</strong><small>La parole est à vous</small></span>`}
          </div>
          <div class="db-info-review-buttons">
            <button type="button" class="btn btn-gold" data-review-general>⭐ DONNER MON AVIS</button>
            <button type="button" class="btn btn-outline" data-route="reviews">LIRE TOUS LES AVIS <span aria-hidden="true">↗</span></button>
          </div>
        </div>
        <div class="db-info-review-spotlight">
          <span class="db-info-spotlight-title">✦ ${latest ? "UN AVIS DE LA MAISON" : "À VOUS LA PAROLE"}</span>
          ${latest ? `<div class="db-info-review-feature">${renderReviewCard(latest)}</div>` : `<div class="db-info-no-review"><div class="db-info-no-review-stars" aria-hidden="true">☆☆☆☆☆</div><strong>Le premier avis sera peut-être le vôtre.</strong><p>Les témoignages approuvés s'afficheront ici automatiquement.</p><button type="button" class="db-inline-link" data-review-general>LAISSER UN AVIS ↗</button></div>`}
          <span class="db-info-review-trust"><span aria-hidden="true">◆</span> Avis publiés après vérification</span>
        </div>
      </section>

      <section class="db-info-social-section" aria-labelledby="db-info-social-title">
        <header class="db-info-section-head reveal"><div><span class="eyebrow">02 / NOS RÉSEAUX</span><h2 id="db-info-social-title">Restons <em>connectés.</em></h2><p>Choisissez le réseau qui vous convient. Les cartes actives ouvrent directement le contact officiel renseigné pour votre région.</p></div><span class="db-info-section-symbol" aria-hidden="true">↗</span></header>
        <div class="db-info-social-grid">${contactButtons()}</div>
        <p class="db-info-social-footnote">✦ Les cartes marquées « Lien à venir » ne sont pas encore configurées pour cette boutique.</p>
      </section>

      <section class="db-info-about-section" aria-labelledby="db-info-about-title">
        <header class="db-info-section-head reveal"><div><span class="eyebrow">03 / LA MAISON</span><h2 id="db-info-about-title">L'esprit Diamant Bleu.</h2><p>${esc(s.info || "Bienvenue chez Diamant Bleu.")}</p></div></header>
        <div class="db-info-benefits">
          <article class="db-info-benefit glass reveal"><span aria-hidden="true">✧</span><h3>La sélection</h3><p>Des collections organisées et des fiches détaillées pour explorer facilement chaque catégorie.</p></article>
          <article class="db-info-benefit glass reveal"><span aria-hidden="true">◇</span><h3>Le service</h3><p>Retrouvez les modalités de livraison, de retrait ou d'expédition selon votre région.</p></article>
          <article class="db-info-benefit glass reveal"><span aria-hidden="true">✦</span><h3>Le contact</h3><p>Accédez rapidement à nos réseaux officiels et aux informations de la Maison.</p></article>
        </div>
      </section>

      <section class="db-info-faq-section" aria-labelledby="db-info-faq-title">
        <header class="db-info-section-head reveal"><div><span class="eyebrow">04 / QUESTIONS FRÉQUENTES</span><h2 id="db-info-faq-title">Besoin d'une info ?</h2></div></header>
        <div class="db-info-faq-list faq">
          <details><summary>Comment contacter la boutique ?</summary><p>Utilisez les cartes de réseaux ci-dessus. Seules les cartes indiquant « Ouvrir » ou « Voir » disposent d'un lien actif.</p></details>
          <details><summary>Comment laisser un avis ?</summary><p>Appuyez sur « Donner mon avis », choisissez une note et rédigez votre commentaire. Ouvrez la Mini App depuis le bouton du clavier Telegram pour l'envoyer. Il apparaîtra après validation par notre équipe.</p></details>
          <details><summary>Où retrouver les avis sur chaque produit ?</summary><p>Les avis propres à un produit sont consultables depuis sa fiche dans le Shop. Vous pouvez également laisser un avis sur le produit depuis cette fiche.</p></details>
          <details><summary>Comment suivre les nouveautés ?</summary><p>Les derniers ajouts sont présentés sur la page d'accueil, puis classés par collection dans le Shop.</p></details>
        </div>
      </section>
    </div>`;
  }
  function renderError() {
    return `<div class="container"><div class="page-head"><h1 class="page-title">Catalogue indisponible</h1><p>Vérifie les tableaux appData et appDataBretagne de script.js.</p><div class="notice warn error-box">${esc(state.error)}</div><button class="btn btn-outline" id="retry-load">Réessayer</button></div></div>`;
  }
  function navigate(route) {
    if (
      ![
        "home",
        "shop",
        "favorites",
        "cart",
        "checkout",
        "info",
        "reviews",
      ].includes(route)
    )
      route = "home";
    state.route = route;
    render();
    // Rafraîchissement des avis à chaque visite de la page dédiée.
    if (route === "reviews" || route === "info") loadApprovedReviews();
    scrollTo({ top: 0, behavior: "instant" });
    if (!reduceMotion())
      $("#view")?.animate(
        [
          { opacity: 0, transform: "translateY(20px)", filter: "blur(4px)" },
          { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
        ],
        { duration: 540, easing: "cubic-bezier(.16,1,.25,1)" },
      );
    pulse();
  }
  function render() {
    const view = $("#view");
    if (!view) return;
    if (state.loading) {
      view.innerHTML = '<div class="loader">◆　OUVERTURE DE LA MAISON...</div>';
      return;
    }
    if (state.error) {
      view.innerHTML = renderError();
      return;
    }
    const map = {
      home: renderHome,
      shop: renderShop,
      favorites: renderFavorites,
      cart: renderCart,
      checkout: renderCheckout,
      info: renderInfo,
      reviews: renderReviews,
    };
    view.innerHTML = map[state.route]?.() || renderHome();
    document
      .querySelectorAll("[data-route]")
      .forEach((el) =>
        el.classList.toggle("active", el.dataset.route === state.route),
      );
    updateCounts();
    if (state.route === "shop") updateShopResults();
    revealCards();
  }
  function updateCounts() {
    const count = state.cart.reduce((n, x) => n + x.qty, 0);
    for (const id of ["cart-count", "mobile-count"]) {
      const e = $("#" + id);
      if (e) {
        e.textContent = count;
        e.hidden = count === 0;
      }
    }
  }
  function toggleFavorite(id) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      toast("Retiré des favoris");
    } else {
      state.favorites.add(id);
      toast("Ajouté à vos favoris ♡");
    }
    saveLocal();
    if (state.route === "favorites") render();
    else
      document.querySelectorAll("[data-like]").forEach((b) => {
        if (b.dataset.like === id) {
          b.classList.toggle("liked", state.favorites.has(id));
          b.setAttribute(
            "aria-label",
            state.favorites.has(id)
              ? "Retirer des favoris"
              : "Ajouter aux favoris",
          );
        }
      });
  }
  function addToCart(id, variant, qty) {
    const p = productById(id);
    if (!p) return;
    const v = p.variants?.[variant];
    if (!v) return;
    const inCart = state.cart
        .filter((x) => x.id === id)
        .reduce((a, x) => a + x.qty, 0),
      limit = p.stock == null ? Infinity : Number(p.stock);
    if (inCart + qty > limit) {
      toast("Stock insuffisant");
      return;
    }
    const found = state.cart.find((x) => x.id === id && x.variant === variant);
    if (found) found.qty += qty;
    else state.cart.push({ id, variant, qty });
    saveLocal();
    updateCounts();
    toast(`${p.name} ajouté au panier ✦`);
    pulse();
  }
  function updateCartQuantity(id, variant, diff) {
    const found = state.cart.find((x) => x.id === id && x.variant === variant);
    if (!found) return;
    const p = productById(id),
      stock = p?.stock == null ? Infinity : Number(p.stock),
      inCart = state.cart
        .filter((x) => x.id === id)
        .reduce((n, x) => n + x.qty, 0);
    if (diff > 0 && inCart >= stock) {
      toast("Stock insuffisant");
      return;
    }
    found.qty += diff;
    if (found.qty <= 0) state.cart = state.cart.filter((x) => x !== found);
    saveLocal();
    render();
  }
  function openProduct(id) {
    const p = productById(id);
    if (!p) return;
    state.activeProduct = id;
    state.activeVariant = 0;
    state.quantity = 1;
    state.galleryIndex = 0;
    renderProductDialog();
    const dialog = $("#product-dialog");
    if (!dialog.open) dialog.showModal();
    pulse();
  }
  function updateModalSelection() {
    const p = productById(state.activeProduct);
    if (!p) return;
    $("#dialog-content")
      ?.querySelectorAll("[data-choice]")
      .forEach((b) => {
        const active = Number(b.dataset.choice) === state.activeVariant;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    const price = $("#modal-price");
    if (price)
      price.textContent = fmt(p.variants?.[state.activeVariant]?.price);
    const qty = $("#modal-quantity");
    if (qty) qty.textContent = String(state.quantity);
    const buy = $("#modal-add");
    if (buy)
      buy.textContent =
        "AJOUTER AU PANIER · " +
        fmt(money(p.variants?.[state.activeVariant]?.price) * state.quantity);
  }
  function showMediaError(video, extra = "") {
    if (!video?.isConnected) return;
    const box = video.closest(".video-shell")?.querySelector(".video-error");
    if (!box) return;
    const mov = /\.mov(?:[?#]|$)/i.test(video.currentSrc || video.src);
    box.textContent =
      extra ||
      (mov
        ? "Cette vidéo .MOV n’est peut-être pas compatible avec ton téléphone. Convertis-la en MP4 H.264 / AAC et modifie le lien dans script.js."
        : "Lecture impossible. Vérifie le lien du fichier et son encodage MP4 H.264 / AAC.");
    box.hidden = false;
    const play = video
      .closest(".video-shell")
      ?.querySelector("[data-play-video]");
    if (play) play.hidden = true;
  }
  async function startProductVideo(button) {
    const video = button.closest(".video-shell")?.querySelector("video");
    if (!video) return;
    button.disabled = true;
    try {
      video.controls = true;
      await video.play();
      button.hidden = true;
    } catch (error) {
      showMediaError(video);
    } finally {
      button.disabled = false;
    }
  }
  function renderProductDialog() {
    const p = productById(state.activeProduct);
    if (!p) return;
    const medias = mediaOf(p),
      m = medias[state.galleryIndex],
      v = p.variants?.[state.activeVariant];
    const unavailable = p.stock != null && Number(p.stock) <= 0;
    const bestSellerText = String(p.bestSellerVariant || "");
    const productReviews = reviewsPreview("product", p.id);
    const imageFallback = medias.find((x) => x.type === "image")?.url || "";
    const poster = imageFallback ? ` poster="${esc(imageFallback)}"` : "";
    const gallery = m
      ? m.type === "video"
        ? `<div class="video-shell"><video id="active-product-video" class="main-media" controls playsinline webkit-playsinline preload="metadata"${poster} src="${esc(m.url)}"></video><button class="video-play-overlay" data-play-video type="button" aria-label="Lancer la vidéo"><span class="play-disc">▶</span><span>LANCER LA VIDÉO</span></button><p class="video-error" role="alert" hidden></p></div>`
        : `<button class="image-zoom" type="button" data-zoom="${esc(m.url)}" aria-label="Agrandir la photo"><img class="main-media" src="${esc(m.url)}" alt="${esc(p.name)}"><span class="image-zoom-hint">⤢ &nbsp;AGRANDIR</span></button>`
      : '<div class="modal-placeholder">◆</div>';
    const desc = String(p.description || "Découvrez cette pièce.");
    const short = desc.length > 260;
    const description = short
      ? `<p class="description-lead">${esc(desc.slice(0, 220).trim())}…</p><details class="description-fold"><summary>Lire la description complète <span>＋</span></summary><p>${esc(desc)}</p></details>`
      : `<p class="description-lead">${esc(desc)}</p>`;
    const thumbs =
      medias.length > 1
        ? `<div class="gallery-thumbnails" aria-label="Médias du produit">${medias.map((item, i) => `<button type="button" data-gallery-index="${i}" class="gallery-thumb ${i === state.galleryIndex ? "active" : ""}" aria-label="Afficher ${item.type === "video" ? "la vidéo" : "la photo"} ${i + 1}" aria-current="${i === state.galleryIndex}">${item.type === "video" ? `<span class="thumb-play">▶</span>` : `<img src="${esc(item.url)}" alt="" loading="lazy">`}</button>`).join("")}</div>`
        : "";
    $("#dialog-content").innerHTML = `<div class="modal-wrap luxe-modal">
      <div class="modal-gallery"><div class="gallery-stage"><button class="close-dialog" type="button" data-close="product" aria-label="Fermer la fiche">✕</button>${gallery}${medias.length ? `<span class="gallery-index">${String(state.galleryIndex + 1).padStart(2, "0")} <i>/</i> ${String(medias.length).padStart(2, "0")}</span>` : ""}${medias.length > 1 ? `<div class="gallery-arrows"><button type="button" data-gallery="-1" aria-label="Média précédent">‹</button><button type="button" data-gallery="1" aria-label="Média suivant">›</button></div>` : ""}</div>${thumbs}</div>
      <div class="modal-details"><div class="modal-eyebrow">✦ &nbsp; DIAMANT BLEU · ${esc(REGIONS[state.region]?.name || "")}</div><span class="eyebrow">${esc(p.subcategory || catById(p.category_id)?.name || "COLLECTION")}</span><h2>${esc(p.name)}</h2><div class="modal-price-row"><span class="price" id="modal-price">${fmt(v?.price)}</span>${p.badge ? `<span class="modal-badge">✦ ${esc(p.badge)}</span>` : ""}</div><div class="description-wrap">${description}</div><div class="section-divider"></div><div class="eyebrow">CHOISIR UNE VARIANTE</div><div class="variant-grid">${(p.variants || []).map((option, i) => `<button class="variant ${i === state.activeVariant ? "active" : ""}" type="button" data-choice="${i}" aria-pressed="${i === state.activeVariant}">${esc(option.label)}${bestSellerText && normalizeShopText(option.label) === normalizeShopText(bestSellerText) ? '<span class="db-variant-best">★ BEST-SELLER</span>' : ""}<b>${fmt(option.price)}</b></button>`).join("")}</div><div class="eyebrow">QUANTITÉ</div><div class="qty-controls" style="margin-top:12px"><button type="button" data-modal-qty="-1" aria-label="Réduire la quantité">−</button><strong id="modal-quantity">${state.quantity}</strong><button type="button" data-modal-qty="1" aria-label="Augmenter la quantité">+</button><span class="muted" style="font-size:11px">${unavailable ? "Rupture de stock" : p.stock == null ? "Disponible" : `${p.stock} disponible(s)`}</span></div><div class="modal-buy"><button class="btn btn-gold" id="modal-add" type="button" ${unavailable ? "disabled" : ""}>AJOUTER AU PANIER · ${fmt(money(v?.price) * state.quantity)}</button></div><section class="db-product-reviews"><div class="db-product-review-head"><strong>⭐ Avis sur cette pièce (${productReviews.length})</strong><button type="button" class="db-inline-link" data-review-product="${esc(p.id)}">DONNER UN AVIS ↗</button></div>${productReviews.length ? productReviews.slice(0, 3).map(renderReviewCard).join("") : "<small>Aucun avis publié pour le moment.</small>"}</section><small class="modal-fineprint">✦ &nbsp; Le détail fait la différence.</small></div></div>`;
    const video = $("#active-product-video");
    if (video) {
      video.addEventListener("play", () => {
        const btn = video
          .closest(".video-shell")
          ?.querySelector("[data-play-video]");
        if (btn) btn.hidden = true;
        // Donne la priorité au son de la vidéo sans désactiver l'ambiance choisie.
        if (music && !music.paused) music.volume = 0.06;
      });
      video.addEventListener("pause", () => {
        if (music) music.volume = 0.22;
      });
      video.addEventListener("ended", () => {
        if (music) music.volume = 0.22;
      });
      video.addEventListener("error", () => showMediaError(video));
    }
  }
  function closeDialog(name) {
    const el = $("#" + name + "-dialog");
    if (el?.open) el.close();
    if (name === "product" && music) music.volume = 0.22;
  }
  function checkoutValues() {
    const form = $("#checkout-form");
    if (!form) return;
    const f = new FormData(form);
    for (const k of ["name", "phone", "address", "notes", "fulfillment"])
      state.checkout[k] = String(f.get(k) || "");
  }
  function setAddressVisibility() {
    const pickup = state.checkout.fulfillment === "pickup",
      e = $("#address-field");
    if (e) e.hidden = pickup;
    const addr = $("#cust-address");
    if (addr) addr.required = !pickup;
  }
  function makeOrderPayload() {
    const items = cartLines().map(({ p, v, qty }) => ({
      name: String(p.name).slice(0, 100),
      variant: String(v.label).slice(0, 60),
      qty,
      price: money(v.price),
    }));
    return {
      kind: "diamant_bleu_order",
      version: 1,
      region: state.region,
      customer: {
        name: state.checkout.name.trim(),
        phone: state.checkout.phone.trim(),
        address:
          state.checkout.fulfillment === "pickup"
            ? ""
            : state.checkout.address.trim(),
        notes: state.checkout.notes.trim(),
      },
      fulfillment: state.checkout.fulfillment,
      items,
      total: Math.round((cartTotal() + deliveryFee()) * 100) / 100,
    };
  }
  function makeOrderText(order) {
    const mode =
      { delivery: "Livraison", pickup: "Retrait", postal: "Expédition" }[
        order.fulfillment
      ] || order.fulfillment;
    return [
      `💎 DEMANDE · DIAMANT BLEU ${REGIONS[order.region]?.name || ""}`,
      `Client : ${order.customer.name}`,
      `Téléphone : ${order.customer.phone}`,
      `Réception : ${mode}`,
      order.customer.address ? `Adresse : ${order.customer.address}` : "",
      ...order.items.map(
        (x) =>
          `• ${x.qty} × ${x.name} (${x.variant}) · ${fmt(x.price * x.qty)}`,
      ),
      `Total indicatif : ${fmt(order.total)}`,
      order.customer.notes ? `Précisions : ${order.customer.notes}` : "",
      "Sous réserve de confirmation par la boutique.",
    ]
      .filter(Boolean)
      .join("\n");
  }
  async function copyText(text) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {}
    const box = document.createElement("textarea");
    box.value = text;
    box.style.position = "fixed";
    box.style.left = "-9999px";
    document.body.append(box);
    box.select();
    const done = document.execCommand("copy");
    box.remove();
    return done;
  }
  function openWhatsAppOrder(url) {
    // La page GitHub et la Mini App Telegram peuvent ouvrir un lien https://wa.me.
    // WhatsApp n'envoie jamais automatiquement le message : le client confirme l'envoi.
    if (tg && tg.platform !== "unknown" && typeof tg.openLink === "function") {
      try {
        tg.openLink(url);
        return;
      } catch (error) {
        console.warn("Ouverture WhatsApp via Telegram impossible :", error);
      }
    }
    // Ouverture immédiate sur le clic utilisateur, pour éviter les bloqueurs de pop-ups.
    const win = window.open(url, "_blank");
    if (win) {
      try {
        win.opener = null;
      } catch (_) {}
    } else {
      // Alternative si l'ouverture d'une nouvelle fenêtre est bloquée.
      window.location.assign(url);
    }
  }
  function submitOrder(ev) {
    ev.preventDefault();
    checkoutValues();
    const c = state.checkout;
    if (c.name.trim().length < 2 || c.phone.replace(/\D/g, "").length < 6)
      return toast("Renseigne ton nom et ton téléphone");
    if (c.fulfillment !== "pickup" && c.address.trim().length < 8)
      return toast("Indique une adresse complète");
    const order = makeOrderPayload();
    if (!order.items.length) return toast("Panier vide");
    const message = makeOrderText(order);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const fallback = $("#whatsapp-fallback");
    if (fallback) {
      fallback.href = whatsappUrl;
      fallback.hidden = false;
    }
    openWhatsAppOrder(whatsappUrl);
    // On garde le panier tant que WhatsApp n'a pas confirmé un envoi.
    toast("WhatsApp : vérifie le message puis appuie sur Envoyer.");
  }
  async function load() {
    state.loading = true;
    state.error = "";
    render();
    try {
      const d = convertAppData(state.region);
      state.catalog = {
        settings: { ...emptyCatalog.settings, ...(d.settings || {}) },
        categories: d.categories,
        products: d.products,
      };
      state.cart = state.cart.filter(
        (x) =>
          Number.isInteger(x.qty) &&
          x.qty > 0 &&
          Number.isInteger(x.variant) &&
          x.variant >= 0 &&
          productById(x.id)?.variants?.[x.variant],
      );
      const year = $("#year");
      if (year) year.textContent = new Date().getFullYear();
      const ann = $("#announcement-text");
      if (ann) ann.textContent = state.catalog.settings.announcement;
      try {
        tg?.ready();
        tg?.expand();
        tg?.setHeaderColor("#050a16");
        tg?.setBackgroundColor("#050a16");
      } catch {}
    } catch (e) {
      state.error = e.message || "Erreur de lecture du catalogue";
    } finally {
      state.loading = false;
      render();
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-noel-notice-close]")) {
      closeNoelNotification();
      return;
    }
    if (e.target.closest("[data-noel-discover]")) {
      closeNoelNotification();
      if (state.region && state.route !== "home") navigate("home");
      requestAnimationFrame(() =>
        $("#db-noel-offer")?.scrollIntoView({
          behavior: reduceMotion() ? "auto" : "smooth",
          block: "center",
        }),
      );
      return;
    }
    if (e.target.closest("[data-noel-calendar]")) {
      const calendar = $("#db-noel-calendar");
      if (calendar) {
        calendar.open = true;
        calendar.scrollIntoView({
          behavior: reduceMotion() ? "auto" : "smooth",
          block: "nearest",
        });
      }
      return;
    }
    const door = e.target.closest("[data-noel-door]");
    if (door) {
      const num = Number(door.dataset.noelDoor);
      if (state.noelOpened.has(num)) state.noelOpened.delete(num);
      else state.noelOpened.add(num);
      door.classList.toggle("is-open", state.noelOpened.has(num));
      door.setAttribute("aria-pressed", String(state.noelOpened.has(num)));
      door.textContent = state.noelOpened.has(num)
        ? num % 2 === 1
          ? "🍫"
          : "🎁"
        : String(num);
      try {
        localStorage.setItem(
          "db_" + state.region + "_noel_doors",
          JSON.stringify([...state.noelOpened]),
        );
      } catch {}
      return;
    }
    if (e.target.closest("[data-review-general]")) {
      openReviewDialog();
      return;
    }
    const productReviewButton = e.target.closest("[data-review-product]");
    if (productReviewButton) {
      openReviewDialog(productById(productReviewButton.dataset.reviewProduct));
      return;
    }
    if (e.target.closest("[data-close-review]")) {
      $("#review-dialog")?.close();
      return;
    }
    const route = e.target.closest("[data-route]");
    if (route) {
      e.preventDefault();
      navigate(route.dataset.route);
      return;
    }
    const selectGroup = e.target.closest("[data-shop-group]");
    if (selectGroup) {
      const group = selectGroup.dataset.shopGroup;
      if (!shopGroupById(group)) return;
      state.shopGroup = group;
      state.shopSubcat = "";
      state.category = "all";
      state.farm = "all";
      state.query = "";
      navigate("shop");
      requestAnimationFrame(() =>
        $("#shop-results")?.scrollIntoView({
          behavior: reduceMotion() ? "auto" : "smooth",
          block: "start",
        }),
      );
      return;
    }
    const selectSub = e.target.closest("[data-shop-subcat]");
    if (selectSub) {
      const group = selectSub.dataset.shopParent,
        sub = selectSub.dataset.shopSubcat;
      if (
        !(
          shopSubById(group, sub) ||
          (sub === "a-classer" && shopGroupById(group))
        )
      )
        return;
      state.shopGroup = group;
      state.shopSubcat = sub;
      state.category = "all";
      state.farm = "all";
      state.query = "";
      render();
      pulse();
      requestAnimationFrame(() =>
        $("#shop-results")?.scrollIntoView({
          behavior: reduceMotion() ? "auto" : "smooth",
          block: "start",
        }),
      );
      return;
    }
    if (e.target.closest("[data-shop-reset]")) {
      state.shopGroup = "";
      state.shopSubcat = "";
      state.farm = "all";
      state.query = "";
      navigate("shop");
      return;
    }
    const cat = e.target.closest("[data-category]");
    if (cat) {
      const oldCategory = catById(cat.dataset.category);
      const guessHash = /hash|résine|resine|static|frozen/i.test(
        oldCategory?.name || cat.dataset.category,
      );
      state.shopGroup = guessHash ? "hash-premium" : "top-shelf";
      state.shopSubcat = "";
      state.category = "all";
      state.farm = "all";
      state.query = "";
      navigate("shop");
      return;
    }
    const farm = e.target.closest("[data-farm]");
    if (farm) {
      state.farm = farm.dataset.farm;
      render();
      return;
    }
    const like = e.target.closest("[data-like]");
    if (like) {
      e.preventDefault();
      e.stopPropagation();
      toggleFavorite(like.dataset.like);
      return;
    }
    const prod = e.target.closest("[data-product]");
    if (prod) {
      openProduct(prod.dataset.product);
      return;
    }
    const play = e.target.closest("[data-play-video]");
    if (play) {
      startProductVideo(play);
      return;
    }
    const thumb = e.target.closest("[data-gallery-index]");
    if (thumb) {
      state.galleryIndex = Number(thumb.dataset.galleryIndex);
      renderProductDialog();
      return;
    }
    const gallery = e.target.closest("[data-gallery]");
    if (gallery) {
      const p = productById(state.activeProduct),
        count = mediaOf(p).length;
      if (count) {
        state.galleryIndex =
          (state.galleryIndex + Number(gallery.dataset.gallery) + count) %
          count;
        renderProductDialog();
      }
      return;
    }
    const choice = e.target.closest("[data-choice]");
    if (choice) {
      state.activeVariant = Number(choice.dataset.choice);
      updateModalSelection();
      pulse();
      return;
    }
    const mq = e.target.closest("[data-modal-qty]");
    if (mq) {
      const p = productById(state.activeProduct),
        limit = p.stock == null ? 50 : Number(p.stock);
      state.quantity = Math.max(
        1,
        Math.min(limit, 50, state.quantity + Number(mq.dataset.modalQty)),
      );
      updateModalSelection();
      return;
    }
    if (e.target.closest("#modal-add")) {
      addToCart(state.activeProduct, state.activeVariant, state.quantity);
      closeDialog("product");
      return;
    }
    const clos = e.target.closest("[data-close]");
    if (clos) {
      closeDialog(clos.dataset.close);
      return;
    }
    const zoom = e.target.closest("[data-zoom]");
    if (zoom) {
      const uri = safeUrl(zoom.dataset.zoom);
      if (!uri) return;
      $("#media-content").innerHTML =
        `<img src="${esc(uri)}" alt="Aperçu agrandi">`;
      $("#media-dialog").showModal();
      return;
    }
    const remove = e.target.closest("[data-remove]");
    if (remove) {
      state.cart = state.cart.filter(
        (x) =>
          !(
            x.id === remove.dataset.remove &&
            x.variant === Number(remove.dataset.variant)
          ),
      );
      saveLocal();
      render();
      return;
    }
    const cq = e.target.closest("[data-cart-qty]");
    if (cq) {
      updateCartQuantity(
        cq.dataset.id,
        Number(cq.dataset.variant),
        Number(cq.dataset.cartQty),
      );
      return;
    }
    if (e.target.closest("#retry-load")) {
      load();
      return;
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target?.id === "shop-search") {
      state.query = e.target.value;
      updateShopResults();
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target?.id === "shop-sort") {
      state.sort = e.target.value;
      updateShopResults();
    }
    if (e.target?.name === "fulfillment") {
      checkoutValues();
      setAddressVisibility();
      const pane = $("#checkout-summary");
      if (pane) pane.innerHTML = renderSummary(true);
    }
  });
  document.addEventListener("submit", (e) => {
    if (e.target?.id === "checkout-form") submitOrder(e);
    if (e.target?.id === "review-form") submitReview(e);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("[data-product]"))
      openProduct(e.target.dataset.product);
  });
  for (const id of ["product-dialog", "media-dialog", "review-dialog"]) {
    const el = $("#" + id);
    el.addEventListener("click", (ev) => {
      if (ev.target === el) el.close();
    });
    el.addEventListener("close", () => {
      if (id === "product-dialog") {
        el.querySelectorAll("video").forEach((v) => v.pause());
        if (music) music.volume = 0.22;
      }
    });
  }
  // Navigation tactile entre photos/vidéos, sans bloquer les contrôles natifs.
  let swipeStart = null;
  $("#product-dialog").addEventListener(
    "touchstart",
    (ev) => {
      const node = ev.target;
      if (node.closest("video,button,.gallery-thumbnails")) {
        swipeStart = null;
        return;
      }
      if (node.closest(".gallery-stage") && ev.touches.length === 1)
        swipeStart = { x: ev.touches[0].clientX, y: ev.touches[0].clientY };
    },
    { passive: true },
  );
  $("#product-dialog").addEventListener(
    "touchend",
    (ev) => {
      if (!swipeStart || !ev.changedTouches.length) return;
      const dx = ev.changedTouches[0].clientX - swipeStart.x;
      const dy = ev.changedTouches[0].clientY - swipeStart.y;
      swipeStart = null;
      if (Math.abs(dx) < 48 || Math.abs(dy) > Math.abs(dx) * 0.7) return;
      const p = productById(state.activeProduct),
        total = mediaOf(p).length;
      if (total > 1) {
        state.galleryIndex =
          (state.galleryIndex + (dx < 0 ? 1 : -1) + total) % total;
        renderProductDialog();
      }
    },
    { passive: true },
  );
  // Trait de lumière très discret indiquant la progression de la page.
  let progressScheduled = false;
  window.addEventListener(
    "scroll",
    () => {
      if (progressScheduled) return;
      progressScheduled = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const bar = $("#reading-progress");
        if (bar)
          bar.style.transform = `scaleX(${max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0})`;
        progressScheduled = false;
      });
    },
    { passive: true },
  );
  // Animation d'apparition déclenchée à l'entrée du viewport.
  let revealObserver;
  let introInProgress = false;
  function revealCards() {
    if (introInProgress) return;
    if (revealObserver) revealObserver.disconnect();
    document
      .querySelectorAll(
        "#view .section-heading,#view .trust-item,#view .feature-banner,#view .page-head,#view .farm-tile",
      )
      .forEach((el) => el.classList.add("reveal-soft"));
    const els = [
      ...document.querySelectorAll("#view .reveal,#view .reveal-soft"),
    ];
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      els.forEach((e) => e.classList.add("visible"));
      return;
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
      },
      { threshold: 0.08, rootMargin: "0px 0px 40px 0px" },
    );
    els.forEach((el, i) => {
      el.style.setProperty("--reveal-delay", `${Math.min(i % 8, 4) * 65}ms`);
      revealObserver.observe(el);
    });
  }

  const music = $("#luxury-audio");
  let musicEnabled = false;
  function updateMusic() {
    const btn = $("#music-toggle");
    if (!btn) return;
    btn.textContent = musicEnabled && !music.paused ? "♫" : "♪";
    btn.setAttribute("aria-pressed", String(musicEnabled && !music.paused));
    btn.setAttribute(
      "aria-label",
      musicEnabled && !music.paused
        ? "Couper la musique"
        : "Activer la musique",
    );
    btn.title = btn.getAttribute("aria-label");
  }
  async function setMusic(enabled) {
    musicEnabled = enabled;
    try {
      if (enabled) {
        music.volume = 0.22;
        await music.play();
      } else music.pause();
    } catch (e) {
      musicEnabled = false;
      music.pause();
      toast("Appuie sur ♪ pour activer la musique");
    }
    updateMusic();
  }
  $("#music-toggle").addEventListener("click", () => setMusic(!musicEnabled));
  music.addEventListener("pause", updateMusic);
  music.addEventListener("play", updateMusic);

  // Afficher à nouveau le sélecteur pour changer de région, même après la sélection.
  function openSelector() {
    setMusic(false);
    const gate = $("#region-gate");
    gate.classList.remove("is-hidden");
    gate.setAttribute("aria-hidden", "false");
    document.body.classList.add("region-locked");
    state.region = "";
    gate.classList.remove("is-selecting");
    gate
      .querySelectorAll(".region-option")
      .forEach((b) => b.classList.remove("selected"));
    gate.dataset.busy = "";
  }
  $("#change-region").addEventListener("click", openSelector);

  // Réalisé sans vidéo lourde : chaque carreau du logo se réassemble en perspective.
  function createMosaic(region) {
    const grid = $("#intro-mosaic");
    const cols = 7,
      rows = 7,
      fragment = document.createDocumentFragment();
    grid.replaceChildren();
    grid.style.setProperty("--mosaic-image", `url("${REGIONS[region].logo}")`);
    for (let r = 0; r < rows; r++)
      for (let col = 0; col < cols; col++) {
        const tile = document.createElement("span");
        tile.className = "intro-tile";
        tile.style.setProperty("--bx", `${(col * 100) / (cols - 1)}%`);
        tile.style.setProperty("--by", `${(r * 100) / (rows - 1)}%`);
        tile.style.setProperty(
          "--delay",
          `${Math.round((Math.abs(col - 3) + Math.abs(r - 3)) * 43 + ((col * 17 + r * 11) % 60))}ms`,
        );
        tile.style.setProperty("--tx", `${(col - 3) * 48}px`);
        tile.style.setProperty("--ty", `${(r - 3) * 43}px`);
        tile.style.setProperty("--rz", `${(col + r) % 2 ? 24 : -24}deg`);
        fragment.append(tile);
      }
    grid.append(fragment);
  }
  const sleep = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds));
  const reduceMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let openingFinished = false;
  let openingTimer;
  let openingResolve;
  const openingPromise = new Promise((resolve) => {
    openingResolve = resolve;
  });
  function finishOpening() {
    if (openingFinished) return;
    openingFinished = true;
    clearTimeout(openingTimer);
    const opening = $("#opening-cinema"),
      gate = $("#region-gate");
    opening.classList.add("is-finishing");
    gate.classList.add("gate-ready");
    const delay = reduceMotion() ? 0 : 650;
    setTimeout(() => {
      opening.hidden = true;
      opening.setAttribute("aria-hidden", "true");
      openingResolve();
    }, delay);
  }
  // Les petites particules donnent de la profondeur sans utiliser de vidéo en autoplay.
  const stars = $("#cinema-stars");
  for (let i = 0; i < 25; i++) {
    const star = document.createElement("i");
    star.style.setProperty("--sx", `${(i * 67 + 13) % 100}%`);
    star.style.setProperty("--sy", `${(i * 31 + 7) % 100}%`);
    star.style.setProperty("--sd", `${((i * 13) % 20) / 10}s`);
    stars.append(star);
  }
  $("#skip-cinema").addEventListener("click", finishOpening);
  openingTimer = setTimeout(finishOpening, reduceMotion() ? 120 : 2700);

  async function selectRegion(region) {
    const gate = $("#region-gate");
    if (!REGIONS[region] || gate.dataset.busy === "yes") return;
    gate.dataset.busy = "yes";
    const chosen = gate.querySelector(`[data-select-region="${region}"]`);
    chosen?.classList.add("selected");
    gate.classList.add("is-selecting");
    introInProgress = true;
    state.region = region;
    state.route = "home";
    state.category = "all";
    state.farm = "all";
    state.shopGroup = "";
    state.shopSubcat = "";
    state.query = "";
    state.sort = "recent";
    state.favorites = new Set(loadJSON(region + "_favorites") || []);
    state.approvedReviews = [];
    state.noelOpened = new Set(loadJSON(region + "_noel_doors") || []);
    loadApprovedReviews();
    state.cart = loadJSON(region + "_cart") || [];
    state.checkout = {
      fulfillment: "delivery",
      address: "",
      notes: "",
      phone: "",
      name: "",
    };
    document.documentElement.dataset.region = region;
    const logo = REGIONS[region].logo;
    for (const id of ["brand-logo", "footer-logo", "intro-logo"]) {
      const node = $("#" + id);
      if (node) node.src = logo;
    }
    const brand = $("#brand-region");
    if (brand) brand.textContent = REGIONS[region].name;
    const icon = $("#site-icon");
    if (icon) icon.href = logo;
    document.title = "DIAMANT BLEU · " + REGIONS[region].name;
    $("#intro-region-name").textContent = REGIONS[region].name;
    $("#intro-status").textContent =
      region === "bretagne"
        ? "ENTRÉE DANS L’UNIVERS BRETAGNE"
        : "ENTRÉE DANS L’UNIVERS IDF";
    createMosaic(region);
    // API full screen disponible uniquement sur certaines versions/clients Telegram.
    try {
      tg?.ready();
      tg?.expand();
      tg?.setHeaderColor("#050a16");
      tg?.setBackgroundColor("#050a16");
      if (
        tg?.requestFullscreen &&
        (!tg.isVersionAtLeast || tg.isVersionAtLeast("8.0"))
      )
        tg.requestFullscreen();
    } catch (_) {
      /* Le site fonctionne aussi sans plein écran. */
    }
    const intro = $("#intro-screen");
    // Mettre le cinématique au premier plan avant de masquer le sélecteur.
    await sleep(reduceMotion() ? 0 : 220);
    intro.classList.remove("is-revealing");
    intro.classList.add("show");
    intro.setAttribute("aria-hidden", "false");
    gate.classList.add("is-hidden");
    gate.setAttribute("aria-hidden", "true");
    document.body.classList.remove("region-locked");
    try {
      await Promise.all([load(), sleep(reduceMotion() ? 100 : 3150)]);
    } finally {
      $("#intro-status").textContent = "BIENVENUE DANS VOTRE MAISON";
      intro.classList.add("is-revealing");
      document.body.classList.add("shop-just-opened");
      await sleep(reduceMotion() ? 0 : 760);
      intro.classList.remove("show", "is-revealing");
      intro.setAttribute("aria-hidden", "true");
      // Révéler les produits après avoir retiré l'écran cinématique.
      introInProgress = false;
      revealCards();
      if (state.route === "home") scrollTo({ top: 0, behavior: "instant" });
      setTimeout(
        () => document.body.classList.remove("shop-just-opened"),
        reduceMotion() ? 0 : 1500,
      );
      gate.classList.remove("is-selecting");
      gate
        .querySelectorAll(".region-option")
        .forEach((b) => b.classList.remove("selected"));
      gate.dataset.busy = "";
      maybeShowNoelNotification();
    }
  }
  document.querySelectorAll("[data-select-region]").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (openingFinished) selectRegion(btn.dataset.selectRegion);
    }),
  );
  // Pas d'autoplay sonore forcé : les navigateurs Telegram/iOS peuvent le bloquer.
  // La musique se lance uniquement après appui sur le bouton ♪.
  try {
    tg?.ready();
    tg?.expand();
  } catch (_) {}
  const selectedFromLink = new URLSearchParams(location.search).get("region");
  if (selectedFromLink && REGIONS[selectedFromLink])
    openingPromise.then(() => selectRegion(selectedFromLink));
})();

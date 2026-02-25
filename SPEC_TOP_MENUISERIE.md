# SPEC — TOP MENUISERIE (One-page mobile-first, front-end only)

## Structure de la page
Header : Menu de navigation collant (Logo, Accueil, Réalisations, Services, Contact) + CTA "Demander un devis" (scroll vers Contact)

Hero Section :
- Fond texturé bois (CSS pattern/gradient OK)
- Titre : "L'art du bois sur-mesure"
- Sous-titre court
- Bouton CTA : "Demander un devis" (scroll vers Contact)
- Boutons : "Appeler" (tel:+33676952359) et "WhatsApp" (https://wa.me/33676952359)

Section Services :
- 3 cartes : Fabrication de meubles, Pose de parquets, Aménagements extérieurs
- Minimaliste, hover, coins arrondis

Portfolio / Réalisations :
- Grille d’images épurée (placeholders si pas d’images)
- Bonus : lightbox simple au clic

Témoignages :
- Avis clients rassurants (mock data)

Formulaire de Contact :
- Design moderne : Nom, Email, Message
- Validation front : required + email format
- Pas d’envoi réel (préparer Formspree/Netlify Forms)

Footer :
- Coordonnées, réseaux sociaux, mentions légales

## Style visuel
- Palette : brun chaud / beige crème / gris anthracite
- Typographie : Serif (titres) + Sans (texte)
  - Titres : Playfair Display
  - Texte : Inter
- Design : minimaliste, beaucoup d’espaces blancs, coins arrondis, hover sur boutons

## Données
- Nom : TOP MENUISERIE
- Artisan : M. SAKREDIN — Artisan menuisier
- Téléphone : 06 76 95 23 59 (tel:+33676952359)
- Email : top.menuiserie.artisan@gmail.com

## Tech
- React + Vite
- Ajouter TailwindCSS
- Organiser : src/components + src/data
- Single page avec ancres : #accueil #realisations #services #contact
- SEO de base dans index.html : title + meta description + OG tags
- Accessibilité : focus visible, contrastes, aria-label si besoin

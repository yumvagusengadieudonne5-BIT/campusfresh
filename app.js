(() => {
  "use strict";

  const IMAGE_URL = "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1200&q=85";
  const WHATSAPP = "https://wa.me/250798010753";
  const translations = {
    fr: {
      "CampusFresh home": "Accueil CampusFresh", "Main navigation": "Navigation principale", "Open navigation": "Ouvrir la navigation", "Close navigation": "Fermer la navigation",
      "FreshBot assistant": "Assistant FreshBot", "Close chat": "Fermer la conversation", "WhatsApp +250 798 010 753": "Contacter sur WhatsApp +250 798 010 753",
      "Email hello@campusfresh.rw": "Écrire à hello@campusfresh.rw", "Latest order": "Dernière commande", "Phone": "Téléphone",
      "Freshly folded laundry in a bright, welcoming laundry room": "Du linge fraîchement plié dans une buanderie lumineuse",
      "Folded laundry ready for pickup": "Linge plié prêt à être collecté",
      "Full name *": "Nom complet *", "Work email *": "E-mail professionnel *", "Organisation *": "Organisation *",
      "How it works": "Comment ça marche", "About us": "À propos", "About CampusFresh": "À propos de CampusFresh",
      "Made for student life": "Pensé pour la vie étudiante", "Student-first laundry care.": "Une lessive pensée pour les étudiants.",
      "Affordable student pricing": "Des tarifs abordables pour les étudiants", "Reliable laundry care": "Un linge pris en charge avec fiabilité",
      "More time for campus life": "Plus de temps pour la vie sur le campus",
      "Services": "Services", "Pricing": "Tarifs", "For partners": "Partenaires",
      "We are a student-focused laundry service dedicated to making university life easier. We provide affordable, reliable, and convenient washing, drying, and folding services, helping students save time and focus on their studies. Our goal is to keep every student fresh, clean, and confident without the stress of doing laundry.": "Nous sommes un service de blanchisserie pensé pour les étudiants et dédié à simplifier la vie universitaire. Nous proposons des services de lavage, séchage et pliage abordables, fiables et pratiques, afin d’aider les étudiants à gagner du temps et à se concentrer sur leurs études. Notre objectif est que chaque étudiant se sente frais, propre et confiant, sans le stress de la lessive.",
      "Track order": "Suivre une commande", "Book a laundry": "Réserver une lessive", "Become a partner": "Devenir partenaire",
      "Track your order": "Suivre votre commande", "Partner with CampusFresh": "Devenir partenaire de CampusFresh",
      "Switch to dark mode": "Activer le mode sombre", "Switch to light mode": "Activer le mode clair", "Language": "Langue",
      "BIG FRESH ENERGY. BUILT FOR STUDENTS.": "UN GRAND BOL DE FRAÎCHEUR POUR LES ÉTUDIANTS.",
      "Less laundry.": "Moins de lessive.", "More campus life.": "Plus de vie sur le campus.",
      "Fresh clothes. Zero hassle. We collect, wash and deliver — so you can focus on your next big thing.": "Du linge frais, sans souci. Nous collectons, lavons et livrons — pour vous laisser vous concentrer sur l’essentiel.",
      "Student-friendly prices. Clothes treated with care.": "Des prix étudiants. Votre linge est entre de bonnes mains.",
      "Your fresh start is on its way.": "Votre linge frais arrive bientôt.", "Wash. Fold. Delivered.": "Lavé. Plié. Livré.",
      "Made for University of Rwanda life": "Pensé pour la vie à l’Université du Rwanda", "Pickup & delivery in Huye": "Collecte et livraison à Huye",
      "Transparent, per-kg pricing": "Tarifs transparents au kilo", "01 / Laundry, simplified": "01 / La lessive, simplifiée",
      "More time for what matters.": "Plus de temps pour l’essentiel.", "Five simple steps from laundry pile to fresh start.": "Cinq étapes faciles, du panier de linge à la fraîcheur.",
      "Book": "Réserver", "Choose your service, pickup point and time.": "Choisissez votre service, lieu et horaire de collecte.",
      "Collect": "Collecter", "We meet you on campus, right on time.": "Nous vous retrouvons sur le campus à l’heure prévue.",
      "Wash": "Laver", "Your clothes are sorted and washed with care.": "Votre linge est trié et lavé avec soin.",
      "Dry": "Sécher", "Everything is dried and folded fresh.": "Tout est séché et plié avec soin.",
      "Deliver": "Livrer", "We bring your laundry back to campus.": "Nous rapportons votre linge frais sur le campus.",
      "02 / The fresh list": "02 / Nos services", "Care for every kind of load.": "Un soin adapté à chaque lessive.",
      "Clear prices, thoughtful care — all built around campus life.": "Des tarifs clairs et un soin attentif, pensés pour la vie étudiante.",
      "Show all services": "Tous les services", "Standard & care": "Standard et soin",
      "Wash & fold": "Lavage et pliage", "Dry & fold": "Séchage et pliage", "Ironing": "Repassage", "Bedding": "Literie", "Express": "Express",
      "Everyday clothes, washed and neatly folded.": "Vêtements du quotidien lavés et soigneusement pliés.",
      "A quick refresh for clothes that need a dry.": "Un séchage rapide pour rafraîchir vos vêtements.",
      "Crisp, ready-to-wear clothes for the week.": "Des vêtements repassés, prêts pour la semaine.",
      "Fresh sheets and bedding, handled with care.": "Draps et linge de lit frais, traités avec soin.",
      "A faster turnaround when you need it.": "Un délai plus rapide quand vous en avez besoin.",
      "03 / A plan that fits": "03 / Une formule adaptée", "Good laundry. Honest pricing.": "Un linge impeccable. Des prix honnêtes.",
      "Pick a fresh start that works for your week, or your whole semester.": "Choisissez la formule adaptée à votre semaine ou à votre semestre.",
      "Pay as you go": "À la demande", "A fresh start, when you need it.": "Du linge frais quand vous en avez besoin.",
      "No subscription": "Sans abonnement", "Pickup & delivery included": "Collecte et livraison incluses", "Pay after final weigh-in": "Paiement après pesée finale",
      "Campus weekly": "Campus hebdomadaire", "Your regular weekly reset.": "Votre rendez-vous fraîcheur chaque semaine.",
      "Up to 12 kg each week": "Jusqu’à 12 kg par semaine", "Priority pickup slots": "Créneaux de collecte prioritaires", "Student-friendly routine": "Une routine pensée pour les étudiants",
      "Semester plus": "Plus semestre", "More time for everything else.": "Plus de temps pour tout le reste.",
      "Flexible monthly laundry": "Lessive mensuelle flexible", "Bedding refresh included": "Rafraîchissement du linge de lit inclus", "Best for busy semesters": "Idéal pour les semestres chargés",
      "Most popular": "Le plus populaire", "Choose pay as you go": "Choisir à la demande", "Choose campus weekly": "Choisir Campus hebdomadaire",
      "Choose semester plus": "Choisir Plus semestre", "Track your laundry, every step of the way.": "Suivez votre linge à chaque étape.",
      "Know where your clothes are, without the guesswork.": "Sachez où se trouve votre linge, sans incertitude.",
      "Track your order →": "Suivre ma commande →", "Better student life. Built together.": "Une meilleure vie étudiante. Ensemble.",
      "Let's bring a thoughtful laundry service to the Huye campus community.": "Créons un service de lessive utile pour la communauté du campus de Huye.",
      "Partner with CampusFresh →": "Devenir partenaire de CampusFresh →", "04 / A few fresh answers": "04 / Vos questions",
      "Frequently asked questions.": "Questions fréquentes.", "Everything you need to know before your first pickup.": "Tout ce qu’il faut savoir avant votre première collecte.",
      "How do I book a laundry pickup?": "Comment réserver une collecte de linge ?",
      "Choose “Book a laundry”, pick your service, tell us where and when to collect, then confirm. We'll send your order ID so you can track the pickup.": "Choisissez « Réserver une lessive », sélectionnez le service, le lieu et l’heure de collecte, puis confirmez. Votre numéro de commande vous permettra de suivre votre linge.",
      "How much does laundry cost?": "Combien coûte la lessive ?",
      "Our standard wash & fold is RWF 1,500 per kg. Select a service to see its per-kg rate, and your final total is confirmed after weighing.": "Le lavage et pliage standard coûte 1 500 RWF par kilo. Le total final est confirmé après la pesée.",
      "Where do you collect and deliver?": "Où collectez-vous et livrez-vous ?",
      "We currently serve University of Rwanda, Huye campus, including the main residence gate and other agreed campus pickup points.": "Nous desservons le campus de Huye de l’Université du Rwanda, notamment l’entrée principale des résidences et les points convenus.",
      "When do I pay?": "Quand dois-je payer ?",
      "You can pay at pickup or choose mobile money. The estimated amount is based on your selected service and weight; final weight is confirmed at collection.": "Vous pouvez payer à la collecte ou par mobile money. Le poids final est confirmé lors de la collecte.",
      "Say hello": "Contactez-nous", "WhatsApp": "WhatsApp", "Phone": "Téléphone", "Email": "E-mail", "Location": "Adresse",
      "Huye, Rwanda": "Huye, Rwanda", "Share CampusFresh on X": "Partager CampusFresh sur X", "Share CampusFresh": "Partager CampusFresh", "Twitter / X": "Twitter / X",
      "Less laundry. More campus life.": "Moins de lessive. Plus de vie sur le campus.",
      "Made for University of Rwanda, Huye.": "Pensé pour l’Université du Rwanda, à Huye.",
      "Fresh clothes, zero hassle — right here on campus.": "Du linge frais, sans souci — directement sur le campus.",
      "Fresh starts here.": "La fraîcheur commence ici.", "© 2026 CampusFresh. Fresh starts here.": "© 2026 CampusFresh. La fraîcheur commence ici.", "Operations": "Opérations",
      "← Back to campus life": "← Retour au campus", "← Back to home": "← Retour à l’accueil",
      "Your next fresh start": "Votre prochain départ tout frais", "Let’s take a load off.": "Confiez-nous votre linge.",
      "Sample booking • choose a pickup slot and payment option, then confirm.": "Réservation démo • choisissez un créneau et un mode de paiement, puis confirmez.",
      "01 / Your details": "01 / Vos coordonnées", "Full name": "Nom complet", "Phone number": "Téléphone",
      "Pickup location": "Lieu de collecte", "02 / Your laundry": "02 / Votre linge", "Service": "Service",
      "Estimated weight": "Poids estimé", "3–20 kg · final weight at pickup": "3–20 kg · poids final à la collecte",
      "03 / Pickup & payment": "03 / Collecte et paiement", "Pickup time": "Heure de collecte", "Payment method": "Mode de paiement",
      "Pay at pickup": "Payer à la collecte", "Mobile money": "Mobile money", "Card on delivery": "Carte à la livraison",
      "Tomorrow, 09:00–11:00": "Demain, 09:00–11:00", "Tomorrow, 11:00–13:00": "Demain, 11:00–13:00",
      "Tomorrow, 13:00–15:00": "Demain, 13:00–15:00", "Tomorrow, 15:00–17:00": "Demain, 15:00–17:00",
      "Your fresh plan": "Votre formule fraîcheur", "Wash. Dry. Fold.": "Laver. Sécher. Plier.",
      "48-hour standard service": "Service standard sous 48 h", "24-hour express service": "Service express sous 24 h",
      "Campus pickup & delivery": "Collecte et livraison sur le campus", "Included": "Inclus", "Estimated total": "Total estimé",
      "Final price confirmed after weighing. No charge is made in this prototype.": "Le prix final est confirmé après pesée. Aucun paiement n’est effectué dans cette démo.",
      "Confirm pickup": "Confirmer la collecte", "All set for a fresh start": "Tout est prêt pour un linge frais",
      "You’re on the": "Vous êtes sur la", "pickup list.": "liste de collecte.",
      "Your pickup request is confirmed. We’ll message you before collection.": "Votre demande est confirmée. Nous vous contacterons avant la collecte.",
      "Final weight and payment confirmed at collection.": "Le poids final et le paiement sont confirmés à la collecte.",
      "Fresh, every step of the way": "Votre linge, suivi à chaque étape", "Your laundry.": "Votre linge.",
      "No guessing.": "Sans incertitude.", "Enter the order ID from your booking confirmation. This preview uses sample orders.": "Saisissez le numéro de commande de votre confirmation. Cette démo utilise des commandes exemples.",
      "Find order": "Rechercher", "Pickup scheduled": "Collecte programmée", "Booking confirmed": "Réservation confirmée",
      "Your fresh start is on the list.": "Votre linge est bien enregistré.", "Collection": "Collecte",
      "Meet us at your selected pickup point.": "Retrouvez-nous au point de collecte choisi.",
      "Carefully sorted and washed.": "Trié et lavé avec soin.", "Drying": "Séchage", "Dried and folded with care.": "Séché et plié avec soin.",
      "Ready / Delivered": "Prêt / Livré", "Fresh laundry, back in your hands.": "Votre linge frais est de retour.",
      "Fresh laundry, back in your hands.": "Votre linge frais est de retour.", "Washing": "Lavage", "Ready": "Prêt",
      "Delivered": "Livré", "Scheduled": "Programmé", "At pickup": "À la collecte", "Pending": "En attente", "Paid": "Payé",
      "A campus-sized opportunity": "Une occasion à l’échelle du campus", "Better student life.": "Une meilleure vie étudiante.",
      "Built together.": "Construite ensemble.", "Let’s turn an everyday student challenge into a thoughtful, technology-enabled service.": "Transformons un défi quotidien des étudiants en un service utile et technologique.",
      "University & campus partners": "Partenaires universitaires et campus", "Explore collection points, student access and a supervised pilot.": "Étudions les points de collecte, l’accès étudiant et un projet pilote encadré.",
      "Investors & business partners": "Investisseurs et partenaires commerciaux", "Discuss operating costs, repeat-use demand and a measured path to scale.": "Échangeons sur les coûts, la demande récurrente et une croissance maîtrisée.",
      "Laundry & logistics operators": "Opérateurs de lessive et de logistique", "Bring local expertise to reliable washing and last-mile delivery.": "Mettez votre expertise locale au service du lavage et de la livraison.",
      "Our proposed path": "Notre parcours proposé", "Huye pilot → validate → expand": "Pilote à Huye → valider → étendre",
      "Measure service quality, student retention and unit economics before scaling.": "Mesurons la qualité, la fidélité étudiante et les coûts avant de grandir.",
      "Let’s start a conversation.": "Commençons la conversation.", "Interactive sample • these details are illustrative and no message will be sent.": "Démo interactive • ces informations sont fictives et aucun message ne sera envoyé.",
      "Work email": "E-mail professionnel", "Organisation": "Organisation", "I'm interested in *": "Je suis intéressé(e) par *",
      "I’m interested in *": "Je suis intéressé(e) par *", "Campus partnership": "Partenariat de campus", "Investment": "Investissement",
      "How could we work together? *": "Comment pourrions-nous travailler ensemble ? *",
      "We’d like to explore a Huye pilot, shared pickup points and student outreach.": "Nous aimerions étudier un projet pilote à Huye, des points de collecte communs et la mobilisation des étudiants.",
      "Send partnership inquiry →": "Envoyer la demande de partenariat →", "The next chapter starts here": "Le prochain chapitre commence ici",
      "Thanks. Let’s talk": "Merci. Parlons des", "possibilities.": "possibilités.", "Your partnership inquiry is complete.": "Votre demande de partenariat a bien été enregistrée.",
      "This prototype doesn’t send messages. For a real conversation, reach out on WhatsApp.": "Cette démo n’envoie pas de messages. Pour échanger, contactez-nous sur WhatsApp.",
      "Chat on WhatsApp": "Discuter sur WhatsApp", "Laundry operations": "Opérations de blanchisserie",
      "Huye pilot · Friday, 18 December 2026": "Projet pilote à Huye · Vendredi 18 décembre 2026",
      "View website": "Voir le site", "New order": "Nouvelle commande", "Today’s orders": "Commandes du jour",
      "In progress": "En cours", "Collected today": "Collecté aujourd’hui", "Payments pending": "Paiements en attente",
      "4 campus pickup routes": "4 circuits de collecte", "Collected through to dispatch": "De la collecte à l’expédition",
      "Payments received · sample": "Paiements reçus · démo", "Final totals awaiting payment": "Totaux en attente de paiement",
      "Orders": "Commandes", "Customers": "Clients", "Payments": "Paiements", "Order ID": "N° de commande",
      "Customer": "Client", "Total (RWF)": "Total (RWF)", "Payment": "Paiement", "Status": "Statut", "Action": "Action",
      "Mark ready": "Marquer prêt", "Mark delivered": "Marquer livré", "Delete": "Supprimer", "Delete customer": "Supprimer le client", "Reset payment": "Réinitialiser le paiement",
      "Delete this order and its payment information? This cannot be undone.": "Supprimer cette commande et ses informations de paiement ? Cette action est irréversible.",
      "Delete this customer and all their orders and payments? This cannot be undone.": "Supprimer ce client ainsi que toutes ses commandes et tous ses paiements ? Cette action est irréversible.",
      "Reset this order’s payment to Pending?": "Réinitialiser le paiement de cette commande au statut En attente ?",
      "Order deleted.": "Commande supprimée.", "Customer and related orders deleted.": "Client et commandes associées supprimés.",
      "Payment reset to pending.": "Paiement réinitialisé en attente.", "Order not found.": "Commande introuvable.",
      "Customer not found.": "Client introuvable.", "Payment is already pending.": "Le paiement est déjà en attente.",
      "No orders yet. Create a booking to get started.": "Aucune commande. Créez une réservation pour commencer.",
      "Search by order, customer, or status": "Rechercher par commande, client ou statut", "Search your current list": "Rechercher dans la liste actuelle",
      "No matching results. Try another search.": "Aucun résultat. Essayez une autre recherche.",
      "FreshBot": "FreshBot", "CampusFresh laundry assistant · demo": "Assistant blanchisserie CampusFresh · démo",
      "AI assistant preview": "Aperçu de l’assistant IA", "Ask FreshBot": "Demander à FreshBot",
      "Hi, I’m FreshBot! I can help with laundry, pricing, bookings, pickup points, and order tracking. What can I help you with?": "Bonjour, je suis FreshBot ! Je peux vous aider avec la lessive, les tarifs, les réservations, les points de collecte et le suivi. Que puis-je faire pour vous ?",
      "Choose a quick question": "Choisissez une question", "How do I book?": "Comment réserver ?",
      "What does it cost?": "Combien ça coûte ?", "Where’s my order?": "Où est ma commande ?", "Where do you collect?": "Où collectez-vous ?",
      "Demo replies use local data; no AI provider or live order service is connected.": "Les réponses de cette démo utilisent des données locales ; aucun fournisseur IA ni service de commande en direct n’est connecté.",
      "Chat with the team on WhatsApp ↗": "Écrire à l’équipe sur WhatsApp ↗", "Type your message…": "Écrivez votre message…",
      "Send message": "Envoyer le message", "You asked:": "Vous avez demandé :", "You": "Vous",
      "FreshBot demo": "Démo FreshBot", "Thanks for your message. Ask me about booking, prices, tracking an order, or Huye pickup locations.": "Merci pour votre message. Posez-moi une question sur les réservations, les tarifs, le suivi ou les collectes à Huye.",
      "We couldn’t find order": "Commande introuvable", "Check the ID and try again.": "Vérifiez le numéro et réessayez.",
      "CampusFresh — Less laundry. More campus life.": "CampusFresh — Moins de lessive. Plus de vie sur le campus.",
      "Your full name": "Votre nom complet", "e.g. CF-2050": "ex. CF-2050",
      "Residence, building or campus gate": "Résidence, bâtiment ou entrée du campus"
    },
    rw: {
      "CampusFresh home": "Ahabanza CampusFresh", "Main navigation": "Imiyoborere nyamukuru", "Open navigation": "Fungura imiyoborere", "Close navigation": "Funga imiyoborere",
      "FreshBot assistant": "Umufasha FreshBot", "Close chat": "Funga ikiganiro", "WhatsApp +250 798 010 753": "Twandikire kuri WhatsApp +250 798 010 753",
      "Email hello@campusfresh.rw": "Ohereza kuri hello@campusfresh.rw", "Latest order": "Itumiza riheruka", "Phone": "Telefone",
      "Freshly folded laundry in a bright, welcoming laundry room": "Imyenda imaze kuzingwa iri mu cyumba cyiza cyo kumesamo",
      "Folded laundry ready for pickup": "Imyenda yamaze kuzingwa, yiteguye gutoragurwa",
      "Full name *": "Amazina yose *", "Work email *": "Imeyili y’akazi *", "Organisation *": "Umuryango *",
      "How it works": "Uko bikora", "About us": "Turi bande", "About CampusFresh": "Ibyerekeye CampusFresh",
      "Made for student life": "Byagenewe ubuzima bw’abanyeshuri", "Student-first laundry care.": "Serivisi yo kumesa yita ku banyeshuri.",
      "Affordable student pricing": "Ibiciro byoroheye abanyeshuri", "Reliable laundry care": "Kwita ku myenda byizewe",
      "More time for campus life": "Igihe kinini cyo kwishimira kampusi",
      "Services": "Serivisi", "Pricing": "Ibiciro", "For partners": "Abafatanyabikorwa",
      "We are a student-focused laundry service dedicated to making university life easier. We provide affordable, reliable, and convenient washing, drying, and folding services, helping students save time and focus on their studies. Our goal is to keep every student fresh, clean, and confident without the stress of doing laundry.": "Turi serivisi yo kumesa yita ku banyeshuri, igamije koroshya ubuzima bwa kaminuza. Dutanga serivisi zo kumesa, kumisha no kuzingira zihendutse, zizewe kandi zoroshye, zigafasha abanyeshuri kuzigama igihe no kwibanda ku masomo. Intego yacu ni uko buri munyeshuri agira isuku, akiyumva neza kandi akigirira icyizere, atahangayikishijwe no kumesa.",
      "Track order": "Kurikirana itumiza", "Book a laundry": "Tumiza kumesa", "Become a partner": "Ba umufatanyabikorwa",
      "Track your order": "Kurikirana itumiza ryawe", "Partner with CampusFresh": "Fatanya na CampusFresh",
      "Switch to dark mode": "Hindura ujye mu mwijima", "Switch to light mode": "Hindura ujye mu rumuri", "Language": "Ururimi",
      "BIG FRESH ENERGY. BUILT FOR STUDENTS.": "ISUKU NZIZA. YAGENEWE ABANYESHURI.",
      "Less laundry.": "Kumesa bike.", "More campus life.": "Igihe kinini kuri kaminuza.",
      "Fresh clothes. Zero hassle. We collect, wash and deliver — so you can focus on your next big thing.": "Imyenda isukuye nta ngorane. Turayitora, tukayimesa tukayikugarurira — wowe ukita ku bindi by’ingenzi.",
      "Student-friendly prices. Clothes treated with care.": "Ibiciro by’abanyeshuri. Imyenda yawe tuyitaho.",
      "Your fresh start is on its way.": "Imyenda yawe isukuye iri hafi.", "Wash. Fold. Delivered.": "Meswa. Izingwa. Igezwa.",
      "Made for University of Rwanda life": "Byagenewe ubuzima bwo muri Kaminuza y’u Rwanda", "Pickup & delivery in Huye": "Gutora no kugeza i Huye",
      "Transparent, per-kg pricing": "Ibiciro bisobanutse kuri kilo", "01 / Laundry, simplified": "01 / Kumesa byoroheje",
      "More time for what matters.": "Igihe kinini ku by’ingenzi.", "Five simple steps from laundry pile to fresh start.": "Intambwe eshanu zoroshye uhereye ku myenda kugeza isukuye.",
      "Book": "Tumiza", "Choose your service, pickup point and time.": "Hitamo serivisi, aho dutorera n’igihe.",
      "Collect": "Toragura", "We meet you on campus, right on time.": "Tuzagusanga kuri kampusi ku gihe.",
      "Wash": "Mesa", "Your clothes are sorted and washed with care.": "Imyenda yawe turayitandukanya tukayimesa neza.",
      "Dry": "Yumisha", "Everything is dried and folded fresh.": "Imyenda yose irayuma kandi ikazingwa neza.",
      "Deliver": "Gezaho", "We bring your laundry back to campus.": "Tukugarurira imyenda kuri kampusi.",
      "02 / The fresh list": "02 / Serivisi zacu", "Care for every kind of load.": "Kwita ku bwoko bwose bw’imyenda.",
      "Clear prices, thoughtful care — all built around campus life.": "Ibiciro bisobanutse no kwita ku myenda, bigenewe ubuzima bwa kampusi.",
      "Show all services": "Reba serivisi zose", "Standard & care": "Ibisanzwe n’ubwitonzi",
      "Wash & fold": "Mesa uzinge", "Dry & fold": "Yumisha uzinge", "Ironing": "Tera ipasi", "Bedding": "Imyenda yo ku buriri", "Express": "Byihuse",
      "Everyday clothes, washed and neatly folded.": "Imyenda ya buri munsi imeswa ikazingwa neza.",
      "A quick refresh for clothes that need a dry.": "Kumisha vuba imyenda yawe.",
      "Crisp, ready-to-wear clothes for the week.": "Imyenda iterwe ipasi, yiteguye kwambarwa.",
      "Fresh sheets and bedding, handled with care.": "Imyenda y’uburiri imeshejwe neza.",
      "A faster turnaround when you need it.": "Serivisi yihuse igihe uyikeneye.",
      "03 / A plan that fits": "03 / Guhitamo gahunda", "Good laundry. Honest pricing.": "Kumesa neza. Ibiciro byiza.",
      "Pick a fresh start that works for your week, or your whole semester.": "Hitamo gahunda ikubereye muri iki cyumweru cyangwa muri semester.",
      "Pay as you go": "Igihe bikenewe", "A fresh start, when you need it.": "Imyenda isukuye igihe uyikeneye.",
      "No subscription": "Nta kwiyandikisha", "Pickup & delivery included": "Gutorwa no kugeza birimo", "Pay after final weigh-in": "Ishyura nyuma yo gupima",
      "Campus weekly": "Gahunda ya buri cyumweru", "Your regular weekly reset.": "Kumesa buri cyumweru.",
      "Up to 12 kg each week": "Kugeza kuri kg 12 buri cyumweru", "Priority pickup slots": "Ibihe byihariye byo gutorwa", "Student-friendly routine": "Gahunda y’abanyeshuri",
      "Semester plus": "Semester Plus", "More time for everything else.": "Igihe kinini ku bindi byose.",
      "Flexible monthly laundry": "Kumesa buri kwezi mu buryo bworoshye", "Bedding refresh included": "Kumesa imyenda yo ku buriri birimo", "Best for busy semesters": "Byiza muri semester irimo byinshi",
      "Most popular": "Ikunzwe cyane", "Choose pay as you go": "Hitamo kwishyura ukoresheje serivisi", "Choose campus weekly": "Hitamo gahunda ya buri cyumweru",
      "Choose semester plus": "Hitamo Semester Plus", "Track your laundry, every step of the way.": "Kurikirana imyenda yawe kuri buri ntambwe.",
      "Know where your clothes are, without the guesswork.": "Menya aho imyenda yawe igeze.",
      "Track your order →": "Kurikirana itumiza →", "Better student life. Built together.": "Ubuzima bwiza bw’abanyeshuri. Tubufatanyije.",
      "Let's bring a thoughtful laundry service to the Huye campus community.": "Reka tuzanire kampusi ya Huye serivisi yo kumesa yita ku banyeshuri.",
      "Partner with CampusFresh →": "Fatanya na CampusFresh →", "04 / A few fresh answers": "04 / Ibisubizo ku bibazo",
      "Frequently asked questions.": "Ibibazo bikunze kubazwa.", "Everything you need to know before your first pickup.": "Ibyo ukeneye kumenya mbere yo gutanga imyenda bwa mbere.",
      "How do I book a laundry pickup?": "Natumiza nte gutora imyenda?",
      "Choose “Book a laundry”, pick your service, tell us where and when to collect, then confirm. We'll send your order ID so you can track the pickup.": "Hitamo “Tumiza kumesa”, uhitemo serivisi, utubwire aho n’igihe dutorera, hanyuma wemeze. Tuzakoherereza inomero yo gukurikirana itumiza.",
      "How much does laundry cost?": "Kumesa bigura angahe?",
      "Our standard wash & fold is RWF 1,500 per kg. Select a service to see its per-kg rate, and your final total is confirmed after weighing.": "Kumesa no kuzingira bisanzwe ni RWF 1.500 kuri kilo. Igiciro cya nyuma cyemezwa nyuma yo gupima.",
      "Where do you collect and deliver?": "Mutorera kandi mukageza he?",
      "We currently serve University of Rwanda, Huye campus, including the main residence gate and other agreed campus pickup points.": "Dukorera kuri kampusi ya Huye ya Kaminuza y’u Rwanda, ku marembo y’amacumbi n’ahandi twumvikanye.",
      "When do I pay?": "Nishyura ryari?",
      "You can pay at pickup or choose mobile money. The estimated amount is based on your selected service and weight; final weight is confirmed at collection.": "Ushobora kwishyura igihe dutora cyangwa ukoresheje Mobile Money. Ibiro bya nyuma byemezwa igihe dutora.",
      "Say hello": "Twandikire", "WhatsApp": "WhatsApp", "Phone": "Telefone", "Email": "Imeyili", "Location": "Aho duherereye",
      "Huye, Rwanda": "Huye, Rwanda", "Share CampusFresh on X": "Sangiza CampusFresh kuri X", "Share CampusFresh": "Sangiza CampusFresh", "Twitter / X": "Twitter / X",
      "Less laundry. More campus life.": "Kumesa bike. Igihe kinini kuri kampusi.",
      "Made for University of Rwanda, Huye.": "Byagenewe Kaminuza y’u Rwanda, Huye.",
      "Fresh clothes, zero hassle — right here on campus.": "Imyenda isukuye nta ngorane — hano kuri kampusi.",
      "Fresh starts here.": "Isuku itangirira hano.", "© 2026 CampusFresh. Fresh starts here.": "© 2026 CampusFresh. Isuku itangirira hano.", "Operations": "Imikorere",
      "← Back to campus life": "← Subira kuri kampusi", "← Back to home": "← Subira ahabanza",
      "Your next fresh start": "Tangira isuku nshya", "Let’s take a load off.": "Reka tukorohereze kumesa.",
      "Sample booking • choose a pickup slot and payment option, then confirm.": "Urugero rw’itumiza • hitamo igihe cyo gutora n’uburyo bwo kwishyura, hanyuma wemeze.",
      "01 / Your details": "01 / Amakuru yawe", "Full name": "Amazina yose", "Phone number": "Nimero ya telefone",
      "Pickup location": "Aho dutorera", "02 / Your laundry": "02 / Imyenda yawe", "Service": "Serivisi",
      "Estimated weight": "Ibiro byagereranijwe", "3–20 kg · final weight at pickup": "kg 3–20 · ibiro bya nyuma ni igihe dutora",
      "03 / Pickup & payment": "03 / Gutoragura no kwishyura", "Pickup time": "Igihe cyo gutora", "Payment method": "Uburyo bwo kwishyura",
      "Pay at pickup": "Ishyura igihe dutora", "Mobile money": "Mobile Money", "Card on delivery": "Ikarita igihe tugeza",
      "Tomorrow, 09:00–11:00": "Ejo, 09:00–11:00", "Tomorrow, 11:00–13:00": "Ejo, 11:00–13:00",
      "Tomorrow, 13:00–15:00": "Ejo, 13:00–15:00", "Tomorrow, 15:00–17:00": "Ejo, 15:00–17:00",
      "Your fresh plan": "Gahunda yawe y’isuku", "Wash. Dry. Fold.": "Mesa. Yumisha. Zinga.",
      "48-hour standard service": "Serivisi isanzwe mu masaha 48", "24-hour express service": "Serivisi yihuse mu masaha 24",
      "Campus pickup & delivery": "Gutorera no kugeza kuri kampusi", "Included": "Birimo", "Estimated total": "Amafaranga yagereranijwe",
      "Final price confirmed after weighing. No charge is made in this prototype.": "Igiciro cya nyuma cyemezwa nyuma yo gupima. Nta mafaranga yishyuzwa muri uru rugero.",
      "Confirm pickup": "Emeza gutoragura", "All set for a fresh start": "Byose byiteguye ku isuku nshya",
      "You’re on the": "Uri ku rutonde rwo", "pickup list.": "gutorerwaho.",
      "Your pickup request is confirmed. We’ll message you before collection.": "Icyifuzo cyawe cyemejwe. Tuzakwandikira mbere yo gutora.",
      "Final weight and payment confirmed at collection.": "Ibiro bya nyuma n’ubwishyu byemezwa igihe dutora.",
      "Fresh, every step of the way": "Kurikirana isuku kuri buri ntambwe", "Your laundry.": "Imyenda yawe.",
      "No guessing.": "Menya aho igeze.", "Enter the order ID from your booking confirmation. This preview uses sample orders.": "Andika inomero y’itumiza iri ku butumwa bwo kwemeza. Uru rugero rukoresha amatangazo y’igerageza.",
      "Find order": "Shaka itumiza", "Pickup scheduled": "Gutoragura byateganyijwe", "Booking confirmed": "Itumiza ryemejwe",
      "Your fresh start is on the list.": "Imyenda yawe iri ku rutonde.", "Collection": "Gutoragura",
      "Meet us at your selected pickup point.": "Duhurire aho wahisemo gutorerwa.",
      "Carefully sorted and washed.": "Yatoranyijwe kandi imeswa neza.", "Drying": "Kumisha", "Dried and folded with care.": "Yumishijwe kandi izingwa neza.",
      "Ready / Delivered": "Yiteguye / Yagejejwe", "Fresh laundry, back in your hands.": "Imyenda yawe isukuye irakugarukira.",
      "Washing": "Kumesa", "Ready": "Yiteguye", "Delivered": "Yagejejwe", "Scheduled": "Byateganyijwe",
      "At pickup": "Igihe cyo gutora", "Pending": "Birategerejwe", "Paid": "Yishyuwe",
      "A campus-sized opportunity": "Amahirwe kuri kampusi", "Better student life.": "Ubuzima bwiza bw’abanyeshuri.",
      "Built together.": "Twubakane.", "Let’s turn an everyday student challenge into a thoughtful, technology-enabled service.": "Reka duhindure ikibazo cya buri munsi serivisi nziza ikoresha ikoranabuhanga.",
      "University & campus partners": "Abafatanyabikorwa ba kaminuza na kampusi", "Explore collection points, student access and a supervised pilot.": "Reba aho gutorera, uburyo abanyeshuri bazayigeraho n’umushinga w’igerageza.",
      "Investors & business partners": "Abashoramari n’abafatanyabikorwa mu bucuruzi", "Discuss operating costs, repeat-use demand and a measured path to scale.": "Ganira ku mafaranga y’imikorere, abakiriya bazagaruka no kwagura serivisi.",
      "Laundry & logistics operators": "Abamesi n’abakora ibijyanye no kugeza ibintu", "Bring local expertise to reliable washing and last-mile delivery.": "Zana ubumenyi bw’iwacu mu kumesa no kugeza imyenda neza.",
      "Our proposed path": "Inzira duteganya", "Huye pilot → validate → expand": "Igerageza i Huye → kwemeza → kwagura",
      "Measure service quality, student retention and unit economics before scaling.": "Pima ireme rya serivisi, uko abanyeshuri bagaruka n’ikiguzi mbere yo kwagura.",
      "Let’s start a conversation.": "Reka tuganire.", "Interactive sample • these details are illustrative and no message will be sent.": "Urugero rw’imikorere • aya makuru ni urugero gusa kandi nta butumwa buzoherezwa.",
      "Work email": "Imeyili y’akazi", "Organisation": "Umuryango", "I'm interested in *": "Nshishikajwe na *",
      "I’m interested in *": "Nshishikajwe na *", "Campus partnership": "Ubufatanye na kampusi", "Investment": "Ishoramari",
      "How could we work together? *": "Twafatanya dute? *",
      "We’d like to explore a Huye pilot, shared pickup points and student outreach.": "Turifuza kuganira ku igerageza i Huye, ahantu ho gutorera hamwe no kumenyekanisha serivisi.",
      "Send partnership inquiry →": "Ohereza ubusabe bw’ubufatanye →", "The next chapter starts here": "Igice gishya gitangiriye hano",
      "Thanks. Let’s talk": "Murakoze. Reka tuganire ku", "possibilities.": "bishoboka.", "Your partnership inquiry is complete.": "Ubusabe bwawe bw’ubufatanye bwakiriwe.",
      "This prototype doesn’t send messages. For a real conversation, reach out on WhatsApp.": "Uru rugero ntirwohereza ubutumwa. Kugira ngo tuganire, twandikire kuri WhatsApp.",
      "Chat on WhatsApp": "Ganira kuri WhatsApp", "Laundry operations": "Imikorere yo kumesa",
      "Huye pilot · Friday, 18 December 2026": "Igerageza i Huye · Ku wa Gatanu, 18 Ukuboza 2026",
      "View website": "Reba urubuga", "New order": "Itumiza rishya", "Today’s orders": "Amatumiza y’uyu munsi",
      "In progress": "Birakorwa", "Collected today": "Yatoraguwe uyu munsi", "Payments pending": "Ubwishyu butegerejwe",
      "4 campus pickup routes": "Inzira 4 zo gutoragura kuri kampusi", "Collected through to dispatch": "Kuva ku gutoragura kugeza kohereza",
      "Payments received · sample": "Ubwishyu bwakiriwe · urugero", "Final totals awaiting payment": "Amafaranga ya nyuma ategereje kwishyurwa",
      "Orders": "Amatumiza", "Customers": "Abakiriya", "Payments": "Ubwishyu", "Order ID": "Inomero y’itumiza",
      "Customer": "Umukiriya", "Total (RWF)": "Igiteranyo (RWF)", "Payment": "Ubwishyu", "Status": "Imiterere", "Action": "Igikorwa",
      "Mark ready": "Shyira ko byiteguye", "Mark delivered": "Shyira ko byagejejwe", "Delete": "Siba", "Delete customer": "Siba umukiriya", "Reset payment": "Ongera ushyire ubwishyu ku rutonde",
      "Delete this order and its payment information? This cannot be undone.": "Siba iri tumiza n’amakuru yaryo y’ubwishyu? Iki gikorwa ntigisubizwa inyuma.",
      "Delete this customer and all their orders and payments? This cannot be undone.": "Siba uyu mukiriya n’amatumiza ye yose hamwe n’ubwishyu? Iki gikorwa ntigisubizwa inyuma.",
      "Reset this order’s payment to Pending?": "Ongera ushyire ubwishyu bw’iri tumiza ku rutonde rw’ubutegerejwe?",
      "Order deleted.": "Itumiza ryasibwe.", "Customer and related orders deleted.": "Umukiriya n’amatumiza afitanye na we byasibwe.",
      "Payment reset to pending.": "Ubwishyu bwashyizwe ku butegerejwe.", "Order not found.": "Itumiza ntiryabonetse.",
      "Customer not found.": "Umukiriya ntiyabonetse.", "Payment is already pending.": "Ubwishyu buracyategerejwe.",
      "No orders yet. Create a booking to get started.": "Nta tumiza riraboneka. Kora itumiza kugira ngo utangire.",
      "Search by order, customer, or status": "Shakisha ukoresheje itumiza, umukiriya cyangwa imiterere", "Search your current list": "Shakisha ku rutonde ruriho",
      "No matching results. Try another search.": "Nta bisubizo bihuye. Gerageza gushakisha ukundi.",
      "FreshBot": "FreshBot", "CampusFresh laundry assistant · demo": "Umufasha wo kumesa wa CampusFresh · urugero",
      "AI assistant preview": "Urugero rw’umufasha w’ubwenge", "Ask FreshBot": "Baza FreshBot",
      "Hi, I’m FreshBot! I can help with laundry, pricing, bookings, pickup points, and order tracking. What can I help you with?": "Muraho, ndi FreshBot! Nagufasha kumenya serivisi zo kumesa, ibiciro, gutumiza, aho dutorera no gukurikirana itumiza. Nagufasha iki?",
      "Choose a quick question": "Hitamo ikibazo", "How do I book?": "Natumiza nte?", "What does it cost?": "Bigura angahe?",
      "Where’s my order?": "Itumiza ryanjye rigeze he?", "Where do you collect?": "Mutorera he?",
      "Demo replies use local data; no AI provider or live order service is connected.": "Ibisubizo by’uru rugero bikoresha amakuru abitswe hano; nta mufasha w’ubwenge cyangwa serivisi nyayo y’itumiza bihujwe.",
      "Chat with the team on WhatsApp ↗": "Ganira n’itsinda kuri WhatsApp ↗", "Type your message…": "Andika ubutumwa bwawe…",
      "Send message": "Ohereza ubutumwa", "You asked:": "Wabajije:", "You": "Wowe",
      "FreshBot demo": "Urugero rwa FreshBot", "Thanks for your message. Ask me about booking, prices, tracking an order, or Huye pickup locations.": "Urakoze ku butumwa. Mbaza ibyerekeye gutumiza, ibiciro, gukurikirana itumiza cyangwa aho dutorera i Huye.",
      "We couldn’t find order": "Ntabwo twabonye itumiza", "Check the ID and try again.": "Reba inomero wongere ugerageze.",
      "CampusFresh — Less laundry. More campus life.": "CampusFresh — Kumesa bike. Igihe kinini kuri kampusi.",
      "Your full name": "Amazina yawe yose", "e.g. CF-2050": "Urugero: CF-2050",
      "Residence, building or campus gate": "Icumbi, inyubako cyangwa irembo rya kampusi"
    }
  };
  const services = [
    { id: "wash-fold", name: "Wash & fold", rate: 1500, description: "Everyday clothes, washed and neatly folded.", icon: "◌", category: "standard" },
    { id: "dry-fold", name: "Dry & fold", rate: 1200, description: "A quick refresh for clothes that need a dry.", icon: "☼", category: "standard" },
    { id: "ironing", name: "Ironing", rate: 1000, description: "Crisp, ready-to-wear clothes for the week.", icon: "▱", category: "care" },
    { id: "bedding", name: "Bedding", rate: 2500, description: "Fresh sheets and bedding, handled with care.", icon: "▤", category: "care" },
    { id: "express", name: "Express", rate: 2500, description: "A faster turnaround when you need it.", icon: "ϟ", category: "care" }
  ];
  const plans = [
    { id: "paygo", name: "Pay as you go", price: 1500, description: "A fresh start, when you need it.", features: ["No subscription", "Pickup & delivery included", "Pay after final weigh-in"], weight: 4 },
    { id: "weekly", name: "Campus weekly", price: 18000, description: "Your regular weekly reset.", features: ["Up to 12 kg each week", "Priority pickup slots", "Student-friendly routine"], weight: 12, featured: true },
    { id: "semester", name: "Semester plus", price: 30000, description: "More time for everything else.", features: ["Flexible monthly laundry", "Bedding refresh included", "Best for busy semesters"], weight: 20 }
  ];
  const sampleOrders = [
    { id: "CF-2048", customer: "Jean P.", service: "Wash & fold", total: 6000, payment: "Paid", status: "Washing", location: "Main residence gate", slot: "Today, 09:00–11:00", weight: 4, phone: "" },
    { id: "CF-2050", customer: "Aline M.", service: "Wash & fold", total: 6000, payment: "At pickup", status: "Scheduled", location: "Main residence gate", slot: "Tomorrow, 09:00–11:00", weight: 4, phone: "" },
    { id: "CF-2047", customer: "Diane U.", service: "Express", total: 10000, payment: "Paid", status: "Drying", location: "Huye campus", slot: "Today, 11:00–13:00", weight: 4, phone: "" },
    { id: "CF-2046", customer: "Patrick N.", service: "Bedding", total: 7000, payment: "Pending", status: "Ready", location: "Main residence gate", slot: "Today, 13:00–15:00", weight: 3, phone: "" },
    { id: "CF-2045", customer: "Chantal I.", service: "Wash & fold", total: 4500, payment: "Paid", status: "Delivered", location: "Huye campus", slot: "Yesterday, 09:00–11:00", weight: 3, phone: "" },
    { id: "CF-2044", customer: "Eric K.", service: "Ironing", total: 3000, payment: "Pending", status: "Ready", location: "Main residence gate", slot: "Today, 15:00–17:00", weight: 3, phone: "" }
  ];
  const steps = [
    { title: "Booking confirmed", description: "Your fresh start is on the list." },
    { title: "Collection", description: "Meet us at your selected pickup point." },
    { title: "Washing", description: "Carefully sorted and washed." },
    { title: "Drying", description: "Dried and folded with care." },
    { title: "Ready / Delivered", description: "Fresh laundry, back in your hands." }
  ];
  const storage = {
    read(key, fallback) {
      try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
      } catch (error) {
        console.error(`Unable to read ${key} from localStorage.`, error);
        return fallback;
      }
    },
    write(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        console.error(`Unable to save ${key} to localStorage.`, error);
        toast("Your browser couldn't save this update. Please check available storage.");
        return false;
      }
    }
  };
  let orders = storage.read("campusfresh-orders", sampleOrders);
  if (!Array.isArray(orders)) orders = sampleOrders;
  let inquiries = storage.read("campusfresh-inquiries", []);
  if (!Array.isArray(inquiries)) inquiries = [];
  const savedLanguage = storage.read("campusfresh-language", "en");
  const savedTheme = storage.read("campusfresh-theme", "light");
  const savedChatAnswers = storage.read("campusfresh-chat", []);
  let state = {
    view: "home",
    selectedService: "wash-fold",
    weight: 4,
    pickup: "UR Huye campus · main residence gate",
    slot: "Tomorrow, 09:00–11:00",
    payment: "Pay at pickup",
    plan: "",
    currentOrder: null,
    currentInquiry: null,
    trackingId: "CF-2050",
    trackingError: "",
    serviceFilter: "all",
    partnerInterest: "Campus partnership",
    adminTab: "Orders",
    adminSearch: "",
    chatOpen: false,
    chatAnswers: Array.isArray(savedChatAnswers) ? savedChatAnswers : [],
    language: ["en", "rw", "fr"].includes(savedLanguage) ? savedLanguage : "en",
    theme: savedTheme === "dark" ? "dark" : "light"
  };
  const main = document.querySelector("#main-content");
  const footer = document.querySelector("#site-footer");
  const chatRoot = document.querySelector("#chat-root");
  const nav = document.querySelector(".main-nav");
  const menuToggle = document.querySelector(".menu-toggle");
  let toastTimer;

  function t(value) {
    return translations[state.language]?.[value] || value;
  }
  function sourceText(value) {
    for (const locale of Object.values(translations)) {
      const match = Object.entries(locale).find(([, translated]) => translated === value);
      if (match) return match[0];
    }
    const isWordCharacter = character => character && /[a-z0-9\u00c0-\u024f]/i.test(character);
    for (const locale of Object.values(translations)) {
      const entries = Object.entries(locale).filter(([, translated]) => translated.length > 5).sort((a, b) => b[1].length - a[1].length);
      for (const [english, translated] of entries) {
        let index = value.indexOf(translated);
        while (index !== -1) {
          const before = value[index - 1];
          const after = value[index + translated.length];
          if (!isWordCharacter(before) && !isWordCharacter(after)) {
            return value.slice(0, index) + english + value.slice(index + translated.length);
          }
          index = value.indexOf(translated, index + 1);
        }
      }
    }
    return value;
  }
  function localizeText(value) {
    const source = sourceText(value);
    let output = t(source);
    if (output === source && state.language !== "en") {
      const entries = Object.entries(translations[state.language] || {}).sort((a, b) => b[0].length - a[0].length);
      for (const [english, translated] of entries) output = output.split(english).join(translated);
    }
    return output;
  }
  function syncTheme() {
    const button = document.querySelector("[data-theme-toggle]");
    const isDark = state.theme === "dark";
    document.documentElement.dataset.theme = state.theme;
    document.querySelector('meta[name="theme-color"]').content = isDark ? "#0b1d2b" : "#ffffff";
    if (!button) return;
    button.innerHTML = isDark
      ? '<svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
      : '<svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.4 8.4 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z"/></svg>';
    button.setAttribute("aria-label", t(isDark ? "Switch to light mode" : "Switch to dark mode"));
    button.title = t(isDark ? "Switch to light mode" : "Switch to dark mode");
  }
  function applyTranslations(root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement?.closest(".visitor-text")) continue;
      const current = node.nodeValue.trim();
      const translated = localizeText(current);
      if (current && translated !== current) node.nodeValue = node.nodeValue.replace(current, translated);
    }
    root.querySelectorAll("[placeholder], [aria-label], [title], [alt]").forEach(element => {
      ["placeholder", "aria-label", "title", "alt"].forEach(attribute => {
        if (element.hasAttribute(attribute)) element.setAttribute(attribute, localizeText(element.getAttribute(attribute)));
      });
    });
    root.querySelectorAll(".assistant-reply").forEach((element, index) => {
      const message = state.chatAnswers[index];
      if (message) element.textContent = chatReply(message.question, state.chatAnswers.slice(0, index).map(previous => previous.question));
    });
    root.querySelectorAll("[data-share-x]").forEach(link => {
      const shareText = encodeURIComponent(`${t("Fresh clothes, zero hassle — right here on campus.")} #CampusFresh`);
      link.href = `https://twitter.com/intent/tweet?text=${shareText}`;
    });
    document.documentElement.lang = state.language;
    document.title = t("CampusFresh — Less laundry. More campus life.");
    const languageSelect = document.querySelector("#language-select");
    if (languageSelect) languageSelect.value = state.language;
    syncTheme();
  }
  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }
  function money(value) {
    return Number(value || 0).toLocaleString("en-US");
  }
  function sameCustomer(first, second) {
    const firstPhone = String(first.phone || "").replace(/\D/g, "");
    const secondPhone = String(second.phone || "").replace(/\D/g, "");
    if (firstPhone && secondPhone) return firstPhone === secondPhone;
    return String(first.customer || "").trim().toLocaleLowerCase() === String(second.customer || "").trim().toLocaleLowerCase();
  }
  function activeService() {
    return services.find(service => service.id === state.selectedService) || services[0];
  }
  function cost() {
    return activeService().rate * state.weight;
  }
  function toast(message) {
    const node = document.querySelector("#toast");
    node.textContent = message;
    node.classList.add("visible");
    node.classList.toggle("above-chat", state.chatOpen);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove("visible", "above-chat"), 3000);
  }
  function setView(view) {
    state.view = view;
    state.trackingError = "";
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    main.focus({ preventScroll: true });
  }
  function svgCheck() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>';
  }
  function headerAction(label, view, className = "button button-primary") {
    return `<button type="button" class="${className}" data-view="${view}">${label}</button>`;
  }

  function homeView() {
    const serviceCards = services.map(service => `
      <article class="service-card" data-category="${service.category}" ${state.serviceFilter === "care" && service.category !== "care" ? "hidden" : ""}>
        <div class="service-icon" aria-hidden="true">${service.icon}</div>
        <h3>${service.name}</h3><p>${service.description}</p>
        <div class="service-rate">RWF ${money(service.rate)} / kg</div>
      </article>`).join("");
    const priceCards = plans.map(plan => `
      <article class="price-card ${plan.featured ? "featured" : ""}">
        ${plan.featured ? '<span class="popular-tag">Most popular</span>' : ""}
        <h3>${plan.name}</h3>
        <div class="price">${money(plan.price)} <span>RWF</span></div>
        <div class="price-caption">${plan.description}</div>
        <ul class="price-features">${plan.features.map(feature => `<li>${feature}</li>`).join("")}</ul>
        <button class="button" type="button" data-plan="${plan.id}">Choose ${plan.name.toLowerCase()} <span aria-hidden="true">→</span></button>
      </article>`).join("");
    const howSteps = [
      ["01", "Book", "Choose your service, pickup point and time.", "▣"],
      ["02", "Collect", "We meet you on campus, right on time.", "⌖"],
      ["03", "Wash", "Your clothes are sorted and washed with care.", "◌"],
      ["04", "Dry", "Everything is dried and folded fresh.", "☼"],
      ["05", "Deliver", "We bring your laundry back to campus.", "↗"]
    ];
    return `
      <section class="hero">
        <div class="container hero-grid">
          <div class="hero-copy">
            <div class="hero-pill"><svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.2"/></svg> BIG FRESH ENERGY. BUILT FOR STUDENTS.</div>
            <h1>Less laundry.<span>More campus life.</span></h1>
            <p>Fresh clothes. Zero hassle. We collect, wash and deliver — so you can focus on your next big thing.</p>
            <div class="hero-buttons">
              ${headerAction('Book a laundry <span aria-hidden="true">→</span>', "booking")}
              ${headerAction("Become a partner", "partners", "button button-secondary")}
            </div>
            <div class="trust-note"><svg viewBox="0 0 24 24"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 7.8 7.5 9.5 4.3-1.7 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></svg> Student-friendly prices. Clothes treated with care.</div>
          </div>
          <div class="hero-visual">
            <img src="${IMAGE_URL}" alt="Freshly folded laundry in a bright, welcoming laundry room">
            <div class="hero-float"><span class="hero-float-icon">${svgCheck()}</span><div><strong>Your fresh start is on its way.</strong><small>Wash. Fold. Delivered.</small></div></div>
          </div>
        </div>
      </section>
      <div class="trust-strip"><div class="container">
        <div class="trust-item"><span>✓</span> Made for University of Rwanda life</div>
        <div class="trust-item"><span>✓</span> Pickup & delivery in Huye</div>
        <div class="trust-item"><span>✓</span> Transparent, per-kg pricing</div>
      </div></div>
      <section class="section about-section" id="about-us">
        <div class="container about-layout">
          <div class="about-intro"><span class="eyebrow">About CampusFresh</span><h2>Student-first laundry care.</h2><span class="about-tag">Made for student life</span></div>
          <div class="about-card">
            <p>We are a student-focused laundry service dedicated to making university life easier. We provide affordable, reliable, and convenient washing, drying, and folding services, helping students save time and focus on their studies. Our goal is to keep every student fresh, clean, and confident without the stress of doing laundry.</p>
            <div class="about-values">
              <div><span aria-hidden="true">✓</span><strong>Affordable student pricing</strong></div>
              <div><span aria-hidden="true">✓</span><strong>Reliable laundry care</strong></div>
              <div><span aria-hidden="true">✓</span><strong>More time for campus life</strong></div>
            </div>
          </div>
        </div>
      </section>
      <section class="section" id="how-it-works">
        <div class="container">
          <div class="section-heading"><span class="eyebrow">01 / Laundry, simplified</span><h2>More time for what matters.</h2><p>Five simple steps from laundry pile to fresh start.</p></div>
          <div class="steps-grid">${howSteps.map(([num,title,description,icon]) => `<article class="step-card"><div class="step-number">${num} /</div><div class="step-icon">${icon}</div><h3>${title}</h3><p>${description}</p></article>`).join("")}</div>
        </div>
      </section>
      <section class="section services-section" id="services">
        <div class="container">
          <div class="section-topline"><div class="section-heading"><span class="eyebrow">02 / The fresh list</span><h2>Care for every kind of load.</h2><p>Clear prices, thoughtful care — all built around campus life.</p></div></div>
          <div class="filter-tabs" role="group" aria-label="Filter laundry services">
            <button type="button" class="filter-tab ${state.serviceFilter === "all" ? "active" : ""}" data-filter="all">Show all services</button>
            <button type="button" class="filter-tab ${state.serviceFilter === "care" ? "active" : ""}" data-filter="care">Standard & care</button>
          </div>
          <div class="services-grid">${serviceCards}</div>
        </div>
      </section>
      <section class="section" id="pricing">
        <div class="container">
          <div class="section-heading"><span class="eyebrow">03 / A plan that fits</span><h2>Good laundry. Honest pricing.</h2><p>Pick a fresh start that works for your week, or your whole semester.</p></div>
          <div class="pricing-grid">${priceCards}</div>
        </div>
      </section>
      <section class="banner banner-dark"><div class="container"><div><h2>Track your laundry, every step of the way.</h2><p>Know where your clothes are, without the guesswork.</p></div>${headerAction('Track your order <span aria-hidden="true">→</span>', "tracking", "button button-light")}</div></section>
      <section class="banner banner-blue"><div class="container"><div><h2>Better student life. Built together.</h2><p>Let's bring a thoughtful laundry service to the Huye campus community.</p></div>${headerAction('Partner with CampusFresh <span aria-hidden="true">→</span>', "partners", "button button-light")}</div></section>
      <section class="section"><div class="container faq-layout">
        <div class="section-heading"><span class="eyebrow">04 / A few fresh answers</span><h2>Frequently asked questions.</h2><p>Everything you need to know before your first pickup.</p></div>
        <div class="faq-list">
          <details><summary>How do I book a laundry pickup?</summary><p>Choose your service, tell us where and when to collect, then confirm. We'll send your order ID so you can track the pickup.</p></details>
          <details><summary>How much does laundry cost?</summary><p>Our standard wash & fold is RWF 1,500 per kg. Select a service to see its per-kg rate, and your final total is confirmed after weighing.</p></details>
          <details><summary>Where do you collect and deliver?</summary><p>We currently serve University of Rwanda, Huye campus, including the main residence gate and other agreed campus pickup points.</p></details>
          <details><summary>When do I pay?</summary><p>You can pay at pickup or choose mobile money. The estimated amount is based on your selected service and weight; final weight is confirmed at collection.</p></details>
        </div>
      </div></section>`;
  }

  function bookingView() {
    const service = activeService();
    const serviceOptions = services.map(item => `<option value="${item.id}" ${item.id === state.selectedService ? "selected" : ""}>${item.name} · RWF ${money(item.rate)} / kg</option>`).join("");
    return `<section class="page-shell"><div class="booking-shell">
      <button type="button" class="back-link" data-view="home">← Back to campus life</button>
      <div class="eyebrow">Your next fresh start</div><h1 class="page-title">Let’s take a load off.</h1>
      <p class="page-intro">Sample booking • choose a pickup slot and payment option, then confirm.</p>
      <div class="booking-layout">
        <form class="form-card" id="booking-form">
          <section class="form-section"><h2>01 / Your details</h2><div class="form-grid">
            <div class="field"><label for="booking-name">Full name</label><input id="booking-name" name="name" autocomplete="name" required placeholder="Your full name" value="Aline Mukamana"></div>
            <div class="field"><label for="booking-phone">Phone number</label><input id="booking-phone" name="phone" type="tel" autocomplete="tel" required placeholder="+250 78X XXX XXX" value="+250 78X XXX XXX"></div>
            <div class="field full"><label for="booking-location">Pickup location</label><input id="booking-location" name="location" required value="${escapeHtml(state.pickup)}" placeholder="Residence, building or campus gate"></div>
          </div></section>
          <section class="form-section"><h2>02 / Your laundry</h2><div class="form-grid">
            <div class="field full"><label for="booking-service">Service</label><select id="booking-service" name="service">${serviceOptions}</select></div>
            <div class="field full"><div class="weight-control"><div><strong>Estimated weight</strong><small>3–20 kg · final weight at pickup</small></div><div class="stepper"><button type="button" data-weight="-1" aria-label="Decrease estimated weight">−</button><span id="weight-value">${state.weight}</span><button type="button" data-weight="1" aria-label="Increase estimated weight">+</button></div></div></div>
          </div></section>
          <section class="form-section"><h2>03 / Pickup & payment</h2><div class="form-grid">
            <div class="field"><label for="booking-slot">Pickup time</label><select id="booking-slot" name="slot">
              ${["Tomorrow, 09:00–11:00","Tomorrow, 11:00–13:00","Tomorrow, 13:00–15:00","Tomorrow, 15:00–17:00"].map(slot => `<option value="${slot}" ${state.slot === slot ? "selected" : ""}>${slot}</option>`).join("")}
            </select></div>
            <div class="field"><label for="booking-payment">Payment method</label><select id="booking-payment" name="payment">
              ${["Pay at pickup","Mobile money","Card on delivery"].map(payment => `<option value="${payment}" ${state.payment === payment ? "selected" : ""}>${payment}</option>`).join("")}
            </select></div>
          </div></section>
        </form>
        <aside class="summary-card" aria-label="Booking price summary">
          <span class="eyebrow">Your fresh plan</span><h2 id="summary-service">${service.name === "Wash & fold" ? "Wash. Dry. Fold." : service.name + "."}</h2>
          <p class="summary-subtitle" id="summary-subtitle">${service.id === "express" ? "24-hour express service" : "48-hour standard service"}</p>
          <img class="summary-photo" src="${IMAGE_URL}" alt="Folded laundry ready for pickup">
          <div class="summary-row"><span>Estimated weight</span><strong><span id="summary-weight">${state.weight}</span> kg</strong></div>
          <div class="summary-row"><span>Campus pickup & delivery</span><strong class="included">Included</strong></div>
          <div class="summary-total"><span>Estimated total</span><strong><small>RWF</small> <span id="summary-total">${money(cost())}</span></strong></div>
          <p class="summary-note">Final price confirmed after weighing. No charge is made in this prototype.</p>
          <button class="button button-primary summary-submit" type="submit" form="booking-form">Confirm pickup <span aria-hidden="true">→</span></button>
        </aside>
      </div>
    </div></section>`;
  }

  function confirmationView() {
    const order = state.currentOrder;
    if (!order) return emptyConfirmation("booking");
    return `<section class="page-shell"><div class="center-success">
      <div class="success-mark">${svgCheck()}</div><p class="success-kicker">All set for a fresh start</p>
      <h1 class="page-title">You’re on the<br>pickup list.</h1>
      <p class="success-description">Your pickup request is confirmed. We’ll message you before collection.</p>
      <article class="success-card"><h2>Order #${escapeHtml(order.id)}</h2><p>${escapeHtml(order.service)} · ${escapeHtml(order.location)}</p><p class="success-emphasis">${escapeHtml(order.slot)}</p>
        <div class="success-total"><span>Estimated total</span><strong>RWF ${money(order.total)}</strong></div>
        <p class="success-footnote">Final weight and payment confirmed at collection.</p>
      </article>
      <div class="success-actions">${headerAction("Track your order", "tracking")} ${headerAction("Back to home", "home", "button button-secondary")}</div>
    </div></section>`;
  }
  function emptyConfirmation(kind) {
    return `<section class="page-shell"><div class="center-success"><div class="success-mark">${svgCheck()}</div><p class="success-kicker">All set for a fresh start</p><h1 class="page-title">You’re on the pickup list.</h1><p class="success-description">Your request is confirmed.</p><div class="success-actions">${headerAction(kind === "booking" ? "Book a laundry" : "For partners", kind === "booking" ? "booking" : "partners")}${headerAction("Back to home", "home", "button button-secondary")}</div></div></section>`;
  }

  function trackingView() {
    const order = orders.find(item => item.id.toUpperCase() === state.trackingId.trim().toUpperCase());
    const progress = { Scheduled: 1, "Pickup scheduled": 1, "Booking confirmed": 0, Collection: 1, Washing: 2, Drying: 3, Ready: 4, Delivered: 4 }[order?.status] ?? 0;
    return `<section class="page-shell"><div class="tracking-shell">
      <button type="button" class="back-link" data-view="home">← Back to home</button>
      <div class="eyebrow">Fresh, every step of the way</div><h1 class="page-title">Your laundry.<br>No guessing.</h1>
      <p class="page-intro">Enter the order ID from your booking confirmation. This preview uses sample orders.</p>
      <form class="tracking-search" id="tracking-form"><label class="visually-hidden" for="tracking-id">Order ID</label><input id="tracking-id" name="orderId" value="${escapeHtml(state.trackingId)}" placeholder="e.g. CF-2050"><button class="button button-primary" type="submit">Find order</button></form>
      ${state.trackingError ? `<div class="notice" role="alert">${escapeHtml(state.trackingError)}</div>` : ""}
      ${order ? `<article class="tracking-card">
        <div class="order-heading"><div class="order-symbol" aria-hidden="true">▦</div><div><h2>Order #${escapeHtml(order.id)}</h2><p>${escapeHtml(order.service)} · ${escapeHtml(order.location)}</p></div></div>
        <div class="status-banner"><strong>${order.status === "Scheduled" ? "Pickup scheduled" : escapeHtml(order.status)}</strong><span>${escapeHtml(order.slot)}</span></div>
        <ol class="timeline">${steps.map((step, index) => {
          const complete = index < progress || (order.status === "Delivered" && index === 4);
          const current = index === progress && order.status !== "Delivered";
          const descriptions = [step.description, order.location ? `Meet us at ${escapeHtml(order.location)}.` : step.description, "Carefully sorted and washed.", "Dried and folded with care.", order.status === "Delivered" ? "Your fresh laundry has been delivered." : "We’ll let you know when it’s ready."];
          return `<li class="${complete ? "complete" : current ? "current" : ""}"><span class="timeline-dot">${complete ? "✓" : current ? "◷" : "◷"}</span><span class="timeline-copy"><strong>${step.title}</strong><span>${descriptions[index]}</span></span></li>`;
        }).join("")}</ol>
      </article>` : ""}
    </div></section>`;
  }

  function partnersView() {
    return `<section class="page-shell"><div class="partner-shell">
      <button type="button" class="back-link" data-view="home">← Back to home</button>
      <div class="partner-layout"><div class="partner-copy">
        <div class="eyebrow">A campus-sized opportunity</div><h1 class="page-title">Better student life.<br>Built together.</h1>
        <p>Let’s turn an everyday student challenge into a thoughtful, technology-enabled service.</p>
        <div class="partner-point"><h3>University & campus partners</h3><p>Explore collection points, student access and a supervised pilot.</p></div>
        <div class="partner-point"><h3>Investors & business partners</h3><p>Discuss operating costs, repeat-use demand and a measured path to scale.</p></div>
        <div class="partner-point"><h3>Laundry & logistics operators</h3><p>Bring local expertise to reliable washing and last-mile delivery.</p></div>
        <div class="proposed-path"><span class="eyebrow">Our proposed path</span><h3>Huye pilot → validate → expand</h3><p>Measure service quality, student retention and unit economics before scaling.</p></div>
      </div>
      <form id="partner-form" class="partner-form"><h2>Let’s start a conversation.</h2>
        <p class="form-disclaimer">Interactive sample • these details are illustrative and no message will be sent.</p>
        <div class="form-grid">
          <div class="field"><label for="partner-name">Full name *</label><input id="partner-name" name="name" required value="Eric N." autocomplete="name"></div>
          <div class="field"><label for="partner-email">Work email *</label><input id="partner-email" name="email" type="email" required value="partnership@example.org" autocomplete="email"></div>
          <div class="field full"><label for="partner-org">Organisation *</label><input id="partner-org" name="organization" required value="Huye student innovation network"></div>
          <div class="field full"><label for="partner-phone">Phone number</label><input id="partner-phone" name="phone" type="tel" placeholder="+250 78X XXX XXX"></div>
          <div class="field full"><span class="field-label">I’m interested in *</span>
            <div class="interest-choices">${["Campus partnership", "Investment", "Operations"].map(value => `<button type="button" class="interest-choice ${state.partnerInterest === value ? "active" : ""}" aria-pressed="${state.partnerInterest === value}" data-interest="${value}">${value}</button>`).join("")}</div>
            <input type="hidden" name="interest" value="${escapeHtml(state.partnerInterest)}">
          </div>
          <div class="field full"><label for="partner-message">How could we work together? *</label><textarea id="partner-message" name="message" required>We’d like to explore a Huye pilot, shared pickup points and student outreach.</textarea></div>
        </div>
        <button type="submit" class="button button-primary">Send partnership inquiry <span aria-hidden="true">→</span></button>
      </form></div>
    </div></section>`;
  }

  function partnerConfirmationView() {
    const inquiry = state.currentInquiry;
    if (!inquiry) return emptyConfirmation("partners");
    return `<section class="page-shell"><div class="center-success">
      <div class="success-mark">${svgCheck()}</div><p class="success-kicker">The next chapter starts here</p>
      <h1 class="page-title">Thanks. Let’s talk<br>possibilities.</h1>
      <p class="success-description">Your partnership inquiry is complete.</p>
      <article class="success-card"><h2>Inquiry #${escapeHtml(inquiry.id)}</h2><p class="success-emphasis">${escapeHtml(inquiry.interest)}</p>
        <p>This prototype doesn’t send messages. For a real conversation, reach out on WhatsApp.</p><strong>+250798010753</strong></article>
      <div class="success-actions"><a class="button button-primary" href="${WHATSAPP}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>${headerAction("Back to home", "home", "button button-secondary")}</div>
    </div></section>`;
  }

  function adminView() {
    const statusesInProgress = ["Scheduled", "Pickup scheduled", "Booking confirmed", "Collection", "Washing", "Drying"];
    const inProgress = orders.filter(order => statusesInProgress.includes(order.status)).length + 5;
    const pending = orders.filter(order => order.payment === "Pending" || order.payment === "At pickup").length;
    const collected = orders.filter(order => order.payment === "Paid").reduce((sum, order) => sum + Number(order.total || 0), 0);
    const sampleCollected = sampleOrders.filter(order => order.payment === "Paid").reduce((sum, order) => sum + order.total, 0);
    const metrics = [
      ["Today’s orders", Math.max(0, 12 + orders.length - sampleOrders.length), "4 campus pickup routes"],
      ["In progress", inProgress, "Collected through to dispatch"],
      ["Collected today", `RWF ${money(collected + 48000 - sampleCollected)}`, "Payments received · sample"],
      ["Payments pending", pending, "Final totals awaiting payment"]
    ];
    const visibleOrders = orders.slice(0, 12);
    const visibleCustomers = visibleOrders.filter((order, index) =>
      visibleOrders.findIndex(candidate => sameCustomer(order, candidate)) === index
    );
    const statusMarkup = status => {
      const tone = ["Delivered", "Ready", "Paid"].includes(status) ? "status-done" :
        ["Scheduled", "Pickup scheduled", "Pending", "At pickup"].includes(status) ? "status-waiting" : "status-progress";
      return `<span class="status-pill ${tone}">${escapeHtml(status)}</span>`;
    };
    const trashIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m3.2 0 .4 13m4.2-13-.4 13"/></svg>';
    const resetIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.8-4L4 9m0 0V4m0 5h5m-5 4a8 8 0 0 0 14.8 4L20 15m0 0v5m0-5h-5"/></svg>';
    const actionButton = (label, attribute, id, danger = false) =>
      `<button type="button" class="table-action${danger ? " table-action-danger" : ""}" ${attribute}="${escapeHtml(id)}">${label === "Reset payment" ? resetIcon : trashIcon}<span>${t(label)}</span></button>`;
    const rows = (state.adminTab === "Customers" ? visibleCustomers : visibleOrders).map(order => {
      const canProgress = order.status === "Washing" || order.status === "Drying" || order.status === "Ready";
      const actionLabel = order.status === "Washing" ? "Mark ready" : order.status === "Drying" ? "Mark ready" : order.status === "Ready" ? "Mark delivered" : "";
      if (state.adminTab === "Customers") {
        return `<tr><td>${escapeHtml(order.customer)}</td><td>${escapeHtml(order.phone || "—")}</td><td>${escapeHtml(order.id)}</td><td>${escapeHtml(order.service)}</td><td>${statusMarkup(order.status)}</td><td>${escapeHtml(order.location)}</td><td>${actionButton("Delete customer", "data-delete-customer", order.id, true)}</td></tr>`;
      }
      if (state.adminTab === "Payments") {
        return `<tr><td>${escapeHtml(order.id)}</td><td>${escapeHtml(order.customer)}</td><td>${order.total ? money(order.total) : "Estimate"}</td><td>${statusMarkup(order.payment)}</td><td>${statusMarkup(order.status)}</td><td>${escapeHtml(order.service)}</td><td>${actionButton("Reset payment", "data-reset-payment", order.id)}</td></tr>`;
      }
      return `<tr><td>${escapeHtml(order.id)}</td><td>${escapeHtml(order.customer)}</td><td>${escapeHtml(order.service)}</td><td>${order.total ? money(order.total) : "Estimate"}</td><td>${statusMarkup(order.payment)}</td><td>${statusMarkup(order.status)}</td><td><div class="table-actions">${canProgress ? `<button type="button" class="table-action" data-progress="${escapeHtml(order.id)}">${actionLabel}</button>` : ""}${actionButton("Delete", "data-delete-order", order.id, true)}</div></td></tr>`;
    }).join("");
    const adminNavItems = [
      ["Orders", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>'],
      ["Customers", '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.4 2.3-5.5 5.5-5.5s5.5 2.1 5.5 5.5M16 5.3a3 3 0 0 1 0 5.8m1 3.5c2.2.5 3.5 2.3 3.5 5.4"/></svg>'],
      ["Payments", '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18m-14 5h4"/></svg>']
    ];
    return `<section class="admin-page"><aside class="admin-sidebar">
      <div class="admin-brand-lockup"><img class="brand-mark admin-logo" src="assets/campusfresh-washer.png" alt=""><div><div class="admin-brand">CampusFresh</div><div class="admin-subtitle">Operations</div></div></div>
      <nav class="admin-nav" aria-label="Operations views">${adminNavItems.map(([item, icon]) => `<button type="button" class="${state.adminTab === item ? "active" : ""}" aria-current="${state.adminTab === item ? "page" : "false"}" data-admin-tab="${item}">${icon}<span>${item}</span></button>`).join("")}</nav>
    </aside>
    <div class="admin-content"><div class="admin-top"><div><h1>Laundry operations</h1><p>Huye pilot · Friday, 18 December 2026</p></div><div class="admin-actions">${headerAction("View website", "home", "button button-secondary")}${headerAction("New order", "booking")}</div></div>
      <div class="metrics-grid">${metrics.map(([label,value,note]) => `<article class="metric-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`).join("")}</div>
      <section class="table-card"><div class="table-heading"><div><h2>${state.adminTab}</h2><p>${state.adminTab === "Orders" ? `Showing ${Math.min(orders.length, 12)} of ${Math.max(12, orders.length)} sample orders · open customer and payment views from the sidebar.` : state.adminTab === "Customers" ? "Recent customers with active and completed laundry orders." : "Payment status across current sample orders."}</p></div><label class="admin-search"><span class="visually-hidden">Search by order, customer, or status</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg><input type="search" data-admin-search placeholder="Search by order, customer, or status" value="${escapeHtml(state.adminSearch)}" aria-label="Search by order, customer, or status"><span id="admin-search-status" role="status" aria-live="polite">Search your current list</span></label></div>
        <div class="table-wrap"><table class="orders-table"><thead><tr>${(state.adminTab === "Orders" ? ["Order ID","Customer","Service","Total (RWF)","Payment","Status","Action"] : state.adminTab === "Customers" ? ["Customer","Phone","Latest order","Service","Status","Location","Action"] : ["Order ID","Customer","Total (RWF)","Payment","Status","Service","Action"]).map(x => `<th>${t(x)}</th>`).join("")}</tr></thead><tbody>${rows || (!state.adminSearch ? `<tr><td colspan="7" class="empty-table">No orders yet. Create a booking to get started.</td></tr>` : "")}<tr data-search-empty hidden><td colspan="7" class="empty-table">No matching results. Try another search.</td></tr></tbody></table></div>
      </section>
    </div></section>`;
  }

  function chatWidget() {
    const questions = [
      ["▣", "How do I book?", "Choose “Book a laundry”, pick your service and campus pickup slot, then confirm. You’ll get an order ID to track your laundry."],
      ["◇", "What does it cost?", "Wash & fold starts at RWF 1,500 per kg. The estimate updates as you choose a service and weight; your final total is confirmed at pickup."],
      ["▦", "Where’s my order?", "Enter your order ID on the Track order page. You can try sample ID CF-2050 or track your latest booking."],
      ["⌖", "Where do you collect?", "We collect and deliver around the University of Rwanda, Huye campus, including the main residence gate."]
    ];
    const answers = state.chatAnswers.map((answer, index) => `
      <div class="chat-bubble visitor"><strong>You</strong><span class="visitor-text">${escapeHtml(answer.question)}</span></div>
      <div class="chat-bubble answer"><strong>FreshBot demo</strong><span class="assistant-reply">${escapeHtml(chatReply(answer.question, state.chatAnswers.slice(0, index).map(previous => previous.question)))}</span></div>`).join("");
    return `<button class="chat-launcher" type="button" data-chat-open ${state.chatOpen ? "hidden" : ""}><span class="chat-launcher-icon">☻</span> Ask FreshBot</button>
      <section class="chat-window" aria-label="FreshBot assistant" ${state.chatOpen ? "" : "hidden"}>
        <header class="chat-header"><div class="chat-title"><span class="chat-icon">☻</span><div><strong>FreshBot</strong><small>CampusFresh laundry assistant · demo</small></div></div><button class="chat-close" type="button" aria-label="Close chat" data-chat-close>×</button></header>
        <div class="chat-content"><div class="chat-bubble"><strong>FreshBot</strong>Hi, I’m FreshBot! I can help with laundry, pricing, bookings, pickup points, and order tracking. What can I help you with?</div>${answers}
          <p class="quick-label">Choose a quick question</p><div class="quick-grid">${questions.map(([icon,question]) => `<button class="quick-question" type="button" data-question="${escapeHtml(question)}"><span>${icon}</span>${question}</button>`).join("")}</div>
        </div><form class="chat-compose" id="chat-form"><label class="visually-hidden" for="chat-message">Send message</label><input id="chat-message" name="message" maxlength="500" required autocomplete="off" placeholder="Type your message…"><button type="submit" aria-label="Send message" title="Send message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 16-8-5.5 16-3.1-6.2L4 12Z"/><path d="M11.4 13.8 20 4"/></svg></button></form>
        <div class="chat-bottom"><small>Demo replies use local data; no AI provider or live order service is connected.</small><a href="${WHATSAPP}" target="_blank" rel="noopener noreferrer">Chat with the team on WhatsApp ↗</a></div>
      </section>`;
  }

  function chatReply(question, history = []) {
    const normalize = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    const normalized = normalize(question);
    const localized = (en, fr, rw) => ({ en, fr, rw }[state.language] || en);
    const matches = pattern => pattern.test(normalized);
    const intents = {
      booking: /book|booking|reserve|reservation|reserver|tumiz/,
      pricing: /price|cost|rate|tarif|cout|coute|prix|combien|igiciro|ibiciro|amafaranga|angahe|how much/,
      services: /\bservices?\b|serivisi/,
      location: /\bwhere\b|collect|pickup|location|\bou\b|torer|he\?|aho|gutor/,
      tracking: /\b(order|track|tracking|status|commande|suivi)\b|itumiza|kurikirana|igeze|where.{0,30}(clothes|laundry|order)/,
      payment: /\bpay\b|payment|mobile money|kwishyura|ubwishyu/,
      complaint: /complain|problem|issue|lost|damage|late|not clean|stain|wrong|unhappy|disappointed|bad service|ikibazo|yangiritse|yatinze/,
      privateData: /password|passcode|pin\b|cvv|security code|card number|numero de carte|code secret|umubare w'ibanga/
    };
    const serviceAliases = {
      "wash-fold": ["wash & fold", "wash and fold", "wash fold", "wash", "lavage et pliage", "mesa uzinge"],
      "dry-fold": ["dry & fold", "dry and fold", "dry fold", "sechage et pliage", "yumisha uzinge"],
      ironing: ["ironing", "iron", "repassage", "tera ipasi"],
      bedding: ["bedding", "literie", "imyenda yo ku buriri"],
      express: ["express", "rapid", "byihuse"]
    };
    const findService = value => {
      const text = normalize(value);
      return services.find(service => serviceAliases[service.id].some(alias => text.includes(normalize(alias))));
    };
    const extractWeight = value => {
      const match = String(value).match(/\b(\d{1,2})\s*(?:kg|kilos?|kilograms?)\b/i) || String(value).match(/^\s*(\d{1,2})\s*$/);
      return match ? Number(match[1]) : null;
    };
    const containsDate = value => /\b(today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|next week|aujourd|demain|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|ejo|uyu munsi|icyumweru gitaha|ku wa|20\d{2})\b/i.test(normalize(value));
    const orderReference = String(question).match(/\bCF-\d+\b/i);
    const order = orderReference && orders.find(item => item.id.toUpperCase() === orderReference[0].toUpperCase());

    if (matches(intents.privateData)) {
      return localized(
        "For your safety, please don’t share passwords, PINs, full card numbers, or security codes here. This demo does not process payments.",
        "Pour votre sécurité, ne partagez pas de mot de passe, code PIN, numéro de carte complet ni code de sécurité ici. Cette démo ne traite pas les paiements.",
        "Ku bw’umutekano wawe, ntusangize hano ijambo ry’ibanga, PIN, inomero yose y’ikarita cyangwa kode y’umutekano. Uru rugero ntirwakira ubwishyu."
      );
    }
    if (matches(intents.complaint)) {
      return localized(
        "I’m sorry you’ve had trouble with your laundry. Please share your order reference and a short description with our team on WhatsApp so they can review it. Please don’t send payment details.",
        "Je suis désolé que vous ayez eu un problème avec votre linge. Envoyez votre numéro de commande et une courte description à notre équipe sur WhatsApp afin qu’elle puisse examiner la situation. Ne partagez pas de données de paiement.",
        "Mbabajwe n’ikibazo wagize kuri serivisi yo kumesa. Ohereza inomero y’itumiza n’igisobanuro kigufi ku itsinda ryacu kuri WhatsApp kugira ngo ribisuzume. Ntutange amakuru y’ubwishyu."
      );
    }
    if (orderReference) {
      if (!order) {
        return localized(
          `I can’t find ${orderReference[0]} in the current demo records. Please check the reference and try again, or contact the team on WhatsApp.`,
          `Je ne trouve pas ${orderReference[0]} dans les commandes de cette démo. Vérifiez le numéro ou contactez l’équipe sur WhatsApp.`,
          `Ntabwo nabonye ${orderReference[0]} mu makuru y’igerageza. Ongera urebe inomero cyangwa wandikire itsinda kuri WhatsApp.`
        );
      }
      return localized(
        `I found order ${order.id}: it is ${t(order.status)}. Service: ${t(order.service)}. Pickup point: ${order.location}. Scheduled slot: ${t(order.slot)}.`,
        `J’ai retrouvé la commande ${order.id} : statut « ${t(order.status)} ». Service : ${t(order.service)}. Collecte : ${order.location}, au créneau ${t(order.slot)}.`,
        `Nabonye itumiza ${order.id}: riri kuri ${t(order.status)}. Serivisi: ${t(order.service)}. Aho dutorera: ${order.location}. Igihe: ${t(order.slot)}.`
      );
    }
    if (matches(intents.tracking)) {
      return localized(
        "I can check the order records available in this demo. What’s your order reference (for example, CF-2050)?",
        "Je peux consulter les commandes disponibles dans cette démo. Quel est votre numéro de commande (par exemple CF-2050) ?",
        "Nshobora kureba amatumiza ari muri uru rugero. Andika inomero y’itumiza ryawe (urugero: CF-2050)."
      );
    }
    if (matches(intents.pricing)) {
      const service = findService(question);
      const plan = plans.find(item => normalized.includes(normalize(item.name)));
      if (service) {
        return localized(
          `${t(service.name)} costs RWF ${money(service.rate)} per kg. Your estimate depends on the selected weight; the final total is confirmed after weighing.`,
          `${t(service.name)} coûte ${money(service.rate)} RWF par kilo. Le montant estimé dépend du poids choisi ; le total final est confirmé après la pesée.`,
          `${t(service.name)} igura RWF ${money(service.rate)} kuri kilo. Igiteranyo kigereranywa hashingiwe ku biro wahisemo; igiciro cya nyuma cyemezwa nyuma yo gupima.`
        );
      }
      if (matches(intents.services)) {
        return localized(
          `We currently list these services: ${services.map(item => t(item.name)).join(", ")}. Which one would you like to know about?`,
          `Voici les services proposés : ${services.map(item => t(item.name)).join(", ")}. Lequel souhaitez-vous découvrir ?`,
          `Dore serivisi dutanga: ${services.map(item => t(item.name)).join(", ")}. Ni iyihe wifuza kumenya?`
        );
      }
      if (plan) {
        return localized(
          `The ${t(plan.name)} price shown on the site is RWF ${money(plan.price)}. Open Pricing to review what the plan includes.`,
          `Le prix de ${t(plan.name)} affiché sur le site est de ${money(plan.price)} RWF. Consultez la section Tarifs pour voir les détails.`,
          `Igiciro cya ${t(plan.name)} kigaragara ku rubuga ni RWF ${money(plan.price)}. Reba ahari Ibiciro kugira ngo umenye ibirimo.`
        );
      }
      const rates = services.map(item => `${t(item.name)}: RWF ${money(item.rate)}/kg`).join("; ");
      return localized(
        `Here are the listed service rates: ${rates}. Your estimate updates with the service and weight you choose.`,
        `Voici les tarifs affichés : ${rates}. Le montant estimé dépend du service et du poids choisis.`,
        `Dore ibiciro bya serivisi: ${rates}. Igiteranyo kigereranywa hashingiwe kuri serivisi n’ibiro wahisemo.`
      );
    }
    if (matches(intents.payment)) {
      return localized(
        `The booking form lists these payment options: ${["Pay at pickup", "Mobile money", "Card on delivery"].map(t).join(", ")}. This demo does not process payments.`,
        `Le formulaire de réservation propose : ${["Pay at pickup", "Mobile money", "Card on delivery"].map(t).join(", ")}. Cette démo ne traite pas les paiements.`,
        `Ifishi y’itumiza igaragaza uburyo bwo kwishyura: ${["Pay at pickup", "Mobile money", "Card on delivery"].map(t).join(", ")}. Uru rugero ntirwakira ubwishyu.`
      );
    }
    if (matches(intents.location)) {
      return localized(
        "We serve the University of Rwanda, Huye campus, including the main residence gate and other pickup points agreed with students. The booking form or our WhatsApp team can confirm a specific point.",
        "Nous desservons le campus de Huye de l’Université du Rwanda, notamment l’entrée principale des résidences et les autres points convenus avec les étudiants. Le formulaire ou notre équipe WhatsApp peut confirmer un point précis.",
        "Dukorera kuri kampusi ya Huye ya Kaminuza y’u Rwanda, harimo ku marembo y’amacumbi n’ahandi abanyeshuri twumvikanye. Ifishi y’itumiza cyangwa itsinda rya WhatsApp byakwemeza ahantu nyirizina."
      );
    }
    if (/^(hi|hello|hey|good morning|good afternoon|bonjour|salut|muraho|mwaramutse)[!. ]*$/.test(normalized)) {
      return localized(
        "Hello! 😊 Welcome to CampusFresh. What can I help you with today?",
        "Bonjour ! 😊 Bienvenue chez CampusFresh. Comment puis-je vous aider aujourd’hui ?",
        "Muraho! 😊 Murakaza neza kuri CampusFresh. Nagufasha iki uyu munsi?"
      );
    }

    const bookingIndex = history.map((message, index) => intents.booking.test(normalize(message)) ? index : -1).filter(index => index >= 0).pop();
    const bookingDetails = bookingIndex === undefined ? [] : history.slice(bookingIndex + 1);
    const bookingInProgress = bookingIndex !== undefined && history.length - bookingIndex <= 8 && !bookingDetails.some(message => {
      const text = normalize(message);
      return !findService(message) && extractWeight(message) === null && !containsDate(message) &&
        /(price|cost|track|order|where|collect|location|payment|complain|problem|issue|hello|hi|bonjour|muraho)/.test(text);
    });
    if (matches(intents.booking) || bookingInProgress) {
      const details = matches(intents.booking) ? [question] : [...bookingDetails, question];
      const reversedDetails = [...details].reverse();
      const service = reversedDetails.map(findService).find(Boolean);
      const weight = reversedDetails.map(extractWeight).find(value => value !== null) ?? null;
      const date = reversedDetails.find(containsDate);
      const isAcknowledgment = message => /^(yes|yeah|yep|no|nope|not quite|thanks|thank you|okay|ok|oui|exactement|non|pas exactement|yego|yemera|ego|oya|sibyo)[!. ]*$/.test(normalize(message));
      const location = reversedDetails.find(message =>
        !findService(message) && extractWeight(message) === null && !containsDate(message) &&
        !intents.booking.test(normalize(message)) && !isAcknowledgment(message)
      );
      const confirmationIsPending = bookingInProgress &&
        bookingDetails.some(findService) &&
        bookingDetails.some(message => extractWeight(message) !== null) &&
        bookingDetails.some(containsDate) &&
        bookingDetails.some(message => !findService(message) && extractWeight(message) === null && !containsDate(message));
      if (confirmationIsPending && /^(yes|yeah|yep|confirm|correct|that's right|oui|exactement|yego|yemera|ego)[!. ]*$/.test(normalized)) {
        return localized(
          "Thanks for confirming. I can’t submit a booking from this demo chat. Please use “Book a laundry” to enter and confirm these details in the booking form.",
          "Merci pour votre confirmation. Cette démo ne peut pas envoyer la réservation. Utilisez « Réserver une lessive » pour saisir et confirmer ces informations dans le formulaire.",
          "Urakoze kubyemeza. Uru rugero ntirushobora kohereza itumiza. Kanda “Tumiza kumesa” kugira ngo wandike kandi wemeze aya makuru mu ifishi."
        );
      }
      if (confirmationIsPending && /^(no|nope|not quite|non|pas exactement|oya|sibyo)[!. ]*$/.test(normalized)) {
        return localized(
          "No problem 😊 Which detail should I change—the service, estimated weight, pickup point, or preferred day?",
          "Pas de problème 😊 Quel détail souhaitez-vous modifier : le service, le poids estimé, le lieu ou le jour de collecte ?",
          "Nta kibazo 😊 Ni iki wahindura: serivisi, ibiro, aho dutorera cyangwa umunsi?"
        );
      }
      if (!service) {
        return localized(
          "I’d be happy to help you book 😊 Which service would you like: wash & fold, dry & fold, ironing, bedding, or express?",
          "Je peux vous aider à réserver 😊 Quel service souhaitez-vous : lavage et pliage, séchage et pliage, repassage, literie ou express ?",
          "Ndagufasha gutumiza 😊 Ni iyihe serivisi ukeneye: kumesa no kuzingira, kumisha no kuzingira, guterera ipasi, kumesa imyenda yo ku buriri, cyangwa serivisi yihuse?"
        );
      }
      if (weight === null) {
        return localized(
          `How many kilograms would you like us to handle? The booking form accepts an estimate from 3 to 20 kg.`,
          `Combien de kilos souhaitez-vous nous confier ? Le formulaire accepte une estimation de 3 à 20 kg.`,
          `Wifuza ko twamesa ibiro bingahe? Ifishi yemera kugereranya kuva kuri kg 3 kugeza kuri kg 20.`
        );
      }
      if (weight < 3 || weight > 20) {
        return localized(
          "The booking form currently accepts an estimated weight from 3 to 20 kg. If your load is outside that range, please check with our team on WhatsApp.",
          "Le formulaire accepte actuellement une estimation de 3 à 20 kg. Si votre charge dépasse cette limite, contactez notre équipe sur WhatsApp.",
          "Ifishi y’itumiza yemera ibiro biri hagati ya kg 3 na kg 20. Niba ibyawe biri hanze y’aho, baza itsinda ryacu kuri WhatsApp."
        );
      }
      if (!location) {
        return localized(
          "Where should we collect your laundry? We serve the Huye campus, including the main residence gate.",
          "Où devons-nous collecter votre linge ? Nous desservons le campus de Huye, notamment l’entrée principale des résidences.",
          "Ni hehe twatorera imyenda yawe? Dukorera kuri kampusi ya Huye, harimo ku marembo y’amacumbi."
        );
      }
      if (!date) {
        return localized(
          "What pickup day and time would you prefer? The booking form shows the available time slots.",
          "Quel jour et quelle heure de collecte préférez-vous ? Le formulaire affiche les créneaux disponibles.",
          "Wifuza ko dutora ryari? Ifishi y’itumiza igaragaza ibihe bihari."
        );
      }
      const estimate = money(service.rate * weight);
      return localized(
        `Here’s the request to review: ${t(service.name)}, about ${weight} kg, pickup at ${location}, on ${date}. The estimate is RWF ${estimate}; the final total is confirmed after weighing. Does that look right? I can’t submit a booking from this demo chat—use “Book a laundry” to review and confirm it.`,
        `Récapitulatif : ${t(service.name)}, environ ${weight} kg, collecte à ${location}, le ${date}. Estimation : ${estimate} RWF ; le total final sera confirmé après pesée. Cela vous convient-il ? Cette démo ne peut pas envoyer la réservation : utilisez « Réserver une lessive » pour la vérifier et la confirmer.`,
        `Dore ibyo wasabye: ${t(service.name)}, hafi ya kg ${weight}, gutorera kuri ${location}, ku ${date}. Igiciro kigereranijwe ni RWF ${estimate}; igiteranyo cya nyuma cyemezwa nyuma yo gupima. Bikwemeze? Uru rugero ntirushobora kohereza itumiza: kanda “Tumiza kumesa” kugira ngo urisuzume kandi uryemeze.`
      );
    }
    const service = findService(question);
    if (service) {
      return localized(
        `${t(service.name)} is listed at RWF ${money(service.rate)} per kg. Would you like help booking it?`,
        `${t(service.name)} est affiché à ${money(service.rate)} RWF par kilo. Souhaitez-vous de l’aide pour réserver ?`,
        `${t(service.name)} igura RWF ${money(service.rate)} kuri kilo. Wifuza ko ngufasha kuyitumiza?`
      );
    }
    return localized(
      "I’m sorry, I didn’t quite catch that. I can help with laundry services, prices, bookings, pickup points, or order tracking. What would you like to know? 😊",
      "Désolé, je n’ai pas bien compris. Je peux vous aider avec les services, les tarifs, les réservations, la collecte ou le suivi. Que souhaitez-vous savoir ? 😊",
      "Mbabarira, sinumvise neza. Nagufasha kuri serivisi zo kumesa, ibiciro, gutumiza, aho dutorera cyangwa gukurikirana itumiza. Wifuza kumenya iki? 😊"
    );
  }
  function addChatAnswer(question) {
    const previousAnswers = state.chatAnswers;
    state.chatAnswers = [...previousAnswers.slice(-19), { question }];
    if (storage.write("campusfresh-chat", state.chatAnswers)) return true;
    state.chatAnswers = previousAnswers;
    return false;
  }

  function footerIcon(name) {
    const icons = {
      whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L4 20l1.2-3.9a8.2 8.2 0 1 1 15-4.4Z"/><path d="M9 8.4c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.2 1.5 2.1 2 .2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-2 .5-1-.2-2.3-.8-3.6-2-1.3-1.2-2.2-2.7-2.4-3.7-.2-.8.1-1.4.5-1.9Z"/></svg>',
      email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
      x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h4.5l11.5 16h-4.5L4 4Z"/><path d="M20 4 8.5 20M4 20l6.5-8"/></svg>',
      phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h3l1.5 4-2 1.5a15 15 0 0 0 6 6l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10.7 19 5 13.3 5 6c0-1.7.8-3 2-3Z"/></svg>',
      location: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>'
    };
    return icons[name];
  }

  function footerView() {
    const shareText = encodeURIComponent(`${t("Fresh clothes, zero hassle — right here on campus.")} #CampusFresh`);
    return `<div class="site-footer"><div class="container">
      <div class="footer-top"><div class="footer-brand"><div class="footer-brand-title"><img class="brand-mark footer-logo" src="assets/campusfresh-washer.png" alt=""><span>CampusFresh</span></div><p>Less laundry. More campus life.<br>Made for University of Rwanda, Huye.</p></div><p>Fresh clothes, zero hassle — right here on campus.</p></div>
      <p class="footer-label">Say hello</p><div class="contact-grid">
        <a class="contact-card" href="${WHATSAPP}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +250 798 010 753"><span class="contact-icon">${footerIcon("whatsapp")}</span><span><small>WhatsApp</small>+250 798 010 753</span><span class="contact-arrow" aria-hidden="true">↗</span></a>
        <a class="contact-card" href="mailto:hello@campusfresh.rw" aria-label="Email hello@campusfresh.rw"><span class="contact-icon">${footerIcon("email")}</span><span><small>Email</small>hello@campusfresh.rw</span><span class="contact-arrow" aria-hidden="true">↗</span></a>
        <a class="contact-card" data-share-x href="https://twitter.com/intent/tweet?text=${shareText}" target="_blank" rel="noopener noreferrer" aria-label="Share CampusFresh on X"><span class="contact-icon">${footerIcon("x")}</span><span><small>Twitter / X</small>Share CampusFresh</span><span class="contact-arrow" aria-hidden="true">↗</span></a>
        <a class="contact-card" href="tel:+250798010753"><span class="contact-icon">${footerIcon("phone")}</span><span><small>Phone</small>+250 798 010 753</span></a>
        <div class="contact-card"><span class="contact-icon">${footerIcon("location")}</span><span><small>Location</small>Huye, Rwanda</span></div>
      </div><div class="footer-bottom"><span>© 2026 CampusFresh. Fresh starts here.</span><div class="footer-links"><button type="button" data-view="tracking">Track order</button><button type="button" data-view="admin">Operations</button></div></div>
    </div></div>`;
  }

  function render() {
    const views = {
      home: homeView,
      booking: bookingView,
      confirmation: confirmationView,
      tracking: trackingView,
      partners: partnersView,
      partnerConfirmation: partnerConfirmationView,
      admin: adminView
    };
    main.innerHTML = (views[state.view] || homeView)();
    footer.innerHTML = state.view === "admin" ? "" : footerView();
    chatRoot.innerHTML = chatWidget();
    document.body.classList.toggle("admin-mode", state.view === "admin");
    document.querySelector(".toast").classList.toggle("above-chat", state.chatOpen);
    if (state.view === "booking") updateSummary();
    applyTranslations(document.body);
    filterAdminRows();
  }

  function filterAdminRows() {
    const input = document.querySelector("[data-admin-search]");
    if (!input) return;
    const query = input.value.trim().toLocaleLowerCase();
    let matches = 0;
    document.querySelectorAll(".orders-table tbody tr:not([data-search-empty])").forEach(row => {
      const emptyState = row.querySelector(".empty-table");
      const isMatch = !query ? true : !emptyState && row.textContent.toLocaleLowerCase().includes(query);
      row.hidden = !isMatch;
      if (isMatch && !emptyState) matches += 1;
    });
    const noResults = document.querySelector("[data-search-empty]");
    if (noResults) noResults.hidden = !query || matches > 0;
    const status = document.querySelector("#admin-search-status");
    if (status) status.textContent = t(query && matches === 0 ? "No matching results. Try another search." : "Search your current list");
  }

  function updateSummary() {
    const service = activeService();
    const serviceName = document.querySelector("#summary-service");
    if (!serviceName) return;
    serviceName.textContent = service.id === "wash-fold" ? "Wash. Dry. Fold." : `${service.name}.`;
    document.querySelector("#summary-subtitle").textContent = service.id === "express" ? "24-hour express service" : "48-hour standard service";
    document.querySelector("#summary-weight").textContent = String(state.weight);
    document.querySelector("#weight-value").textContent = String(state.weight);
    document.querySelector("#summary-total").textContent = money(cost());
  }

  function createOrder(form) {
    const formData = new FormData(form);
    const idNumber = Math.max(2050, ...orders.map(order => Number(String(order.id).replace(/\D/g, "")) || 0)) + 1;
    const order = {
      id: `CF-${idNumber}`,
      customer: String(formData.get("name")).trim(),
      phone: String(formData.get("phone")).trim(),
      service: activeService().name,
      total: cost(),
      payment: String(formData.get("payment")) === "Pay at pickup" ? "At pickup" : "Pending",
      status: "Scheduled",
      location: String(formData.get("location")).trim(),
      slot: String(formData.get("slot")),
      weight: state.weight,
      createdAt: new Date().toISOString()
    };
    orders = [order, ...orders];
    if (!storage.write("campusfresh-orders", orders)) {
      orders = orders.filter(item => item.id !== order.id);
      return;
    }
    state.currentOrder = order;
    state.trackingId = order.id;
    setView("confirmation");
  }

  function submitInquiry(form) {
    const values = new FormData(form);
    const idNumber = Math.max(102, ...inquiries.map(item => Number(String(item.id).replace(/\D/g, "")) || 0)) + 1;
    const inquiry = {
      id: `CP-${String(idNumber).padStart(4, "0")}`,
      name: String(values.get("name")).trim(),
      email: String(values.get("email")).trim(),
      organization: String(values.get("organization")).trim(),
      phone: String(values.get("phone")).trim(),
      interest: state.partnerInterest,
      message: String(values.get("message")).trim(),
      createdAt: new Date().toISOString()
    };
    inquiries = [inquiry, ...inquiries];
    if (!storage.write("campusfresh-inquiries", inquiries)) {
      inquiries = inquiries.filter(item => item.id !== inquiry.id);
      return;
    }
    state.currentInquiry = inquiry;
    setView("partnerConfirmation");
  }

  function findOrder(form) {
    const value = String(new FormData(form).get("orderId") || "").trim();
    state.trackingId = value.toUpperCase();
    const found = orders.some(order => order.id.toUpperCase() === state.trackingId);
    state.trackingError = found ? "" : `We couldn’t find order ${state.trackingId || "—"}. Check the ID and try again.`;
    render();
    if (!found) document.querySelector("#tracking-id")?.focus();
  }

  function deleteOrderRecord(id) {
    const order = orders.find(item => item.id === id);
    if (!order) {
      toast(t("Order not found."));
      return;
    }
    if (!window.confirm(t("Delete this order and its payment information? This cannot be undone."))) return;
    const nextOrders = orders.filter(item => item.id !== id);
    if (!storage.write("campusfresh-orders", nextOrders)) return;
    orders = nextOrders;
    if (state.currentOrder?.id === id) state.currentOrder = null;
    render();
    toast(t("Order deleted."));
  }

  function deleteCustomerRecord(orderId) {
    const customer = orders.find(item => item.id === orderId);
    if (!customer) {
      toast(t("Customer not found."));
      return;
    }
    const confirmation = `${t("Delete this customer and all their orders and payments? This cannot be undone.")}\n\n${customer.customer}`;
    if (!window.confirm(confirmation)) return;
    const nextOrders = orders.filter(item => !sameCustomer(customer, item));
    if (!storage.write("campusfresh-orders", nextOrders)) return;
    orders = nextOrders;
    if (state.currentOrder && sameCustomer(customer, state.currentOrder)) state.currentOrder = null;
    render();
    toast(t("Customer and related orders deleted."));
  }

  function resetPaymentRecord(id) {
    const order = orders.find(item => item.id === id);
    if (!order) {
      toast(t("Order not found."));
      return;
    }
    if (order.payment === "Pending") {
      toast(t("Payment is already pending."));
      return;
    }
    if (!window.confirm(t("Reset this order’s payment to Pending?"))) return;
    const nextOrders = orders.map(item => item.id === id ? { ...item, payment: "Pending" } : item);
    if (!storage.write("campusfresh-orders", nextOrders)) return;
    orders = nextOrders;
    render();
    toast(t("Payment reset to pending."));
  }

  function progressOrder(id) {
    const order = orders.find(item => item.id === id);
    if (!order) return;
    const transitions = { Washing: "Ready", Drying: "Ready", Ready: "Delivered" };
    const next = transitions[order.status];
    if (!next) return;
    order.status = next;
    if (next === "Delivered" && order.payment === "Pending") order.payment = "Paid";
    if (!storage.write("campusfresh-orders", orders)) {
      order.status = Object.keys(transitions).find(key => transitions[key] === next) || "Washing";
      return;
    }
    render();
    toast(`${order.id} marked ${next.toLowerCase()}.`);
  }

  document.addEventListener("click", event => {
    const themeButton = event.target.closest("[data-theme-toggle]");
    if (themeButton) {
      const previousTheme = state.theme;
      state.theme = previousTheme === "dark" ? "light" : "dark";
      if (storage.write("campusfresh-theme", state.theme)) syncTheme();
      else state.theme = previousTheme;
      return;
    }
    const viewButton = event.target.closest("[data-view]");
    if (viewButton) {
      event.preventDefault();
      setView(viewButton.dataset.view);
      return;
    }
    const scrollLink = event.target.closest("[data-scroll]");
    if (scrollLink) {
      event.preventDefault();
      if (state.view !== "home") setView("home");
      requestAnimationFrame(() => document.getElementById(scrollLink.dataset.scroll)?.scrollIntoView({ behavior: "smooth", block: "start" }));
      return;
    }
    const planButton = event.target.closest("[data-plan]");
    if (planButton) {
      const plan = plans.find(item => item.id === planButton.dataset.plan);
      if (plan) {
        state.plan = plan.id;
        state.weight = plan.weight;
        state.selectedService = "wash-fold";
        setView("booking");
      }
      return;
    }
    const filterButton = event.target.closest("[data-filter]");
    if (filterButton) {
      state.serviceFilter = filterButton.dataset.filter;
      render();
      return;
    }
    const weightButton = event.target.closest("[data-weight]");
    if (weightButton) {
      state.weight = Math.min(20, Math.max(3, state.weight + Number(weightButton.dataset.weight)));
      updateSummary();
      return;
    }
    const interestButton = event.target.closest("[data-interest]");
    if (interestButton) {
      state.partnerInterest = interestButton.dataset.interest;
      document.querySelectorAll("[data-interest]").forEach(button => {
        button.classList.toggle("active", button.dataset.interest === state.partnerInterest);
        button.setAttribute("aria-pressed", String(button.dataset.interest === state.partnerInterest));
      });
      document.querySelector('input[name="interest"]').value = state.partnerInterest;
      return;
    }
    const deleteOrderButton = event.target.closest("[data-delete-order]");
    if (deleteOrderButton) {
      deleteOrderRecord(deleteOrderButton.dataset.deleteOrder);
      return;
    }
    const deleteCustomerButton = event.target.closest("[data-delete-customer]");
    if (deleteCustomerButton) {
      deleteCustomerRecord(deleteCustomerButton.dataset.deleteCustomer);
      return;
    }
    const resetPaymentButton = event.target.closest("[data-reset-payment]");
    if (resetPaymentButton) {
      resetPaymentRecord(resetPaymentButton.dataset.resetPayment);
      return;
    }
    const progressButton = event.target.closest("[data-progress]");
    if (progressButton) {
      progressOrder(progressButton.dataset.progress);
      return;
    }
    const adminTab = event.target.closest("[data-admin-tab]");
    if (adminTab) {
      state.adminTab = adminTab.dataset.adminTab;
      render();
      return;
    }
    if (event.target.closest("[data-chat-open]")) {
      state.chatOpen = true;
      chatRoot.innerHTML = chatWidget();
      applyTranslations(chatRoot);
      document.querySelector(".toast").classList.toggle("above-chat", true);
      return;
    }
    if (event.target.closest("[data-chat-close]")) {
      state.chatOpen = false;
      chatRoot.innerHTML = chatWidget();
      applyTranslations(chatRoot);
      document.querySelector(".toast").classList.toggle("above-chat", false);
      return;
    }
    const questionButton = event.target.closest("[data-question]");
    if (questionButton) {
      const question = questionButton.dataset.question;
      if (!addChatAnswer(question)) return;
      chatRoot.innerHTML = chatWidget();
      applyTranslations(chatRoot);
      document.querySelector(".chat-content").scrollTop = document.querySelector(".chat-content").scrollHeight;
    }
  });

  document.addEventListener("input", event => {
    if (event.target.matches("#booking-location")) state.pickup = event.target.value;
    if (event.target.matches("#tracking-id")) state.trackingId = event.target.value;
    if (event.target.matches("[data-admin-search]")) {
      state.adminSearch = event.target.value;
      filterAdminRows();
    }
  });
  document.addEventListener("change", event => {
    if (event.target.matches("#language-select")) {
      const previousLanguage = state.language;
      state.language = event.target.value;
      if (storage.write("campusfresh-language", state.language)) applyTranslations(document.body);
      else {
        state.language = previousLanguage;
        event.target.value = previousLanguage;
      }
    } else if (event.target.matches("#booking-service")) {
      state.selectedService = event.target.value;
      updateSummary();
      applyTranslations(main);
    } else if (event.target.matches("#booking-slot")) state.slot = event.target.value;
    else if (event.target.matches("#booking-payment")) state.payment = event.target.value;
  });
  document.addEventListener("submit", event => {
    if (event.target.matches("#chat-form")) {
      event.preventDefault();
      const input = event.target.elements.message;
      const message = input.value.trim();
      if (!message) return;
      if (!addChatAnswer(message)) return;
      chatRoot.innerHTML = chatWidget();
      applyTranslations(chatRoot);
      document.querySelector("#chat-message").focus();
      document.querySelector(".chat-content").scrollTop = document.querySelector(".chat-content").scrollHeight;
    } else if (event.target.matches("#booking-form")) {
      event.preventDefault();
      if (event.target.reportValidity()) createOrder(event.target);
    } else if (event.target.matches("#tracking-form")) {
      event.preventDefault();
      findOrder(event.target);
    } else if (event.target.matches("#partner-form")) {
      event.preventDefault();
      if (event.target.reportValidity()) submitInquiry(event.target);
    }
  });
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", t(isOpen ? "Close navigation" : "Open navigation"));
  });
  window.addEventListener("storage", event => {
    if (event.key === "campusfresh-orders") {
      orders = storage.read("campusfresh-orders", sampleOrders);
      if (state.view === "admin" || state.view === "tracking") render();
    }
  });

  render();
})();

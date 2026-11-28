
import { useState } from "react";
import "./App.css";
import "./About.css";
import "./Admin.css";
import "./Premium.css";

import {
  Home,
  User,
  Utensils,
  Gift,
  Star,
  MapPin,
  CalendarDays,
  Phone,
  ShoppingCart,
  Search,
  MessageCircle,
  ArrowRight,
  Plus,
  Minus,
  Trash2,
} from "lucide-react";

const whatsappNumber = "250786441670";
const API_URL = "http://localhost:5000";

const translations = {
  en: {
    home: "Home", about: "About", menu: "Menu", offers: "Offers",
    reviews: "Reviews", track: "Track Order", reservation: "Reservation",
    contact: "Contact", cart: "Cart", orders: "Orders",
    searchMeals: "Search meals...",
    welcome: "WELCOME TO KIVU TASTE",
    heroTitle: "Discover the Taste of Excellence",
    heroDescription: "Delicious food, beautiful moments and unforgettable experiences.",
    exploreMenu: "Explore Our Menu",
    specialities: "OUR SPECIALITIES",
    menuTitle: "Explore Our Menu",
    menuDescription: "Choose your favourite meal and add it to your cart.",
    addToCart: "Add to Cart",
    noMeals: "No meals found. Try another search or category.",
    specialDeals: "SPECIAL DEALS",
    specialOffers: "Today's Special Offers",
    discoverMeals: "Discover selected meals from our menu.",
    comingSoon: "New offers coming soon!",
    orderMeal: "Order This Meal",
    selection: "YOUR SELECTION",
    shoppingCart: "Shopping Cart",
    emptyCart: "Your cart is empty",
    chooseMeal: "Choose a meal from our menu to get started.",
    browseMenu: "Browse Menu",
    remove: "Remove",
    total: "Total",
    customerInfo: "Customer Information",
    fullName: "Your full name",
    phone: "Your phone number",
    paymentMethod: "Choose Payment Method",
    cash: "Cash on Delivery",
    payAfter: "Pay after receiving your food",
    mobileMoneyPhone: "Mobile Money Phone Number",
    confirmOrder: "Confirm Order on WhatsApp",
    processing: "Processing...",
    trackingTitle: "Track Your Order",
    trackingDescription: "Enter the order number you received after placing your order.",
    trackButton: "Track Order",
    orderNumber: "Enter your order number",
    feedback: "CUSTOMER FEEDBACK",
    peopleSay: "What People Say",
    reviewNote: "Customer feedback and demo reviews.",
    firstReview: "Be the first to share your experience!",
    leaveReview: "Leave a Review",
    rating: "Your rating",
    submitReview: "Submit Review",
    reserveTitle: "Reserve Your Table",
    reserveDescription: "Book your table in a few easy steps.",
    reservationDate: "Reservation Date",
    reservationTime: "Reservation Time",
    guests: "Number of Guests",
    sendReservation: "Send Reservation on WhatsApp",
    getInTouch: "GET IN TOUCH",
    contactTitle: "Contact Us",
    contactDescription: "Interested in this restaurant website demo?",
    contactDeveloper: "Contact the Developer",
    developer: "ABOUT THE DEVELOPER",
    meetDeveloper: "Meet the Developer",
    myServices: "My Services",
    hireMe: "Hire Me on WhatsApp",
    explore: "EXPLORE",
    customerCare: "CUSTOMER CARE",
    findUs: "FIND US",
    viewLocation: "View Location on Google Maps",
    designedBy: "Designed & Developed by",
    adminLogin: "ADMINISTRATOR LOGIN",
    username: "Username",
    password: "Password",
    login: "Login to Dashboard",
    backWebsite: "Back to Website",
    adminPanel: "ADMIN PANEL",
    dashboard: "Dashboard",
    logout: "Logout",
    dashboardTitle: "Dashboard Overview",
    dashboardWelcome: "Welcome to Kivu Taste Admin Panel",
    administrator: "Administrator",
    totalOrders: "Total Orders",
    customerOrders: "Customer orders",
    reservations: "Reservations",
    tableBookings: "Table bookings",
    sales: "Confirmed Sales",
    paidOrders: "Orders marked as paid",
    menuItems: "Menu Items",
    availableMeals: "Available meals",
    customerReviews: "Reviews",
    customerFeedback: "Customer feedback",
    orderManagement: "Order Management",
    noOrders: "No orders available yet.",
    paymentMethodLabel: "Payment Method",
    paymentPhoneLabel: "Payment Phone",
    paymentReference: "Payment Reference",
    paymentStatus: "Payment Status",
    updateOrderStatus: "Update Order Status",
    updatePaymentStatus: "Update Payment Status",
    deleteOrder: "Delete Order",
    noReservations: "No reservations available yet.",
    reservationStatus: "Reservation Status",
    deleteReservation: "Delete Reservation",
    menuManagement: "Menu Management",
    menuInstructions: "Add, edit or remove meals. Select a category and mark special offers.",
    editMeal: "Edit Meal",
    addMeal: "Add New Meal",
    mealName: "Meal Name",
    price: "Price (RWF)",
    imageUrl: "Image URL",
    category: "Category",
    description: "Description",
    showOffer: "Show as Special Offer",
    updateMeal: "Update Meal",
    cancelEdit: "Cancel Edit",
    edit: "Edit",
    delete: "Delete",
    reviewDelete: "Delete Review",
    orderNotFound: "Order not found. Please check your order number.",
    pending: "Pending",
    preparing: "Preparing",
    completed: "Completed",
    cancelled: "Cancelled",
    none: "None",
    other: "Other",
    fish: "Fish",
    chicken: "Chicken",
    meat: "Meat",
    drinks: "Drinks",
    desserts: "Desserts",
    all: "All",
    specialOffer: "SPECIAL OFFER",
    orderNumberLabel: "Order",
    date: "Date",
    customer: "Customer",
    guestsLabel: "Guests",
    notes: "Notes",
    ratingLabel: "Your rating",
    poor: "Poor",
    fair: "Fair",
    good: "Good",
    veryGood: "Very Good",
    excellent: "Excellent",
    reservationNotes: "Special requests (optional)",
    mealDescriptionPlaceholder: "Describe the meal...",
    imagePlaceholder: "Paste food image URL",
    mealPlaceholder: "Example: Fresh Pizza",
    paymentNoticeCash: "You will pay when your food is delivered.",
    paymentNoticeMobile: "A test payment request will be sent to the Kivu Taste backend. No money will be charged until real payment services are connected.",
    paymentRequest: "Sending payment request to Kivu Taste server...",
    paymentError: "Payment request failed.",
    validPhone: "Enter a valid Rwanda phone number.",
    emptyCartAlert: "Your cart is empty.",
    enterCustomer: "Please enter your name and phone number.",
    reservationSuccess: "Reservation saved successfully!",
    reviewSuccess: "Thank you for your review!",
    mealSaved: "Meal saved successfully!",
    noReviews: "No customer reviews yet."
  },

  rw: {
    home: "Ahabanza", about: "Abo Turibo", menu: "Amafunguro",
    offers: "Ibyo Twagabanyijeho", reviews: "Ibitekerezo",
    track: "Kurikirana Order", reservation: "Kubika Ameza",
    contact: "Twandikire", cart: "Igitebo",
    orders: "Orders", searchMeals: "Shakisha amafunguro...",
    welcome: "MURAKAZA NEZA MURI KIVU TASTE",
    heroTitle: "Sogongera ku Mafunguro Aryoshye",
    heroDescription: "Amafunguro meza, ibihe byiza n'ubunararibonye butazibagirana.",
    exploreMenu: "Reba Amafunguro Yacu",
    specialities: "AMAFUNGURO YACU YIHARIYE",
    menuTitle: "Reba Amafunguro Yacu",
    menuDescription: "Hitamo ifunguro ukunda urishyire mu gitebo.",
    addToCart: "Shyira mu Gitebo",
    noMeals: "Nta mafunguro abonetse. Gerageza irindi jambo cyangwa icyiciro.",
    specialDeals: "IBYO TWAGABANYIJEHO",
    specialOffers: "Amafunguro yihariye y'uyu munsi",
    discoverMeals: "Reba amafunguro twatoranyije.",
    comingSoon: "Ibindi bigabanyirizwa biraza vuba!",
    orderMeal: "Tumiza Iri Funguro",
    selection: "AMAFUNGURO WAHISEMO",
    shoppingCart: "Igitebo cy'Amafunguro",
    emptyCart: "Igitebo cyawe kirimo ubusa",
    chooseMeal: "Hitamo ifunguro muri menu kugira ngo ukomeze.",
    browseMenu: "Reba Amafunguro",
    remove: "Kuramo",
    total: "Igiteranyo",
    customerInfo: "Amakuru y'Umukiriya",
    fullName: "Amazina yawe yose",
    phone: "Nimero ya telefoni yawe",
    paymentMethod: "Hitamo Uburyo bwo Kwishyura",
    cash: "Kwishyura Wakiriye Ibiryo",
    payAfter: "Ishyura umaze kwakira amafunguro",
    mobileMoneyPhone: "Nimero ya Mobile Money",
    confirmOrder: "Emeza Order kuri WhatsApp",
    processing: "Birimo gukorwa...",
    trackingTitle: "Kurikirana Order Yawe",
    trackingDescription: "Andikamo nimero wahawe umaze gutumiza amafunguro.",
    trackButton: "Kurikirana Order",
    orderNumber: "Andikamo nimero ya Order",
    feedback: "IBITEKEREZO BY'ABAKIRIYA",
    peopleSay: "Ibyo Abakiriya Bavuga",
    reviewNote: "Ibitekerezo by'abakiriya.",
    firstReview: "Ba uwa mbere utanga igitekerezo!",
    leaveReview: "Tanga Igitekerezo",
    rating: "Amanota utanga",
    submitReview: "Ohereza Igitekerezo",
    reserveTitle: "Bika Ameza",
    reserveDescription: "Bika ameza yawe mu ntambwe nke.",
    reservationDate: "Itariki yo Kubika",
    reservationTime: "Isaha yo Kubika",
    guests: "Umubare w'Abantu",
    sendReservation: "Ohereza Ububiko kuri WhatsApp",
    getInTouch: "TWANDIKIRE",
    contactTitle: "Twandikire",
    contactDescription: "Ese ushishikajwe n'uru rubuga rwa restaurant?",
    contactDeveloper: "Vugana na Developer",
    developer: "IBYEREKEYE DEVELOPER",
    meetDeveloper: "Menya Developer",
    myServices: "Serivisi Ntanga",
    hireMe: "Mpa Akazi kuri WhatsApp",
    explore: "MENYA BYINSHI",
    customerCare: "UBUFASHA KU BAKIRIYA",
    findUs: "TUBONE",
    viewLocation: "Reba Aho Duherereye kuri Google Maps",
    designedBy: "Byakozwe na",
    adminLogin: "KWINJIRA KWA ADMIN",
    username: "Izina rikoreshwa",
    password: "Ijambo ry'ibanga",
    login: "Injira muri Dashboard",
    backWebsite: "Subira kuri Website",
    adminPanel: "AHO ADMIN AKORERA",
    dashboard: "Dashboard",
    logout: "Sohoka",
    dashboardTitle: "Incamake ya Dashboard",
    dashboardWelcome: "Murakaza neza muri Kivu Taste Admin Panel",
    administrator: "Umuyobozi",
    totalOrders: "Orders Zose",
    customerOrders: "Orders z'abakiriya",
    reservations: "Ububiko bw'Ameza",
    tableBookings: "Ameza yabitswe",
    sales: "Amafaranga Yemejwe",
    paidOrders: "Orders zishyuwe",
    menuItems: "Amafunguro",
    availableMeals: "Amafunguro ahari",
    customerReviews: "Ibitekerezo",
    customerFeedback: "Ibitekerezo by'abakiriya",
    orderManagement: "Gucunga Orders",
    noOrders: "Nta orders ziraboneka.",
    paymentMethodLabel: "Uburyo bwo Kwishyura",
    paymentPhoneLabel: "Telefoni Yishyuweho",
    paymentReference: "Nomero y'Ubwishyu",
    paymentStatus: "Imiterere y'Ubwishyu",
    updateOrderStatus: "Hindura Imiterere ya Order",
    updatePaymentStatus: "Hindura Imiterere y'Ubwishyu",
    deleteOrder: "Siba Order",
    noReservations: "Nta meza yabitswe arahari.",
    reservationStatus: "Imiterere y'Ububiko",
    deleteReservation: "Siba Ububiko",
    menuManagement: "Gucunga Amafunguro",
    menuInstructions: "Ongeramo, hindura cyangwa ukureho amafunguro. Hitamo icyiciro.",
    editMeal: "Hindura Ifunguro",
    addMeal: "Ongeramo Ifunguro",
    mealName: "Izina ry'Ifunguro",
    price: "Igiciro (RWF)",
    imageUrl: "Aderesi y'Ifoto",
    category: "Icyiciro",
    description: "Ibisobanuro",
    showOffer: "Shyira mu Bigabanyirizwa",
    updateMeal: "Bika Impinduka",
    cancelEdit: "Hagarika Guhindura",
    edit: "Hindura",
    delete: "Siba",
    reviewDelete: "Siba Igitekerezo",
    orderNotFound: "Order ntiyabonetse. Reba nimero wayanditse.",
    pending: "Itegereje",
    preparing: "Irimo Gutegurwa",
    completed: "Yarangiye",
    cancelled: "Yahagaritswe",
    none: "Nta na kimwe",
    other: "Ibindi",
    fish: "Amafi",
    chicken: "Inkoko",
    meat: "Inyama",
    drinks: "Ibinyobwa",
    desserts: "Ibyo kurya biryohereye",
    all: "Byose",
    specialOffer: "IGABANYIRIZWA",
    orderNumberLabel: "Order",
    date: "Itariki",
    customer: "Umukiriya",
    guestsLabel: "Abantu",
    notes: "Ibisobanuro",
    ratingLabel: "Amanota utanga",
    poor: "Bibi",
    fair: "Biringaniye",
    good: "Byiza",
    veryGood: "Byiza cyane",
    excellent: "Ni byiza bihebuje",
    reservationNotes: "Ibyifuzo byihariye (si ngombwa)",
    mealDescriptionPlaceholder: "Sobanura iri funguro...",
    imagePlaceholder: "Shyiramo URL y'ifoto y'ibiryo",
    mealPlaceholder: "Urugero: Pizza nshya",
    paymentNoticeCash: "Uraishyura umaze kwakira amafunguro.",
    paymentNoticeMobile: "Ubusabe bw'ubwishyu bwo kugerageza buzoherezwa kuri server. Nta mafaranga azakatwa kugeza serivisi nyazo z'ubwishyu zihujwe.",
    paymentRequest: "Turimo kohereza ubusabe bw'ubwishyu...",
    paymentError: "Ubusabe bw'ubwishyu ntibwakoze.",
    validPhone: "Andikamo nimero ya telefoni yo mu Rwanda yemewe.",
    emptyCartAlert: "Igitebo cyawe kirimo ubusa.",
    enterCustomer: "Andikamo amazina na nimero ya telefoni.",
    reservationSuccess: "Ameza yabitswe neza!",
    reviewSuccess: "Urakoze kuduha igitekerezo!",
    mealSaved: "Ifunguro ryabitswe neza!",
    noReviews: "Nta bitekerezo by'abakiriya biraboneka."
  },

  fr: {
    home: "Accueil", about: "À propos", menu: "Menu",
    offers: "Offres", reviews: "Avis", track: "Suivre la commande",
    reservation: "Réservation", contact: "Contact", cart: "Panier",
    orders: "Commandes", searchMeals: "Rechercher des plats...",
    welcome: "BIENVENUE CHEZ KIVU TASTE",
    heroTitle: "Découvrez le Goût de l'Excellence",
    heroDescription: "Une cuisine délicieuse et des moments inoubliables.",
    exploreMenu: "Découvrir Notre Menu",
    specialities: "NOS SPÉCIALITÉS",
    menuTitle: "Découvrir Notre Menu",
    menuDescription: "Choisissez votre plat préféré et ajoutez-le au panier.",
    addToCart: "Ajouter au Panier",
    noMeals: "Aucun plat trouvé. Essayez une autre recherche ou catégorie.",
    specialDeals: "OFFRES SPÉCIALES",
    specialOffers: "Offres Spéciales du Jour",
    discoverMeals: "Découvrez nos plats sélectionnés.",
    comingSoon: "De nouvelles offres arrivent bientôt !",
    orderMeal: "Commander ce Plat",
    selection: "VOTRE SÉLECTION",
    shoppingCart: "Panier",
    emptyCart: "Votre panier est vide",
    chooseMeal: "Choisissez un plat dans notre menu pour commencer.",
    browseMenu: "Voir le Menu",
    remove: "Supprimer",
    total: "Total",
    customerInfo: "Informations du Client",
    fullName: "Votre nom complet",
    phone: "Votre numéro de téléphone",
    paymentMethod: "Choisir le Mode de Paiement",
    cash: "Paiement à la Livraison",
    payAfter: "Payez après réception de votre repas",
    mobileMoneyPhone: "Numéro Mobile Money",
    confirmOrder: "Confirmer la Commande sur WhatsApp",
    processing: "Traitement en cours...",
    trackingTitle: "Suivre Votre Commande",
    trackingDescription: "Entrez le numéro reçu après votre commande.",
    trackButton: "Suivre la Commande",
    orderNumber: "Entrez votre numéro de commande",
    feedback: "AVIS DES CLIENTS",
    peopleSay: "Ce Que Disent Nos Clients",
    reviewNote: "Avis des clients.",
    firstReview: "Soyez le premier à partager votre expérience !",
    leaveReview: "Laisser un Avis",
    rating: "Votre note",
    submitReview: "Envoyer l'Avis",
    reserveTitle: "Réservez Votre Table",
    reserveDescription: "Réservez votre table en quelques étapes.",
    reservationDate: "Date de Réservation",
    reservationTime: "Heure de Réservation",
    guests: "Nombre de Personnes",
    sendReservation: "Envoyer la Réservation sur WhatsApp",
    getInTouch: "CONTACTEZ-NOUS",
    contactTitle: "Contactez-Nous",
    contactDescription: "Intéressé par cette démonstration de site restaurant ?",
    contactDeveloper: "Contacter le Développeur",
    developer: "À PROPOS DU DÉVELOPPEUR",
    meetDeveloper: "Rencontrer le Développeur",
    myServices: "Mes Services",
    hireMe: "Me Contacter sur WhatsApp",
    explore: "EXPLORER",
    customerCare: "SERVICE CLIENT",
    findUs: "NOUS TROUVER",
    viewLocation: "Voir l'Emplacement sur Google Maps",
    designedBy: "Conçu et développé par",
    adminLogin: "CONNEXION ADMINISTRATEUR",
    username: "Nom d'utilisateur",
    password: "Mot de passe",
    login: "Connexion au Tableau de Bord",
    backWebsite: "Retour au Site",
    adminPanel: "PANNEAU ADMIN",
    dashboard: "Tableau de Bord",
    logout: "Déconnexion",
    dashboardTitle: "Aperçu du Tableau de Bord",
    dashboardWelcome: "Bienvenue dans le panneau Kivu Taste",
    administrator: "Administrateur",
    totalOrders: "Total des Commandes",
    customerOrders: "Commandes clients",
    reservations: "Réservations",
    tableBookings: "Tables réservées",
    sales: "Ventes Confirmées",
    paidOrders: "Commandes payées",
    menuItems: "Plats du Menu",
    availableMeals: "Plats disponibles",
    customerReviews: "Avis",
    customerFeedback: "Commentaires des clients",
    orderManagement: "Gestion des Commandes",
    noOrders: "Aucune commande disponible.",
    paymentMethodLabel: "Mode de Paiement",
    paymentPhoneLabel: "Téléphone de Paiement",
    paymentReference: "Référence de Paiement",
    paymentStatus: "Statut du Paiement",
    updateOrderStatus: "Modifier le Statut de la Commande",
    updatePaymentStatus: "Modifier le Statut du Paiement",
    deleteOrder: "Supprimer la Commande",
    noReservations: "Aucune réservation disponible.",
    reservationStatus: "Statut de Réservation",
    deleteReservation: "Supprimer la Réservation",
    menuManagement: "Gestion du Menu",
    menuInstructions: "Ajouter, modifier ou supprimer des plats.",
    editMeal: "Modifier le Plat",
    addMeal: "Ajouter un Plat",
    mealName: "Nom du Plat",
    price: "Prix (RWF)",
    imageUrl: "URL de l'Image",
    category: "Catégorie",
    description: "Description",
    showOffer: "Afficher comme Offre Spéciale",
    updateMeal: "Mettre à Jour",
    cancelEdit: "Annuler",
    edit: "Modifier",
    delete: "Supprimer",
    reviewDelete: "Supprimer l'Avis",
    orderNotFound: "Commande introuvable. Vérifiez votre numéro.",
    pending: "En attente",
    preparing: "En préparation",
    completed: "Terminé",
    cancelled: "Annulé",
    none: "Aucun",
    other: "Autre",
    fish: "Poisson",
    chicken: "Poulet",
    meat: "Viande",
    drinks: "Boissons",
    desserts: "Desserts",
    all: "Tout",
    specialOffer: "OFFRE SPÉCIALE",
    orderNumberLabel: "Commande",
    date: "Date",
    customer: "Client",
    guestsLabel: "Personnes",
    notes: "Notes",
    ratingLabel: "Votre note",
    poor: "Mauvais",
    fair: "Passable",
    good: "Bien",
    veryGood: "Très bien",
    excellent: "Excellent",
    reservationNotes: "Demandes spéciales (facultatif)",
    mealDescriptionPlaceholder: "Décrivez le plat...",
    imagePlaceholder: "Collez l'URL de l'image",
    mealPlaceholder: "Exemple : Pizza fraîche",
    paymentNoticeCash: "Vous paierez à la livraison.",
    paymentNoticeMobile: "Une demande de paiement test sera envoyée au serveur. Aucun argent ne sera débité avant la connexion des services réels.",
    paymentRequest: "Envoi de la demande de paiement...",
    paymentError: "La demande de paiement a échoué.",
    validPhone: "Entrez un numéro de téléphone valide au Rwanda.",
    emptyCartAlert: "Votre panier est vide.",
    enterCustomer: "Entrez votre nom et votre numéro de téléphone.",
    reservationSuccess: "Réservation enregistrée avec succès !",
    reviewSuccess: "Merci pour votre avis !",
    mealSaved: "Plat enregistré avec succès !",
    noReviews: "Aucun avis client pour le moment."
  }
};

const initialMeals = [
  {
    id: 1,
    name: "Grilled Fish",
    price: 8000,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700",
    description: "Fresh grilled tilapia served with fries, salad and lemon.",
    category: "Fish",
    offer: true,
  },
  {
    id: 2,
    name: "Chicken & Chips",
    price: 6000,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=700",
    description: "Crispy chicken served with golden chips.",
    category: "Chicken",
    offer: false,
  },
  {
    id: 3,
    name: "Beef Brochettes",
    price: 5000,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700",
    description: "Delicious grilled beef brochettes.",
    category: "Meat",
    offer: true,
  },
];

function readData(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function App() {
  const [language, setLanguage] = useState(() =>
    localStorage.getItem("kivuLanguage") || "en"
  );

  const t = (key) =>
    translations[language]?.[key] || translations.en[key] || key;

  function changeLanguage(value) {
    setLanguage(value);
    localStorage.setItem("kivuLanguage", value);
  }

  const money = (amount) =>
    `${Number(amount || 0).toLocaleString("en-US")} RWF`;

  const isAdminPage =
    window.location.pathname.replace(/\/+$/, "") === "/admin";

  const [menuItems, setMenuItems] = useState(() => {
    try {
      const saved = localStorage.getItem("kivuMenu");
      if (saved === null) return initialMeals;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : initialMeals;
    } catch {
      return initialMeals;
    }
  });

  const [orders, setOrders] = useState(() => readData("kivuOrders"));
  const [reservations, setReservations] = useState(() =>
    readData("kivuReservations")
  );
  const [reviews, setReviews] = useState(() => readData("kivuReviews"));

  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [notice, setNotice] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [paymentPhone, setPaymentPhone] = useState("");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const [mealForm, setMealForm] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
    category: "Other",
    offer: false,
  });

  const [editingMealId, setEditingMealId] = useState(null);

  const [reservation, setReservation] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    notes: "",
  });

  const [trackId, setTrackId] = useState("");
  const [trackedOrder, setTrackedOrder] = useState(null);

  const [reviewForm, setReviewForm] = useState({
    name: "",
    rating: "5",
    message: "",
  });

  const [isLoggedIn, setIsLoggedIn] = useState(
    () => sessionStorage.getItem("kivuAdminLoggedIn") === "true"
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  function saveMeal(event) {
    event.preventDefault();

    const name = mealForm.name.trim();
    const price = Number(mealForm.price);
    const image = mealForm.image.trim();

    if (!name || !image || !Number.isFinite(price) || price <= 0) {
      alert("Please enter a valid name, price and image URL.");
      return;
    }

    const meal = {
      ...mealForm,
      id: editingMealId || Date.now(),
      name,
      price,
      image,
      description: mealForm.description.trim(),
    };

    const updated = editingMealId
      ? menuItems.map((item) =>
          item.id === editingMealId ? meal : item
        )
      : [...menuItems, meal];

    try {
      saveData("kivuMenu", updated);
      setMenuItems(updated);
      cancelMealEdit();
      alert(t("mealSaved"));
    } catch {
      alert("Could not save the meal.");
    }
  }

  function editMeal(meal) {
    setMealForm({
      name: meal.name,
      price: String(meal.price),
      image: meal.image,
      description: meal.description || "",
      category: meal.category || "Other",
      offer: Boolean(meal.offer),
    });

    setEditingMealId(meal.id);
    document.getElementById("menu-form")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  function cancelMealEdit() {
    setMealForm({
      name: "",
      price: "",
      image: "",
      description: "",
      category: "Other",
      offer: false,
    });
    setEditingMealId(null);
  }

  function deleteMeal(id) {
    if (!window.confirm("Delete this meal?")) return;

    const updated = menuItems.filter((item) => item.id !== id);
    saveData("kivuMenu", updated);
    setMenuItems(updated);

    if (editingMealId === id) cancelMealEdit();
  }

 

function handleAdminLogin(event) {
  event.preventDefault();

  if (
    username.trim() === "admin" &&
    password === "KivuTaste@2026"
  ) {
    sessionStorage.setItem("kivuAdminLoggedIn", "true");

    setIsLoggedIn(true);
    setLoginError("");
    setPassword("");
  } else {
    setLoginError("Incorrect username or password.");
  }
}

function adminLogout() {
  sessionStorage.removeItem("kivuAdminLoggedIn");
  sessionStorage.removeItem("kivuAdminToken");
  sessionStorage.removeItem("kivuAdmin");

  setIsLoggedIn(false);
  setUsername("");
  setPassword("");
}
  

  function addToCart(meal) {
    setCart((current) => {
      const found = current.find((item) => item.id === meal.id);

      return found
        ? current.map((item) =>
            item.id === meal.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...current, { ...meal, quantity: 1 }];
    });

    setNotice(`${meal.name} added to cart!`);
  }

  function changeQuantity(id, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  async function checkout() {
    if (isProcessingPayment) return;

    if (!cart.length) {
      alert(t("emptyCartAlert"));
      return;
    }

    if (!customerName.trim() || !customerPhone.trim()) {
      alert(t("enterCustomer"));
      return;
    }

    const phone = customerPhone.replace(/\s/g, "");

    if (!/^(078|079|072|073)\d{7}$/.test(phone)) {
      alert(t("validPhone"));
      return;
    }

    const mobilePayment = paymentMethod !== "Cash on Delivery";
    const cleanPaymentPhone = paymentPhone.replace(/\s/g, "");

    if (
      mobilePayment &&
      !/^(078|079|072|073)\d{7}$/.test(cleanPaymentPhone)
    ) {
      alert(t("validPhone"));
      return;
    }

    const orderId = Date.now();
    let paymentResult = null;

    if (mobilePayment) {
      try {
        setIsProcessingPayment(true);
        setNotice(t("paymentRequest"));

        const response = await fetch(
          `${API_URL}/api/payments/initiate`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              orderId: String(orderId),
              amount: totalPrice,
              phone: cleanPaymentPhone,
              method: paymentMethod,
            }),
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || t("paymentError"));
        }

        paymentResult = result.payment;
      } catch (error) {
        setNotice("");
        alert(error.message || t("paymentError"));
        setIsProcessingPayment(false);
        return;
      }
    }

    const order = {
      id: orderId,
      date: new Date().toLocaleString(),
      customerName: customerName.trim(),
      customerPhone: phone,
      paymentPhone: mobilePayment ? cleanPaymentPhone : "",
      items: cart.map(({ name, price, quantity }) => ({
        name,
        price,
        quantity,
      })),
      total: totalPrice,
      status: "Pending",
      paymentMethod,
      paymentStatus: mobilePayment ? "PENDING" : "Pay on delivery",
      paymentReference: paymentResult?.reference || "",
    };

    try {
      const updated = [order, ...readData("kivuOrders")];

      saveData("kivuOrders", updated);
      setOrders(updated);
      setCart([]);
      setTrackedOrder(order);
      setTrackId(String(order.id));
      setNotice("");
      setCustomerName("");
      setCustomerPhone("");
      setPaymentPhone("");

      const details = order.items
        .map(
          (item) =>
            `${item.name} x ${item.quantity}: ${money(
              item.price * item.quantity
            )}`
        )
        .join("\n");

      const message =
        `Hello! I would like to place an order.\n\n` +
        `Order ID: ${order.id}\n` +
        `Customer: ${order.customerName}\n` +
        `Customer Phone: ${order.customerPhone}\n` +
        `${details}\n\n` +
        `Total: ${money(order.total)}\n` +
        `Payment Method: ${order.paymentMethod}\n` +
        `Payment Phone: ${order.paymentPhone || "Pay on delivery"}\n` +
        `Payment Status: ${order.paymentStatus}\n` +
        `Payment Reference: ${order.paymentReference || "N/A"}\n\n` +
        `Please confirm my order.`;

      window.open(
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
        "_blank"
      );

      if (mobilePayment) {
        alert(
          `Order saved! Payment request received in TEST mode.\n\nReference: ${order.paymentReference}\n\nPayment is still pending. No money has been charged.`
        );
      } else {
        alert(`Order saved! Your tracking number is ${order.id}`);
      }
    } catch {
      alert("Could not save your order.");
    } finally {
      setIsProcessingPayment(false);
    }
  }

  function findOrder(event) {
    event.preventDefault();

    const found = readData("kivuOrders").find(
      (order) => String(order.id) === trackId.trim()
    );

    setTrackedOrder(found || null);

    if (!found) {
      setNotice(t("orderNotFound"));
    } else {
      setNotice("");
    }
  }

  function submitReservation(event) {
    event.preventDefault();

    const newReservation = {
      id: Date.now(),
      ...reservation,
      dateCreated: new Date().toLocaleString(),
      status: "Pending",
    };

    try {
      const updated = [
        newReservation,
        ...readData("kivuReservations"),
      ];

      saveData("kivuReservations", updated);
      setReservations(updated);

      const message =
        `Hello, I would like to reserve a table:\n\n` +
        `Name: ${reservation.name}\n` +
        `Phone: ${reservation.phone}\n` +
        `Date: ${reservation.date}\n` +
        `Time: ${reservation.time}\n` +
        `Guests: ${reservation.guests}\n` +
        `Notes: ${reservation.notes || "None"}`;

      setReservation({
        name: "",
        phone: "",
        date: "",
        time: "",
        guests: "2",
        notes: "",
      });

      alert(t("reservationSuccess"));

      window.open(
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
        "_blank"
      );
    } catch {
      alert("Could not save reservation.");
    }
  }

  function submitReview(event) {
    event.preventDefault();

    const review = {
      id: Date.now(),
      ...reviewForm,
      date: new Date().toLocaleDateString(),
    };

    const updated = [review, ...readData("kivuReviews")];

    saveData("kivuReviews", updated);
    setReviews(updated);
    setReviewForm({
      name: "",
      rating: "5",
      message: "",
    });

    alert(t("reviewSuccess"));
  }

  function updateOrderStatus(id, status) {
    const updated = readData("kivuOrders").map((order) =>
      order.id === id ? { ...order, status } : order
    );

    saveData("kivuOrders", updated);
    setOrders(updated);

    if (trackedOrder?.id === id) {
      setTrackedOrder({ ...trackedOrder, status });
    }
  }

  function updatePaymentStatus(id, paymentStatus) {
    const updated = readData("kivuOrders").map((order) =>
      order.id === id ? { ...order, paymentStatus } : order
    );

    saveData("kivuOrders", updated);
    setOrders(updated);

    if (trackedOrder?.id === id) {
      setTrackedOrder({ ...trackedOrder, paymentStatus });
    }
  }

  function updateReservationStatus(id, status) {
    const updated = readData("kivuReservations").map((item) =>
      item.id === id ? { ...item, status } : item
    );

    saveData("kivuReservations", updated);
    setReservations(updated);
  }

  function deleteOrder(id) {
    if (!window.confirm("Delete this order?")) return;

    const updated = readData("kivuOrders").filter(
      (item) => item.id !== id
    );

    saveData("kivuOrders", updated);
    setOrders(updated);

    if (trackedOrder?.id === id) setTrackedOrder(null);
  }

  function deleteReservation(id) {
    if (!window.confirm("Delete this reservation?")) return;

    const updated = readData("kivuReservations").filter(
      (item) => item.id !== id
    );

    saveData("kivuReservations", updated);
    setReservations(updated);
  }

  function deleteReview(id) {
    if (!window.confirm("Delete this review?")) return;

    const updated = readData("kivuReviews").filter(
      (item) => item.id !== id
    );

    saveData("kivuReviews", updated);
    setReviews(updated);
  }

  const categories = [
    "All",
    ...new Set(menuItems.map((meal) => meal.category || "Other")),
  ];

  const filteredMeals = menuItems.filter((meal) => {
    const matchesCategory =
      category === "All" ||
      (meal.category || "Other") === category;

    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      !search ||
      meal.name?.toLowerCase().includes(search) ||
      meal.description?.toLowerCase().includes(search) ||
      meal.category?.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  const offers = menuItems.filter((meal) => meal.offer);

  const totalSales = orders.reduce(
    (sum, order) =>
      order.paymentStatus === "Paid" && order.status !== "Cancelled"
        ? sum + Number(order.total || 0)
        : sum,
    0
  );

  function languageSelector() {
    return (
      <select
        className="language-selector"
        value={language}
        onChange={(e) => changeLanguage(e.target.value)}
        aria-label="Choose language"
      >
        <option value="en">🇬🇧 English</option>
        <option value="rw">🇷🇼 Ikinyarwanda</option>
        <option value="fr">🇫🇷 Français</option>
      </select>
    );
  }

  // ADMIN LOGIN
 if (isAdminPage && !isLoggedIn) {
  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleAdminLogin}>
        <div>{languageSelector()}</div>
        <h1>KIVU TASTE</h1>
        <p>{t("adminLogin")}</p>

        <label>{t("username")}</label>
       <input
  type="text"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  placeholder="Enter admin username"
  required
/>

        <label>{t("password")}</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {loginError && <p className="login-error">{loginError}</p>}

        <button type="submit">{t("login")}</button>
        <a href="/">{t("backWebsite")}</a>
      </form>
    </div>
  );
}

  // ADMIN DASHBOARD
  if (isAdminPage && isLoggedIn) {
    return (
      <div className="admin-dashboard">
        <aside className="admin-sidebar">
          <div>{languageSelector()}</div>
          <h2>KIVU TASTE</h2>
          <p>{t("adminPanel")}</p>

          <nav>
            <a href="#overview">{t("dashboard")}</a>
            <a href="#orders">{t("orders")}</a>
            <a href="#reservations">{t("reservations")}</a>
            <a href="#menu">{t("menuManagement")}</a>
            <a href="#reviews-admin">{t("reviews")}</a>
            <a href="#administrators">Administrator Management</a>
          </nav>

          <a href="/">{t("backWebsite")}</a>
          <button onClick={adminLogout}>{t("logout")}</button>
        </aside>

        <main className="admin-main">
          <header className="admin-header">
            <div>
              <h1>{t("dashboardTitle")}</h1>
              <p>{t("dashboardWelcome")}</p>
            </div>
            <span>{t("administrator")}</span>
          </header>

          <section className="admin-stats" id="overview">
            <div className="admin-card">
              <h3>{t("totalOrders")}</h3>
              <strong>{orders.length}</strong>
              <p>{t("customerOrders")}</p>
            </div>

            <div className="admin-card">
              <h3>{t("reservations")}</h3>
              <strong>{reservations.length}</strong>
              <p>{t("tableBookings")}</p>
            </div>

            <div className="admin-card">
              <h3>{t("sales")}</h3>
              <strong>{money(totalSales)}</strong>
              <p>{t("paidOrders")}</p>
            </div>

            <div className="admin-card">
              <h3>{t("menuItems")}</h3>
              <strong>{menuItems.length}</strong>
              <p>{t("availableMeals")}</p>
            </div>

            <div className="admin-card">
              <h3>{t("customerReviews")}</h3>
              <strong>{reviews.length}</strong>
              <p>{t("customerFeedback")}</p>
            </div>
          </section>

          <section className="admin-panel" id="orders">
            <h2>{t("orderManagement")} ({orders.length})</h2>

            {orders.length === 0 ? (
              <p>{t("noOrders")}</p>
            ) : (
              orders.map((order) => (
                <div className="admin-record" key={order.id}>
                  <h3>{t("orderNumberLabel")} #{order.id}</h3>
                  <p>{t("date")}: {order.date}</p>
                  <p>{t("customer")}: {order.customerName || "N/A"}</p>
                  <p>{t("phone")}: {order.customerPhone || "N/A"}</p>

                  {order.items.map((item, index) => (
                    <p key={index}>
                      {item.name} x {item.quantity} —{" "}
                      {money(item.price * item.quantity)}
                    </p>
                  ))}

                  <strong>{t("total")}: {money(order.total)}</strong>

                  <p>
                    {t("paymentMethodLabel")}:{" "}
                    <strong>{order.paymentMethod || "N/A"}</strong>
                  </p>

                  <p>
                    {t("paymentPhoneLabel")}: {order.paymentPhone || "N/A"}
                  </p>

                  <p>
                    {t("paymentReference")}: {order.paymentReference || "N/A"}
                  </p>

                  <p>
                    {t("paymentStatus")}:{" "}
                    <strong>{order.paymentStatus || "N/A"}</strong>
                  </p>

                  <label>{t("updateOrderStatus")}</label>
                  <select
                    value={order.status || "Pending"}
                    onChange={(e) =>
                      updateOrderStatus(order.id, e.target.value)
                    }
                  >
                    <option value="Pending">{t("pending")}</option>
                    <option value="Preparing">{t("preparing")}</option>
                    <option value="Completed">{t("completed")}</option>
                    <option value="Cancelled">{t("cancelled")}</option>
                  </select>

                  <label>{t("updatePaymentStatus")}</label>
                  <select
                    value={
                      order.paymentStatus ||
                      (order.paymentMethod === "Cash on Delivery"
                        ? "Pay on delivery"
                        : "Awaiting manual confirmation")
                    }
                    onChange={(e) =>
                      updatePaymentStatus(order.id, e.target.value)
                    }
                  >
                    <option value="PENDING">Pending Confirmation</option>
                    <option>Pay on delivery</option>
                    <option>Awaiting manual confirmation</option>
                    <option>Paid</option>
                    <option>Payment failed</option>
                  </select>

                  <button onClick={() => deleteOrder(order.id)}>
                    <Trash2 size={16} /> {t("deleteOrder")}
                  </button>
                </div>
              ))
            )}
          </section>

          <section className="admin-panel" id="reservations">
            <h2>{t("reservations")} ({reservations.length})</h2>

            {reservations.length === 0 ? (
              <p>{t("noReservations")}</p>
            ) : (
              reservations.map((item) => (
                <div className="admin-record" key={item.id}>
                  <h3>{item.name}</h3>
                  <p>{t("phone")}: {item.phone}</p>
                  <p>{t("reservationDate")}: {item.date}</p>
                  <p>{t("reservationTime")}: {item.time}</p>
                  <p>{t("guestsLabel")}: {item.guests}</p>
                  <p>{t("notes")}: {item.notes || t("none")}</p>

                  <label>{t("reservationStatus")}</label>
                  <select
                    value={item.status || "Pending"}
                    onChange={(e) =>
                      updateReservationStatus(item.id, e.target.value)
                    }
                  >
                    <option value="Pending">{t("pending")}</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">{t("completed")}</option>
                    <option value="Cancelled">{t("cancelled")}</option>
                  </select>

                  <button onClick={() => deleteReservation(item.id)}>
                    <Trash2 size={16} /> {t("deleteReservation")}
                  </button>
                </div>
              ))
            )}
          </section>

          <section className="admin-panel" id="menu">
            <h2>{t("menuManagement")}</h2>
            <p>{t("menuInstructions")}</p>

            <form
              className="menu-admin-form"
              id="menu-form"
              onSubmit={saveMeal}
            >
              <h3>{editingMealId ? t("editMeal") : t("addMeal")}</h3>

              <label>{t("mealName")}</label>
              <input
                value={mealForm.name}
                onChange={(e) =>
                  setMealForm({ ...mealForm, name: e.target.value })
                }
                placeholder={t("mealPlaceholder")}
                required
              />

              <label>{t("price")}</label>
              <input
                type="number"
                min="1"
                value={mealForm.price}
                onChange={(e) =>
                  setMealForm({ ...mealForm, price: e.target.value })
                }
                placeholder="7000"
                required
              />

              <label>{t("imageUrl")}</label>
              <input
                type="url"
                value={mealForm.image}
                onChange={(e) =>
                  setMealForm({ ...mealForm, image: e.target.value })
                }
                placeholder={t("imagePlaceholder")}
                required
              />

              <label>{t("category")}</label>
              <select
                value={mealForm.category}
                onChange={(e) =>
                  setMealForm({
                    ...mealForm,
                    category: e.target.value,
                  })
                }
              >
                <option>Fish</option>
                <option>Chicken</option>
                <option>Meat</option>
                <option>Drinks</option>
                <option>Desserts</option>
                <option>Other</option>
              </select>

              <label>{t("description")}</label>
              <textarea
                value={mealForm.description}
                onChange={(e) =>
                  setMealForm({
                    ...mealForm,
                    description: e.target.value,
                  })
                }
                placeholder={t("mealDescriptionPlaceholder")}
              />

              <label className="offer-checkbox">
                <input
                  type="checkbox"
                  checked={mealForm.offer}
                  onChange={(e) =>
                    setMealForm({
                      ...mealForm,
                      offer: e.target.checked,
                    })
                  }
                />
                {t("showOffer")}
              </label>

              <button type="submit">
                {editingMealId ? t("updateMeal") : t("addMeal")}
              </button>

              {editingMealId && (
                <button
                  type="button"
                  className="cancel-edit-button"
                  onClick={cancelMealEdit}
                >
                  {t("cancelEdit")}
                </button>
              )}
            </form>

            <h3 className="menu-list-heading">
              {t("availableMeals")} ({menuItems.length})
            </h3>

            <div className="admin-menu-grid">
              {menuItems.map((meal) => (
                <div className="admin-menu-item" key={meal.id}>
                  <img src={meal.image} alt={meal.name} />

                  <div className="admin-menu-info">
                    <h3>{meal.name}</h3>
                    <strong>{money(meal.price)}</strong>
                    <p>
                      {t(String(meal.category || "Other").toLowerCase()) ||
                        meal.category || "Other"}{" "}
                      {meal.offer ? `• ${t("specialOffer")}` : ""}
                    </p>
                    <p>{meal.description}</p>

                    <div className="menu-action-buttons">
                      <button onClick={() => editMeal(meal)}>
                        {t("edit")}
                      </button>
                      <button onClick={() => deleteMeal(meal.id)}>
                        {t("delete")}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="admin-panel" id="reviews-admin">
            <h2>{t("customerReviews")} ({reviews.length})</h2>

            {reviews.length === 0 ? (
              <p>{t("noReviews")}</p>
            ) : (
              reviews.map((review) => (
                <div className="admin-record" key={review.id}>
                  <h3>
                    {review.name} — {"★".repeat(Number(review.rating))}
                  </h3>
                  <p>{review.message}</p>
                  <p>{review.date}</p>
                  <button onClick={() => deleteReview(review.id)}>
                    <Trash2 size={16} /> {t("reviewDelete")}
                  </button>
                </div>
              ))
            )}
          </section>
<section className="admin-panel" id="administrators">
  <h2>Administrator Management</h2>
  <p>Manage Kivu Taste administrators.</p>

  
<form
  onSubmit={async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const name = form.elements.adminName.value.trim();
    const email = form.elements.adminEmail.value.trim();

    const token = sessionStorage.getItem("kivuAdminToken");

    if (!token) {
      alert("Please log in as Super Administrator first.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/admins`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not add administrator.");
      }

      alert(
        "Administrator invitation created successfully!\n\n" +
        "Name: " + data.admin.name +
        "\nEmail: " + data.admin.email +
        "\n\nInvitation link (valid for 24 hours):\n" +
        data.invitationUrl
      );

      form.reset();
    } catch (error) {
      console.error("Add Administrator Error:", error);
      alert(error.message);
    }
  }}
><label>Administrator Name</label>
<input
  type="text"
  name="adminName"
  placeholder="Enter administrator name"
  required
/>

<label>Email Address</label>
<input
  type="email"
  name="adminEmail"
  placeholder="example@gmail.com"
  required
/>

<button type="submit">
  Add Administrator
</button>
</form>

<p>
  Administrator invitations are securely created through the backend.
</p>
</section>
<footer className="admin-footer">
  Kivu Taste Demo Dashboard | Developed by NZAYIKORERA BIENFAIT
</footer>
</main>
</div>

    );
  }

  // CUSTOMER WEBSITE
  return (
    <div className="app">
      <header className="navbar">
       <a href="#home" className="brand">
  BIENFAIT <span>KIVU TASTE</span>
</a>

        <nav className="main-navigation">
  <a href="#home">{t("home")}</a>
  <a href="#about">{t("about")}</a>
  <a href="#menu">{t("menu")}</a>
  <a href="#offers">{t("offers")}</a>
  <a href="#reviews">{t("reviews")}</a>
  <a href="#track">{t("track")}</a>
  <a href="#reservation">{t("reservation")}</a>
  <a href="#contact">{t("contact")}</a>
   <a className="cart-link" href="#cart">
            <ShoppingCart size={18} />
            {t("cart")} ({totalItems})
          </a>

        </nav>

        {languageSelector()}
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="small-title">{t("welcome")}</p>
         <h1>BIENFAIT KIVU TASTE RESTAURANT</h1>
          <p>{t("heroDescription")}</p>
          <a className="gold-button" href="#menu">
            <Utensils size={18} />
            {t("exploreMenu")}
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="hero-photo">
          <button
            type="button"
            className="developer-photo-button"
            onClick={() => {
              document.getElementById("about")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            aria-label="Meet the developer"
          >
            <img
              src="/images/bienfait.png"
              alt="NZAYIKORERA Bienfait"
            />
            <span>{t("meetDeveloper")}</span>
          </button>
        </div>
      </section>

      <section className="menu section" id="menu">
        <p className="small-title">{t("specialities")}</p>
        <h2>{t("menuTitle")}</h2>
        <p className="section-description">{t("menuDescription")}</p>

        <div className="meal-search">
          <Search size={21} />
          <input
            type="search"
            placeholder={t("searchMeals")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label={t("searchMeals")}
          />
          {searchTerm && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <div className="category-buttons">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active-category" : ""}
              onClick={() => setCategory(item)}
            >
              {t(item.toLowerCase()) || item}
            </button>
          ))}
        </div>

        {filteredMeals.length === 0 ? (
          <p>{t("noMeals")}</p>
        ) : (
          <div className="meal-grid">
            {filteredMeals.map((meal) => (
              <article className="meal-card" key={meal.id}>
                {meal.offer && (
                  <span className="offer-tag">{t("specialOffer")}</span>
                )}

                <img src={meal.image} alt={meal.name} />

                <div className="meal-info">
                  <span className="meal-category">
                    {t(String(meal.category || "Other").toLowerCase()) ||
                      meal.category || "Other"}
                  </span>
                  <h3>{meal.name}</h3>
                  <p className="meal-description">{meal.description}</p>
                  <p className="meal-price">{money(meal.price)}</p>
                  <button
                    className="order-button"
                    onClick={() => addToCart(meal)}
                  >
                    <Plus size={17} />
                    {t("addToCart")}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {notice && <p className="notice-message">{notice}</p>}
      </section>

      <section className="offers-section section" id="offers">
        <p className="small-title">{t("specialDeals")}</p>
        <h2>{t("specialOffers")}</h2>
        <p>{t("discoverMeals")}</p>

        {offers.length === 0 ? (
          <p>{t("comingSoon")}</p>
        ) : (
          <div className="meal-grid">
            {offers.map((meal) => (
              <article className="meal-card" key={meal.id}>
                <span className="offer-tag">{t("specialOffer")}</span>
                <img src={meal.image} alt={meal.name} />

                <div className="meal-info">
                  <h3>{meal.name}</h3>
                  <p>{meal.description}</p>
                  <strong className="meal-price">
                    {money(meal.price)}
                  </strong>
                  <button
                    className="order-button"
                    onClick={() => addToCart(meal)}
                  >
                    <ShoppingCart size={17} />
                    {t("orderMeal")}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="cart-section section" id="cart">
        <p className="small-title">{t("selection")}</p>
        <h2>{t("shoppingCart")}</h2>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <ShoppingCart size={42} />
            <h3>{t("emptyCart")}</h3>
            <p>{t("chooseMeal")}</p>
            <a className="gold-button" href="#menu">
              {t("browseMenu")}
            </a>
          </div>
        ) : (
          <div className="cart-box">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>{money(item.price)} each</p>
                </div>

                <div className="quantity-controls">
                  <button
                    aria-label={`Decrease ${item.name}`}
                    onClick={() => changeQuantity(item.id, -1)}
                  >
                    <Minus size={16} />
                  </button>
                  <strong>{item.quantity}</strong>
                  <button
                    aria-label={`Increase ${item.name}`}
                    onClick={() => changeQuantity(item.id, 1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <strong className="item-total">
                  {money(item.price * item.quantity)}
                </strong>

                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 size={16} />
                  {t("remove")}
                </button>
              </div>
            ))}

            <div className="cart-total">
              <span>{t("total")}</span>
              <strong>{money(totalPrice)}</strong>
            </div>

            <div className="checkout-customer">
              <h3>{t("customerInfo")}</h3>
              <input
                type="text"
                placeholder={t("fullName")}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
              <input
                type="tel"
                placeholder={`${t("phone")} (078...)`}
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                required
              />
            </div>

            <div className="payment-section">
              <h3>{t("paymentMethod")}</h3>

              <label>
                <input
                  type="radio"
                  name="payment"
                  value="Cash on Delivery"
                  checked={paymentMethod === "Cash on Delivery"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>
                  <strong>{t("cash")}</strong>
                  <small>{t("payAfter")}</small>
                </span>
              </label>

              <label>
                <input
                  type="radio"
                  name="payment"
                  value="MTN MoMoPay"
                  checked={paymentMethod === "MTN MoMoPay"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>
                  <strong>MTN MoMoPay</strong>
                  <small>Pay using MTN MoMoPay</small>
                </span>
              </label>

              <label>
                <input
                  type="radio"
                  name="payment"
                  value="MTN MoMo"
                  checked={paymentMethod === "MTN MoMo"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>
                  <strong>MTN Mobile Money</strong>
                  <small>Pay using MTN MoMo</small>
                </span>
              </label>

              <label>
                <input
                  type="radio"
                  name="payment"
                  value="Airtel Money"
                  checked={paymentMethod === "Airtel Money"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>
                  <strong>Airtel Money</strong>
                  <small>Pay using Airtel Money</small>
                </span>
              </label>

              {paymentMethod !== "Cash on Delivery" && (
                <div className="payment-phone-field">
                  <label>{t("mobileMoneyPhone")}</label>
                  <input
                    type="tel"
                    placeholder="078xxxxxxx"
                    value={paymentPhone}
                    onChange={(e) => setPaymentPhone(e.target.value)}
                  />
                </div>
              )}

              <p className="payment-notice">
                {paymentMethod === "Cash on Delivery"
                  ? t("paymentNoticeCash")
                  : t("paymentNoticeMobile")}
              </p>
            </div>

            <button
              className="checkout-button"
              onClick={checkout}
              disabled={isProcessingPayment}
            >
              {isProcessingPayment
                ? t("processing")
                : <>
                    <MessageCircle size={18} />
                    {t("confirmOrder")}
                  </>
              }
            </button>
          </div>
        )}
      </section>

      <section className="tracking-section section" id="track">
        <p className="small-title">ORDER UPDATES</p>
        <h2>{t("trackingTitle")}</h2>
        <p>{t("trackingDescription")}</p>

        <form className="tracking-form" onSubmit={findOrder}>
          <input
            type="text"
            placeholder={t("orderNumber")}
            value={trackId}
            onChange={(e) => setTrackId(e.target.value)}
            required
          />
          <button type="submit">
            <Search size={17} /> {t("trackButton")}
          </button>
        </form>

        {trackedOrder && (
          <div className="tracking-result">
            <h3>{t("orderNumberLabel")} #{trackedOrder.id}</h3>
            <p>{t("date")}: {trackedOrder.date}</p>
            <p>{t("total")}: {money(trackedOrder.total)}</p>
            <p>{t("paymentMethodLabel")}: {trackedOrder.paymentMethod}</p>
            <p>{t("paymentStatus")}: {trackedOrder.paymentStatus}</p>

            {trackedOrder.paymentReference && (
              <p>{t("paymentReference")}: {trackedOrder.paymentReference}</p>
            )}

            <strong
              className={`status-${String(
                trackedOrder.status
              ).toLowerCase()}`}
            >
              {t(String(trackedOrder.status).toLowerCase()) ||
                trackedOrder.status}
            </strong>

            <div className="tracking-steps">
              <span
                className={
                  ["Pending", "Preparing", "Completed"].includes(
                    trackedOrder.status
                  )
                    ? "step-done"
                    : ""
                }
              >
                {t("pending")}
              </span>

              <span
                className={
                  ["Preparing", "Completed"].includes(trackedOrder.status)
                    ? "step-done"
                    : ""
                }
              >
                {t("preparing")}
              </span>

              <span
                className={
                  trackedOrder.status === "Completed" ? "step-done" : ""
                }
              >
                {t("completed")}
              </span>
            </div>
          </div>
        )}

        {notice && !trackedOrder && <p>{notice}</p>}
      </section>

      <section className="reviews section" id="reviews">
        <p className="small-title">{t("feedback")}</p>
        <h2>{t("peopleSay")}</h2>
        <p className="review-note">{t("reviewNote")}</p>

        <div className="review-grid">
          {reviews.length === 0 ? (
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p>{t("firstReview")}</p>
            </div>
          ) : (
            reviews.map((review) => (
              <div className="review-card" key={review.id}>
                <div className="stars">
                  {"★".repeat(Number(review.rating))}
                </div>
                <p>{review.message}</p>
                <h3>{review.name}</h3>
                <small>{review.date}</small>
              </div>
            ))
          )}
        </div>

        <form className="review-form" onSubmit={submitReview}>
          <h3>{t("leaveReview")}</h3>

          <input
            placeholder={t("fullName")}
            value={reviewForm.name}
            onChange={(e) =>
              setReviewForm({ ...reviewForm, name: e.target.value })
            }
            required
          />

          <label>{t("rating")}</label>
          <select
            value={reviewForm.rating}
            onChange={(e) =>
              setReviewForm({ ...reviewForm, rating: e.target.value })
            }
          >
            <option value="5">★★★★★ - {t("excellent")}</option>
            <option value="4">★★★★ - {t("veryGood")}</option>
            <option value="3">★★★ - {t("good")}</option>
            <option value="2">★★ - {t("fair")}</option>
            <option value="1">★ - {t("poor")}</option>
          </select>

          <textarea
            placeholder="Write your experience..."
            value={reviewForm.message}
            onChange={(e) =>
              setReviewForm({ ...reviewForm, message: e.target.value })
            }
            required
          />

          <button type="submit">{t("submitReview")}</button>
        </form>
      </section>

      <section className="reservation-section" id="reservation">
        <h2>{t("reserveTitle")}</h2>
        <p>{t("reserveDescription")}</p>

        <form className="reservation-form" onSubmit={submitReservation}>
          <input
            placeholder={t("fullName")}
            value={reservation.name}
            onChange={(e) =>
              setReservation({ ...reservation, name: e.target.value })
            }
            required
          />

          <input
            type="tel"
            placeholder={t("phone")}
            value={reservation.phone}
            onChange={(e) =>
              setReservation({ ...reservation, phone: e.target.value })
            }
            required
          />

          <label>{t("reservationDate")}</label>
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={reservation.date}
            onChange={(e) =>
              setReservation({ ...reservation, date: e.target.value })
            }
            required
          />

          <label>{t("reservationTime")}</label>
          <input
            type="time"
            value={reservation.time}
            onChange={(e) =>
              setReservation({ ...reservation, time: e.target.value })
            }
            required
          />

          <label>{t("guests")}</label>
          <input
            type="number"
            min="1"
            max="20"
            value={reservation.guests}
            onChange={(e) =>
              setReservation({ ...reservation, guests: e.target.value })
            }
            required
          />

          <textarea
            placeholder={t("reservationNotes")}
            value={reservation.notes}
            onChange={(e) =>
              setReservation({ ...reservation, notes: e.target.value })
            }
          />

          <button type="submit">
            <CalendarDays size={17} />
            {t("sendReservation")}
          </button>
        </form>
      </section>

      <section className="contact section" id="contact">
        <p className="small-title">{t("getInTouch")}</p>
        <h2>{t("contactTitle")}</h2>
        <p>{t("contactDescription")}</p>

        <a
          className="gold-button"
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            "Hello Bienfait, I am interested in your website development services."
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} />
          {t("contactDeveloper")}
          <ArrowRight size={18} />
        </a>
      </section>

      <section className="developer-info section" id="about">
        <p className="small-title">{t("developer")}</p>
        <h2>{t("meetDeveloper")}</h2>

        <img
          src="/images/bienfait.png"
          alt="NZAYIKORERA Bienfait"
        />

        <h3>NZAYIKORERA BIENFAIT</h3>

        <p>
          I am a Software Development student from Rwanda,
          passionate about creating modern and responsive websites.
        </p>

        <h3>{t("myServices")}</h3>

        <ul className="developer-services">
          <li>Restaurant Website Development</li>
          <li>Business Website Development</li>
          <li>Responsive Website Design</li>
          <li>Website Maintenance</li>
        </ul>

        <a
          className="gold-button"
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            "Hello Bienfait, I am interested in your website development services."
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} />
          {t("hireMe")}
        </a>
      </section>

     <footer className="kivu-footer">
  <div className="footer-main">
    <div className="footer-brand">
      <h2>KIVU <span>TASTE</span></h2>
      <h3>Delicious Moments, Unforgettable Taste.</h3>
      <p>Discover delicious meals and enjoy a memorable dining experience.</p>
    </div>

    <div className="footer-column">
      <h3>{t("explore")}</h3>
      <a href="#home">{t("home")}</a>
      <a href="#menu">{t("menu")}</a>
      <a href="#offers">{t("offers")}</a>
      <a href="#reservation">{t("reservation")}</a>
      <a href="#reviews">{t("reviews")}</a>
    </div>

    <div className="footer-column">
      <h3>{t("customerCare")}</h3>
      <a href="#contact">{t("contact")}</a>
      <a href="#track">{t("track")}</a>
      <a href="#cart">{t("shoppingCart")}</a>
      <a href="#about">{t("meetDeveloper")}</a>
    </div>

    <div className="footer-column footer-location">
      <h3>{t("findUs")}</h3>
      <p>Kumbya, Kanjongo</p>
      <p>Nyamasheke District</p>
      <p>Western Province, Rwanda</p>
      <a
        href="https://www.google.com/maps/search/?api=1&query=Kumbya%2C+Kanjongo%2C+Nyamasheke%2C+Rwanda"
        target="_blank"
        rel="noreferrer"
      >
        {t("viewLocation")} ↗
      </a>
    </div>
  </div>

  <div className="footer-contact">
    <div>
      <h3>{t("getInTouch")}</h3>
      <p>{t("contactDescription")}</p>
      <a
        className="footer-whatsapp"
        href="https://wa.me/250786441670"
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={17} />
        {t("contactDeveloper")}
      </a>
    </div>

    <div className="footer-developer">
      <img src="/images/bienfait.png" alt="Developer" />
      <div>
        <h3>{t("designedBy")}</h3>
        <h2>NZAYIKORERA Bienfait</h2>
        <p>Software Development Student from Rwanda</p>
        <p>Restaurant Websites and Business Websites</p>
        <p>Responsive Design and Website Maintenance</p>
        <a href="#about">{t("meetDeveloper")}</a>
      </div>
    </div>
  </div>

  <div className="footer-bottom">
    <p>© 2026 Kivu Taste Restaurant. All rights reserved.</p>
    <p>Made with care in Rwanda</p>
  </div>

  <div className="footer-admin">
  <a href="/admin">Admin Login</a>
</div>
</footer>
    </div>
  );
}

export default App;

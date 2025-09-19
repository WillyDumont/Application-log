import { GamificationLevel, User, Newsletter, Idea, Contact, Comment, Site, SiteLevel } from './types';

export const GAMIFICATION_LEVELS = {
  [GamificationLevel.PADAWAN]: { name: 'Padawan', minPoints: 0, nextLevelPoints: 100 },
  [GamificationLevel.CHEVALIER]: { name: 'Chevalier', minPoints: 100, nextLevelPoints: 500 },
  [GamificationLevel.MAITRE]: { name: 'Maître', minPoints: 500, nextLevelPoints: 2000 },
  [GamificationLevel.GRAND_MAITRE]: { name: 'Grand Maître', minPoints: 2000, nextLevelPoints: Infinity },
};

export const USERS: User[] = [
  { id: 1, name: 'Alice Dubois', avatar: 'https://picsum.photos/seed/cartoon-logistics-woman1/100/100', level: GamificationLevel.GRAND_MAITRE, points: 2540, site: 'Villeurbanne', innovationTeam: 'Alpha', friends: [2, 3, 4] },
  { id: 2, name: 'Bruno Leclerc', avatar: 'https://picsum.photos/seed/cartoon-logistics-man1/100/100', level: GamificationLevel.MAITRE, points: 1850, site: 'Meysieu', innovationTeam: 'Bravo', friends: [1, 5] },
  { id: 3, name: 'Chloé Martin', avatar: 'https://picsum.photos/seed/cartoon-logistics-woman2/100/100', level: GamificationLevel.MAITRE, points: 1200, site: 'Villaroche', innovationTeam: 'Charlie', friends: [1, 4, 6] },
  { id: 4, name: 'David Garcia', avatar: 'https://picsum.photos/seed/cartoon-logistics-man2/100/100', level: GamificationLevel.CHEVALIER, points: 450, site: 'Villeurbanne', innovationTeam: 'Alpha', friends: [1, 3] },
  { id: 5, name: 'Eva Simon', avatar: 'https://picsum.photos/seed/cartoon-logistics-woman3/100/100', level: GamificationLevel.CHEVALIER, points: 210, site: 'Meysieu', innovationTeam: 'Bravo', friends: [2] },
  { id: 6, name: 'Fabien Rousseau', avatar: 'https://picsum.photos/seed/cartoon-logistics-man3/100/100', level: GamificationLevel.PADAWAN, points: 80, site: 'Villaroche', innovationTeam: 'Charlie', friends: [3] },
];

export const LOGGED_IN_USER_ID = 1;

export const SITES: Site[] = [
    {
        id: 1,
        name: 'Villeurbanne',
        level: SiteLevel.OR,
        score: 8500,
        evolutionPoints: 500,
        maxPointsForLevel: 1000,
        imageUrl: 'https://picsum.photos/seed/cartoon-logistics-warehouse1/600/400',
        metrics: { assiduite: 95, questionsPosees: 120, personnesSurSite: 250, evolutions: 15 },
    },
    {
        id: 2,
        name: 'Meysieu',
        level: SiteLevel.ARGENT,
        score: 6200,
        evolutionPoints: 200,
        maxPointsForLevel: 1000,
        imageUrl: 'https://picsum.photos/seed/cartoon-logistics-hub2/600/400',
        metrics: { assiduite: 88, questionsPosees: 85, personnesSurSite: 180, evolutions: 9 },
    },
    {
        id: 3,
        name: 'Villaroche',
        level: SiteLevel.ARGENT,
        score: 5900,
        evolutionPoints: 900,
        maxPointsForLevel: 1000,
        imageUrl: 'https://picsum.photos/seed/cartoon-logistics-center3/600/400',
        metrics: { assiduite: 91, questionsPosees: 70, personnesSurSite: 150, evolutions: 7 },
    }
];


export const NEWSLETTERS: Newsletter[] = [
  { id: 1, title: 'Flash Innovation de Juin', summary: 'Comment l\'Internet des Objets (IoT) transforme la traçabilité de nos colis.', imageUrl: 'https://picsum.photos/seed/cartoon-iot-parcels/600/400', date: '20 Juin 2024', featured: true },
  { id: 2, title: 'Flash Innovation de Mai', summary: 'Focus sur les solutions de livraison du dernier kilomètre et les véhicules électriques.', imageUrl: 'https://picsum.photos/seed/cartoon-electric-delivery-truck/600/400', date: '23 Mai 2024', featured: true },
  { id: 3, title: 'Flash Innovation d\'Avril', summary: 'Analyse des nouvelles tendances en matière d\'automatisation des entrepôts.', imageUrl: 'https://picsum.photos/seed/cartoon-warehouse-automation/600/400', date: '25 Avr 2024', featured: true },
  { id: 4, title: 'Emballages Écologiques : Notre Engagement', summary: 'Nous passons à des matériaux 100% recyclables et biodégradables pour tous nos colis.', imageUrl: 'https://picsum.photos/seed/cartoon-eco-friendly-boxes/600/400', date: '01 Juil 2024', featured: false },
  { id: 5, title: 'La Blockchain pour une Traçabilité Accrue', summary: 'Sécurisation de la chaîne d\'approvisionnement grâce à la technologie blockchain.', imageUrl: 'https://picsum.photos/seed/cartoon-supply-chain-secure/600/400', date: '15 Juin 2024', featured: false },
  { id: 6, title: 'Hackathon Interne : Les Gagnants', summary: 'Retour sur notre dernier hackathon et les projets innovants qui en sont ressortis.', imageUrl: 'https://picsum.photos/seed/cartoon-logistics-innovation-team/600/400', date: '10 Juin 2024', featured: false },
];

const initialComments: Comment[] = [
    { id: 1, authorId: 2, text: 'Excellente idée ! Cela pourrait vraiment réduire nos délais.', timestamp: '2024-07-16T10:00:00Z' },
    { id: 2, authorId: 3, text: 'J\'y avais pensé aussi. On pourrait l\'intégrer avec le système X.', timestamp: '2024-07-16T10:30:00Z' },
];

export const IDEAS: Idea[] = [
  { id: 1, title: 'Optimisation des tournées par quartier', description: 'Utiliser une IA pour regrouper les livraisons par quartier et non plus par ordre d\'arrivée, afin de minimiser les trajets et l\'empreinte carbone.', authorId: 4, votes: 128, comments: initialComments },
  { id: 2, title: 'Application mobile pour le suivi en temps réel', description: 'Développer une app plus intuitive pour les clients, avec une carte de suivi du livreur en direct et des notifications push personnalisables.', authorId: 2, votes: 95, comments: [] },
  { id: 3, title: 'Casiers de livraison intelligents dans les villes', description: 'Installer des casiers sécurisés dans des points stratégiques pour que les clients puissent récupérer leurs colis 24/7.', authorId: 5, votes: 210, comments: [] },
];

export const CONTACTS: Contact[] = [
  { id: 1, name: 'Willy Dumont', role: 'Responsable Innovation', email: 'willy.dumont@logistix.com', phone: '+33 1 23 45 67 89', avatar: 'https://picsum.photos/seed/cartoon-logistics-manager1/100/100' },
  { id: 2, name: 'Jérémie Grenier', role: 'Coordinateur Projet Innovation', email: 'jeremie.grenier@logistix.com', phone: '+33 1 23 45 67 90', avatar: 'https://picsum.photos/seed/cartoon-logistics-coordinator2/100/100' },
];
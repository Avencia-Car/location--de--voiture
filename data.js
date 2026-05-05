let appData = {
  categories: [
    {
      key: 'vw',
      title: 'Volkswagen',
      icon: '🚘',
      subCategories: [
        { key: 'golf', title: 'Golf' },
        { key: 'tiguan', title: 'Tiguan' }
      ]
    },
    {
      key: 'dacia',
      title: 'Dacia',
      icon: '🚙',
      subCategories: [
        { key: 'log', title: 'Logan' },
        { key: 'duster', title: 'Duster' }
      ]
    },
    {
      key: 'opel',
      title: 'Opel',
      icon: '🛻',
      subCategories: [
        { key: 'corsa', title: 'Corsa' },
        { key: 'crossland', title: 'Crossland' }
      ]
    }
  ],
  items: [
    { id: 'vw-golf-01', category: 'vw', subCategory: 'golf', title: 'Volkswagen Golf', price: '420 MAD / jour', available: 'Disponible', description: 'Compacte, élégante et bien équipée pour la ville.', image: 'images/VW-Golf-2020-Neuve-Maroc-14.jpg' },
    { id: 'vw-tiguan-02', category: 'vw', subCategory: 'tiguan', title: 'Volkswagen Tiguan', price: '520 MAD / jour', available: 'Disponible', description: 'SUV moderne avec confort et espace pour la famille.', image: 'images/VW-Tiguan-2024-Neuve-Maroc-10.jpg' },
    { id: 'dacia-log-03', category: 'dacia', subCategory: 'log', title: 'Dacia Logan', price: '320 MAD / jour', available: 'Disponible', description: 'Solution économique pour vos trajets quotidiens.', image: 'images/DACIA-Logan-2021-Neuve-Maroc-08.jpg' },
    { id: 'dacia-dus-04', category: 'dacia', subCategory: 'duster', title: 'Dacia Duster', price: '450 MAD / jour', available: 'Disponible', description: 'Tout-terrain abordable pour les escapades et routes mixtes.', image: 'images/DACIA-Duster-2022-Neuve-Maroc-15.jpg' },
    { id: 'opel-cor-05', category: 'opel', subCategory: 'corsa', title: 'Opel Corsa', price: '390 MAD / jour', available: 'Disponible', description: 'Petite citadine agile et confortable.', image: 'images/OPEL-Corsa-2024-Neuve-Maroc-07.jpg' },
    { id: 'opel-cro-06', category: 'opel', subCategory: 'crossland', title: 'Opel Crossland', price: '470 MAD / jour', available: 'Disponible', description: 'SUV compact idéal pour la conduite urbaine et week-end.', image: 'images/Opel-Crossland-X-2018-neuve-Maroc-05.jpg' }
  ]
};

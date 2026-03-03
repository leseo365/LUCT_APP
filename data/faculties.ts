// data/faculties.ts

export type Course = {
  id: string;
  name: string;
  description: string;
  rating: number;
  image: any;
  video: {
    mobile: any;
    web: string;
  };
};

export type Faculty = {
  id: string;
  name: string;
  description: string;
  image: any;
  courses: Course[];
};

export const faculties: Faculty[] = [
  {
    id: 'art_design',
    name: 'Faculty of Art & Design',
    description: 'Explore creativity and design at Limkokwing University.',
    image: require('../assets/images/art_design.jpeg'),
    courses: [
      {
        id: 'graphic_design',
        name: 'Graphic Design',
        description: 'Learn graphic design basics.',
        rating: 0,
        image: require('../assets/images/graphic_design.jpeg'),
        video: {
          mobile: require('../assets/videos/graphic_design.mp4'),
          web: '/assets/videos/graphic_design.mp4',
        },
      },
      {
        id: 'fashion_design',
        name: 'Fashion Design',
        description: 'Learn fashion design principles.',
        rating: 0,
        image: require('../assets/images/fashion_design.jpeg'),
        video: {
          mobile: require('../assets/videos/fashion_design.mp4'),
          web: '/assets/videos/fashion_design.mp4',
        },
      },
      {
        id: 'animation',
        name: 'Animation',
        description: 'Create 2D and 3D animations.',
        rating: 0,
        image: require('../assets/images/animation.jpeg'),
        video: {
          mobile: require('../assets/videos/animation.mp4'),
          web: '/assets/videos/animation.mp4',
        },
      },
      {
        id: 'interior_design',
        name: 'Interior Design',
        description: 'Design modern interior spaces.',
        rating: 0,
        image: require('../assets/images/interior_design.jpeg'),
        video: {
          mobile: require('../assets/videos/interior_design.mp4'),
          web: '/assets/videos/interior_design.mp4',
        },
      },
      {
        id: 'multimedia_design',
        name: 'Multimedia Design',
        description: 'Design digital media content.',
        rating: 0,
        image: require('../assets/images/multimedia_design.jpeg'),
        video: {
          mobile: require('../assets/videos/multimedia_design.mp4'),
          web: '/assets/videos/multimedia_design.mp4',
        },
      },
    ],
  },

  {
    id: 'business',
    name: 'Faculty of Business',
    description: 'Develop business skills for the global market.',
    image: require('../assets/images/business.jpeg'),
    courses: [
      {
        id: 'marketing',
        name: 'Marketing',
        description: 'Learn modern marketing strategies.',
        rating: 0,
        image: require('../assets/images/marketing.jpeg'),
        video: {
          mobile: require('../assets/videos/marketing.mp4'),
          web: '/assets/videos/marketing.mp4',
        },
      },
      {
        id: 'finance',
        name: 'Finance',
        description: 'Explore financial management.',
        rating: 0,
        image: require('../assets/images/finance.jpeg'),
        video: {
          mobile: require('../assets/videos/finance.mp4'),
          web: '/assets/videos/finance.mp4',
        },
      },
      {
        id: 'entrepreneurship',
        name: 'Entrepreneurship',
        description: 'Build and run businesses.',
        rating: 0,
        image: require('../assets/images/entrepreneurship.jpeg'),
        video: {
          mobile: require('../assets/videos/entrepreneurship.mp4'),
          web: '/assets/videos/entrepreneurship.mp4',
        },
      },
      {
        id: 'management',
        name: 'Management',
        description: 'Lead teams and organizations.',
        rating: 0,
        image: require('../assets/images/management.jpeg'),
        video: {
          mobile: require('../assets/videos/management.mp4'),
          web: '/assets/videos/management.mp4',
        },
      },
      {
        id: 'accounting',
        name: 'Accounting',
        description: 'Understand financial records.',
        rating: 0,
        image: require('../assets/images/accounting.jpeg'),
        video: {
          mobile: require('../assets/videos/accounting.mp4'),
          web: '/assets/videos/accounting.mp4',
        },
      },
    ],
  },

  {
    id: 'ict',
    name: 'Faculty of ICT',
    description: 'Technology, computing and innovation.',
    image: require('../assets/images/tech.jpeg'),
    courses: [
      {
        id: 'software_engineering',
        name: 'Software Engineering',
        description: 'Build software systems.',
        rating: 0,
        image: require('../assets/images/software_engineering.jpeg'),
        video: {
          mobile: require('../assets/videos/software_engineering.mp4'),
          web: '/assets/videos/software_engineering.mp4',
        },
      },
      {
        id: 'cyber_security',
        name: 'Cyber Security',
        description: 'Protect digital systems.',
        rating: 0,
        image: require('../assets/images/cyber_security.jpeg'),
        video: {
          mobile: require('../assets/videos/cyber_security.mp4'),
          web: '/assets/videos/cyber_security.mp4',
        },
      },
      {
        id: 'data_science',
        name: 'Data Science',
        description: 'Work with big data.',
        rating: 0,
        image: require('../assets/images/data_science.jpeg'),
        video: {
          mobile: require('../assets/videos/data_science.mp4'),
          web: '/assets/videos/data_science.mp4',
        },
      },
      {
        id: 'artificial_intelligence',
        name: 'Artificial Intelligence',
        description: 'AI systems and logic.',
        rating: 0,
        image: require('../assets/images/artificial_intelligence.jpeg'),
        video: {
          mobile: require('../assets/videos/artificial_intelligence.mp4'),
          web: '/assets/videos/artificial_intelligence.mp4',
        },
      },
      {
        id: 'networking',
        name: 'Networking',
        description: 'Computer networks and security.',
        rating: 0,
        image: require('../assets/images/networking.jpeg'),
        video: {
          mobile: require('../assets/videos/networking.mp4'),
          web: '/assets/videos/networking.mp4',
        },
      },
    ],
  },

  {
    id: 'hospitality_tourism',
    name: 'Faculty of Hospitality & Tourism',
    description: 'Prepare for careers in global hospitality and tourism industries.',
    image: require('../assets/images/hospitality.jpeg'),
    courses: [
      {
        id: 'hotel_management',
        name: 'Hotel Management',
        description: 'Manage hotels and hospitality businesses.',
        rating: 0,
        image: require('../assets/images/hotel_management.jpeg'),
        video: {
          mobile: require('../assets/videos/hotel_management.mp4'),
          web: '/assets/videos/hotel_management.mp4',
        },
      },
      {
        id: 'tourism_management',
        name: 'Tourism Management',
        description: 'Develop and manage tourism services.',
        rating: 0,
        image: require('../assets/images/tourism_management.jpeg'),
        video: {
          mobile: require('../assets/videos/tourism_management.mp4'),
          web: '/assets/videos/tourism_management.mp4',
        },
      },
      {
        id: 'event_management',
        name: 'Event Management',
        description: 'Plan and manage events professionally.',
        rating: 0,
        image: require('../assets/images/event_management.jpeg'),
        video: {
          mobile: require('../assets/videos/event_management.mp4'),
          web: '/assets/videos/event_management.mp4',
        },
      },
      {
        id: 'culinary_arts',
        name: 'Culinary Arts',
        description: 'Master professional cooking techniques.',
        rating: 0,
        image: require('../assets/images/culinary_arts.jpeg'),
        video: {
          mobile: require('../assets/videos/culinary_arts.mp4'),
          web: '/assets/videos/culinary_arts.mp4',
        },
      },
      {
        id: 'travel_operations',
        name: 'Travel Operations',
        description: 'Handle travel and tour operations.',
        rating: 0,
        image: require('../assets/images/travel_operations.jpeg'),
        video: {
          mobile: require('../assets/videos/travel_operations.mp4'),
          web: '/assets/videos/travel_operations.mp4',
        },
      },
    ],
  },

  {
    id: 'communication_media',
    name: 'Faculty of Communication & Media',
    description: 'Explore media, communication and broadcasting industries.',
    image: require('../assets/images/communication_media.jpeg'),
    courses: [
      {
        id: 'journalism',
        name: 'Journalism',
        description: 'Learn news reporting and media writing.',
        rating: 0,
        image: require('../assets/images/journalism.jpeg'),
        video: {
          mobile: require('../assets/videos/journalism.mp4'),
          web: '/assets/videos/journalism.mp4',
        },
      },
      {
        id: 'broadcasting',
        name: 'Broadcasting',
        description: 'Radio and television production skills.',
        rating: 0,
        image: require('../assets/images/broadcasting.jpeg'),
        video: {
          mobile: require('../assets/videos/broadcasting.mp4'),
          web: '/assets/videos/broadcasting.mp4',
        },
      },
      {
        id: 'public_relations',
        name: 'Public Relations',
        description: 'Build brand and corporate communication strategies.',
        rating: 0,
        image: require('../assets/images/public_relations.jpeg'),
        video: {
          mobile: require('../assets/videos/public_relations.mp4'),
          web: '/assets/videos/public_relations.mp4',
        },
      },
      {
        id: 'film_production',
        name: 'Film Production',
        description: 'Create and produce films professionally.',
        rating: 0,
        image: require('../assets/images/film_production.jpeg'),
        video: {
          mobile: require('../assets/videos/film_production.mp4'),
          web: '/assets/videos/film_production.mp4',
        },
      },
      {
        id: 'digital_media',
        name: 'Digital Media',
        description: 'Produce digital and social media content.',
        rating: 0,
        image: require('../assets/images/digital_media.jpeg'),
        video: {
          mobile: require('../assets/videos/digital_media.mp4'),
          web: '/assets/videos/digital_media.mp4',
        },
      },
    ],
  },
];
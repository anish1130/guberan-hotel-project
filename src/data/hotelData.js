export const HOTEL_INFO = {
  name: "GUBERAN",
  fullName: "Guberan Hotel",
  tagline: "Comfort. Privacy. Hospitality.",
  subTitle: "A comfortable and welcoming stay in the heart of Tittakudi.",
  owner: "Thennarasu",
  phone: "7358366459",
  phoneDisplay: "+91 73583 66459",
  whatsapp: "917358366459",
  location: {
    town: "Tittakudi",
    district: "Cuddalore District",
    state: "Tamil Nadu",
    country: "India",
    addressString: "GUBERAN, Tittakudi, Cuddalore District, Tamil Nadu, India",
    landmark: "Centrally positioned in Tittakudi with convenient access to town transit and main roads."
  },
  pricing: {
    refreshRoom: {
      rate: 100,
      unit: "1 Hour",
      display: "₹100 / 1 Hour"
    },
    dailyRoom: {
      rate: 1000,
      unit: "Day",
      display: "₹1,000 / Day"
    }
  }
};

export const ROOMS_DATA = [
  {
    id: "refresh-room",
    name: "Refresh Room",
    type: "Short Stay",
    price: 100,
    unit: "1 Hour",
    priceDisplay: "₹100",
    rateSuffix: "/ 1 Hour",
    badge: "Flexible Hourly Option",
    idealFor: "Travellers in transit, short freshen-up breaks, quick stops",
    description: "A convenient short-stay option for guests looking for a clean and comfortable place to refresh and relax.",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
    alt: "Modern clean refresh room with comfortable bed and ambient lighting",
    features: [
      "Short Stay",
      "Comfortable Space",
      "Clean Interior",
      "Privacy",
      "Flexible timing"
    ],
    amenitiesList: [
      "Air Conditioning / Fan",
      "Attached Spotless Washroom",
      "Fresh Towel & Toiletries",
      "High-Speed Wi-Fi",
      "Quiet & Secure Atmosphere"
    ],
    ctaText: "Enquire Now",
    popular: false
  },
  {
    id: "daily-stay",
    name: "Daily Stay Room",
    type: "Full Day Stay",
    price: 1000,
    unit: "Day",
    priceDisplay: "₹1,000",
    rateSuffix: "/ Day",
    badge: "Most Popular for Travelers",
    idealFor: "Family visits, business trips, weddings & pilgrims in Tittakudi",
    description: "A comfortable daily stay option for travellers, families and guests visiting Tittakudi.",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80",
    alt: "Spacious daily stay bedroom with king bed, pristine linens, and warm woodwork",
    features: [
      "Daily Stay",
      "Comfortable Bed",
      "Private Room",
      "Clean Environment",
      "Guest-Friendly Service"
    ],
    amenitiesList: [
      "Full Air Conditioning",
      "Clean En-suite Bathroom with Hot Water",
      "LED Flat-Screen TV",
      "Work Desk & Wardrobe Space",
      "Daily Housekeeping & Assistance"
    ],
    ctaText: "Book Now",
    popular: true
  }
];

export const FACILITIES_DATA = [
  {
    id: "wifi",
    name: "Free Wi-Fi",
    description: "Reliable internet connectivity throughout rooms and reception area.",
    icon: "Wifi",
    category: "Connectivity"
  },
  {
    id: "ac",
    name: "Air Conditioning",
    description: "Individual climate control for peaceful rest in all seasons.",
    icon: "Wind",
    category: "Comfort"
  },
  {
    id: "beds",
    name: "Comfortable Beds",
    description: "High-density mattresses and fresh, sanitized linens for restorative sleep.",
    icon: "BedDouble",
    category: "Comfort"
  },
  {
    id: "bathrooms",
    name: "Clean Bathrooms",
    description: "Pristine, sanitized attached bathrooms with modern sanitary ware.",
    icon: "Droplets",
    category: "Hygiene"
  },
  {
    id: "roomservice",
    name: "Room Service",
    description: "Prompt in-room assistance and tea/coffee or basic room needs on request.",
    icon: "BellRing",
    category: "Service"
  },
  {
    id: "assistance",
    name: "24/7 Assistance",
    description: "Round-the-clock front-desk support ready to help with check-in and queries.",
    icon: "Headset",
    category: "Service"
  },
  {
    id: "tv",
    name: "TV",
    description: "Flat-screen televisions with popular entertainment and news channels.",
    icon: "Tv",
    category: "Entertainment"
  },
  {
    id: "hotwater",
    name: "Hot Water",
    description: "Geyser hot water facility available for refreshing warm baths anytime.",
    icon: "Flame",
    category: "Comfort"
  },
  {
    id: "parking",
    name: "Parking",
    description: "Safe and convenient parking space for two-wheelers and passenger cars.",
    icon: "Car",
    category: "Convenience"
  },
  {
    id: "housekeeping",
    name: "Housekeeping",
    description: "Regular daily room sanitization and dedicated cleanliness standards.",
    icon: "Sparkles",
    category: "Hygiene"
  },
  {
    id: "privaterooms",
    name: "Private Rooms",
    description: "Sound-insulated, completely private rooms ensuring personal peace and security.",
    icon: "ShieldCheck",
    category: "Privacy"
  },
  {
    id: "family",
    name: "Family-Friendly Stay",
    description: "Safe, respectful, and family-oriented environment welcoming all respectful travellers.",
    icon: "Users",
    category: "Hospitality"
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 1,
    title: "Comfortable Stay",
    description: "Clean and comfortable rooms designed for a relaxing stay.",
    icon: "Sparkles",
    highlight: "Pristine Rooms & Linens"
  },
  {
    id: 2,
    title: "Affordable Pricing",
    description: "Simple and transparent pricing for short and daily stays.",
    icon: "CircleDollarSign",
    highlight: "₹100/hr & ₹1,000/day"
  },
  {
    id: 3,
    title: "Convenient Location",
    description: "Located in Tittakudi, making it convenient for local visitors and travellers.",
    icon: "MapPin",
    highlight: "Heart of Tittakudi"
  },
  {
    id: 4,
    title: "Friendly Hospitality",
    description: "Guest-focused service with a welcoming atmosphere.",
    icon: "HeartHandshake",
    highlight: "Managed by Thennarasu"
  }
];

export const GALLERY_IMAGES = [
  {
    id: 1,
    title: "Hotel Exterior",
    category: "Exterior",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    description: "Modern, well-lit exterior architecture welcoming travellers to Tittakudi."
  },
  {
    id: 2,
    title: "Reception & Front Desk",
    category: "Lobby",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    description: "Welcoming reception with quick check-in and friendly local hospitality."
  },
  {
    id: 3,
    title: "Daily Stay Bedroom",
    category: "Rooms",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    description: "Spacious, comfortable room with neat bedding and ambient lighting."
  },
  {
    id: 4,
    title: "Refresh Room Setup",
    category: "Rooms",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    description: "Convenient hourly setup designed for quick freshen-up and relaxed rest."
  },
  {
    id: 5,
    title: "Clean Sanitized Bathroom",
    category: "Amenities",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    description: "Pristine attached bathroom equipped with hot water geyser and clean fittings."
  },
  {
    id: 6,
    title: "Welcoming Lobby",
    category: "Lobby",
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
    description: "Relaxed waiting lounge area for guests and arriving family members."
  },
  {
    id: 7,
    title: "Quiet Corridor & Access",
    category: "Exterior",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    description: "Clean, well-illuminated corridors offering quiet and secure room access."
  },
  {
    id: 8,
    title: "Secure Parking Space",
    category: "Amenities",
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1200&q=80",
    description: "Dedicated parking space for passenger vehicles, taxis and two-wheelers."
  }
];

export const FAQ_DATA = [
  {
    question: "How does the Refresh Room hourly booking work?",
    answer: "Our Refresh Room is priced at just ₹100 for 1 hour. It is specifically designed for guests passing through Tittakudi who need a clean, private place to shower, change clothes, or rest briefly without having to book a full day."
  },
  {
    question: "What are the standard check-in and check-out times for Daily Stay?",
    answer: "Daily stay is ₹1,000 per day. Flexible 24-hour check-in is available upon prior phone enquiry. Contact Thennarasu at 7358366459 to confirm your expected arrival time."
  },
  {
    question: "Is advance booking required?",
    answer: "Walk-ins are welcomed subject to room availability, but we strongly recommend a quick phone call or website enquiry to guarantee your room before arrival."
  },
  {
    question: "Is parking available at Guberan Hotel?",
    answer: "Yes, safe parking space is available for guest cars and two-wheelers."
  },
  {
    question: "Are families welcome at Guberan?",
    answer: "Absolutely. Guberan is a respectful, safe, family-oriented local hotel with private rooms and courteous assistance."
  }
];

export interface Room {
  id: string;
  name: string;
  type: "Standard" | "Deluxe" | "Suite";
  description: string;
  shortDescription: string;
  capacity: number;
  price: number;
  amenities: string[];
  images: string[];
  featured: boolean;
}

export const rooms: Room[] = [
  {
    id: "heritage-suite",
    name: "The Heritage Suite",
    type: "Suite",
    description:
      "An expansive suite with vintage furnishings, a private balcony overlooking the garden, and a luxurious marble bathroom. The Heritage Suite captures the essence of old-world charm blended with modern comforts, featuring hand-carved wooden furniture and silk drapes.",
    shortDescription:
      "Expansive suite with vintage charm, private balcony, and marble bathroom.",
    capacity: 4,
    price: 8500,
    amenities: [
      "King Bed",
      "Private Balcony",
      "Marble Bathroom",
      "Mini Bar",
      "Room Service",
      "Wi-Fi",
      "Air Conditioning",
      "Smart TV",
    ],
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "garden-deluxe",
    name: "Garden Deluxe Room",
    type: "Deluxe",
    description:
      "Wake up to the sight of manicured gardens from your French windows. This deluxe room features plush bedding, a spacious work area, and an en-suite bathroom with rain shower. Perfect for couples seeking a tranquil retreat.",
    shortDescription:
      "Garden-view room with plush bedding and rain shower.",
    capacity: 2,
    price: 5500,
    amenities: [
      "Queen Bed",
      "Garden View",
      "Rain Shower",
      "Work Desk",
      "Wi-Fi",
      "Air Conditioning",
      "Smart TV",
      "Tea/Coffee Maker",
    ],
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&q=80",
      "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "royal-chamber",
    name: "The Royal Chamber",
    type: "Suite",
    description:
      "Our most prestigious accommodation, the Royal Chamber spans across a generous living space with a separate sitting area, walk-in closet, and a spa-inspired bathroom with a soaking tub. Adorned with bespoke artwork and antique accents.",
    shortDescription:
      "Prestigious suite with sitting area, walk-in closet, and soaking tub.",
    capacity: 4,
    price: 12000,
    amenities: [
      "King Bed",
      "Sitting Area",
      "Walk-in Closet",
      "Soaking Tub",
      "Mini Bar",
      "Room Service",
      "Wi-Fi",
      "Air Conditioning",
      "Smart TV",
      "Complimentary Breakfast",
    ],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    ],
    featured: true,
  },
  {
    id: "courtyard-standard",
    name: "Courtyard Classic Room",
    type: "Standard",
    description:
      "A cozy and elegant room facing our serene inner courtyard. Thoughtfully designed with warm tones and quality furnishings, this room offers everything you need for a comfortable stay at an accessible price.",
    shortDescription:
      "Cozy courtyard-facing room with warm tones and quality furnishings.",
    capacity: 2,
    price: 3500,
    amenities: [
      "Double Bed",
      "Courtyard View",
      "En-suite Bathroom",
      "Wi-Fi",
      "Air Conditioning",
      "Smart TV",
      "Tea/Coffee Maker",
    ],
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&q=80",
      "https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=800&q=80",
    ],
    featured: false,
  },
  {
    id: "terrace-deluxe",
    name: "Terrace Deluxe Room",
    type: "Deluxe",
    description:
      "Elevated luxury with a private terrace offering panoramic views of the surrounding landscape. Features a four-poster bed, artisanal bath products, and a writing desk by the window — ideal for the discerning traveler.",
    shortDescription:
      "Private terrace with panoramic views and four-poster bed.",
    capacity: 2,
    price: 6500,
    amenities: [
      "Four-Poster Bed",
      "Private Terrace",
      "Panoramic View",
      "Work Desk",
      "Wi-Fi",
      "Air Conditioning",
      "Smart TV",
      "Mini Bar",
    ],
    images: [
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80",
    ],
    featured: false,
  },
  {
    id: "family-suite",
    name: "The Family Retreat",
    type: "Suite",
    description:
      "Spacious and thoughtfully appointed for families, this suite features a master bedroom, a connected children's room, and a shared living space. Includes child-friendly amenities and a private dining area for memorable family moments.",
    shortDescription:
      "Family suite with connected rooms, living space, and private dining.",
    capacity: 6,
    price: 10000,
    amenities: [
      "King Bed + Twin Beds",
      "Connected Rooms",
      "Living Area",
      "Private Dining",
      "Room Service",
      "Wi-Fi",
      "Air Conditioning",
      "Smart TV",
      "Complimentary Breakfast",
    ],
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&q=80",
    ],
    featured: false,
  },
];

export const testimonials = [
  {
    name: "Arjun & Meera Sharma",
    location: "Mumbai",
    text: "An absolutely enchanting stay. The Heritage Suite felt like stepping into a different era — the attention to detail is remarkable. We will be returning for our anniversary.",
    rating: 5,
  },
  {
    name: "Priya Krishnan",
    location: "Bangalore",
    text: "The warmth of the hosts combined with the elegance of the property made this our best getaway yet. The homemade breakfast was a delightful surprise every morning.",
    rating: 5,
  },
  {
    name: "David & Sarah Mitchell",
    location: "London",
    text: "We've stayed at luxury hotels across the world, but Serenity Stays offers something rare — genuine hospitality paired with impeccable taste. Truly a hidden gem.",
    rating: 5,
  },
  {
    name: "Rajesh Nair",
    location: "Delhi",
    text: "Perfect for a weekend escape. The Royal Chamber was stunning, and the terrace views at sunset were unforgettable. Highly recommended for couples.",
    rating: 5,
  },
];

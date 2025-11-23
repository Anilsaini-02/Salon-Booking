export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
}

export interface StaffMember {
  id: string;
  name: string;
  photo: string;
  specialties: string[];
}

export interface Center {
  id: string;
  name: string;
  type: 'salon' | 'parlour' | 'spa';
  description: string;
  location: string;
  image: string;
  rating: number;
  services: Service[];
  staff: StaffMember[];
}

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface Booking {
  id: string;
  centerId: string;
  centerName: string;
  serviceId: string;
  serviceName: string;
  staffId: string;
  staffName: string;
  date: string;
  timeSlot: {
    startTime: string;
    endTime: string;
  };
  status: 'confirmed' | 'completed' | 'cancelled';
  price: number;
}

// Mock beauty centers
export const mockCenters: Center[] = [
  {
    id: '1',
    name: 'Glam & Style Salon',
    type: 'salon',
    description: 'Premier hair salon offering cutting-edge styles, coloring, and treatments for all hair types.',
    location: 'Koramangala, Bangalore',
    image: 'https://images.pexels.com/photos/3992861/pexels-photo-3992861.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4.7,
    services: [
      {
        id: 's1',
        name: 'Haircut & Style',
        description: 'Professional haircut and styling tailored to your preferences and face shape.',
        price: 800,
        duration: 60
      },
      {
        id: 's2',
        name: 'Hair Coloring',
        description: 'Full hair coloring using premium products for vibrant, long-lasting results.',
        price: 2500,
        duration: 120
      },
      {
        id: 's3',
        name: 'Keratin Treatment',
        description: 'Smoothing treatment that eliminates frizz and adds shine to your hair.',
        price: 4000,
        duration: 180
      },
      {
        id: 's4',
        name: 'Hair Spa',
        description: 'Nourishing treatment to rejuvenate and repair damaged hair.',
        price: 1500,
        duration: 90
      }
    ],
    staff: [
      {
        id: 'staff1',
        name: 'Priya Sharma',
        photo: 'https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Haircuts', 'Styling', 'Coloring']
      },
      {
        id: 'staff2',
        name: 'Raj Kumar',
        photo: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Men\'s Haircuts', 'Beard Grooming']
      },
      {
        id: 'staff3',
        name: 'Neha Patel',
        photo: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Hair Treatments', 'Keratin Therapy']
      }
    ]
  },
  {
    id: '2',
    name: 'Serene Beauty Parlour',
    type: 'parlour',
    description: 'A tranquil beauty parlour offering premium facials, makeup, threading, and waxing services.',
    location: 'Indiranagar, Bangalore',
    image: 'https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4.5,
    services: [
      {
        id: 's5',
        name: 'Signature Facial',
        description: 'Customized facial treatment for your specific skin type and concerns.',
        price: 1800,
        duration: 90
      },
      {
        id: 's6',
        name: 'Bridal Makeup',
        description: 'Complete bridal makeup package for your special day.',
        price: 5000,
        duration: 120
      },
      {
        id: 's7',
        name: 'Threading (Eyebrows)',
        description: 'Precision eyebrow threading to enhance your facial features.',
        price: 150,
        duration: 15
      },
      {
        id: 's8',
        name: 'Full Body Waxing',
        description: 'Complete body waxing using premium, skin-friendly wax.',
        price: 2500,
        duration: 120
      }
    ],
    staff: [
      {
        id: 'staff4',
        name: 'Alisha Khan',
        photo: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Makeup', 'Facials']
      },
      {
        id: 'staff5',
        name: 'Meera Reddy',
        photo: 'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Threading', 'Waxing', 'Facials']
      }
    ]
  },
  {
    id: '3',
    name: 'Tranquil Touch Spa',
    type: 'spa',
    description: 'Luxury spa offering therapeutic massages, body treatments, and holistic wellness experiences.',
    location: 'Whitefield, Bangalore',
    image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4.9,
    services: [
      {
        id: 's9',
        name: 'Swedish Massage',
        description: 'Full-body massage using long, flowing strokes to promote relaxation.',
        price: 2200,
        duration: 90
      },
      {
        id: 's10',
        name: 'Deep Tissue Massage',
        description: 'Therapeutic massage targeting deep muscle layers to relieve tension.',
        price: 2500,
        duration: 90
      },
      {
        id: 's11',
        name: 'Aromatherapy',
        description: 'Massage using essential oils to enhance physical and emotional well-being.',
        price: 2800,
        duration: 120
      },
      {
        id: 's12',
        name: 'Body Scrub & Wrap',
        description: 'Exfoliating scrub followed by a hydrating body wrap treatment.',
        price: 3500,
        duration: 150
      }
    ],
    staff: [
      {
        id: 'staff6',
        name: 'Rahul Singh',
        photo: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Swedish Massage', 'Deep Tissue']
      },
      {
        id: 'staff7',
        name: 'Ananya Gupta',
        photo: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Aromatherapy', 'Body Treatments']
      }
    ]
  },
  {
    id: '4',
    name: 'Modern Cuts Salon',
    type: 'salon',
    description: 'Contemporary salon specializing in trendy haircuts, premium styling, and color services.',
    location: 'Jayanagar, Bangalore',
    image: 'https://images.pexels.com/photos/853427/pexels-photo-853427.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4.6,
    services: [
      {
        id: 's13',
        name: 'Men\'s Haircut',
        description: 'Expert haircut tailored to your style and preferences.',
        price: 600,
        duration: 45
      },
      {
        id: 's14',
        name: 'Women\'s Haircut',
        description: 'Precision cut and style customized for your face shape and hair type.',
        price: 900,
        duration: 60
      },
      {
        id: 's15',
        name: 'Highlights',
        description: 'Partial or full highlights using quality products for dimensional color.',
        price: 3000,
        duration: 150
      }
    ],
    staff: [
      {
        id: 'staff8',
        name: 'Vikram Rao',
        photo: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Men\'s Haircuts', 'Beard Styling']
      },
      {
        id: 'staff9',
        name: 'Divya Menon',
        photo: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Women\'s Haircuts', 'Coloring', 'Highlights']
      }
    ]
  },
  {
    id: '5',
    name: 'Radiance Beauty Parlour',
    type: 'parlour',
    description: 'Premium beauty parlour known for their excellent skincare, makeup services, and bridal packages.',
    location: 'HSR Layout, Bangalore',
    image: 'https://images.pexels.com/photos/3985326/pexels-photo-3985326.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4.4,
    services: [
      {
        id: 's16',
        name: 'Gold Facial',
        description: 'Luxurious facial using 24k gold infused products for glowing skin.',
        price: 2500,
        duration: 90
      },
      {
        id: 's17',
        name: 'Party Makeup',
        description: 'Professional makeup application for parties and special occasions.',
        price: 2000,
        duration: 90
      },
      {
        id: 's18',
        name: 'Manicure & Pedicure',
        description: 'Complete hand and foot care with nail shaping, cuticle care, and polish.',
        price: 1200,
        duration: 120
      }
    ],
    staff: [
      {
        id: 'staff10',
        name: 'Naina Roy',
        photo: 'https://images.pexels.com/photos/1758845/pexels-photo-1758845.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Makeup', 'Skincare']
      },
      {
        id: 'staff11',
        name: 'Pooja Iyer',
        photo: 'https://images.pexels.com/photos/1468379/pexels-photo-1468379.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Nail Care', 'Facials']
      }
    ]
  },
  {
    id: '6',
    name: 'Zen Wellness Spa',
    type: 'spa',
    description: 'Holistic spa center offering traditional and modern therapies for complete relaxation and rejuvenation.',
    location: 'JP Nagar, Bangalore',
    image: 'https://images.pexels.com/photos/3188/love-romantic-bath-candlelight.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4.8,
    services: [
      {
        id: 's19',
        name: 'Hot Stone Massage',
        description: 'Therapeutic massage using heated stones to relax muscles and improve circulation.',
        price: 3000,
        duration: 90
      },
      {
        id: 's20',
        name: 'Thai Massage',
        description: 'Traditional Thai massage combining acupressure, stretching, and energy work.',
        price: 2800,
        duration: 90
      },
      {
        id: 's21',
        name: 'Reflexology',
        description: 'Focused foot massage targeting pressure points connected to body systems.',
        price: 1500,
        duration: 60
      }
    ],
    staff: [
      {
        id: 'staff12',
        name: 'Maya Thomas',
        photo: 'https://images.pexels.com/photos/1962238/pexels-photo-1962238.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Thai Massage', 'Reflexology']
      },
      {
        id: 'staff13',
        name: 'Arjun Nair',
        photo: 'https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        specialties: ['Hot Stone Therapy', 'Deep Tissue Massage']
      }
    ]
  }
];

// Mock available time slots
export const mockTimeSlots: TimeSlot[] = [
  { id: 't1', startTime: '10:00', endTime: '11:00', available: true },
  { id: 't2', startTime: '11:00', endTime: '12:00', available: true },
  { id: 't3', startTime: '12:00', endTime: '13:00', available: false },
  { id: 't4', startTime: '13:00', endTime: '14:00', available: true },
  { id: 't5', startTime: '14:00', endTime: '15:00', available: true },
  { id: 't6', startTime: '15:00', endTime: '16:00', available: false },
  { id: 't7', startTime: '16:00', endTime: '17:00', available: true },
  { id: 't8', startTime: '17:00', endTime: '18:00', available: true },
  { id: 't9', startTime: '18:00', endTime: '19:00', available: true }
];

// Mock customer bookings
export const mockCustomerBookings: Booking[] = [
  {
    id: 'b1',
    centerId: '1',
    centerName: 'Glam & Style Salon',
    serviceId: 's1',
    serviceName: 'Haircut & Style',
    staffId: 'staff1',
    staffName: 'Priya Sharma',
    date: '2025-05-10',
    timeSlot: {
      startTime: '14:00',
      endTime: '15:00'
    },
    status: 'confirmed',
    price: 800
  },
  {
    id: 'b2',
    centerId: '3',
    centerName: 'Tranquil Touch Spa',
    serviceId: 's9',
    serviceName: 'Swedish Massage',
    staffId: 'staff6',
    staffName: 'Rahul Singh',
    date: '2025-05-15',
    timeSlot: {
      startTime: '16:00',
      endTime: '17:30'
    },
    status: 'confirmed',
    price: 2200
  },
  {
    id: 'b3',
    centerId: '2',
    centerName: 'Serene Beauty Parlour',
    serviceId: 's5',
    serviceName: 'Signature Facial',
    staffId: 'staff4',
    staffName: 'Alisha Khan',
    date: '2025-04-20',
    timeSlot: {
      startTime: '11:00',
      endTime: '12:30'
    },
    status: 'completed',
    price: 1800
  }
];

// Mock business bookings
export const mockBusinessBookings: Booking[] = [
  {
    id: 'b4',
    centerId: '1',
    centerName: 'Glam & Style Salon',
    serviceId: 's1',
    serviceName: 'Haircut & Style',
    staffId: 'staff1',
    staffName: 'Priya Sharma',
    date: '2025-05-10',
    timeSlot: {
      startTime: '14:00',
      endTime: '15:00'
    },
    status: 'confirmed',
    price: 800
  },
  {
    id: 'b5',
    centerId: '1',
    centerName: 'Glam & Style Salon',
    serviceId: 's2',
    serviceName: 'Hair Coloring',
    staffId: 'staff1',
    staffName: 'Priya Sharma',
    date: '2025-05-12',
    timeSlot: {
      startTime: '10:00',
      endTime: '12:00'
    },
    status: 'confirmed',
    price: 2500
  },
  {
    id: 'b6',
    centerId: '1',
    centerName: 'Glam & Style Salon',
    serviceId: 's3',
    serviceName: 'Keratin Treatment',
    staffId: 'staff3',
    staffName: 'Neha Patel',
    date: '2025-05-14',
    timeSlot: {
      startTime: '13:00',
      endTime: '16:00'
    },
    status: 'confirmed',
    price: 4000
  },
  {
    id: 'b7',
    centerId: '1',
    centerName: 'Glam & Style Salon',
    serviceId: 's4',
    serviceName: 'Hair Spa',
    staffId: 'staff3',
    staffName: 'Neha Patel',
    date: '2025-04-30',
    timeSlot: {
      startTime: '16:00',
      endTime: '17:30'
    },
    status: 'completed',
    price: 1500
  }
];
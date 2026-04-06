import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Users, Camera, Star, Heart, Navigation, Calendar, ChevronLeft, ChevronRight, ExternalLink, Info } from 'lucide-react';

const landmarks = [
  {
    id: 1,
    name: "Eiffel Tower",
    location: "Paris, France",
    description: "The iconic iron lattice tower on the Champ de Mars, named after engineer Gustave Eiffel, whose company designed and built the tower.",
    longDescription: "Built in 1889 as the centerpiece of the World's Fair, the Eiffel Tower has become a global cultural icon of France and one of the most recognizable structures in the world. Standing at 330 meters tall, it was the tallest man-made structure in the world for 41 years.",
    image: "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop"
    ],
    rating: 4.8,
    reviews: 12500,
    bestTime: "April - October",
    visitDuration: "2-3 hours",
    ticketPrice: "$25",
    crowdLevel: "Very High",
    category: "Historical",
    coordinates: { lat: 48.8584, lng: 2.2945 },
    featured: true
  },
  {
    id: 2,
    name: "Colosseum",
    location: "Rome, Italy",
    description: "The ancient amphitheater, the largest ever built, located in the center of Rome. A true marvel of Roman engineering.",
    longDescription: "The Colosseum, also known as the Flavian Amphitheatre, is an oval amphitheatre in the center of Rome. Built of concrete and sand, it is the largest amphitheatre ever built and could hold an estimated 50,000 to 80,000 spectators.",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1569686279050-e95ad7ad2e4c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&h=600&fit=crop"
    ],
    rating: 4.9,
    reviews: 9800,
    bestTime: "March - May",
    visitDuration: "2 hours",
    ticketPrice: "$18",
    crowdLevel: "High",
    category: "Historical",
    coordinates: { lat: 41.8902, lng: 12.4922 },
    featured: true
  },
  {
    id: 3,
    name: "Machu Picchu",
    location: "Cusco Region, Peru",
    description: "The 15th-century Inca citadel located in the Eastern Cordillera of southern Peru, on a 2,430-meter mountain ridge.",
    longDescription: "Often referred to as the 'Lost City of the Incas', Machu Picchu is the most familiar icon of Inca civilization. Built around 1450, it was abandoned a century later during the Spanish Conquest and remained unknown to the outside world until 1911.",
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1577774247287-ff08f7c91b2f?w=800&h=600&fit=crop"
    ],
    rating: 4.9,
    reviews: 8700,
    bestTime: "April - October",
    visitDuration: "3-4 hours",
    ticketPrice: "$45",
    crowdLevel: "High",
    category: "Historical",
    coordinates: { lat: -13.1631, lng: -72.545 },
    featured: true
  },
  {
    id: 4,
    name: "Taj Mahal",
    location: "Agra, India",
    description: "An ivory-white marble mausoleum on the right bank of the river Yamuna in the Indian city of Agra.",
    longDescription: "Commissioned in 1631 by the Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal, the Taj Mahal is considered the jewel of Muslim art in India and one of the universally admired masterpieces of the world's heritage.",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&h=600&fit=crop"
    ],
    rating: 4.8,
    reviews: 11200,
    bestTime: "November - February",
    visitDuration: "2-3 hours",
    ticketPrice: "$15",
    crowdLevel: "Very High",
    category: "Historical",
    coordinates: { lat: 27.1751, lng: 78.0421 },
    featured: false
  },
  {
    id: 5,
    name: "Great Wall of China",
    location: "Beijing, China",
    description: "The series of fortifications made of stone, brick, tamped earth, wood, and other materials, built along the northern borders of China.",
    longDescription: "The Great Wall, built over several dynasties, was primarily constructed to protect the Chinese Empire from invasions. The most famous section, built by the Ming dynasty, stretches over 8,850 kilometers.",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1549891472-9910626cf1c3?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=600&fit=crop"
    ],
    rating: 4.7,
    reviews: 14300,
    bestTime: "April - June",
    visitDuration: "3-4 hours",
    ticketPrice: "$8",
    crowdLevel: "High",
    category: "Historical",
    coordinates: { lat: 40.4319, lng: 116.5704 },
    featured: false
  },
  {
    id: 6,
    name: "Statue of Liberty",
    location: "New York, USA",
    description: "A colossal neoclassical sculpture on Liberty Island in New York Harbor, a gift from the people of France to the United States.",
    longDescription: "Dedicated in 1886, the Statue of Liberty has welcomed millions of immigrants to America. Designed by Frédéric Auguste Bartholdi, the statue is made of copper and stands 305 feet tall from ground to torch.",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1587677638514-74b65f6c3b2a?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&h=600&fit=crop"
    ],
    rating: 4.6,
    reviews: 7600,
    bestTime: "May - September",
    visitDuration: "2 hours",
    ticketPrice: "$24",
    crowdLevel: "High",
    category: "Historical",
    coordinates: { lat: 40.6892, lng: -74.0445 },
    featured: false
  },
  {
    id: 7,
    name: "Sydney Opera House",
    location: "Sydney, Australia",
    description: "A multi-venue performing arts centre whose distinctive sail-like roofs have made it one of the most photographed buildings in the world.",
    longDescription: "Designed by Danish architect Jørn Utzon, the Sydney Opera House was formally opened in 1973. It is a UNESCO World Heritage Site and hosts over 1,500 performances annually.",
    image: "https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1549891472-9910626cf1c3?w=800&h=600&fit=crop"
    ],
    rating: 4.8,
    reviews: 8900,
    bestTime: "September - November",
    visitDuration: "1-2 hours",
    ticketPrice: "$42",
    crowdLevel: "Medium",
    category: "Architecture",
    coordinates: { lat: -33.8568, lng: 151.2153 },
    featured: false
  },
  {
    id: 8,
    name: "Pyramids of Giza",
    location: "Cairo, Egypt",
    description: "The oldest and only surviving wonder of the Seven Wonders of the Ancient World, located on the Giza Plateau.",
    longDescription: "Built as tombs for the pharaohs over 4,500 years ago, the Great Pyramid of Giza was the tallest man-made structure in the world for over 3,800 years.",
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?w=800&h=600&fit=crop"
    ],
    rating: 4.9,
    reviews: 15400,
    bestTime: "October - April",
    visitDuration: "3 hours",
    ticketPrice: "$20",
    crowdLevel: "High",
    category: "Historical",
    coordinates: { lat: 29.9792, lng: 31.1342 },
    featured: false
  }
];

const categories = ["All", "Historical", "Architecture", "Natural", "Modern"];

const Landmarks = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLandmark, setSelectedLandmark] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [wishlist, setWishlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter landmarks based on category and search
  const filteredLandmarks = landmarks.filter(landmark => {
    const matchesCategory = selectedCategory === "All" || landmark.category === selectedCategory;
    const matchesSearch = landmark.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          landmark.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredLandmarks = landmarks.filter(l => l.featured);

  const toggleWishlist = (id) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const openModal = (landmark) => {
    setSelectedLandmark(landmark);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedLandmark(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    setCurrentImageIndex(prev => 
      prev === selectedLandmark.gallery.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex(prev => 
      prev === 0 ? selectedLandmark.gallery.length - 1 : prev - 1
    );
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && selectedLandmark) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedLandmark]);

  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-50 rounded-full px-4 py-2 mb-6">
            <MapPin className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-semibold text-amber-600 tracking-wide">WORLD HERITAGE</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-4">
            Famous <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">Landmarks</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Discover the most iconic and breathtaking landmarks from around the world
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Search and Filter Bar */}
        <div className="mb-10 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              placeholder="Search landmarks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-10 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
            <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Landmarks Carousel */}
        {searchQuery === "" && selectedCategory === "All" && (
          <div className="mb-16">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              Featured Landmarks
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredLandmarks.map((landmark) => (
                <div key={landmark.id} className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer" onClick={() => openModal(landmark)}>
                  <img src={landmark.image} alt={landmark.name} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h4 className="text-white text-xl font-bold">{landmark.name}</h4>
                    <p className="text-gray-200 text-sm">{landmark.location}</p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(landmark.id); }}
                      className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <Heart className={`w-4 h-4 ${wishlist.includes(landmark.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                    </button>
                  </div>
                  <div className="absolute top-4 left-4 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    Featured
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Landmarks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {filteredLandmarks.map((landmark) => (
            <div
              key={landmark.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
              onClick={() => openModal(landmark)}
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={landmark.image}
                  alt={landmark.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleWishlist(landmark.id); }}
                  className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors z-10"
                >
                  <Heart className={`w-4 h-4 ${wishlist.includes(landmark.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                </button>
                <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/60 rounded-full px-2 py-1">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span className="text-white text-xs font-medium">{landmark.rating}</span>
                </div>
              </div>
              
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-amber-600 transition-colors">
                  {landmark.name}
                </h3>
                <div className="flex items-center gap-1 text-gray-500 text-sm mb-2">
                  <MapPin className="w-3 h-3" />
                  <span>{landmark.location}</span>
                </div>
                <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                  {landmark.description}
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2 py-1 bg-amber-50 text-amber-700 rounded-full">{landmark.category}</span>
                  <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full">{landmark.visitDuration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {filteredLandmarks.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No landmarks found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Quick Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl">
            <div className="text-2xl font-bold text-amber-600">{landmarks.length}+</div>
            <div className="text-sm text-gray-600">Landmarks</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl">
            <div className="text-2xl font-bold text-blue-600">15+</div>
            <div className="text-sm text-gray-600">Countries</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl">
            <div className="text-2xl font-bold text-green-600">50K+</div>
            <div className="text-sm text-gray-600">Happy Visitors</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
            <div className="text-2xl font-bold text-purple-600">4.8</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
        </div>

        {/* Modal for Landmark Details */}
        {selectedLandmark && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in" onClick={closeModal}>
            <div className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                ✕
              </button>
              
              {/* Image Gallery */}
              <div className="relative h-64 md:h-96">
                <img src={selectedLandmark.gallery[currentImageIndex]} alt={selectedLandmark.name} className="w-full h-full object-cover" />
                {selectedLandmark.gallery.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                  {selectedLandmark.gallery.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${currentImageIndex === idx ? 'bg-white w-4' : 'bg-white/50'}`}
                    />
                  ))}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{selectedLandmark.name}</h3>
                    <div className="flex items-center gap-2 text-gray-500 mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{selectedLandmark.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-amber-100 px-2 py-1 rounded-lg">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="font-bold">{selectedLandmark.rating}</span>
                      <span className="text-gray-500 text-sm">({selectedLandmark.reviews.toLocaleString()} reviews)</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 leading-relaxed mb-6">{selectedLandmark.longDescription}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Calendar className="w-5 h-5 text-amber-500" />
                    <div>
                      <p className="text-xs text-gray-500">Best Time</p>
                      <p className="font-medium text-gray-800">{selectedLandmark.bestTime}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Clock className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-xs text-gray-500">Visit Duration</p>
                      <p className="font-medium text-gray-800">{selectedLandmark.visitDuration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Users className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="text-xs text-gray-500">Crowd Level</p>
                      <p className="font-medium text-gray-800">{selectedLandmark.crowdLevel}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Camera className="w-5 h-5 text-purple-500" />
                    <div>
                      <p className="text-xs text-gray-500">Ticket Price</p>
                      <p className="font-medium text-gray-800">{selectedLandmark.ticketPrice}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <button className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-3 rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all duration-300 flex items-center justify-center gap-2">
                    <Navigation className="w-4 h-4" />
                    Plan Your Visit
                  </button>
                  <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-amber-500 hover:text-amber-600 transition-all duration-300 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    More Info
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default Landmarks;
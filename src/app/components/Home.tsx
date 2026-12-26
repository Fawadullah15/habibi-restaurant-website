import { Link } from "react-router";
import { Star, Utensils, ShoppingBag, Truck, Clock, MapPin, Phone } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwequKu6UFV11cjMQAbuWGG2lxJroCvMPJ2lqSEZ3G-iGeqmTgU0nPfNPDF5hs-jWvOJKg-Q8NvipiyEHyZWhad2p96Hmij78UhpsQwkuhKsIvR8C4JSguheqHVMhRnBGRMbqaqdxKQ=w523-h240-k-no"
            alt="Habibi Restaurant - Delicious grilled meats and kababs"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        </div>
        
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
                Habibi Restaurant Peshawar
              </h1>
              <p className="text-xl sm:text-2xl text-[#F4A460] mb-6">
                A feast of flavour on Garrison Park Rd
              </p>
              <p className="text-lg text-gray-200 mb-8">
                Experience authentic Pakistani cuisine with our signature BBQ, aromatic karahi, and lavish buffet spreads
              </p>

              {/* Quick Info Badges */}
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Star className="w-5 h-5 text-[#F4A460] fill-[#F4A460]" />
                  <span className="text-[#3D2115]">4.1 (2,300+ reviews)</span>
                </div>
                <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Utensils className="w-5 h-5 text-[#8B2F2F]" />
                  <span className="text-[#3D2115]">Dine-in</span>
                </div>
                <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                  <ShoppingBag className="w-5 h-5 text-[#8B2F2F]" />
                  <span className="text-[#3D2115]">Takeout</span>
                </div>
                <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Truck className="w-5 h-5 text-[#8B2F2F]" />
                  <span className="text-[#3D2115]">Delivery</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/menu"
                  className="bg-[#F4A460] text-[#3D2115] px-8 py-3 rounded-lg hover:bg-[#E89347] transition-colors inline-flex items-center gap-2"
                >
                  <Utensils className="w-5 h-5" />
                  View Menu
                </Link>
                <a
                  href="https://www.google.com/maps/place/Habibi+Restaurant+Peshawar/data=!4m2!3m1!1s0x38d917b567288351:0xe835d15b168c3c5c?sa=X&ved=1t:242&hl=en-PK&ictx=111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-[#8B2F2F] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
                >
                  <MapPin className="w-5 h-5" />
                  Get Directions
                </a>
                <a
                  href="tel:+92915613730"
                  className="bg-[#8B2F2F] text-white px-8 py-3 rounded-lg hover:bg-[#9B3F3F] transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hours Section */}
      <section className="bg-[#8B2F2F] text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3">
            <Clock className="w-6 h-6 text-[#F4A460]" />
            <span className="text-lg">Open Daily: 12:00 PM – 12:00 AM</span>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl text-[#3D2115] mb-4">Our Signature Dishes</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From sizzling BBQ platters to aromatic karahi, every dish is crafted with authentic spices and fresh ingredients
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* BBQ Platter */}
            <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDr4kxmCFos8p2ZZKvRWd80pT8A7DJnmI-Jw&s"
                  alt="BBQ Mixed Grill Platter"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6 bg-gradient-to-b from-white to-[#FFF8F0]">
                <h3 className="text-xl text-[#3D2115] mb-2">BBQ Mixed Grill</h3>
                <p className="text-gray-600">
                  Succulent seekh kababs, tender tikkas, and juicy chops grilled to perfection
                </p>
              </div>
            </div>

            {/* Karahi */}
            <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1586981114766-708f09a71e20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYXJhaGklMjBjdXJyeSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTY2MDI4OHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Chicken Karahi"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6 bg-gradient-to-b from-white to-[#FFF8F0]">
                <h3 className="text-xl text-[#3D2115] mb-2">Special Karahi</h3>
                <p className="text-gray-600">
                  Rich and aromatic traditional karahi with tender meat in a spiced tomato base
                </p>
              </div>
            </div>

            {/* Buffet */}
            <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src="https://media.istockphoto.com/id/650655146/photo/catering-food-wedding-event-table.jpg?s=612x612&w=0&k=20&c=ATGYgW8bM_559jJ5aUNO4HlJqpkOWUmNNMMflx5kajo="
                  alt="Buffet Spread"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6 bg-gradient-to-b from-white to-[#FFF8F0]">
                <h3 className="text-xl text-[#3D2115] mb-2">Buffet Spread</h3>
                <p className="text-gray-600">
                  An abundant selection of curries, rice dishes, BBQ, and fresh salads
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-[#8B2F2F] text-white px-8 py-3 rounded-lg hover:bg-[#9B3F3F] transition-colors"
            >
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gradient-to-b from-[#FFF8F0] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl text-[#3D2115] text-center mb-12">Why Choose Habibi?</h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#F4A460] rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg text-[#3D2115] mb-2">4.1 Star Rating</h3>
              <p className="text-gray-600">Trusted by over 2,300 happy customers</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#8B2F2F] rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg text-[#3D2115] mb-2">Authentic Flavors</h3>
              <p className="text-gray-600">Traditional recipes with premium ingredients</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#F4A460] rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg text-[#3D2115] mb-2">Open Till Midnight</h3>
              <p className="text-gray-600">Serving you from noon to 12 AM daily</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#8B2F2F] rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg text-[#3D2115] mb-2">Prime Location</h3>
              <p className="text-gray-600">Easily accessible on Garrison Park Rd</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#8B2F2F] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl mb-4">Ready for a Memorable Meal?</h2>
          <p className="text-xl mb-8 text-gray-200">
            Visit us today or call ahead to reserve your table
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="bg-[#F4A460] text-[#3D2115] px-8 py-3 rounded-lg hover:bg-[#E89347] transition-colors"
            >
              Contact Us
            </Link>
            <Link
              to="/visit"
              className="bg-white text-[#8B2F2F] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Get Directions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

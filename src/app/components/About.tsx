import { Users, Heart, Award, Flame } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-[#8B2F2F] to-[#6B1F1F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl mb-6">About Habibi Restaurant</h1>
            <p className="text-xl text-gray-200">
              A beloved destination for authentic Pakistani cuisine in the heart of Peshawar
            </p>
          </div>
        </div>
      </section>

      {/* Main About Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl text-[#3D2115] mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Located on the bustling Garrison Park Road in Bashirabad, Habibi Restaurant has become a cherished gathering place for families, friends, and food lovers throughout Peshawar. Our commitment to serving high-quality, flavorful meals has earned us a strong local reputation and the loyalty of thousands of guests.
                </p>
                <p>
                  We specialize in authentic Pakistani BBQ, featuring perfectly grilled meats, aromatic karahi dishes, and an extensive buffet selection that showcases the rich culinary traditions of our region. Every dish is prepared with care, using fresh ingredients and time-honored recipes that bring out the best in every bite.
                </p>
                <p>
                  Whether you're craving sizzling seekh kababs, tender chicken tikka, hearty mutton karahi, or fragrant biryani, Habibi Restaurant offers a warm and inviting atmosphere where great food meets cherished memories. Our friendly staff ensures every visit is comfortable and memorable.
                </p>
                <p>
                  From intimate family dinners to lively group gatherings, we welcome everyone to experience the true taste of Pakistani hospitality. With dine-in, takeout, and delivery options available, enjoying our delicious cuisine has never been easier.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1708461646041-a606ea4b07c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJtJTIwcmVzdGF1cmFudCUyMGludGVyaW9yJTIwY296eXxlbnwxfHx8fDE3NzE2NjAyODh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Habibi Restaurant Interior"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg mt-8">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1592412544617-7c962b8b7271?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWVraCUyMGthYmFiJTIwYmFyYmVjdWUlMjBzbW9reWR8ZW58MXx8fHwxNzcxNjYwMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Grilled BBQ"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg -mt-8">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1752673508949-f4aeeaef75f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ5YW5pJTIwcmljZSUyMGRpc2glMjBhcm9tYXRpY3xlbnwxfHx8fDE3NzE2NjAyODh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Biryani"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1586981114766-708f09a71e20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYXJhaGklMjBjdXJyeSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTY2MDI4OHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Karahi"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gradient-to-b from-[#FFF8F0] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-[#3D2115] text-center mb-12">What Makes Us Special</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-[#F4A460] rounded-full flex items-center justify-center mx-auto mb-4">
                <Flame className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl text-[#3D2115] mb-3">Fresh BBQ</h3>
              <p className="text-gray-600">
                Our meats are grilled fresh daily over open flames for that authentic smoky flavor
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-[#8B2F2F] rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl text-[#3D2115] mb-3">Quality Ingredients</h3>
              <p className="text-gray-600">
                We use only the finest, freshest ingredients to ensure every dish exceeds expectations
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-[#F4A460] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl text-[#3D2115] mb-3">Made with Love</h3>
              <p className="text-gray-600">
                Every meal is prepared with passion and care, following traditional family recipes
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-[#8B2F2F] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl text-[#3D2115] mb-3">Friendly Service</h3>
              <p className="text-gray-600">
                Our welcoming staff treats every guest like family, ensuring a comfortable experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Banner */}
      <section className="py-12 bg-[#8B2F2F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl mb-4">Our Specialties</h2>
            <div className="flex flex-wrap justify-center gap-4 text-lg">
              <span className="bg-white/20 px-6 py-2 rounded-full">Chapli Kabab</span>
              <span className="bg-white/20 px-6 py-2 rounded-full">Seekh Kabab</span>
              <span className="bg-white/20 px-6 py-2 rounded-full">Malai Tikka</span>
              <span className="bg-white/20 px-6 py-2 rounded-full">Chicken Karahi</span>
              <span className="bg-white/20 px-6 py-2 rounded-full">Mutton Karahi</span>
              <span className="bg-white/20 px-6 py-2 rounded-full">Kabuli Pulao</span>
              <span className="bg-white/20 px-6 py-2 rounded-full">Biryani</span>
              <span className="bg-white/20 px-6 py-2 rounded-full">Buffet Spread</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

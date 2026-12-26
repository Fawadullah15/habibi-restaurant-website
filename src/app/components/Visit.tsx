import { MapPin, Clock, Phone, Navigation } from "lucide-react";

export function Visit() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-[#8B2F2F] to-[#6B1F1F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl mb-6">Visit Us</h1>
            <p className="text-xl text-gray-200">
              Find us on Garrison Park Road in the heart of Peshawar
            </p>
          </div>
        </div>
      </section>

      {/* Location Details */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info Cards */}
            <div className="space-y-6">
              {/* Address */}
              <div className="bg-gradient-to-br from-[#FFF8F0] to-white rounded-xl p-6 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#8B2F2F] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl text-[#3D2115] mb-2">Address</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Garrison Park Rd, Bashirabad<br />
                      Peshawar, 25000<br />
                      Khyber Pakhtunkhwa, Pakistan
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-gradient-to-br from-[#FFF8F0] to-white rounded-xl p-6 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F4A460] rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl text-[#3D2115] mb-2">Opening Hours</h3>
                    <div className="space-y-2 text-gray-700">
                      <div className="flex justify-between">
                        <span className="font-medium">Monday - Sunday</span>
                        <span>12:00 PM - 12:00 AM</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-3">
                        Open daily including weekends and public holidays
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="bg-gradient-to-br from-[#FFF8F0] to-white rounded-xl p-6 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#8B2F2F] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl text-[#3D2115] mb-2">Phone</h3>
                    <a
                      href="tel:+92915613730"
                      className="text-lg text-[#8B2F2F] hover:text-[#9B3F3F] transition-colors"
                    >
                      +92 91 5613730
                    </a>
                    <p className="text-sm text-gray-600 mt-2">
                      Call for reservations, takeout, or delivery
                    </p>
                  </div>
                </div>
              </div>

              {/* Directions Button */}
              <a
                href="https://www.google.com/maps/place/Habibi+Restaurant+Peshawar/data=!4m2!3m1!1s0x38d917b567288351:0xe835d15b168c3c5c?sa=X&ved=1t:242&hl=en-PK&ictx=111"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-[#8B2F2F] text-white text-center px-8 py-4 rounded-xl hover:bg-[#9B3F3F] transition-colors shadow-lg"
              >
                <div className="flex items-center justify-center gap-3">
                  <Navigation className="w-6 h-6" />
                  <span className="text-lg">Get Directions on Google Maps</span>
                </div>
              </a>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden shadow-2xl h-[500px] lg:h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.3744959867825!2d71.55965887531973!3d34.01073997316205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d917b90f1fffff%3A0xba46f2c5c6b1c1b4!2sHabibi%20Restaurant!5e0!3m2!1sen!2s!4v1708532400000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Habibi Restaurant Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Dining Options */}
      <section className="py-16 bg-gradient-to-b from-[#FFF8F0] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-[#3D2115] text-center mb-12">How to Enjoy Our Food</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Dine-in */}
            <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-20 h-20 bg-[#F4A460] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🍽️</span>
              </div>
              <h3 className="text-xl text-[#3D2115] mb-3">Dine-In</h3>
              <p className="text-gray-600 leading-relaxed">
                Enjoy a comfortable dining experience in our welcoming restaurant with family and friends
              </p>
            </div>

            {/* Takeout */}
            <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-20 h-20 bg-[#8B2F2F] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🥡</span>
              </div>
              <h3 className="text-xl text-[#3D2115] mb-3">Takeout</h3>
              <p className="text-gray-600 leading-relaxed">
                Call ahead and pick up your favorite dishes fresh and ready to enjoy at home
              </p>
            </div>

            {/* Delivery */}
            <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-20 h-20 bg-[#F4A460] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🚚</span>
              </div>
              <h3 className="text-xl text-[#3D2115] mb-3">Delivery</h3>
              <p className="text-gray-600 leading-relaxed">
                Get our delicious meals delivered right to your doorstep anywhere in Peshawar
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Parking & Accessibility */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-[#3D2115] text-center mb-8">Additional Information</h2>
          
          <div className="bg-gradient-to-r from-[#FFF8F0] to-white rounded-xl p-8 shadow-lg">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg text-[#3D2115] mb-3 flex items-center gap-2">
                  <span>🚗</span>
                  <span>Parking</span>
                </h3>
                <p className="text-gray-600">
                  Convenient parking available near the restaurant
                </p>
              </div>

              <div>
                <h3 className="text-lg text-[#3D2115] mb-3 flex items-center gap-2">
                  <span>👨‍👩‍👧‍👦</span>
                  <span>Family Friendly</span>
                </h3>
                <p className="text-gray-600">
                  Welcoming atmosphere perfect for families and groups
                </p>
              </div>

              <div>
                <h3 className="text-lg text-[#3D2115] mb-3 flex items-center gap-2">
                  <span>💳</span>
                  <span>Payment Methods</span>
                </h3>
                <p className="text-gray-600">
                  Cash and major payment methods accepted
                </p>
              </div>

              <div>
                <h3 className="text-lg text-[#3D2115] mb-3 flex items-center gap-2">
                  <span>🌟</span>
                  <span>Reservations</span>
                </h3>
                <p className="text-gray-600">
                  Call ahead to reserve your table for large groups
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#8B2F2F] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">We're Waiting to Serve You</h2>
          <p className="text-xl mb-8 text-gray-200">
            Visit us today and experience the best Pakistani cuisine in Peshawar
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+92915613730"
              className="bg-[#F4A460] text-[#3D2115] px-8 py-3 rounded-lg hover:bg-[#E89347] transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href="https://www.google.com/maps/place/Habibi+Restaurant+Peshawar/data=!4m2!3m1!1s0x38d917b567288351:0xe835d15b168c3c5c?sa=X&ved=1t:242&hl=en-PK&ictx=111"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#8B2F2F] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
            >
              <Navigation className="w-5 h-5" />
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

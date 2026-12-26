import { Star } from "lucide-react";

interface Review {
  name: string;
  rating: number;
  comment: string;
  date: string;
}

const reviews: Review[] = [
  {
    name: "Ahmed Khan",
    rating: 5,
    comment: "Best BBQ in Peshawar! The chapli kababs and seekh kababs are absolutely delicious. The buffet has great variety and everything tastes fresh. Highly recommend for families!",
    date: "January 2026"
  },
  {
    name: "Fatima Ali",
    rating: 4,
    comment: "Wonderful experience! The chicken karahi was perfectly spiced and the biryani was aromatic. Service was friendly and attentive. Will definitely come back.",
    date: "January 2026"
  },
  {
    name: "Hassan Shah",
    rating: 5,
    comment: "The mixed grill platter is amazing! Generous portions and everything cooked to perfection. Great atmosphere for evening dining with friends. Love this place!",
    date: "December 2025"
  },
  {
    name: "Ayesha Malik",
    rating: 4,
    comment: "Very good food quality and reasonable prices. The malai tikka was so tender and flavorful. The restaurant is clean and well-maintained. Good for family gatherings.",
    date: "December 2025"
  },
  {
    name: "Imran Afridi",
    rating: 5,
    comment: "Outstanding kababs and karahi! Been coming here for years and the quality has always been consistent. Staff is very hospitable. A must-visit in Peshawar!",
    date: "November 2025"
  },
  {
    name: "Sara Ahmed",
    rating: 4,
    comment: "Loved the buffet selection - so many options! The BBQ section was especially good. Cozy seating and pleasant ambiance. Perfect for weekend dinners.",
    date: "November 2025"
  },
  {
    name: "Bilal Yousaf",
    rating: 5,
    comment: "Authentic Pakistani flavors! The mutton karahi was incredible and the kabuli pulao was just like homemade. Excellent service and value for money.",
    date: "October 2025"
  },
  {
    name: "Zainab Hussain",
    rating: 4,
    comment: "Great restaurant with delicious food. The seekh kababs were juicy and the biryani had perfect spices. Nice location and easy to find. Recommended!",
    date: "October 2025"
  }
];

export function Reviews() {
  const averageRating = 4.1;
  const totalReviews = 2300;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-[#8B2F2F] to-[#6B1F1F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl mb-6">Customer Reviews</h1>
            <p className="text-xl text-gray-200">
              See what our guests are saying about their dining experience
            </p>
          </div>
        </div>
      </section>

      {/* Overall Rating Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#FFF8F0] to-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="text-6xl font-semibold text-[#3D2115]">{averageRating}</span>
                <div>
                  <div className="flex gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-6 h-6 ${
                          star <= Math.round(averageRating)
                            ? "text-[#F4A460] fill-[#F4A460]"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-600">Based on {totalReviews.toLocaleString()}+ reviews</p>
                </div>
              </div>
              <p className="text-lg text-gray-700 mt-4">
                Trusted by thousands of happy customers across Peshawar
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 bg-gradient-to-b from-white via-[#FFF8F0] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-[#3D2115] text-center mb-12">What Our Guests Say</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                {/* Rating Stars */}
                <div className="flex gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${
                        star <= review.rating
                          ? "text-[#F4A460] fill-[#F4A460]"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>

                {/* Reviewer Info */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-[#3D2115] font-medium">{review.name}</p>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                  <div className="w-10 h-10 bg-[#F4A460] rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-[#3D2115] text-center mb-12">Most Praised</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-[#F4A460] to-[#E89347] text-white rounded-xl p-6 text-center shadow-lg">
              <div className="text-4xl mb-2">🍖</div>
              <h3 className="text-xl mb-2">BBQ Quality</h3>
              <p className="text-sm opacity-90">Perfectly grilled meats with authentic smoky flavors</p>
            </div>

            <div className="bg-gradient-to-br from-[#8B2F2F] to-[#6B1F1F] text-white rounded-xl p-6 text-center shadow-lg">
              <div className="text-4xl mb-2">🍛</div>
              <h3 className="text-xl mb-2">Karahi Excellence</h3>
              <p className="text-sm opacity-90">Rich and aromatic traditional karahi dishes</p>
            </div>

            <div className="bg-gradient-to-br from-[#F4A460] to-[#E89347] text-white rounded-xl p-6 text-center shadow-lg">
              <div className="text-4xl mb-2">🍽️</div>
              <h3 className="text-xl mb-2">Buffet Variety</h3>
              <p className="text-sm opacity-90">Extensive selection with something for everyone</p>
            </div>

            <div className="bg-gradient-to-br from-[#8B2F2F] to-[#6B1F1F] text-white rounded-xl p-6 text-center shadow-lg">
              <div className="text-4xl mb-2">😊</div>
              <h3 className="text-xl mb-2">Friendly Service</h3>
              <p className="text-sm opacity-90">Welcoming staff and comfortable atmosphere</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#8B2F2F] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">Experience It Yourself</h2>
          <p className="text-xl mb-8 text-gray-200">
            Join thousands of satisfied customers and taste the difference
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+92915613730"
              className="bg-[#F4A460] text-[#3D2115] px-8 py-3 rounded-lg hover:bg-[#E89347] transition-colors"
            >
              Call to Reserve
            </a>
            <a
              href="https://www.google.com/maps/place/Habibi+Restaurant+Peshawar/data=!4m2!3m1!1s0x38d917b567288351:0xe835d15b168c3c5c?sa=X&ved=1t:242&hl=en-PK&ictx=111"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#8B2F2F] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

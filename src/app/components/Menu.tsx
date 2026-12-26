import { ImageWithFallback } from "./figma/ImageWithFallback";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}

const menuCategories = [
  {
    category: "BBQ & Grilled",
    items: [
      {
        name: "Chapli Kabab",
        description: "Spiced ground meat patties with traditional Peshawari flavors",
        price: "Rs 400-600",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFaLT9nf_ClzjkW1VwjE_bM5U7kpdZX5jL4w&s"
      },
      {
        name: "Malai Tikka",
        description: "Creamy marinated chicken pieces grilled to perfection",
        price: "Rs 500-700",
        image: "https://i.ytimg.com/vi/9WM7NdyXEYE/maxresdefault.jpg"
      },
      {
        name: "Seekh Kabab",
        description: "Minced meat skewers with aromatic spices and herbs",
        price: "Rs 350-550",
        image: "https://images.unsplash.com/photo-1592412544617-7c962b8b7271?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWVraCUyMGthYmFiJTIwYmFyYmVjdWUlMjBzbW9reWR8ZW58MXx8fHwxNzcxNjYwMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080"
      }
    ]
  },
  {
    category: "Platters & Buffet",
    items: [
      {
        name: "Habibi Mixed Grill Platter",
        description: "Assortment of our finest grilled meats - kababs, tikka, and chops",
        price: "Rs 1,200-1,800",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDr4kxmCFos8p2ZZKvRWd80pT8A7DJnmI-Jw&s"
      },
      {
        name: "Buffet Spread",
        description: "All-you-can-eat selection of curries, BBQ, rice, and salads",
        price: "Rs 800-1,200 per person",
        image: "https://media.istockphoto.com/id/650655146/photo/catering-food-wedding-event-table.jpg?s=612x612&w=0&k=20&c=ATGYgW8bM_559jJ5aUNO4HlJqpkOWUmNNMMflx5kajo="
      }
    ]
  },
  {
    category: "Karahi & Curries",
    items: [
      {
        name: "Chicken Karahi",
        description: "Tender chicken cooked in traditional karahi with tomatoes and spices",
        price: "Rs 700-1,000",
        image: "https://images.unsplash.com/photo-1586981114766-708f09a71e20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYXJhaGklMjBjdXJyeSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTY2MDI4OHww&ixlib=rb-4.1.0&q=80&w=1080"
      },
      {
        name: "Mutton Karahi",
        description: "Succulent mutton pieces in a rich, spiced gravy",
        price: "Rs 900-1,300",
        image: "https://images.unsplash.com/photo-1586981114766-708f09a71e20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYXJhaGklMjBjdXJyeSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTY2MDI4OHww&ixlib=rb-4.1.0&q=80&w=1080"
      }
    ]
  },
  {
    category: "Rice & Sides",
    items: [
      {
        name: "Kabuli Pulao",
        description: "Aromatic rice with tender meat, carrots, and raisins",
        price: "Rs 500-800",
        image: "https://images.unsplash.com/photo-1752673508949-f4aeeaef75f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ5YW5pJTIwcmljZSUyMGRpc2glMjBhcm9tYXRpY3xlbnwxfHx8fDE3NzE2NjAyODh8MA&ixlib=rb-4.1.0&q=80&w=1080"
      },
      {
        name: "Chicken Biryani",
        description: "Fragrant basmati rice layered with spiced chicken",
        price: "Rs 400-650",
        image: "https://images.unsplash.com/photo-1752673508949-f4aeeaef75f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ5YW5pJTIwcmljZSUyMGRpc2glMjBhcm9tYXRpY3xlbnwxfHx8fDE3NzE2NjAyODh8MA&ixlib=rb-4.1.0&q=80&w=1080"
      },
      {
        name: "Plain Rice",
        description: "Steamed basmati rice",
        price: "Rs 150-250",
        image: "https://images.unsplash.com/photo-1752673508949-f4aeeaef75f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ5YW5pJTIwcmljZSUyMGRpc2glMjBhcm9tYXRpY3xlbnwxfHx8fDE3NzE2NjAyODh8MA&ixlib=rb-4.1.0&q=80&w=1080"
      }
    ]
  },
  {
    category: "Starters & Salads",
    items: [
      {
        name: "Chicken Soup",
        description: "Hearty soup with tender chicken and vegetables",
        price: "Rs 200-300",
        image: "https://greenhealthycooking.com/wp-content/uploads/2022/03/Chicken-Soup-in-Pot.jpg"
      },
      {
        name: "Russian Salad",
        description: "Creamy potato salad with vegetables and mayo",
        price: "Rs 180-280",
        image: "https://jamiesitalian.sg/wp-content/uploads/2025/03/russian-salad-recipe-1742882493.jpg"
      },
      {
        name: "Fresh Garden Salad",
        description: "Crisp lettuce, cucumber, tomatoes with dressing",
        price: "Rs 150-250",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR3NdbfyeIyDZWeMUK8zFC4OVTRZP2CGpr-A&s"
      }
    ]
  },
  {
    category: "Drinks & Desserts",
    items: [
      {
        name: "Fresh Juices",
        description: "Orange, mango, apple, or mixed fruit juice",
        price: "Rs 150-250",
        image: "https://media.istockphoto.com/id/155376375/photo/fruit-juice.jpg?s=612x612&w=0&k=20&c=DHpot0a67oN-8lSW0CMI7Y4vLM-TlMBBqA7c5kCfrNo="
      },
      {
        name: "Soft Drinks",
        description: "Coke, Sprite, Fanta, 7Up",
        price: "Rs 80-120",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1nmnmp8dbLE74xW5scabuI4MFOOpWUr3yrQ&s"
      },
      {
        name: "Kheer",
        description: "Traditional rice pudding with nuts",
        price: "Rs 150-250",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsS6fiJqYqN5Y_1DjrePkdwb_kCfa-bmwm2g&s"
      }
    ]
  }
];

export function Menu() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-[#8B2F2F] to-[#6B1F1F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl mb-6">Our Menu</h1>
            <p className="text-xl text-gray-200">
              Explore our delicious selection of authentic Pakistani cuisine
            </p>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-16 bg-gradient-to-b from-white via-[#FFF8F0] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {menuCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16 last:mb-0">
              <div className="text-center mb-8">
                <h2 className="text-3xl text-[#3D2115] mb-2">{category.category}</h2>
                <div className="w-24 h-1 bg-[#F4A460] mx-auto"></div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-[#8B2F2F] text-white px-4 py-2 rounded-full text-sm font-medium">
                        {item.price}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl text-[#3D2115] mb-2">{item.name}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Note Section */}
      <section className="py-12 bg-[#8B2F2F] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg mb-4">
            <span className="font-medium">Note:</span> Prices are approximate and may vary. Please contact us for current pricing and daily specials.
          </p>
          <p className="text-gray-200">
            All dishes are prepared fresh with high-quality ingredients and authentic spices
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-b from-[#FFF8F0] to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl text-[#3D2115] mb-4">Ready to Order?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Visit us, call for takeout, or get your favorites delivered
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+92915613730"
              className="bg-[#8B2F2F] text-white px-8 py-3 rounded-lg hover:bg-[#9B3F3F] transition-colors"
            >
              Call to Order
            </a>
            <a
              href="https://www.google.com/maps/place/Habibi+Restaurant+Peshawar/data=!4m2!3m1!1s0x38d917b567288351:0xe835d15b168c3c5c?sa=X&ved=1t:242&hl=en-PK&ictx=111"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F4A460] text-[#3D2115] px-8 py-3 rounded-lg hover:bg-[#E89347] transition-colors"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

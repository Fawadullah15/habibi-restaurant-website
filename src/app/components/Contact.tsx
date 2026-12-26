import { Phone, Mail, MapPin, Facebook, Instagram, Send } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", phone: "", message: "" });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-[#8B2F2F] to-[#6B1F1F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl mb-6">Contact Us</h1>
            <p className="text-xl text-gray-200">
                We would admire if you contact with us...            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-[#FFF8F0] to-white rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl text-[#3D2115] mb-6">Send Us a Message</h2>
              
              {isSubmitted ? (
                <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-xl text-green-800 mb-2">Thank You!</h3>
                  <p className="text-green-700">
                    Your message has been received. We'll get back to you soon!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 mb-2">
                      Your lovely Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#8B2F2F] focus:ring-2 focus:ring-[#8B2F2F]/20 outline-none transition-colors bg-white"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#8B2F2F] focus:ring-2 focus:ring-[#8B2F2F]/20 outline-none transition-colors bg-white"
                      placeholder="+92 XXX XXXXXXX"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-gray-700 mb-2">
                      Regards *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#8B2F2F] focus:ring-2 focus:ring-[#8B2F2F]/20 outline-none transition-colors resize-none bg-white"
                      placeholder="Your message, reservation request, or inquiry..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#8B2F2F] text-white px-8 py-4 rounded-lg hover:bg-[#9B3F3F] transition-colors flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </button>

                  <p className="text-sm text-gray-600 text-center">
                    We will try sure to be in touch hurrily
                  </p>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl text-[#3D2115] mb-6">Get in Touch</h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Whether you want to make a reservation, place an order, or simply have a question, we're here to help. Reach out to us through any of the following channels.
                </p>
              </div>

              {/* Phone */}
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-[#8B2F2F]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#8B2F2F] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg text-[#3D2115] mb-2">Call Us</h3>
                    <a
                      href="tel:+92915613730"
                      className="text-[#8B2F2F] hover:text-[#9B3F3F] transition-colors text-lg"
                    >
                      +92 91 5613730
                    </a>
                    <p className="text-sm text-gray-600 mt-1">
                     We are available any time. try to reach out
                    </p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-[#F4A460]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F4A460] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg text-[#3D2115] mb-2">Visit Us</h3>
                    <p className="text-gray-700">
                      Garrison Park Rd, Bashirabad<br />
                      Peshawar, 25000, Pakistan
                    </p>
                    <a
                      href="https://www.google.com/maps/place/Habibi+Restaurant+Peshawar/data=!4m2!3m1!1s0x38d917b567288351:0xe835d15b168c3c5c?sa=X&ved=1t:242&hl=en-PK&ictx=111"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8B2F2F] hover:text-[#9B3F3F] transition-colors text-sm mt-2 inline-block"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-[#8B2F2F]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#8B2F2F] rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg text-[#3D2115] mb-2">Email</h3>
                    <a
                      href="mailto:info@habibirestaurant.com"
                      className="text-[#8B2F2F] hover:text-[#9B3F3F] transition-colors"
                    >
                      info@habibirestaurant.com
                    </a>
                    <p className="text-sm text-gray-600 mt-1">
                      For general inquiries try out sites
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-gradient-to-r from-[#8B2F2F] to-[#6B1F1F] rounded-xl p-6 shadow-lg text-white">
                <h3 className="text-lg mb-4">Follow Us on Social Media</h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                </div>
                <p className="text-sm text-gray-200 mt-4">
                  Stay updated with our latest dishes and special offers
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Hours Banner */}
      <section className="py-12 bg-gradient-to-b from-[#FFF8F0] to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-8 shadow-lg text-center">
            <h2 className="text-2xl text-[#3D2115] mb-4">Business Hours</h2>
            <div className="text-lg text-gray-700 space-y-2">
              <div className="flex justify-center items-center gap-4">
                <span className="font-medium">Monday - Sunday:</span>
                <span className="text-[#8B2F2F]">12:00 PM - 12:00 AM</span>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Open every day of the week, including public holidays
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-[#3D2115] text-center mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-[#FFF8F0] to-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg text-[#3D2115] mb-2">Do you take reservations?</h3>
              <p className="text-gray-700">
                Yes! We recommend calling ahead, especially for large groups or weekend dining. Call us at +92 91 5613730 to reserve your table.
              </p>
            </div>

            <div className="bg-gradient-to-r from-[#FFF8F0] to-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg text-[#3D2115] mb-2">Do you offer delivery?</h3>
              <p className="text-gray-700">
                Yes, we provide delivery service throughout Peshawar. Call us to place your order and we'll deliver fresh, hot food to your doorstep.
              </p>
            </div>

            <div className="bg-gradient-to-r from-[#FFF8F0] to-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg text-[#3D2115] mb-2">Is parking available?</h3>
              <p className="text-gray-700">
                Yes, convenient parking is available near the restaurant for our guests.
              </p>
            </div>

            <div className="bg-gradient-to-r from-[#FFF8F0] to-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg text-[#3D2115] mb-2">Are you family-friendly?</h3>
              <p className="text-gray-700">
                Absolutely! We welcome families and have a comfortable atmosphere suitable for all ages. We're a popular choice for family gatherings and celebrations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

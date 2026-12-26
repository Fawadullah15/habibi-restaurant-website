import { Outlet, Link, useLocation } from "react-router";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";

export function Root() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/menu", label: "Menu" },
    { to: "/reviews", label: "Reviews" },
    { to: "/visit", label: "Visit Us" },
    { to: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-[#F5F1ED]">
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 bg-[#8B2F2F] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-xl font-semibold tracking-wide">Habibi Restaurant</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`transition-colors hover:text-[#F4A460] ${
                    isActive(link.to) ? "text-[#F4A460]" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+92915613730"
                className="flex items-center gap-2 bg-[#F4A460] text-[#8B2F2F] px-4 py-2 rounded-lg hover:bg-[#E89347] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-[#9B3F3F] transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-[#9B3F3F]">
              <div className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-4 py-2 rounded-lg transition-colors hover:bg-[#9B3F3F] ${
                      isActive(link.to) ? "bg-[#9B3F3F] text-[#F4A460]" : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href="tel:+92915613730"
                  className="flex items-center gap-2 bg-[#F4A460] text-[#8B2F2F] px-4 py-2 rounded-lg hover:bg-[#E89347] transition-colors justify-center"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#3D2115] text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="mb-4">Habibi Restaurant</h3>
              <p className="text-gray-300 text-sm">
                Serving delicious Pakistani and BBQ cuisine in Peshawar since years. A place where great food and memories meet.
              </p>
            </div>
            <div>
              <h3 className="mb-4">Quick Links</h3>
              <div className="flex flex-col space-y-2 text-sm">
                {navLinks.map((link) => (
                  <Link key={link.to} to={link.to} className="text-gray-300 hover:text-[#F4A460] transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-4">Contact Info</h3>
              <div className="text-sm text-gray-300 space-y-2">
                <p>Garrison Park Rd, Bashirabad</p>
                <p>Peshawar, 25000, Pakistan</p>
                <p>Phone: +92 91 5613730</p>
                <p>Open Daily: 12:00 PM – 12:00 AM</p>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-700 text-center text-sm text-gray-400">
            <p>&copy; 2026 Habibi Restaurant Peshawar. All rights reserved|Crafted by MonkeyDoo Creative Agency</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const links = [
    { label: "Impact", href: "#impact" },
    { label: "Design Leadership", href: "#team" },
    { label: "UX Maturity Shift", href: "#systems" },
    { label: "Work", href: "#work" },
    { label: "Approach", href: "#approach" },
    { label: "Testimonials", href: "#testimonials" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      // If scrolled near the bottom, contact section is active — clear all highlights
      if (window.scrollY + window.innerHeight >= document.body.scrollHeight - 80) {
        setActiveSection("contact");
        return;
      }
      const sectionIds = [...links.map(l => l.href.replace("#", "")), "contact"];
      const sections = sectionIds
        .map(id => ({ id, el: document.getElementById(id) }))
        .filter(({ el }) => el !== null)
        .sort((a, b) => (b.el!.offsetTop - a.el!.offsetTop));
      let found = "";
      for (const { id, el } of sections) {
        if (el && el.getBoundingClientRect().top <= 120) {
          found = id;
          break;
        }
      }
      setActiveSection(found);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-b border-black/[0.06] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="text-sm font-semibold tracking-tight text-[#111827]">Manoja Cherukupalli</a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm transition-all relative py-1 ${
                activeSection === link.href.replace("#", "")
                  ? "text-[#111827] font-medium"
                  : "text-[#475569] hover:text-[#111827] font-normal"
              }`}
            >
              {link.label}
              {activeSection === link.href.replace("#", "") && (
                <span className="absolute -bottom-0.5 left-0 right-0 h-px" style={{ backgroundColor: "#080123" }} />
              )}
            </a>
          ))}
          <a
            href="#about"
            className="text-sm font-medium text-white px-5 py-2.5 rounded-md transition-colors"
            style={{ backgroundColor: "#080123" }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#1a0a42")}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#080123")}
          >
            About Me
          </a>
        </div>

        <button
          className="md:hidden text-[#111827] p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-black/[0.06] px-6 pb-6 pt-2 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base text-[#111827] font-medium py-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-white bg-[#111827] px-5 py-2.5 rounded-md text-center"
          >
            About Me
          </a>
        </div>
      )}
    </nav>
  );
}

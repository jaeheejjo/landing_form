"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "홈", href: "#home" },
  { label: "제품", href: "#products" },
  { label: "뉴스", href: "#news" },
  { label: "채용", href: "#careers" },
  { label: "블로그", href: "#blog" },
  { label: "문의하기", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<"ko" | "en">("ko");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* 로고 */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span
              className={`font-bold text-xl transition-colors ${
                scrolled ? "text-gray-900" : "text-white"
              }`}
            >
              MedAI
            </span>
          </a>

          {/* 데스크탑 네비게이션 */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-blue-500 ${
                  scrolled ? "text-gray-700" : "text-white/90"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* 언어 토글 + 모바일 메뉴 */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "ko" ? "en" : "ko")}
              className={`text-xs font-medium border rounded-full px-3 py-1 transition-colors ${
                scrolled
                  ? "border-gray-300 text-gray-600 hover:border-blue-500 hover:text-blue-500"
                  : "border-white/40 text-white/80 hover:border-white hover:text-white"
              }`}
            >
              {lang === "ko" ? "ENG" : "한국어"}
            </button>
            <button
              className="md:hidden p-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="메뉴 열기"
            >
              <span
                className={`block w-5 h-0.5 mb-1 transition-all ${scrolled ? "bg-gray-700" : "bg-white"}`}
              />
              <span
                className={`block w-5 h-0.5 mb-1 transition-all ${scrolled ? "bg-gray-700" : "bg-white"}`}
              />
              <span
                className={`block w-5 h-0.5 transition-all ${scrolled ? "bg-gray-700" : "bg-white"}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* 모바일 메뉴 */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-gray-700 py-2 px-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

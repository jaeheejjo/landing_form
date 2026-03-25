import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      {/* 다른 섹션들이 여기에 추가됩니다 */}
      <div className="pt-16" /> {/* Navbar 높이만큼 여백 */}
      <ContactSection />
      <Footer />
    </main>
  );
}

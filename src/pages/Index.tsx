import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FounderSection from "@/components/FounderSection";
import ProductsSection from "@/components/ProductsSection";
import HealthBenefits from "@/components/HealthBenefits";
import FarmToHome from "@/components/FarmToHome";
import GallerySection from "@/components/GallerySection";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import SocialActions from "@/components/SocialActions";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FounderSection />
      <ProductsSection />
      <HealthBenefits />
      <FarmToHome />
      <GallerySection />
      <Testimonials />
      <Footer />
      <SocialActions />
    </div>
  );
};

export default Index;

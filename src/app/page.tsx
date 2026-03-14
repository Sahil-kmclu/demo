import HeroSection from "@/components/home/HeroSection";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import TrendingProducts from "@/components/home/TrendingProducts";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CustomerReviews from "@/components/home/CustomerReviews";

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <FeaturedCategories />
            <TrendingProducts />
            <WhyChooseUs />
            <CustomerReviews />
        </>
    );
}

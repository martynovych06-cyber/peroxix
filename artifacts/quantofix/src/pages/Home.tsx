import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Features from "@/components/Features";
import DiscountBanner from "@/components/DiscountBanner";
import HowItWorks from "@/components/HowItWorks";
import ProductInfo from "@/components/ProductInfo";
import Applications from "@/components/Applications";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-foreground flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Hero />
        <StatsBar />
        <Features />
        <DiscountBanner />
        <HowItWorks />
        <ProductInfo />
        <Applications />
        <Testimonials />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}

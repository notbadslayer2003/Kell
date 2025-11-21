import Image from "next/image";
import Header from "@/components/Header";
import Product from "@/components/Product";
import Bannerparallax from "@/components/Bannerparallax";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header/>
        <Product/>
        <Bannerparallax/>
      <Reviews/>
        <Footer/>
    </>
  );
}

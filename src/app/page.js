import Image from "next/image";
import BannerSection from "../../src/app/components/home-components/BannerSection"
import LatestProducts from "../../src/app/components/home-components/LatestProducts"
export default function Home() {
  return (
    <>
      <BannerSection />
      <LatestProducts />
    </>
  );
}

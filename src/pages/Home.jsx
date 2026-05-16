import BestSellers from "../sections/BestSellers";
import CollectionsExperience from "../sections/CollectionsExperience";
import Footer from "../sections/Footer";
import Hero from "../sections/Hero";
import Occasions from "../sections/Occasions";
import PromiseSection from "../sections/PromiseSection";
import SocialGallery from "../sections/SocialGallery";
import Testimonials from "../sections/Testimonials";

export default function Home({ context }) {
  return (
    <>
      <Hero context={context} />
      <CollectionsExperience context={context} />
      <BestSellers context={context} />
      <PromiseSection />
      <Occasions context={context} />
      <Testimonials />
      <SocialGallery />
      <Footer context={context} />
    </>
  );
}

import Hero from "./HomeSections/Hero";
import About from "./HomeSections/About";
import Process from "./HomeSections/Process";
import WhyChooseUs from "./HomeSections/WhyChooseUs";
import TokenEcosystem from "./HomeSections/TokenEcosystem";
import Pricing from "./HomeSections/Pricing";
import Testimonials from "./HomeSections/Testimonials";
import FAQ from "./HomeSections/FAQ";
import ContactUs from "./HomeSections/ContactUs";
import CTA from "./HomeSections/CTA";
import Roadmap from "./HomeSections/Roadmap";
import Banner from "../../components/common/Banner";
import Popup from "../../components/common/Popup";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Process />
      <Roadmap/>
      <WhyChooseUs />
      {/* <TokenEcosystem /> */}
      {/* <Pricing /> */}
      <Testimonials />
      <FAQ />
      <ContactUs />
      <CTA />
      <Banner/>
      {/* <Popup/> */}
    </>
  );
}

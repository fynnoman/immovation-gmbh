import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import ServiceStack from "@/components/home/ServiceStack";
import CleaningBento from "@/components/home/CleaningBento";
import Compare from "@/components/home/Compare";
import Caretaker from "@/components/home/Caretaker";
import Management from "@/components/home/Management";
import Process from "@/components/home/Process";
import Audience from "@/components/home/Audience";
import Faq from "@/components/home/Faq";
import CtaContact from "@/components/home/CtaContact";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ServiceStack />
      <CleaningBento />
      <Compare />
      <Caretaker />
      <Management />
      <Process />
      <Audience />
      <Faq />
      <CtaContact />
    </>
  );
}

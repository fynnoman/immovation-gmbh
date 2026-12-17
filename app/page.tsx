import Hero from "@/components/home/Hero";
import Statement from "@/components/home/Statement";
import ServicesSticky from "@/components/home/ServicesSticky";
import CleaningScroller from "@/components/home/CleaningScroller";
import Configurator from "@/components/home/Configurator";
import Process from "@/components/home/Process";
import Principles from "@/components/home/Principles";
import Facts from "@/components/home/Facts";
import Faq from "@/components/home/Faq";
import CtaContact from "@/components/home/CtaContact";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <ServicesSticky />
      <CleaningScroller />
      <Configurator />
      <Process />
      <Principles />
      <Facts />
      <Faq />
      <CtaContact />
    </>
  );
}

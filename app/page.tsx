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
import JsonLd from "@/components/seo/JsonLd";
import { FAQ, SITE } from "@/lib/site";
import { faqSchema, webPageSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={[webPageSchema("WebPage", "/", "Hausmeisterservice, Reinigung & Hausverwaltung im Saarland", SITE.description), faqSchema(FAQ, "/")]} />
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

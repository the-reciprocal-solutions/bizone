import { useEffect } from "react";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import FloatingActions from "./components/layout/FloatingActions.jsx";
import EnquiryModal from "./components/enquiry/EnquiryModal.jsx";
import Hero from "./sections/Hero/Hero.jsx";
import SwitchPromise from "./sections/SwitchPromise/SwitchPromise.jsx";
import Problems from "./sections/Problems/Problems.jsx";
import Modules from "./sections/Modules/Modules.jsx";
import WhatsAppAlerts from "./sections/WhatsAppAlerts/WhatsAppAlerts.jsx";
import AIFeatures from "./sections/AIFeatures/AIFeatures.jsx";
import Migration from "./sections/Migration/Migration.jsx";
import WhyBizOne from "./sections/WhyBizOne/WhyBizOne.jsx";
import Pricing from "./sections/Pricing/Pricing.jsx";
import GettingStarted from "./sections/GettingStarted/GettingStarted.jsx";
import TallySwitch from "./sections/TallySwitch/TallySwitch.jsx";
import BookCall from "./sections/BookCall/BookCall.jsx";
import FAQ from "./sections/FAQ/FAQ.jsx";
import ClosingCTA from "./sections/ClosingCTA/ClosingCTA.jsx";
import LegalPage from "./sections/LegalPage/LegalPage.jsx";
import useHashRoute from "./hooks/useHashRoute.js";
import useEnquiryPopup from "./hooks/useEnquiryPopup.js";
import useReveal from "./hooks/useReveal.js";

export default function App() {
  const route = useHashRoute();
  const { isOpen, presetKey, openEnquiry, closeEnquiry } = useEnquiryPopup();
  const legal = route === "#terms" ? "terms" : route === "#privacy-policy" ? "privacy" : null;

  useReveal([legal]);
  useEffect(() => {
    if (legal) window.scrollTo(0, 0);
  }, [legal]);

  const bookCall = () => openEnquiry("demo");
  const planSwitch = () => openEnquiry("migration");
  const tallyCall = () => openEnquiry("tally");

  return (
    <>
      <Header onBookCall={bookCall} />
      {legal ? (
        <LegalPage kind={legal} />
      ) : (
        <main>
          <Hero onBookCall={bookCall} onTally={tallyCall} />
          <SwitchPromise onPlanSwitch={planSwitch} />
          <Problems />
          <Modules onBookCall={bookCall} />
          <WhatsAppAlerts />
          <AIFeatures />
          <Migration onPlanSwitch={planSwitch} />
          <WhyBizOne />
          <Pricing onChoose={(plan) => openEnquiry("plan_" + plan)} />
          <GettingStarted />
          <TallySwitch onTallyCall={tallyCall} />
          <BookCall />
          <FAQ />
          <ClosingCTA onBookCall={bookCall} />
        </main>
      )}
      <Footer />
      <FloatingActions visible={!isOpen} onBookCall={bookCall} />
      <EnquiryModal open={isOpen} onClose={closeEnquiry} presetKey={presetKey} />
    </>
  );
}

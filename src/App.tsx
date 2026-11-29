import { MotionConfig } from "framer-motion";
import { Hero } from "./components/Hero";
import { Dock } from "./components/Dock";
import { Faq, Footer, Schedule, Sponsors, Tracks, WhyCome } from "./components/Sections";

/**
 * Swap these to point the site at your real links.
 * - waitlistUrl:   Google Form / Luma / Tally link used by every "Join Waitlist" button
 * - sponsorEmail:  shown in the Sponsors section and used for the prospectus mailto
 * - prospectusUrl: drop a PDF in /public and point here; set to "" to hide the link
 */
const CONFIG = {
  waitlistUrl: "https://docs.google.com/forms/d/e/1FAIpQLScCHHdMP7FUOzu_Ji7xII0w_mGy2fH49cEpLVVr1PYygddahw/viewform",
  sponsorEmail: "ethan@southbayhacks.org",
  prospectusUrl: "/prospectus.pdf",
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-x-hidden bg-bg text-ink">
        <Hero waitlistUrl={CONFIG.waitlistUrl} />
        <main>
          <WhyCome />
          <Tracks />
          <Schedule />
          <Faq contactEmail={CONFIG.sponsorEmail} />
          <Sponsors sponsorEmail={CONFIG.sponsorEmail} prospectusUrl={CONFIG.prospectusUrl} />
        </main>
        <Footer waitlistUrl={CONFIG.waitlistUrl} sponsorEmail={CONFIG.sponsorEmail} />
        <Dock waitlistUrl={CONFIG.waitlistUrl} />
      </div>
    </MotionConfig>
  );
}

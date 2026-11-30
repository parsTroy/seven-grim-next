import type { Metadata } from "next";
import Link from "next/link";
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: "Field Questions | 7Grim Studio",
  description: "Answers about 7Grim Studio and The Brave and the Cold.",
};

const entries = [
  { section: "THE STUDIO", questions: [
    ["What is 7Grim Studio?", "An independent game studio based in Toronto, Ontario. We are a small team building The Brave and the Cold."],
    ["Where is the studio based?", "7Grim Studio is based in Toronto, Ontario, Canada."],
  ] },
  { section: "THE GAME", questions: [
    ["What is The Brave and the Cold?", "A game in development set in a remote northern wilderness. The project page shares the current world studies and development notes."],
    ["When will it be released?", "A release date has not been announced. The game is in active development."],
    ["What platforms will it be available on?", "Platforms have not been announced yet. We will publish confirmed details when they are ready to share."],
  ] },
  { section: "KEEP IN TOUCH", questions: [
    ["Where can I follow development?", "Visit the Field Notes section on the game page for updates from development."],
    ["How can I contact the studio?", "Use the Support page for questions, or contact us at support@7grimstudio.com."],
  ] },
];

export default function FAQ() {
  return <main className="site-shell info-page">
    <Navigation />
    <div className="info-page-content">
      <div className="info-page-wrap">
        <header className="info-page-heading">
          <p className="eyebrow">FIELD GUIDE &nbsp; / &nbsp; COMMON QUESTIONS</p>
          <h1>QUESTIONS FROM<br/><em>THE SNOWLINE.</em></h1>
          <p>What we can share about the studio and the work in progress.</p>
        </header>
        <div className="faq-columns">
          {entries.map((group, index) => <section className="info-panel faq-panel" key={group.section}>
            <p className="info-kicker">0{index + 1} &nbsp; / &nbsp; {group.section}</p>
            {group.questions.map(([question, answer]) => <div className="faq-entry" key={question}>
              <h2>{question}</h2><p>{answer}</p>
            </div>)}
          </section>)}
        </div>
        <div className="info-contact-strip"><p>STILL HAVE A QUESTION?</p><Link href="/support">CONTACT THE STUDIO <span>↗</span></Link></div>
      </div>
    </div>
    <Footer />
  </main>;
}

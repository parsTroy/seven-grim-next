import type { Metadata } from "next";
import Link from "next/link";
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: "Contact 7Grim Studio",
  description: "Contact 7Grim Studio with a question about the studio or The Brave and the Cold.",
};

const notes = [
  { number: "01", title: "Tell us what happened", body: "For a technical issue, describe what you were doing and what you saw." },
  { number: "02", title: "Include useful details", body: "Add your device and operating system, plus any steps that help us understand the issue." },
  { number: "03", title: "Attach a screenshot if it helps", body: "A picture can make a visual problem easier to understand. Please do not include passwords or private account details." },
];

export default function Support() {
  return <main className="site-shell info-page">
    <Navigation />
    <div className="info-page-content">
      <div className="info-page-wrap">
        <header className="info-page-heading">
          <p className="eyebrow">CONTACT &nbsp; / &nbsp; 7GRIM STUDIO</p>
          <h1>WRITE TO<br/><em>THE STUDIO.</em></h1>
          <p>Have a question about 7Grim or The Brave and the Cold? Send us a note and we will get back to you when we can.</p>
        </header>
        <div className="support-layout">
          <section className="support-contact-panel">
            <p className="info-kicker">GENERAL INQUIRIES</p>
            <h2>Start here.</h2>
            <p>For questions about the project, the website, or a potential collaboration, email the studio.</p>
            <a href="mailto:support@7grimstudio.com" className="brass-button">SUPPORT@7GRIMSTUDIO.COM <span>↗</span></a>
            <p className="support-smallprint">Please do not send payment details, passwords, or other sensitive information by email.</p>
          </section>
          <section className="support-notes">
            <p className="info-kicker">IF YOU ARE REPORTING AN ISSUE</p>
            {notes.map((note) => <article key={note.number}><span>{note.number}</span><div><h2>{note.title}</h2><p>{note.body}</p></div></article>)}
          </section>
        </div>
        <div className="info-contact-strip"><p>LOOKING FOR PROJECT DETAILS?</p><Link href="/games/the-brave-and-the-cold">READ THE GAME FILE <span>↗</span></Link></div>
      </div>
    </div>
    <Footer />
  </main>;
}

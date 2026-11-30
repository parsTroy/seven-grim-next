import type { Metadata } from "next";
import Link from "next/link";
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Logo from '../components/Logo';

export const metadata: Metadata = {
  title: "About 7Grim Studio",
  description: "Meet the independent Toronto studio developing The Brave and the Cold.",
};

const projectFacts = [
  ["Current project", "The Brave and the Cold"],
  ["Status", "In development"],
  ["Setting", "A remote northern wilderness"],
];

export default function Studio() {
  return <main className="site-shell info-page">
    <Navigation />
    <div className="studio-editorial">
      <div className="info-page-wrap">
        <header className="info-page-heading">
          <p className="eyebrow">ABOUT THE STUDIO &nbsp; / &nbsp; TORONTO, CANADA</p>
          <h1>SMALL STUDIO.<br/><em>LONG WINTER.</em></h1>
          <p>7Grim is an independent game studio based in Toronto. We are making The Brave and the Cold, a game set in a remote northern wilderness.</p>
        </header>

        <section className="studio-record">
          <p className="info-kicker">PROJECT RECORD &nbsp; / &nbsp; 01</p>
          <dl>{projectFacts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </section>

        <section className="studio-story">
          <div className="studio-story-copy">
            <p className="info-kicker">WHY THIS PROJECT</p>
            <h2>A PLACE THAT<br/><em>STAYS WITH YOU.</em></h2>
            <p>The first work we are sharing is about the setting: a lookout above the trees, a few cabins in the snow, the valley at dusk, and the aurora after dark. These are early environment studies from the game.</p>
            <p>We will share more as the project develops. When details such as release timing and platforms are confirmed, we will add them to the game page.</p>
          </div>
          <div className="studio-mark-panel"><Logo height={112}/><span>7GRIM &nbsp; / &nbsp; EST. TORONTO</span></div>
        </section>

        <section className="studio-principles">
          <p className="info-kicker">HOW WE WORK &nbsp; / &nbsp; THREE NOTES</p>
          <div className="principle-grid">
            <article><span>01</span><h2>Show the work.</h2><p>Our field notes use images and details from the project as it is being made.</p></article>
            <article><span>02</span><h2>Keep it specific.</h2><p>We will share confirmed details about the game and leave out promises we cannot make yet.</p></article>
            <article><span>03</span><h2>Make room to explore.</h2><p>The current focus is building a northern setting with places worth finding and remembering.</p></article>
          </div>
        </section>
        <Link href="/games/the-brave-and-the-cold" className="info-contact-strip"><p>THE BRAVE AND THE COLD</p><span>OPEN THE GAME FILE &nbsp; ↗</span></Link>
      </div>
    </div>
    <Footer />
  </main>;
}

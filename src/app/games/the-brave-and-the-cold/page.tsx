import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "The Brave and the Cold | 7Grim Studio",
  description: "Game details and development dispatches from The Brave and the Cold, an upcoming game from 7Grim Studio.",
};

const gallery = [
  { image: "/brave-lookout.png", label: "The lookout", alt: "The lookout tower at the last light of day" },
  { image: "/brave-hamlet.png", label: "The settlement", alt: "A small timber settlement in the snow" },
  { image: "/brave-valley.png", label: "The valley", alt: "A wide snow-covered northern valley at sunset" },
  { image: "/brave-aurora-north.png", label: "The northern sky", alt: "Aurora borealis above the northern forest" },
  { image: "/brave-aurora-lake.png", label: "The frozen lake", alt: "The frozen lake under a bright aurora" },
  { image: "/brave-watchtower.png", label: "Night watch", alt: "A watchtower under the northern lights" },
];

export default function BraveAndColdPage() {
  return <main className="site-shell"><Navigation />
    <section className="gamefile-hero"><Image src="/brave-lookout.png" alt="A watchtower overlooking a winter forest" fill priority sizes="100vw"/><div className="gamefile-shade"/><div className="gamefile-copy"><Link href="/" className="back-link">← &nbsp; 7GRIM STUDIO</Link><p className="eyebrow"><span className="live-dot"/> GAME FILE &nbsp; / &nbsp; IN DEVELOPMENT</p><h1 className="brave-title">THE BRAVE<br/><em>AND THE</em> COLD<span className="title-period">.</span></h1><p className="gamefile-tagline">The north doesn’t care if you make it home.</p></div><span className="gamefile-serial">TBATC / FILE 001 / N</span></section>

    <section className="gamefile-overview"><div className="section-index">01 <span>/</span> OVERVIEW</div><div className="overview-main"><p className="eyebrow">AN UNFINISHED WORLD, OPENED UP</p><h2>OUT HERE,<br/><em>THE WEATHER</em><br/>IS THE STORY.</h2><p className="overview-body">The Brave and the Cold is a game in development at 7Grim Studio. Its setting is a remote northern wilderness: snowbound cabins, dark tree lines, a frozen lake and the green light of the aurora. We’re sharing the world while it’s being made. This is an early look at the place and the work behind it.</p><p className="early-note">This project is in active development. Details, features and direction may change as the game evolves.</p></div><aside className="gamefile-facts"><p className="eyebrow">PROJECT RECORD</p><dl><div><dt>Developer</dt><dd>7Grim Studio</dd></div><div><dt>Project</dt><dd>The Brave and the Cold</dd></div><div><dt>Status</dt><dd><span className="live-dot"/> In development</dd></div><div><dt>Setting</dt><dd>Northern wilderness</dd></div><div><dt>Release</dt><dd>To be announced</dd></div></dl><Link href="#development-log" className="text-link">DEVELOPMENT LOG <span>↓</span></Link></aside></section>

    <section className="gallery-section"><div className="gallery-head"><div><p className="eyebrow">WORLD OBSERVATIONS &nbsp; / &nbsp; 06 FRAMES</p><h2>THE NORTH,<br/><em>IN FRAGMENTS.</em></h2></div><p>Six early environment studies from<br/>The Brave and the Cold.</p></div><div className="gallery-grid">{gallery.map((frame, i) => <figure className={`gallery-frame gallery-frame-${i + 1}`} key={frame.image}><div><Image src={frame.image} alt={frame.alt} fill sizes="(max-width: 700px) 100vw, 50vw"/></div><figcaption><span>FRAME {String(i + 1).padStart(2, "0")} &nbsp; / &nbsp; {frame.label}</span><span>7G / TBATC</span></figcaption></figure>)}</div></section>

    <section className="log-section" id="development-log"><div className="section-index">02 <span>/</span> DEVELOPMENT LOG</div><div className="log-content"><p className="eyebrow">WORK IN PROGRESS &nbsp; / &nbsp; ENTRY 001</p><h2>LAYING OUT<br/><em>THE VALLEY.</em></h2><div className="log-image"><Image src="/brave-valley.png" alt="A broad northern valley seen from above" fill sizes="(max-width: 700px) 100vw, 70vw"/></div><p className="log-date">FIELD NOTE 001 &nbsp; · &nbsp; WORLD &amp; ATMOSPHERE</p><div className="log-copy"><p>We began with distance. The valley needs space between the tree line, the lake, and the mountains. The lookout gives the player a way to read that landscape from above.</p><p>At dusk, the ridges hold the last warm light. At night, the aurora brings color back to the sky while the ground stays cold. We are using these scenes to work out how the same places change over the day.</p><p>These are early environment studies. We will add more notes as the game develops.</p></div></div></section>

    <section className="closing-frame"><Image src="/brave-watchtower.png" alt="The watchtower remains lit in the aurora" fill sizes="100vw"/><div className="closing-shade"/><p className="eyebrow">END OF TRANSMISSION &nbsp; / &nbsp; FOR NOW</p><h2>THE LIGHT<br/>IS STILL <em>ON.</em></h2><Link href="/" className="brass-button">RETURN TO 7GRIM <span>↗</span></Link></section>
    <Footer />
  </main>;
}

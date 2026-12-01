import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Snowfall from './components/Snowfall';
import { constructMetaData } from '@/lib/utils';

export const metadata: Metadata = constructMetaData({
  title: "7Grim Studio | The Brave and the Cold",
  description: "Enter the north in The Brave and the Cold, a new survival game in development at 7Grim Studio. Follow field notes from development.",
  image: "/brave-watchtower.png"
});

const dispatches = [
  { no: "001", date: "FIELD NOTE 01", title: "A light left on in the north", text: "The watchtower is our first landmark. At dusk it is a silhouette against the last warm light; after dark, a signal that someone is still out there.", image: "/brave-lookout.png", alt: "A remote watchtower above a snowbound forest at dusk" },
  { no: "002", date: "FIELD NOTE 02", title: "The shape of shelter", text: "A handful of timber cabins set the scale of the valley. We are building a place that feels lived in, even when the snow has quieted everything around it.", image: "/brave-hamlet.png", alt: "Timber cabins gathered in a snowy forest at dusk" },
  { no: "003", date: "FIELD NOTE 03", title: "The north after dark", text: "The aurora lights the horizon above the forest. From the lookout, the trees and distant ridges stay visible long after sunset.", image: "/brave-aurora-north.png", alt: "Northern lights above the forest and watchtower" },
];

export default function Home() {
  return <main className="site-shell">
    <Navigation />
    <section className="brave-hero">
      <Image src="/brave-watchtower.png" alt="A watchtower stands beneath the northern lights" fill priority sizes="100vw" className="brave-hero-image" />
      <div className="hero-vignette" />
      <Snowfall />
      <div className="hero-coordinate">61° 10′ N &nbsp;·&nbsp; 149° 54′ W<br/><span>FIELD RECORD / 7G / 01</span></div>
      <div className="brave-hero-copy">
        <p className="eyebrow"><span className="live-dot"/> A 7GRIM STUDIO PRODUCTION <span className="eyebrow-rule"/> IN DEVELOPMENT</p>
        <h1 className="brave-title">THE BRAVE<br/><em>AND THE</em> COLD<span className="title-period">.</span></h1>
        <div className="hero-bottomline">
          <p>THE NORTH DOESN’T CARE<br/>IF YOU MAKE IT HOME.</p>
          <Link href="/games/the-brave-and-the-cold" className="brass-button">ENTER THE FIELD NOTES <span>↗</span></Link>
        </div>
      </div>
      <div className="hero-frame-label">WINTER COUNTRY &nbsp; / &nbsp; 01 / 06</div>
    </section>

    <section className="dispatch-intro" id="dispatches">
      <div className="section-index">01 <span>/</span> THE TRANSMISSION</div>
      <div><p className="eyebrow">FROM THE DEVELOPMENT TEAM</p><h2>A WORLD AT<br/><em>THE EDGE</em> OF DARK.</h2></div>
      <div className="intro-copy"><p>There is a long way between the last light in the window and the next one. The Brave and the Cold is our work in progress: a journey into a remote northern wilderness, where the weather sets the terms and every landmark has a story.</p><Link href="/games/the-brave-and-the-cold" className="text-link">GAME DETAILS <span>→</span></Link></div>
    </section>

    <section className="dispatches-section">
      <div className="dispatch-heading"><div><p className="eyebrow">DEVELOPMENT LOG &nbsp; / &nbsp; VOL. 01</p><h2>NOTES FROM<br/>THE <em>SNOWLINE.</em></h2></div><p className="dispatch-side-note">Three moments from a world<br/>still taking shape. More soon.</p></div>
      <div className="dispatch-grid">{dispatches.map((item) => <article className="dispatch-card" key={item.no}>
        <Link href="/games/the-brave-and-the-cold" className="dispatch-photo"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 33vw"/><span className="photo-index">{item.no} / 06</span><span className="photo-arrow">↗</span></Link>
        <div className="dispatch-meta"><span>{item.date}</span><span>7GRIM / NORTH</span></div><h3>{item.title}</h3><p>{item.text}</p>
      </article>)}</div>
      <Link href="/games/the-brave-and-the-cold" className="all-notes">READ THE GAME FILE <span>→</span></Link>
    </section>

    <section className="world-strip"><Image src="/brave-aurora-lake.png" alt="A frozen lake beneath a green aurora" fill sizes="100vw"/><div className="world-overlay"/><div className="world-stamp">7G<br/><span>FIELD<br/>UNIT</span></div><div className="world-caption"><p className="eyebrow">AFTER THE SUN GOES</p><h2>LOOK UP.<br/><em>KEEP MOVING.</em></h2><Link href="/games/the-brave-and-the-cold" className="brass-button">ABOUT THE GAME <span>↗</span></Link></div><p className="world-caption-index">NORTHERN TERRITORY &nbsp; / &nbsp; NIGHT STUDY 02</p></section>

    <section className="studio-close"><div className="section-index">02 <span>/</span> THE STUDIO</div><div><p className="eyebrow">INDEPENDENT BY DESIGN</p><h2>SMALL TEAM.<br/><em>WIDE OPEN WORLDS.</em></h2></div><div className="studio-links"><Link href="/studio">MEET 7GRIM STUDIO <span>↗</span></Link><Link href="/games/the-brave-and-the-cold">THE BRAVE AND THE COLD <span>↗</span></Link></div></section>
    <Footer />
  </main>;
}

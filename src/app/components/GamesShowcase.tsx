import Image from 'next/image';
import Link from 'next/link';

export default function GamesShowcase() {
  return (
    <section id="games" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="section-label mb-4">Featured Project</p>
          <h2 className="font-display text-4xl md:text-5xl text-white">THE BRAVE<br/>AND THE COLD</h2>
        </div>
        <Link href="/games/the-brave-and-the-cold" className="group relative block min-h-[420px] overflow-hidden border border-white/10">
          <Image src="/brave-watchtower.png" alt="The watchtower beneath the northern lights" fill sizes="100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 md:bottom-12 md:left-12">
            <span className="game-card-badge badge-status">In Development</span>
            <p className="mt-4 max-w-xl text-lg text-white">A remote northern wilderness. A light in the distance. The work is underway.</p>
            <span className="mt-5 inline-block text-xs uppercase tracking-[.18em] text-[#d1bd8e]">View the game file &nbsp; ↗</span>
          </div>
        </Link>
      </div>
    </section>
  );
}

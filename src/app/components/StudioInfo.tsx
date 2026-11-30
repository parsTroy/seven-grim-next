import Logo from './Logo';

const projectFacts = [
  { label: 'Current project', value: 'The Brave and the Cold' },
  { label: 'Status', value: 'In development' },
  { label: 'Setting', value: 'Northern wilderness' },
];

const notes = [
  { title: 'Show the work', body: 'We share environment studies and development notes from the project as it takes shape.' },
  { title: 'Stay specific', body: 'We publish details when they are confirmed, including release and platform information.' },
  { title: 'Build with care', body: 'We pay attention to the places, light, and small details that make a game world feel lived in.' },
];

export default function StudioInfo() {
  return <section id="studio" className="studio-close">
    <div className="section-index">02 <span>/</span> THE STUDIO</div>
    <div>
      <p className="eyebrow">INDEPENDENT BY DESIGN</p>
      <h2>SMALL STUDIO.<br/><em>LONG WINTER.</em></h2>
      <p className="intro-copy">7Grim is an independent studio based in Toronto. We are developing The Brave and the Cold, a game set in a remote northern wilderness.</p>
      <div className="studio-facts">{projectFacts.map((fact) => <p key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong></p>)}</div>
    </div>
    <div className="studio-principles">
      <Logo variant="compact" height={66}/>
      {notes.map((note, index) => <article key={note.title}><span>0{index + 1}</span><div><h3>{note.title}</h3><p>{note.body}</p></div></article>)}
    </div>
  </section>;
}

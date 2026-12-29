import { useState } from 'react';
import { ArrowUpRight, BadgeCheck, ChevronDown } from 'lucide-react';
import googleCloud from '../data/googleCloudBadges.json';

const netAcad = [
  { title: 'Python Essentials 2', date: '2026-12-27', id: 'f0840826-0cff-417b-a768-23bcf46699d0' },
  { title: 'Introduction to Cybersecurity', date: '2026-12-22', id: 'fe94b553-c402-434d-84cc-4c4432ea0c02' },
  { title: 'Python Essentials 1', date: '2026-10-23', id: '3634121e-3000-49b4-884f-f770eebf81af' },
  { title: 'Data Analytics Essentials', date: '2026-06-16', id: '5dacb4fe-d91b-4757-ac24-3ed9c53581a5' },
  { title: 'Find Insights with AI', date: '2026-06-15', id: '7ba711ae-1937-4556-8d9a-261286254d6d' },
  { title: 'Introduction to Modern AI', date: '2026-06-11', id: '2b136cd9-f6dc-4dd8-8b74-8f9a81d047ff' },
];

const issued = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

export function CredlyBadges() {
  return (
    <>
      <BadgeGroup issuer="Cisco Networking Academy" anchor="netacad" badges={netAcad} />
      <BadgeGroup issuer="Google Cloud" anchor="google-cloud" badges={googleCloud} />
    </>
  );
}

function BadgeGroup({ issuer, anchor, badges }: {
  issuer: string;
  anchor: string;
  badges: typeof netAcad;
}) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? badges : badges.slice(0, 6);
  return (
    <section id={anchor} aria-labelledby={anchor + '-title'} className="mt-16 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="flex items-center gap-2 text-xs text-pine font-mono-tech uppercase tracking-widest mb-2">
            <BadgeCheck size={16} aria-hidden="true" /> {badges.length} digital badges
          </p>
          <h3 id={anchor + '-title'} className="font-display text-2xl sm:text-3xl tracking-tight font-bold text-navy">
            {issuer}
          </h3>
        </div>
        <a href="https://www.credly.com/users/sachin-lodhi.706debac/badges" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm text-slatecopy hover:text-pine">
          View Credly profile <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <ul id={anchor + '-list'} className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
        {shown.map(({ title, date, id }) => (
          <li key={id}>
            <a href={`https://www.credly.com/badges/${id}/public_url`} target="_blank" rel="noopener noreferrer"
              className="group flex h-full flex-col items-center text-center rounded-2xl border border-navy/10 bg-gradient-to-b from-pine/[0.06] to-navy/[0.02] px-2 py-5 hover:border-pine/50 focus-visible:outline-2 focus-visible:outline-pine transition-colors">
              <img src={anchor === 'google-cloud' ? `/badges/google-cloud/${id}.png` : `/badges/${title.toLowerCase().replace(/ /g, '-')}.png`} alt="" loading="lazy"
                width={120} height={120} className="size-24 sm:size-30 object-contain mb-4 motion-safe:transition-transform motion-safe:group-hover:scale-105" />
              <h4 className="font-display text-sm sm:text-base leading-snug font-semibold text-navy mb-3">{title}</h4>
              <time dateTime={date} className="mt-auto text-xs text-slatecopy">{issued.format(new Date(date))}</time>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-pine">
                Verify on Credly <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      {badges.length > 6 && (
        <button
          type="button"
          aria-controls={anchor + '-list'}
          aria-expanded={expanded}
          onClick={() => {
            if (expanded) document.getElementById(anchor)?.scrollIntoView();
            setExpanded(!expanded);
          }}
          className="mx-auto mt-6 flex items-center gap-2 rounded-full bg-navy text-surface py-3 px-5 text-sm font-semibold cursor-pointer hover:bg-pine"
        >
          {expanded ? 'Show fewer badges' : `View all ${badges.length} ${issuer} badges`}
          <ChevronDown size={16} className={expanded ? 'rotate-180' : ''} />
        </button>
      )}
    </section>
  );
}

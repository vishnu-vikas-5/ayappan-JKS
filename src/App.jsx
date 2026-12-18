import { useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import ScrollExpand from './ScrollExpand.jsx';
import photoJpg from './assets/ayyappan.jpg';
import photoWebp from './assets/ayyappan.webp';

const EVENT = {
  swami: 'சுவாமியே சரணம் ஐயப்பா !!',
  title: 'ஸ்ரீ ஐயப்பன் பூஜை',
  gurusamy: 'TVS மணிகுருசாமி',
  venueName: 'JKS இன்ஜினியரிங்',
  addressTa: 'SF No. 173/1, வெள்ளானைப்பட்டி, கோவை - 641048',
  addressShort: 'வெள்ளானைப்பட்டி, கோவை',
  date: '26-12-2026',
  day: 'சனிக்கிழமை',
  time: 'மாலை 6.00 மணி',
  phoneDisplay: '+91 98422 06689',
  phoneTel: 'tel:+919842206689',
  mapsUrl: 'https://maps.app.goo.gl/Y6iv3JDPjQ5cpNRp7',
};

// Keep the last part of the address ("கோவை - 641048") on one line.
const addrCut = EVENT.addressTa.lastIndexOf(', ') + 2;
const addr = (
  <>
    {EVENT.addressTa.slice(0, addrCut)}
    <span className="nowrap">{EVENT.addressTa.slice(addrCut)}</span>
  </>
);

// Invitation text that fades in once the photo fills the screen.
function ExpandOverlay() {
  return (
    <div className="xo">
      <p className="xo-swami">{EVENT.swami.replace(' !!', '\u00a0!!')}</p>
      <p className="xo-title">{EVENT.title}</p>
      <p className="xo-guru">{EVENT.gurusamy}</p>
      <span className="xo-rule" aria-hidden="true" />
      <p className="xo-line">
        {EVENT.date} · {EVENT.day}
      </p>
      <p className="xo-line xo-time">{EVENT.time}</p>
      <p className="xo-venue">
        {EVENT.venueName}, {EVENT.addressShort}
      </p>
      <div className="xo-actions">
        <a className="btn btn-light" href={EVENT.mapsUrl} target="_blank" rel="noopener noreferrer">
          Open in Google Maps
        </a>
        <a className="btn btn-ghost" href={EVENT.phoneTel}>
          Call
        </a>
      </div>
    </div>
  );
}

function InfoCard({ label, children, delay }) {
  return (
    <section className="info" style={{ '--d': `${delay}ms` }}>
      <h2 className="info-label">{label}</h2>
      {children}
    </section>
  );
}

export default function App() {
  const expandRef = useRef(null);
  const [wide, setWide] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 900px)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const onChange = () => setWide(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // The overlay is still in the page while it is invisible; only let its buttons
  // take taps once it has faded in.
  useEffect(() => {
    const overlay = expandRef.current?.querySelector('.scroll-expand__overlay');
    if (!overlay) return;
    const sync = () => overlay.toggleAttribute('data-live', parseFloat(overlay.style.opacity || '0') > 0.6);
    const mo = new MutationObserver(sync);
    mo.observe(overlay, { attributes: true, attributeFilter: ['style'] });
    sync();
    return () => mo.disconnect();
  }, []);

  return (
    <div className="page">

      <main className="layout">
        <div className="col-left">
          <header className="hero">
            <picture className="crest">
              <source srcSet={photoWebp} type="image/webp" />
              <img
                src={photoJpg}
                alt="ஸ்ரீ ஐயப்பன்"
                width="900"
                height="900"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <div className="hero-text">
              <p className="swami">{EVENT.swami.replace(' !!', '\u00a0!!')}</p>
              <span className="ornament" aria-hidden="true" />
              <h1 className="title">{EVENT.title}</h1>
              <p className="invite">அன்புடன் அழைக்கிறோம்</p>
            </div>
          </header>
        </div>

        <div className="expand-wrap" ref={expandRef}>
          <ScrollExpand
            className="jks-expand"
            src={photoJpg}
            alt="ஸ்ரீ ஐயப்பன்"
            scrollHint="கீழே நகர்த்தவும் · Scroll"
            startWidth={wide ? 44 : 86}
            startHeight={wide ? 70 : 70}
            startRadius={28}
            endRadius={0}
            mediaZoom={1.04}
            scrollDistance={1.1}
            holdDistance={0.6}
            overlayScrim={1}
            useWindowScroll
          >
            <ExpandOverlay />
          </ScrollExpand>
        </div>

        <div className="col-right">
          <InfoCard label="நாள் & நேரம்" delay={80}>
            <p className="info-value">
              {EVENT.date} <span className="info-day">{EVENT.day}</span>
            </p>
            <p className="info-value info-time">{EVENT.time}</p>
          </InfoCard>

          <InfoCard label="நிகழ்விடம்" delay={160}>
            <p className="info-value">{EVENT.venueName}</p>
            <p className="info-addr">{addr}</p>
            <div className="info-qr">
              <QRCodeSVG value={EVENT.mapsUrl} size={150} level="M" bgColor="#ffffff" fgColor="#16203a" />
              <span>Scan for location</span>
            </div>
            <a className="btn btn-solid" href={EVENT.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </InfoCard>

          <InfoCard label="குருசாமி" delay={240}>
            <p className="info-value info-guru">{EVENT.gurusamy}</p>
          </InfoCard>

          <InfoCard label="தொடர்புக்கு" delay={320}>
            <a className="info-phone" href={EVENT.phoneTel}>
              {EVENT.phoneDisplay}
            </a>
          </InfoCard>

          <p className="blessing">அனைவரும் வருக, ஐயனின் அருள் பெறுக</p>
        </div>
      </main>

      <nav className="action-bar" aria-label="Quick actions">
        <a className="btn btn-solid" href={EVENT.mapsUrl} target="_blank" rel="noopener noreferrer">
          Location
        </a>
        <a className="btn btn-outline" href={EVENT.phoneTel}>
          Call
        </a>
      </nav>
    </div>
  );
}

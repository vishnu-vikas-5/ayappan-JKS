import { useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import CardSwap, { Card } from './CardSwap.jsx';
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
  phoneDisplay: '+91 99422 02602',
  phoneTel: 'tel:+919942202602',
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

// CardSwap listens for clicks natively on its own root, so a React stopPropagation
// would run too late. Stop the click on the buttons themselves so they never swap the card.
function useNativeStop() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const stop = (e) => e.stopPropagation();
    el.addEventListener('click', stop);
    el.addEventListener('pointerdown', stop);
    return () => {
      el.removeEventListener('click', stop);
      el.removeEventListener('pointerdown', stop);
    };
  }, []);
  return ref;
}

function InviteCard() {
  return (
    <Card className="sc sc-invite">
      <img className="sc-photo" src={photoJpg} alt="ஸ்ரீ ஐயப்பன்" draggable={false} />
      <div className="sc-shade" aria-hidden="true" />
      <div className="sc-text">
        <p className="sc-title">ஐயப்பன் பூஜை</p>
        <p className="sc-guru">{EVENT.gurusamy}</p>
        <p className="sc-venue">{EVENT.venueName}</p>
        <span className="rule" aria-hidden="true" />
        <p className="sc-date">
          {EVENT.date} · {EVENT.day}
        </p>
        <p className="sc-time">{EVENT.time}</p>
      </div>
      <div className="frame" aria-hidden="true" />
    </Card>
  );
}

function LocationCard({ active }) {
  const actionsRef = useNativeStop();
  const tab = active ? 0 : -1;
  return (
    <Card className="sc sc-location">
      <div className="frame" aria-hidden="true" />
      <h2 className="sl-head">நிகழ்விடம் &amp; Location</h2>
      <div className="sl-qr">
        <QRCodeSVG value={EVENT.mapsUrl} size={220} level="M" bgColor="#f4f0e2" fgColor="#142638" />
      </div>
      <p className="sl-venue">{EVENT.venueName}</p>
      <p className="sl-addr">{addr}</p>
      <div className="sl-actions" ref={actionsRef}>
        <a
          className="btn btn-solid"
          href={EVENT.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tab}
        >
          Open in Google Maps
        </a>
        <a className="btn btn-outline" href={EVENT.phoneTel} tabIndex={tab}>
          Call
        </a>
      </div>
    </Card>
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
  const swapRef = useRef(null);
  const [front, setFront] = useState(0);
  // Swap on its own a couple of times so people see there is a second card,
  // then stop as soon as they touch it.
  const [touched, setTouched] = useState(false);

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

          <div className="card-wrap">
            <div className={`swap-box${touched ? '' : ' is-guiding'}`} onPointerDown={() => setTouched(true)}>
              <CardSwap
                ref={swapRef}
                className="jks-swap"
                theme="light"
                width={420}
                height={600}
                cardDistance={26}
                verticalDistance={30}
                depth={70}
                skewAmount={2}
                visibleCards={2}
                autoplay={false}
                delay={4500}
                pauseOnHover
                hoverSpread={0.15}
                dim={0.35}
                cardRadius={26}
                parallax={0.3}
                onChange={setFront}
                onCardClick={(index) => {
                  setTouched(true);
                  // A tap on the front card sends it to the back. Wait until CardSwap has finished
                  // handling this click: if we swap now, it sees the tapped card behind and brings it back.
                  if (index === front) setTimeout(() => swapRef.current?.next(), 0);
                }}
              >
                <InviteCard />
                <LocationCard active={front === 1} />
              </CardSwap>
              {/* Shows how to use the stack: a finger presses the card and swipes it away.
                  Goes away for good after the first touch. */}
              <div className={`touch-guide${touched ? ' is-done' : ''}`} aria-hidden="true">
                <span className="tg-ripple" />
                <svg className="tg-hand" viewBox="0 0 24 24" width="68" height="68">
                  <path d="M22 14a8 8 0 0 1-8 8" />
                  <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                  <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" />
                  <path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" />
                  <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                </svg>
              </div>
              <span className="sr-only">Tap or swipe the card to see the location and QR code</span>
            </div>
          </div>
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

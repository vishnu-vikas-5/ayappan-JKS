import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import TiltedCard, { TiltedCardLayer } from './TiltedCard.jsx';
import photoJpg from './assets/ayyappan.jpg';
import photoWebp from './assets/ayyappan.webp';

const EVENT = {
  swami: 'சுவாமியே சரணம் ஐயப்பா !!',
  title: 'ஸ்ரீ ஐயப்பன் பூஜை',
  gurusamy: 'TVS மணிகுருசாமி',
  venueName: 'JKS இன்ஜினியரிங்',
  addressTa: 'SF No. 173/1, வெள்ளானைப்பட்டி, கோவை - 641048',
  addressShort: 'வெள்ளானைப்பட்டி, கோவை',
  date: '19-12-2026',
  day: 'சனிக்கிழமை',
  time: 'மாலை 6.00 மணி',
  phoneDisplay: '+91 98422 06689',
  phoneTel: 'tel:+919842206689',
  mapsUrl: 'https://maps.app.goo.gl/Y6iv3JDPjQ5cpNRp7',
};

// Keep taps on back-face controls from bubbling up to the card (which would flip it).
const stop = (e) => e.stopPropagation();
// Keep the last part of the address ("கோவை - 641048") on one line.
const addrCut = EVENT.addressTa.lastIndexOf(', ') + 2;
const addr = (
  <>
    {EVENT.addressTa.slice(0, addrCut)}
    <span className="nowrap">{EVENT.addressTa.slice(addrCut)}</span>
  </>
);

function CardFront() {
  return (
    <>
      <div className="cf-shade" aria-hidden="true" />
      <TiltedCardLayer depth={22} className="cf-text">
        <p className="cf-title">ஐயப்பன் பூஜை</p>
        <p className="cf-guru">{EVENT.gurusamy}</p>
        <p className="cf-venue">{EVENT.venueName}</p>
        <span className="rule" aria-hidden="true" />
        <p className="cf-date">
          {EVENT.date} · {EVENT.day}
        </p>
        <p className="cf-time">{EVENT.time}</p>
      </TiltedCardLayer>
      <div className="frame" aria-hidden="true" />
    </>
  );
}

function CardBack({ flipped }) {
  const tab = flipped ? 0 : -1;
  return (
    <div className="cb">
      <div className="frame" aria-hidden="true" />
      <h2 className="cb-head">நிகழ்விடம் &amp; Location</h2>
      <div className="cb-qr">
        <QRCodeSVG value={EVENT.mapsUrl} size={180} level="M" bgColor="#ffffff" fgColor="#16203a" />
      </div>
      <p className="cb-venue">{EVENT.venueName}</p>
      <p className="cb-addr">{addr}</p>
      <div className="cb-actions">
        <a
          className="btn btn-solid"
          href={EVENT.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tab}
          onClick={stop}
          onPointerDown={stop}
        >
          Open in Google Maps
        </a>
        <a
          className="btn btn-outline"
          href={EVENT.phoneTel}
          tabIndex={tab}
          onClick={stop}
          onPointerDown={stop}
        >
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
  const [flipped, setFlipped] = useState(false);
  const cardW = 'var(--card-w)';
  const cardH = 'var(--card-h)';

  return (
    <div className="page">

      <main className="layout">
        <div className="col-left">
          <header className="hero">
            <picture className="hero-pic">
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
            <TiltedCard
              className="jks-card"
              imageSrc={photoJpg}
              altText="ஸ்ரீ ஐயப்பன் பூஜை அழைப்பிதழ்"
              captionText="ஸ்ரீ ஐயப்பன் பூஜை"
              containerWidth={cardW}
              containerHeight={cardH}
              imageWidth={cardW}
              imageHeight={cardH}
              backContent={<CardBack flipped={flipped} />}
              flipOnClick={true}
              onFlip={setFlipped}
              rotateAmplitude={10}
              scaleOnHover={1.03}
              glare={0.5}
              glareColor="#ffffff"
              shadow={0.7}
              showTooltip={false}
              gyroscope={true}
              radius={24}
            >
              <CardFront />
            </TiltedCard>
            <p className="hint" aria-live="polite">
              {flipped
                ? 'முன்பக்கம் காண கார்டை தொடவும் • Tap the card to flip back'
                : 'Location & QR காண கார்டை தொடவும் • Tap the card to flip'}
            </p>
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

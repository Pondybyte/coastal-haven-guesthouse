import Image from "next/image";
import BrandMark from "../components/BrandMark";
import ContactForm from "../components/ContactForm";
import Gallery from "../components/Gallery";
import Icon from "../components/Icon";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

const photos = {
  hero: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=90",
  intro: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85",
  room: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85",
  garden: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
  suite: "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=85",
  street: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85",
  cafe: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85",
  courtyard: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  coast: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=85",
};

const rooms = [
  {
    number: "01",
    name: "Coastal Deluxe Room",
    note: "THE SLOW MORNING",
    image: photos.room,
    description: "Airy linen, honest textures and a little extra room to do absolutely nothing at all.",
    guests: "Up to 2 guests",
    bed: "King bed",
    amenities: ["Private bath", "Quiet sitting nook", "Natural-light interiors"],
  },
  {
    number: "02",
    name: "Garden View Room",
    note: "A LITTLE MORE GREEN",
    image: photos.garden,
    description: "Wake to the softer side of things, with leafy courtyard views and a private balcony.",
    guests: "Up to 2 guests",
    bed: "Queen bed",
    amenities: ["Garden-facing balcony", "Private bath", "Reading corner"],
  },
  {
    number: "03",
    name: "Premium Suite",
    note: "SPACE TO STAY A WHILE",
    image: photos.suite,
    description: "A thoughtfully spacious hideaway for longer stays and the luxury of unhurried afternoons.",
    guests: "Up to 3 guests",
    bed: "King bed + daybed",
    amenities: ["Separate living space", "Private bath", "A longer-stay feel"],
  },
];

function SectionIntro({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-intro${centered ? " section-intro--centered" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function RoomSection() {
  return (
    <section className="stay-section section-pad" id="stay">
      <div className="stay-section__top">
        <SectionIntro
          eyebrow="A place to exhale"
          title={<>Rooms made for <em>slowing down.</em></>}
          description="Each room is a small invitation to take your time. These imagined stays are part of our portfolio concept — not live inventory."
        />
        <span className="stay-section__aside">THREE WAYS TO FEEL AT HOME<br />PUDUCHERRY, INDIA</span>
      </div>
      <div className="room-list">
        {rooms.map((room, index) => (
          <article className={`room-row${index % 2 ? " room-row--reverse" : ""}`} key={room.number}>
            <a className="room-row__image" href="#contact" aria-label={`Enquire about the ${room.name}`}>
              <Image src={room.image} alt={`Interior mood photography for the ${room.name}`} fill sizes="(max-width: 720px) 100vw, 52vw" />
              <span className="room-row__image-tag">CONCEPT ROOM · NOT LIVE INVENTORY</span>
            </a>
            <div className="room-row__content">
              <span className="room-row__number">{room.number} <span>—</span> {room.note}</span>
              <h3>{room.name}</h3>
              <p>{room.description}</p>
              <div className="room-meta">
                <span><Icon name="guests" size={17} />{room.guests}</span>
                <span><Icon name="bed" size={18} />{room.bed}</span>
              </div>
              <ul className="amenities">
                {room.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}
              </ul>
              <a className="text-link" href="#contact">Enquire for availability <Icon name="arrow" size={16} /></a>
              <span className="room-row__disclaimer">Illustrative only · no availability or reservation is implied.</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="experience-section section-pad" id="experiences">
      <div className="experience-section__header">
        <SectionIntro
          eyebrow="Out beyond the doorway"
          title={<>A little more <em>here.</em></>}
          description="Puducherry reveals itself in gentle ways. Let the day lead; there is no better itinerary than a little curiosity."
        />
        <a href="#location" className="text-link">Get to know the neighbourhood <Icon name="arrow" size={16} /></a>
      </div>
      <div className="experience-layout">
        <article className="experience-main">
          <div className="experience-main__image">
            <Image src={photos.street} alt="Architectural details and warm, pastel streets of an old coastal quarter" fill sizes="(max-width: 760px) 100vw, 55vw" />
          </div>
          <span className="experience-index">01 / 04</span>
          <div className="experience-main__copy">
            <span className="eyebrow">Wander without a map</span>
            <h3>Old streets.<br /><em>New favourites.</em></h3>
            <p>Follow the ochre walls and quiet lanes of the French Quarter. Look up, take the long way round and stop wherever the day feels right.</p>
          </div>
        </article>
        <div className="experience-side">
          <article className="experience-small">
            <div className="experience-small__image">
              <Image src={photos.cafe} alt="A cosy cafe with warm natural light and a relaxed atmosphere" fill sizes="(max-width: 760px) 100vw, 35vw" />
            </div>
            <span className="eyebrow">Made for lingering</span>
            <h3>A table for <em>one more.</em></h3>
            <p>Find a corner café, order something unfamiliar and let a quick coffee become the afternoon.</p>
          </article>
          <article className="experience-note">
            <div className="experience-note__image">
              <Image src={photos.courtyard} alt="Soft interior and leafy plant details in a tranquil courtyard setting" fill sizes="(max-width: 760px) 100vw, 35vw" />
            </div>
            <div>
              <span className="eyebrow">Stay in, a little longer</span>
              <h3>Courtyard quiet.</h3>
              <p>A green, shaded pause between the town and the sea.</p>
            </div>
          </article>
        </div>
      </div>
      <div className="experience-footnote"><span>AND WHILE YOU’RE HERE</span><p>Coastal mornings · Little local rituals · Culture around every corner</p><span>02 — 04</span></div>
    </section>
  );
}

function LocationSection() {
  return (
    <section className="location-section" id="location">
      <div className="location-section__content">
        <span className="eyebrow">Find your way here</span>
        <h2>Between the<br /><em>town and the tide.</em></h2>
        <p>Puducherry, on India’s southeast coast — a place where French-colonial streets, Tamil culture and the Bay of Bengal meet at an unhurried pace.</p>
        <p className="location-placeholder"><Icon name="pin" size={17} /> Exact guesthouse address is a placeholder for this fictional concept.</p>
        <a className="button button--outline-light" href="https://www.google.com/maps/search/?api=1&query=Puducherry%2C+India" target="_blank" rel="noreferrer">
          Explore Puducherry <Icon name="external" size={16} />
        </a>
      </div>
      <div className="location-map" aria-label="Map integration placeholder for Puducherry">
        <div className="map-art">
          <span className="map-art__sea">BAY OF BENGAL</span>
          <span className="map-art__coast" aria-hidden="true" />
          <span className="map-art__road map-art__road--one" aria-hidden="true" />
          <span className="map-art__road map-art__road--two" aria-hidden="true" />
          <span className="map-pin"><Icon name="pin" size={18} /></span>
          <span className="map-art__label">PUDUCHERRY<br /><small>SOUTHEAST INDIA</small></span>
          <span className="map-art__placeholder">MAP PREVIEW · CONNECT AN ADDRESS TO EMBED</span>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <section className="hero" id="home">
          <Image className="hero__image" src={photos.hero} alt="A serene, sunlit coastal guesthouse imagined in warm natural tones" fill priority sizes="100vw" />
          <div className="hero__shade" />
          <div className="hero__content">
            <span className="hero__eyebrow"><span /> PUDUCHERRY, INDIA <span /></span>
            <h1>Find your space<br />by the <em>sea.</em></h1>
            <p>A quieter kind of coastal escape.<br />For the days you want to feel a little further away.</p>
            <div className="hero__actions">
              <a className="button button--light" href="#stay">Explore the stay <Icon name="arrow" size={16} /></a>
              <a className="hero__text-link" href="#contact">Make an enquiry <span>↗</span></a>
            </div>
          </div>
          <div className="hero__bottom">
            <span>AN IMAGINED BOUTIQUE STAY, BY PONDYBYTE</span>
            <a href="#introduction">SCROLL TO SLOW DOWN <span>↓</span></a>
          </div>
          <div className="hero__vertical">A QUIETER KIND OF COASTAL ESCAPE</div>
        </section>

        <section className="intro-section section-pad" id="introduction">
          <div className="intro-section__label"><span>01</span><span>THE FEELING OF HERE</span></div>
          <div className="intro-section__body">
            <div className="intro-copy">
              <span className="eyebrow">A gentler kind of getaway</span>
              <h2>Come for the coast.<br />Stay for the <em>quiet.</em></h2>
              <p>Somewhere between the sea breeze and the first cup of coffee, the day begins to feel like your own. Coastal Haven is a fictional guesthouse imagined for just that feeling: thoughtful rooms, local rhythms and space enough to simply be.</p>
              <a className="text-link" href="#about">A little more about us <Icon name="arrow" size={16} /></a>
            </div>
            <div className="intro-image-wrap">
              <Image src={photos.intro} alt="Quiet luxury guesthouse interior opening onto a tropical garden" fill sizes="(max-width: 760px) 100vw, 48vw" />
              <span className="image-caption">A SENSE OF PLACE, IN EVERY DETAIL</span>
            </div>
            <div className="intro-stamp"><BrandMark /><span>MADE FOR<br />SLOWER DAYS</span></div>
          </div>
        </section>

        <RoomSection />

        <section className="quote-band">
          <span className="quote-band__ornament" aria-hidden="true">“</span>
          <blockquote>The best kind of plan<br />is leaving room for <em>none at all.</em></blockquote>
          <span className="quote-band__credit">A LITTLE PHILOSOPHY FOR THE STAY</span>
        </section>

        <ExperienceSection />

        <section className="gallery-section section-pad" id="gallery">
          <div className="gallery-section__top">
            <SectionIntro eyebrow="A sense of place" title={<>The beauty of <em>unhurried.</em></>} description="Small details, soft light and a feeling worth taking home. A visual moodboard for our imagined guesthouse." />
            <span className="gallery-section__count">SCENES FROM A<br />SLOWER SIDE OF LIFE<br /><strong>01 — 05</strong></span>
          </div>
          <Gallery />
        </section>

        <section className="about-section" id="about">
          <div className="about-section__image">
            <Image src={photos.coast} alt="The soft rhythm of waves reaching the shore at sunrise" fill sizes="(max-width: 760px) 100vw, 56vw" />
            <span>THE SEA, JUST AS IT IS</span>
          </div>
          <div className="about-section__copy">
            <span className="eyebrow">The thought behind the place</span>
            <h2>Rooted here.<br /><em>Open to everywhere.</em></h2>
            <p>We believe a good stay starts with a little thoughtfulness: materials with a sense of place, a welcome without ceremony and enough quiet to hear yourself think.</p>
            <p>This fictional hospitality concept takes its cues from Puducherry’s layered character — coastal ease, familiar warmth and a sense of home that doesn’t ask you to hurry.</p>
            <span className="about-signoff">A PLACE WE’D LOVE TO IMAGINE <span>✳</span></span>
          </div>
        </section>

        <LocationSection />

        <section className="contact-section section-pad" id="contact">
          <div className="contact-section__intro">
            <span className="eyebrow">A note to begin</span>
            <h2>Have a slower day<br /><em>in mind?</em></h2>
            <p>Tell us what you’re imagining. This is a portfolio demonstration only: there’s no live guesthouse, booking system or enquiry inbox connected.</p>
            <div className="contact-note">
              <span className="contact-note__icon"><Icon name="mail" size={17} /></span>
              <span><strong>A human note, always.</strong><br />In a real stay, we’d take it from here.</span>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
      <SiteFooter />
      <div className="studio-credit"><span>DESIGNED & DEVELOPED BY</span><BrandMark /><span>PONDYBYTE · BUILD SMARTER. GROW FASTER.</span></div>
    </>
  );
}

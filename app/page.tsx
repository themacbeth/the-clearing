import Link from 'next/link';
import { ROOMS, REPLACEMENTS, SCHEDULE, TESTIMONIALS, FAQS, CTA_LABELS } from '@/lib/content';
import { assetPath } from '@/lib/paths';
import SpacesGridWithLightbox from '@/components/SpacesGridWithLightbox';
import LoadingScreen from '@/components/LoadingScreen';
import TimeCounter from '@/components/TimeCounter';

export default function Home() {
  return (
    <>
      <LoadingScreen />

      {/* Nav */}
      <nav className="threshold-nav">
        <div className="nav-left">
          <div className="dot" />
          <span>The Clearing</span>
        </div>
        <div className="nav-links">
          <a href="#promise" className="nav-link">
            The Quiet
          </a>
          <a href="#life-here" className="nav-link">
            Life Here
          </a>
          <a href="#testimonials" className="nav-link">
            Voices
          </a>
          <a href="#surrender" className="nav-link">
            The Surrender
          </a>
          <a href="#spaces" className="nav-link">
            Our Spaces
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <p className="tag" style={{ marginBottom: 32 }}>
          Welcome to The Clearing. The noise ends here.
        </p>
        <h1>Unplug. Arrive. Stay.</h1>
        <p className="subtitle">
          You touched grass and then posted about it. You did a digital detox weekend and checked
          your screen time on Monday. You know none of it works. Not really.
        </p>
      </section>

      {/* Hero image */}
      <section className="hero-image">
        <div
          className="room-img"
          style={{
            backgroundImage: `url('${assetPath('/images/omni-716aaa7d-6ab3-4216-8c13-3635026a262a.jpg')}')`,
          }}
        />
      </section>

      <p className="emphasis">
        We built a place where the choice is made for you — gently, completely, and with love. You
        won&apos;t have to try anymore.
      </p>

      <div className="divider" />

      {/* What We Replace */}
      <section className="section">
        <div className="section-center">
          <p className="tag" style={{ textAlign: 'center', marginBottom: 40 }}>
            What We Replace
          </p>
          <div className="replace-grid">
            {REPLACEMENTS.map(([oldThing, newThing], i) => (
              <span key={i} style={{ display: 'contents' }}>
                <span className="replace-old">{oldThing}</span>
                <span className="replace-arrow">→</span>
                <span className="replace-new">{newThing}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* 72-Hour Promise */}
      <section className="section" id="promise">
        <div className="promise">
          <p className="tag" style={{ marginBottom: 32 }}>
            The 72-Hour Promise
          </p>
          <p>
            Research shows 72 hours breaks digital dependency. We&apos;ve found it takes slightly
            longer to hear The Quiet — four to five days. By day seven, the halls feel different.
            The light changes. Spaces that seemed identical begin to reveal their character.
          </p>
          <p className="fade">By month three, Wanderers stop counting days entirely.</p>
        </div>
      </section>

      <div className="divider" />

      {/* Choose Your Itinerary */}
      <section className="section">
        <div className="tiers">
          <p className="tag" style={{ textAlign: 'center', marginBottom: 24 }}>
            Choose Your Itinerary
          </p>
          <p className="tiers-intro">
            Every Wanderer walks a different path. Choose the duration that feels right. Each room
            you select becomes yours — a piece of The Clearing to carry with you.
          </p>
          <div className="tier-grid">
            <div className="tier-card">
              <h3 className="tier-name">The Seminar</h3>
              <p className="tier-sub">Step Away Briefly</p>
              <p className="tier-number">1</p>
              <p className="tier-desc">
                A single moment of stillness. One breath. Sometimes that&apos;s all it takes to
                remember what silence sounds like.
              </p>
              <Link href="/itinerary/1" className="tier-btn">
                Choose Your Path
              </Link>
            </div>
            <div className="tier-card">
              <div className="tier-badge">Most Chosen</div>
              <h3 className="tier-name">The Weekend</h3>
              <p className="tier-sub">A Short Retreat</p>
              <p className="tier-number">3</p>
              <p className="tier-desc">
                Three days. Enough to feel the halls shift beneath your feet. Enough to start
                forgetting what you left behind.
              </p>
              <Link href="/itinerary/3" className="tier-btn">
                Choose Your Path
              </Link>
            </div>
            <div className="tier-card">
              <h3 className="tier-name">The Month</h3>
              <p className="tier-sub">Full Immersion</p>
              <p className="tier-number">8</p>
              <p className="tier-desc">
                A complete path through the compound. By the eighth day, most Wanderers say
                they&apos;ve stopped counting. The first 10 to complete this itinerary will receive
                something more.
              </p>
              <Link href="/itinerary/10" className="tier-btn">
                Choose Your Path
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Life Here */}
      <section className="section" id="life-here">
        <p className="tag" style={{ textAlign: 'center', marginBottom: 40 }}>
          Life Here
        </p>
        <div className="featured-grid">
          <div
            className="room-img"
            style={{
              backgroundImage: `url('${assetPath('/images/freepik__empty-room-small-niche-recess-with-cross-follow-th__48232.jpg')}')`,
            }}
          >
            <span className="room-label">The Surrender Room</span>
          </div>
          <div
            className="room-img"
            style={{
              backgroundImage: `url('${assetPath('/images/freepik__community-indoor-swimming-pool__4549.jpg')}')`,
            }}
          >
            <span className="room-label">The Pool</span>
          </div>
          <div
            className="room-img"
            style={{
              backgroundImage: `url('${assetPath('/images/creation_2524022435-Edit.jpg')}')`,
            }}
          >
            <span className="room-label">The Garden</span>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* The Surrender */}
      <section className="section" id="surrender">
        <div className="surrender">
          <p className="tag" style={{ marginBottom: 28 }}>
            The Surrender
          </p>
          <p className="lead">
            Upon Arrival, you will be asked to place your devices in a wooden box bearing your name.
            The box will be sealed.
          </p>
          <p className="body">
            You will feel a small grief. Then a large relief. This is The Surrender. It is the first
            gift we give you.
          </p>
          <div
            className="room-img"
            style={{
              backgroundImage: `url('${assetPath('/images/freepik__empty-room-small-niche-recess-with-cross-follow-th__48232.jpg')}')`,
            }}
          >
            <span className="room-label">The Surrender Room</span>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Daily Schedule */}
      <section className="section">
        <div className="schedule">
          <p className="tag" style={{ marginBottom: 32 }}>
            A Day in The Quiet
          </p>
          <div className="schedule-grid">
            {SCHEDULE.map(([time, desc], i) => (
              <span key={i} style={{ display: 'contents' }}>
                <span className="schedule-time">{time}</span>
                <span className="schedule-desc">{desc}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Testimonials */}
      <section className="section" id="testimonials">
        <div className="testimonials">
          <p className="tag" style={{ textAlign: 'center', marginBottom: 44 }}>
            Wanderer Voices
          </p>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testimonial">
              <blockquote>&ldquo;{t.text}&rdquo;</blockquote>
              <cite>— {t.tag} &nbsp;●</cite>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* Our Spaces */}
      <section className="section" id="spaces">
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p className="tag" style={{ textAlign: 'center', marginBottom: 36 }}>
            Our Spaces
          </p>
          <SpacesGridWithLightbox rooms={ROOMS} />
        </div>
      </section>

      <div className="divider" />

      {/* FAQ */}
      <section className="faq-section">
        <div className="faq-wrap">
          <p className="tag" style={{ textAlign: 'center', marginBottom: 40 }}>
            Questions We Welcome
          </p>
          {FAQS.map((faq, i) => (
            <div key={i} className="faq-item">
              <p className="faq-q">{faq.q}</p>
              <p className="faq-a">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Come home.</h2>
        <p className="body">
          Not everyone hears The Quiet. The fact that you&apos;re still reading means something. We
          don&apos;t recruit. We recognize.
        </p>
        <div className="cta-form">
          {CTA_LABELS.map((label, i) => (
            <div key={i} className="cta-field">
              <label>{label}</label>
              <div className="line" />
            </div>
          ))}
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <div className="dot" style={{ width: 48, height: 48, margin: '0 auto 10px' }} />
            <p className="tag" style={{ opacity: 0.8 }}>
              Enter The Clearing
            </p>
          </div>
        </div>
      </section>

      <TimeCounter />

      {/* Footer */}
      <footer className="threshold-footer">
        <span>&copy; The Clearing Community, Year 7</span>
        <span className="wanderer-count">Currently 0 Wanderers</span>
        <span>
          This page is our only window &nbsp;
          <Link href="/room-25" style={{ color: 'inherit', textDecoration: 'none' }}>
            ●
          </Link>
        </span>
      </footer>
    </>
  );
}

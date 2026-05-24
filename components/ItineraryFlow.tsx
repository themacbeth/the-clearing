'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { TIERS, getRandomSet, type Tier, type CategoryName } from '@/lib/itinerary-data';
import { assetPath } from '@/lib/paths';

type Phase = 'consent' | 'category-select' | 'picking' | 'checkout' | 'post-mint';

interface Selection {
  category: CategoryName;
  image: string;
}

interface Props {
  tierKey: number;
}

export default function ItineraryFlow({ tierKey }: Props) {
  const tier: Tier = TIERS[tierKey] ?? TIERS[1];
  const allMandatory = tier.picks === tier.categories.length;

  const [phase, setPhase] = useState<Phase>('consent');
  const [consentChecked, setConsentChecked] = useState(false);

  const [chosenCategories, setChosenCategories] = useState<CategoryName[]>([]);
  const [tempSelected, setTempSelected] = useState<Set<CategoryName>>(new Set());

  const [currentStep, setCurrentStep] = useState(0);
  const [currentSet, setCurrentSet] = useState<string[]>([]);
  const [selectedThumb, setSelectedThumb] = useState(-1);
  const [selections, setSelections] = useState<Selection[]>([]);

  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  // Scroll to top when phase changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [phase, currentStep]);

  // Lightbox: lock scroll + escape to close
  useEffect(() => {
    if (!lightboxImg) return;
    document.body.style.overflow = 'hidden';
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setLightboxImg(null);
    }
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxImg]);

  const handleConsentProceed = useCallback(() => {
    if (allMandatory) {
      const cats = [...tier.categories];
      setChosenCategories(cats);
      setCurrentStep(0);
      setCurrentSet(getRandomSet(cats[0]));
      setSelectedThumb(-1);
      setPhase('picking');
    } else {
      setPhase('category-select');
    }
  }, [allMandatory, tier.categories]);

  const handleCategoryToggle = useCallback(
    (cat: CategoryName) => {
      setTempSelected((prev) => {
        const next = new Set(prev);
        if (next.has(cat)) next.delete(cat);
        else if (next.size < tier.picks) next.add(cat);
        return next;
      });
    },
    [tier.picks],
  );

  const handleCategoryProceed = useCallback(() => {
    const cats = [...tempSelected];
    setChosenCategories(cats);
    setCurrentStep(0);
    setCurrentSet(getRandomSet(cats[0]));
    setSelectedThumb(-1);
    setPhase('picking');
  }, [tempSelected]);

  const handleThumbClick = useCallback(
    (idx: number) => {
      if (selectedThumb === idx) {
        setLightboxImg(currentSet[idx]);
      } else {
        setSelectedThumb(idx);
      }
    },
    [selectedThumb, currentSet],
  );

  const handleShuffle = useCallback(() => {
    setCurrentSet(getRandomSet(chosenCategories[currentStep]));
    setSelectedThumb(-1);
  }, [chosenCategories, currentStep]);

  const handleChoose = useCallback(() => {
    if (selectedThumb < 0) return;
    const newSelection: Selection = {
      category: chosenCategories[currentStep],
      image: currentSet[selectedThumb],
    };
    const nextSelections = [...selections, newSelection];
    setSelections(nextSelections);
    if (currentStep + 1 < chosenCategories.length) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      setCurrentSet(getRandomSet(chosenCategories[nextStep]));
      setSelectedThumb(-1);
    } else {
      setPhase('checkout');
    }
  }, [selectedThumb, chosenCategories, currentStep, currentSet, selections]);

  const handleMint = useCallback(() => setPhase('post-mint'), []);

  const progressDots = useMemo(() => {
    const dots: ('done' | 'active' | '')[] = [];
    for (let i = 0; i < tier.picks; i++) {
      dots.push(i < selections.length ? 'done' : i === selections.length ? 'active' : '');
    }
    return dots;
  }, [tier.picks, selections.length]);

  const renderProgressBar = () => (
    <div className="progress">
      {progressDots.map((cls, i) => (
        <span key={i} style={{ display: 'contents' }}>
          {i > 0 && <div className="progress-line" />}
          <div className={`progress-dot${cls ? ' ' + cls : ''}`} />
        </span>
      ))}
    </div>
  );

  const renderHeader = (withSub = false) => (
    <div className="itin-header">
      <p className="tag" style={{ marginBottom: 16 }}>
        Plan Your Itinerary
      </p>
      <h1>{tier.name}</h1>
      {withSub && <p className="sub">{tier.sub}</p>}
    </div>
  );

  return (
    <>
      {/* CONSENT */}
      {phase === 'consent' && (
        <>
          {renderHeader()}
          <div className="consent">
            <p className="passage">{tier.consentText}</p>
            <p className="passage">
              Upon Arrival, you will be asked to place your devices in a wooden box bearing your
              name. The box will be sealed. You will feel a small grief. Then a large relief. This
              is The Surrender. It is the first gift we give you.
            </p>
            <div className="consent-check">
              <input
                type="checkbox"
                id="consent-cb"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
              />
              <label htmlFor="consent-cb">
                I understand that my devices will be stored upon Arrival
              </label>
            </div>
            <button
              className="proceed-btn"
              disabled={!consentChecked}
              onClick={handleConsentProceed}
            >
              Continue
            </button>
          </div>
        </>
      )}

      {/* CATEGORY SELECT (only for tier 1) */}
      {phase === 'category-select' && (
        <>
          {renderHeader(true)}
          {renderProgressBar()}
          <div className="categories">
            <p>
              Select {tier.picks} {tier.picks === 1 ? 'category' : 'categories'} for your path
            </p>
            <div className="cat-grid">
              {tier.categories.map((cat) => (
                <button
                  key={cat}
                  className={`cat-btn${tempSelected.has(cat) ? ' selected' : ''}`}
                  onClick={() => handleCategoryToggle(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button
              className="proceed-btn"
              disabled={tempSelected.size !== tier.picks}
              onClick={handleCategoryProceed}
            >
              Begin
            </button>
          </div>
        </>
      )}

      {/* PICKING */}
      {phase === 'picking' && (
        <>
          {renderHeader()}
          {renderProgressBar()}
          <div className="pick-section">
            <p className="current-cat">{chosenCategories[currentStep]}</p>
            <p className="step-label">Choose your image</p>
            <div className="thumb-grid">
              {currentSet.map((img, i) => (
                <div
                  key={`${img}-${i}`}
                  className={`thumb${selectedThumb === i ? ' selected' : ''}`}
                  style={{ backgroundImage: `url('${assetPath('/images/' + img)}')` }}
                  onClick={() => handleThumbClick(i)}
                >
                  <span className="thumb-label">{i + 1}</span>
                </div>
              ))}
            </div>
            <div className="pick-actions">
              <button className="shuffle-btn" onClick={handleShuffle}>
                Shuffle
              </button>
              <button className="choose-btn" disabled={selectedThumb < 0} onClick={handleChoose}>
                Choose
              </button>
            </div>
          </div>
        </>
      )}

      {/* CHECKOUT */}
      {phase === 'checkout' && (
        <div className="checkout">
          <p className="tag" style={{ marginBottom: 16 }}>
            Your Itinerary
          </p>
          <h2>{tier.name}</h2>
          <p className="checkout-sub">
            {selections.length} {selections.length === 1 ? 'image' : 'images'} selected
          </p>
          <div
            className={`checkout-grid ${selections.length <= 1 ? 'cols-1' : selections.length <= 3 ? 'cols-3' : 'cols-5'}`}
          >
            {selections.map((s, i) => (
              <div key={i} className="checkout-item">
                <div
                  className="img"
                  style={{ backgroundImage: `url('${assetPath('/images/' + s.image)}')` }}
                />
                <p className="label">{s.category}</p>
              </div>
            ))}
          </div>
          <div className="checkout-divider" />
          <p className="checkout-total">{selections.length} × 0.03 ETH</p>
          <p className="checkout-price">{(selections.length * 0.03).toFixed(2)} ETH</p>
          <button className="mint-btn" onClick={handleMint}>
            Mint This Itinerary
          </button>
        </div>
      )}

      {/* POST-MINT */}
      {phase === 'post-mint' && (
        <div className="post-mint">
          <p className="tag" style={{ marginBottom: 24 }}>
            Confirmation
          </p>
          <h2>Welcome to The Clearing.</h2>
          <p className="welcome">Your box is ready. Your name is already on it.</p>
          <p className="identity">You are now a Wanderer.</p>
        </div>
      )}

      {/* LIGHTBOX */}
      {lightboxImg && (
        <div className="lightbox" style={{ display: 'flex' }}>
          <div className="lightbox-backdrop" onClick={() => setLightboxImg(null)} />
          <button className="lb-close-btn" onClick={() => setLightboxImg(null)}>
            &times;
          </button>
          <div className="lb-content">
            <div
              className="lb-image"
              style={{ backgroundImage: `url('${assetPath('/images/' + lightboxImg)}')` }}
            />
          </div>
        </div>
      )}
    </>
  );
}

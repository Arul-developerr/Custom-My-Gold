import { LoadingImage } from '../components/loading/LoadingImage';
import { useMotionNavigate } from "../hooks/useMotionNavigate";
import { useCallback, useRef, useState } from "react";

import { ArrowRight } from "lucide-react";
import { Logo } from "../components/ui/Logo";
import { useApp } from "../context/AppContext";
import "./Onboarding.css";

const SLIDES = [
  {
    image: "/onboarding-gold-bars.jpg",
    title: "Invest in a\nBrighter Tomorrow",
    description: "Start your gold journey with trust and transparency.",
  },
  {
    image: "/onboarding-shield.jpg",
    title: "Safe & Secure",
    description:
      "Your investments are protected with industry best security standards.",
  },
  {
    image: "/onboarding-seedling.jpg",
    title: "Grow Your Wealth",
    description: "Build a secure future with the timeless value of gold.",
  },
];

export function Onboarding() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "backward" | "initial">("initial");
  const navigate = useMotionNavigate();
  const { completeOnboarding } = useApp();

  // Touch / swipe state
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const slide = SLIDES[index];
  const isLast = index === SLIDES.length - 1;

  const goTo = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= SLIDES.length) return;
      setDirection(nextIndex > index ? "forward" : "backward");
      setIndex(nextIndex);
    },
    [index],
  );

  function handleNext() {
    if (isLast) {
      completeOnboarding();
      navigate("/welcome");
    } else {
      goTo(index + 1);
    }
  }

  function handleSkip() {
    completeOnboarding();
    navigate("/welcome");
  }

  // Swipe handlers
  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.targetTouches[0].clientX;
  }

  function onTouchMove(e: React.TouchEvent) {
    touchEndX.current = e.targetTouches[0].clientX;
  }

  function onTouchEnd() {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50;
    if (diff > threshold && index < SLIDES.length - 1) {
      goTo(index + 1);
    } else if (diff < -threshold && index > 0) {
      goTo(index - 1);
    }
  }

  // Render title with line breaks
  const titleLines = slide.title.split("\n");

  return (
    <div className="onboarding-shell">
      {/* Header — small logo */}
      <div className="onboarding-header">
        <Logo size="sm" />
      </div>

      {/* Slides area with swipe support */}
      <div
        className="onboarding-slides-area"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="onboarding-slide-wrapper"
          key={index}
          data-direction={direction}
        >
          {/* Circular illustration */}
          <div className="onboarding-illustration-circle">
            <LoadingImage
              src={slide.image}
              alt={slide.title.replace("\n", " ")}
              draggable={false}
            />
          </div>

          {/* Title */}
          <h1 className="onboarding-title">
            {titleLines.map((line, i) => (
              <span key={i}>
                {line}
                {i < titleLines.length - 1 && <br />}
              </span>
            ))}
          </h1>

          {/* Description */}
          <p className="onboarding-description">{slide.description}</p>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="onboarding-controls">
        {/* Dot indicators */}
        <div className="onboarding-dots">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`onboarding-dot ${i === index ? "active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Next / Get Started button */}
        <button
          className="onboarding-next-btn"
          onClick={handleNext}
          id="onboarding-next-button"
        >
          {isLast ? "Get Started" : "Next"}
          {!isLast && <ArrowRight size={18} />}
        </button>

        {/* Skip link (hidden on last slide) */}
        {!isLast && (
          <button
            className="onboarding-skip"
            onClick={handleSkip}
            id="onboarding-skip-button"
          >
            Skip
          </button>
        )}
      </div>
    </div>
  );
}

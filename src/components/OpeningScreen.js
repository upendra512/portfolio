export default function OpeningScreen({ onStart, isExiting, onExitComplete }) {
  return (
    <section
      className={`opening-screen ${isExiting ? "opening-screen--exiting" : ""}`}
      aria-label="Portfolio introduction"
      onAnimationEnd={(e) => isExiting && e.animationName === "opening-screen-exit" && onExitComplete()}
      data-testid="opening-screen"
    >
      <button
        type="button"
        className="opening-screen__button"
        onClick={onStart}
        data-testid="start-journey-button"
      >
        Start Journey
      </button>
    </section>
  );
}

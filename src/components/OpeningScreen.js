export default function OpeningScreen({ onStart, isExiting, onExitComplete }) {
  return (
    <section
      className={`opening-screen ${isExiting ? "opening-screen--exiting" : ""}`}
      aria-label="Portfolio introduction"
      onAnimationEnd={isExiting ? onExitComplete : undefined}
    >
      <button
        type="button"
        className="opening-screen__button"
        onClick={onStart}
      >
        Start Journey
      </button>
    </section>
  );
}

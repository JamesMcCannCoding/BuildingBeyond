"use client";

import styles from "./footer.module.css";

export default function BackToTopButton() {
  const handleBackToTop = () => {
    const html = document.documentElement;

    // Temporarily disable smooth scrolling
    const previousScrollBehavior = html.style.scrollBehavior;

    html.style.scrollBehavior = "auto";

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });

    // Restore previous scroll behaviour
    requestAnimationFrame(() => {
      html.style.scrollBehavior = previousScrollBehavior;
    });
  };

  return (
    <button
      type="button"
      onClick={handleBackToTop}
      className={styles.backToTopButton}
      aria-label="Back to top"
    >
      Back to Top
    </button>
  );
}
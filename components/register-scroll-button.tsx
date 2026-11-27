"use client";

import styles from "@/app/learn-more/learn-more.module.css";

export default function RegisterScrollButton() {
  const scrollToRegister = () => {
    const target = document.getElementById("register-form");

    if (!target) return;

    const navHeight =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--nav-height"
        )
      ) || 0;

        const targetY =
        target.getBoundingClientRect().top +
        window.scrollY -
        navHeight;

    const startY = window.scrollY;
    const distance = targetY - startY;

    // Increase this number to make the scroll slower
    const duration = 1400;

    let startTime: number | null = null;

    const easeInOutCubic = (t: number) =>
      t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animateScroll = (currentTime: number) => {
      if (startTime === null) {
        startTime = currentTime;
      }

      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easedProgress = easeInOutCubic(progress);

      window.scrollTo({
        top: startY + distance * easedProgress,
        behavior: "auto",
      });

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll);
  };

  return (
    <button
      type="button"
      onClick={scrollToRegister}
      className={styles.registerScrollButton}
      aria-label="Scroll to registration form"
    >
      <img
        src="/Register_Button.webp"
        alt="Register Today"
        className={styles.registerScrollButtonImage}
      />
    </button>
  );
}
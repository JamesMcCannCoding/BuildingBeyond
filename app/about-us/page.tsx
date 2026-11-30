import type { Metadata } from "next";
import RevealOnScroll from "@/components/reveal-on-scroll";
import styles from "./about-us.module.css";

export const metadata: Metadata = {
  title: "About Building Beyond 2032",
  description:
    "Learn about Building Beyond 2032, a union-led initiative focused on creating long-term construction jobs, apprenticeships, training pathways, and opportunities for Queensland workers beyond the 2032 Games.",
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "About Building Beyond 2032",
    description:
      "Building Beyond 2032 is focused on building a lasting construction workforce legacy for Queensland workers, families, and communities.",
    url: "https://www.buildingbeyond2032.com.au/about-us",
    siteName: "Building Beyond 2032",
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Building Beyond 2032",
    description:
      "Learn about Building Beyond 2032 and its focus on construction jobs, apprenticeships, safety, fairness, and long-term opportunities for Queensland workers.",
  },
};

export default function AboutUsPage() {
  return (
    <>
      <h1 className={styles.visuallyHidden}>
        About Building Beyond 2032
      </h1>

      {/* =====================================================
          SECTION 1

          Desktop:
          Static CSS background + animated overlay

          Mobile:
          Single flattened mobile image
          ===================================================== */}
      <section
        className={`${styles.aboutSection} ${styles.aboutSectionOne}`}
      >
        {/* Desktop overlay */}
        <div className={styles.aboutOverlayContent}>
          <RevealOnScroll
            className={styles.aboutReveal}
            visibleClassName={styles.aboutRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_AboutUs_Section1_Text.webp"
              alt="About Building Beyond 2032"
              className={styles.aboutOverlayImage}
            />
          </RevealOnScroll>
        </div>

        {/* Mobile flattened image */}
        <RevealOnScroll
          className={styles.aboutMobileReveal}
          visibleClassName={styles.aboutMobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Mobile_AboutUs_Section1.webp"
            alt="About Building Beyond 2032"
            className={styles.aboutMobileImage}
          />
        </RevealOnScroll>
      </section>

      {/* =====================================================
          SECTION 2

          Desktop:
          Static CSS background + animated overlay

          Mobile:
          Single flattened mobile image
          ===================================================== */}
      <section
        className={`${styles.aboutSection} ${styles.aboutSectionTwo}`}
      >
        {/* Desktop overlay */}
        <div className={styles.aboutOverlayContent}>
          <RevealOnScroll
            className={styles.aboutReveal}
            visibleClassName={styles.aboutRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_AboutUs_Section2_Text.webp"
              alt="Building a lasting workforce legacy for Queensland"
              className={styles.aboutOverlayImage}
            />
          </RevealOnScroll>
        </div>

        {/* Mobile flattened image */}
        <RevealOnScroll
          className={styles.aboutMobileReveal}
          visibleClassName={styles.aboutMobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Mobile_AboutUs_Section2.webp"
            alt="Building a lasting workforce legacy for Queensland"
            className={styles.aboutMobileImage}
          />
        </RevealOnScroll>
      </section>

      {/* =====================================================
          BANNER
          Between Section 2 + Section 3
          ===================================================== */}
      <section className={styles.aboutBanner}>
        <div className={styles.aboutBannerContent}>
          <RevealOnScroll
            className={styles.aboutBannerReveal}
            visibleClassName={styles.aboutBannerRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_Concept_S1.5_Overlay.webp"
              alt="Building Beyond 2032"
              className={styles.aboutBannerImage}
            />
          </RevealOnScroll>
        </div>
      </section>

      {/* =====================================================
          SECTION 3

          Desktop:
          Static CSS background + animated overlay

          Mobile:
          Single flattened mobile image
          ===================================================== */}
      <section
        className={`${styles.aboutSection} ${styles.aboutSectionThree}`}
      >
        {/* Desktop overlay */}
        <div className={styles.aboutOverlayContent}>
          <RevealOnScroll
            className={styles.aboutReveal}
            visibleClassName={styles.aboutRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_AboutUs_Section3_Text.webp"
              alt="Building Beyond 2032 opportunities for Queensland workers"
              className={styles.aboutOverlayImage}
            />
          </RevealOnScroll>
        </div>

        {/* Mobile flattened image */}
        <RevealOnScroll
          className={styles.aboutMobileReveal}
          visibleClassName={styles.aboutMobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Mobile_AboutUs_Section3.webp"
            alt="Building Beyond 2032 opportunities for Queensland workers"
            className={styles.aboutMobileImage}
          />
        </RevealOnScroll>
      </section>
    </>
  );
}
import type { Metadata } from "next";
import RevealOnScroll from "@/components/reveal-on-scroll";
import styles from "./concept.module.css";

export const metadata: Metadata = {
  title: "The Building Beyond 2032 Concept",
  description:
    "Learn about the Building Beyond 2032 concept to train local, hire local, and build Queensland's construction workforce for the 2032 Games and beyond.",
  alternates: {
    canonical: "/concept",
  },
  openGraph: {
    title: "The Building Beyond 2032 Concept",
    description:
      "Building Beyond 2032 is focused on helping Queensland train local, hire local, and build a skilled construction workforce for the 2032 Games and future infrastructure needs.",
    url: "https://www.buildingbeyond2032.com.au/concept",
    siteName: "Building Beyond 2032",
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Building Beyond 2032 Concept",
    description:
      "Learn how Building Beyond 2032 aims to create construction jobs, apprenticeships, pathways, and a lasting workforce legacy for Queensland.",
  },
};

export default function ConceptPage() {
  return (
    <>
      {/* =====================================================
          SECTION 1
          Desktop: static background + animated overlay
          Mobile: animated flattened mobile image
          ===================================================== */}
      <section className={styles.conceptSectionOne}>
        <div className={styles.conceptSectionOneContent}>
          <RevealOnScroll
            className={styles.desktopReveal}
            visibleClassName={styles.desktopRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_Concept_S1_Overlay.webp"
              alt="Building Beyond 2032 concept"
              className={styles.conceptSectionOneTextImage}
            />
          </RevealOnScroll>
        </div>

        <RevealOnScroll
          className={styles.mobileReveal}
          visibleClassName={styles.mobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Mobile_Concept_S1.webp"
            alt="Building Beyond 2032 concept"
            className={styles.conceptSectionOneMobileImage}
          />
        </RevealOnScroll>
      </section>

      {/* =====================================================
          SECTION 1.5
          Static green background + animated overlay
          ===================================================== */}
      <section className={styles.conceptSectionOneFive}>
        <div className={styles.conceptSectionOneFiveContent}>
          <RevealOnScroll
            className={styles.desktopReveal}
            visibleClassName={styles.desktopRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_Concept_S1.5_Overlay.webp"
              alt="Building Beyond 2032"
              className={styles.conceptSectionOneFiveTextImage}
            />
          </RevealOnScroll>
        </div>

        <RevealOnScroll
          className={styles.mobileReveal}
          visibleClassName={styles.mobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Web_Concept_S1.5_Overlay.webp"
            alt="Building Beyond 2032"
            className={styles.conceptSectionOneFiveMobileImage}
          />
        </RevealOnScroll>
      </section>

      {/* =====================================================
          SECTION 2
          Desktop: static background + animated overlay
          Mobile: animated flattened mobile image
          ===================================================== */}
      <section className={styles.conceptSectionTwo}>
        <div className={styles.conceptSectionTwoContent}>
          <RevealOnScroll
            className={styles.desktopReveal}
            visibleClassName={styles.desktopRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_Concept_S2_Overlay.webp"
              alt="Building Beyond 2032"
              className={styles.conceptSectionTwoTextImage}
            />
          </RevealOnScroll>
        </div>

        <RevealOnScroll
          className={styles.mobileReveal}
          visibleClassName={styles.mobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Mobile_Concept_S2.webp"
            alt="Building Beyond 2032"
            className={styles.conceptSectionTwoMobileImage}
          />
        </RevealOnScroll>
      </section>

      {/* =====================================================
          SECTION 2.5
          Static green background + animated overlay
          ===================================================== */}
      <section className={styles.conceptSectionTwoFive}>
        <div className={styles.conceptSectionTwoFiveContent}>
          <RevealOnScroll
            className={styles.desktopReveal}
            visibleClassName={styles.desktopRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_Contact_Banner_Overlay.webp"
              alt="Building Beyond 2032"
              className={styles.conceptSectionTwoFiveTextImage}
            />
          </RevealOnScroll>
        </div>

        <RevealOnScroll
          className={styles.mobileReveal}
          visibleClassName={styles.mobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Web_Contact_Banner_Overlay.webp"
            alt="Building Beyond 2032"
            className={styles.conceptSectionTwoFiveMobileImage}
          />
        </RevealOnScroll>
      </section>

      {/* =====================================================
          SECTION 3
          Desktop: static background + animated overlay
          Mobile: animated flattened mobile image
          ===================================================== */}
      <section className={styles.conceptSectionThree}>
        <div className={styles.conceptSectionThreeContent}>
          <RevealOnScroll
            className={styles.desktopReveal}
            visibleClassName={styles.desktopRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_Concept_S3_Overlay.webp"
              alt="Building Beyond 2032"
              className={styles.conceptSectionThreeOverlayImage}
            />
          </RevealOnScroll>
        </div>

        <RevealOnScroll
          className={styles.mobileReveal}
          visibleClassName={styles.mobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Mobile_Concept_S3.webp"
            alt="Building Beyond 2032"
            className={styles.conceptSectionThreeMobileImage}
          />
        </RevealOnScroll>
      </section>

      {/* =====================================================
          SECTION 4
          Desktop: static background + animated overlay
          Mobile: animated flattened mobile image
          ===================================================== */}
      <section className={styles.conceptSectionFour}>
        <div className={styles.conceptSectionFourContent}>
          <RevealOnScroll
            className={styles.desktopReveal}
            visibleClassName={styles.desktopRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_Concept_S4_Overlay.webp"
              alt="Building Beyond 2032 circular flow chart"
              className={styles.conceptSectionFourOverlayImage}
            />
          </RevealOnScroll>
        </div>

        <RevealOnScroll
          className={styles.mobileReveal}
          visibleClassName={styles.mobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Mobile_Concept_S4.webp"
            alt="Building Beyond 2032 circular flow chart"
            className={styles.conceptSectionFourMobileImage}
          />
        </RevealOnScroll>
      </section>

      {/* =====================================================
          SECTION 5
          Desktop + mobile images both animate
          ===================================================== */}
      <section className={styles.conceptSectionFive}>
        <RevealOnScroll
          className={`${styles.desktopReveal} ${styles.sectionFiveDesktopReveal}`}
          visibleClassName={styles.desktopRevealVisible}
          threshold={0.15}
        >
          <img
            src="/BB_Web_Concept_S5_Overlay.webp"
            alt="Building Beyond 2032"
            className={styles.conceptSectionFiveDesktopImage}
          />
        </RevealOnScroll>

        <RevealOnScroll
          className={`${styles.mobileReveal} ${styles.sectionFiveMobileReveal}`}
          visibleClassName={styles.mobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Mobile_Concept_S5.webp"
            alt="Building Beyond 2032"
            className={styles.conceptSectionFiveMobileImage}
          />
        </RevealOnScroll>
      </section>
    </>
  );
}
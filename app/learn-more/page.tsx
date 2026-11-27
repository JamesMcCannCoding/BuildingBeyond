import type { Metadata } from "next";
import RegisterModal from "@/components/register-modal";
import RevealOnScroll from "@/components/reveal-on-scroll";
import RegisterScrollButton from "@/components/register-scroll-button";
import styles from "./learn-more.module.css";

export const metadata: Metadata = {
  title: "Learn More About Construction Careers",
  description:
    "Learn about pathways into construction, apprenticeships, training opportunities, and long-term careers in Queensland through Building Beyond 2032.",
  alternates: {
    canonical: "/learn-more",
  },
  openGraph: {
    title: "Learn More About Construction Careers",
    description:
      "Explore construction career pathways, apprenticeships, training opportunities, and future jobs connected to Building Beyond 2032.",
    url: "https://www.buildingbeyond2032.com.au/learn-more",
    siteName: "Building Beyond 2032",
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn More About Construction Careers",
    description:
      "Learn about construction apprenticeships, career pathways, training opportunities, and long-term jobs in Queensland.",
  },
};

export default function LearnMorePage() {
  return (
    <>
      {/* =====================================================
          SECTION 1

          Mobile waterfall stage 1
          ===================================================== */}
      <section
        className={`${styles.overlaySection} ${styles.learnMoreSectionOne}`}
      >
        {/* Desktop overlay */}
        <div className={styles.overlayContent}>
          <RevealOnScroll
            className={styles.overlayReveal}
            visibleClassName={styles.overlayRevealVisible}
            threshold={0.2}
          >
            <img
              src="/BB_Web_LearnMore_S1_Overlay.webp"
              alt="Learn more about Building Beyond 2032"
              className={styles.overlayImage}
            />
          </RevealOnScroll>
        </div>

        {/* Mobile Register Below button - waterfall stage 2 */}
        <RevealOnScroll
          className={styles.registerButtonReveal}
          visibleClassName={styles.registerButtonRevealVisible}
          threshold={0.05}
        >
          <RegisterScrollButton />
        </RevealOnScroll>

        {/* Mobile artwork - waterfall stage 1 */}
        <RevealOnScroll
          className={`${styles.mobileReveal} ${styles.sectionOneMobileReveal}`}
          visibleClassName={styles.mobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Mobile_LearnMore_S1.webp"
            alt="Learn more about Building Beyond 2032"
            className={styles.mobileSectionImage}
          />
        </RevealOnScroll>
      </section>

      {/* =====================================================
          BANNER 1

          Mobile waterfall stage 3
          ===================================================== */}
      <section
        className={`${styles.bannerOverlaySection} ${styles.bannerOne}`}
      >
        <div className={styles.bannerOverlayContent}>
          <RevealOnScroll
            className={`${styles.bannerReveal} ${styles.bannerOneReveal}`}
            visibleClassName={styles.bannerRevealVisible}
            threshold={0.12}
          >
            <picture>
              <source
                media="(max-width: 640px)"
                srcSet="/BB_Web_Concept_S1.5_Overlay.webp"
              />

              <img
                src="/BB_Web_Concept_S1.5_Overlay.webp"
                alt="Building Beyond 2032"
                className={styles.bannerOverlayImage}
              />
            </picture>
          </RevealOnScroll>
        </div>
      </section>

      {/* =====================================================
          SECTION 3

          Mobile waterfall stage 4
          ===================================================== */}
      <section
        className={`${styles.overlaySection} ${styles.learnMoreSectionThree}`}
      >
        <div className={styles.overlayContent}>
          <RevealOnScroll
            className={styles.overlayReveal}
            visibleClassName={styles.overlayRevealVisible}
            threshold={0.2}
          >
            <img
              src="/BB_Web_LearnMore_S3_Overlay.webp"
              alt="Construction apprenticeships and training opportunities"
              className={styles.overlayImage}
            />
          </RevealOnScroll>
        </div>

        <RevealOnScroll
          className={`${styles.mobileReveal} ${styles.sectionThreeMobileReveal}`}
          visibleClassName={styles.mobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Mobile_LearnMore_S2.webp"
            alt="Construction apprenticeships and training opportunities"
            className={styles.mobileSectionImage}
          />
        </RevealOnScroll>
      </section>

      {/* =====================================================
          REGISTER SECTION
          ===================================================== */}
      <section
        id="register-form"
        className={styles.registerSection}
      >
        <div className={styles.registerSectionContent}>
          <RevealOnScroll
            className={styles.registerReveal}
            visibleClassName={styles.registerRevealVisible}
            threshold={0.18}
          >
            <RegisterModal variant="inline" />
          </RevealOnScroll>
        </div>
      </section>

      {/* =====================================================
          SECTION 4
          Normal reveal timing
          ===================================================== */}
      <section
        className={`${styles.overlaySection} ${styles.learnMoreSectionFour}`}
      >
        <div className={styles.overlayContent}>
          <RevealOnScroll
            className={styles.overlayReveal}
            visibleClassName={styles.overlayRevealVisible}
            threshold={0.2}
          >
            <img
              src="/BB_Web_LearnMore_S4_Overlay.webp"
              alt="Building your future in Queensland construction"
              className={styles.overlayImage}
            />
          </RevealOnScroll>
        </div>

        <RevealOnScroll
          className={styles.mobileReveal}
          visibleClassName={styles.mobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Mobile_LearnMore_S4.webp"
            alt="Building your future in Queensland construction"
            className={styles.mobileSectionImage}
          />
        </RevealOnScroll>
      </section>

      {/* =====================================================
          FINAL SOLID IMAGE
          ===================================================== */}
      <section className={styles.solidImageSection}>
        <RevealOnScroll
          className={styles.solidImageReveal}
          visibleClassName={styles.solidImageRevealVisible}
          threshold={0.15}
        >
          <picture className={styles.solidImagePicture}>
            <source
              media="(max-width: 640px)"
              srcSet="/BB_Mobile_LearnMore_S5.webp"
            />

            <img
              src="/BB_Web_LearnMore_S2.webp"
              alt="Construction career pathways and opportunities"
              className={styles.solidImage}
            />
          </picture>
        </RevealOnScroll>
      </section>

      {/* =====================================================
          BANNER 2
          Normal reveal timing
          ===================================================== */}
      <section
        className={`${styles.bannerOverlaySection} ${styles.bannerTwo}`}
      >
        <div className={styles.bannerOverlayContent}>
          <RevealOnScroll
            className={styles.bannerReveal}
            visibleClassName={styles.bannerRevealVisible}
            threshold={0.2}
          >
            <picture>
              <source
                media="(max-width: 640px)"
                srcSet="/BB_Web_Concept_S1.5_Overlay.webp"
              />

              <img
                src="/BB_Web_Concept_S1.5_Overlay.webp"
                alt="Building Beyond 2032"
                className={styles.bannerOverlayImage}
              />
            </picture>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
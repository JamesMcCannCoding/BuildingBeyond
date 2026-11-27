import type { Metadata } from "next";
import RegisterModal from "@/components/register-modal";
import RevealOnScroll from "@/components/reveal-on-scroll";
import styles from "./find-work.module.css";

export const metadata: Metadata = {
  title: "Find Construction Work in Queensland",
  description:
    "Register your interest in construction job opportunities connected to Building Beyond 2032 and Queensland's growing construction industry.",
};

export default function FindWorkPage() {
  return (
    <>

      {/* =====================================================
          SECTION 1
          Find Work heading + registration form
          ===================================================== */}
      <section className={styles.findWorkSectionOne}>
        <div className={styles.findWorkContent}>
          <h1 className={styles.visuallyHidden}>
            Find Construction Work in Queensland
          </h1>

          <div className={styles.findWorkHero}>
            <RevealOnScroll
              className={styles.headingReveal}
              visibleClassName={styles.headingRevealVisible}
              threshold={0.15}
            >
              <img
                src="/BB_FindWork_Heading.webp"
                alt="Find Work"
                className={styles.findWorkHeadingImage}
              />
            </RevealOnScroll>
          </div>

          <div className={styles.findWorkFormWrap}>
            <RevealOnScroll
              className={styles.formReveal}
              visibleClassName={styles.formRevealVisible}
              threshold={0.08}
            >
              <RegisterModal variant="inline" />
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* =====================================================
          BANNER 1 + SECTION 2
          Combined desktop scroll-snap group
          ===================================================== */}
          <div className={styles.findWorkBannerSectionGroup}>

            {/* BANNER 1 */}
            <section
              className={`${styles.findWorkBanner} ${styles.findWorkBannerOne}`}
            >
              <div className={styles.findWorkBannerContent}>
                <RevealOnScroll
                  className={styles.bannerReveal}
                  visibleClassName={styles.bannerRevealVisible}
                  threshold={0.15}
                >
                  <img
                    src="/BB_Web_Contact_Banner_Overlay.webp"
                    alt="Building Beyond 2032"
                    className={styles.findWorkBannerImage}
                  />
                </RevealOnScroll>
              </div>
            </section>

            {/* SECTION 2 */}
            <section className={styles.findWorkSectionTwo}>
              <div className={styles.findWorkSectionTwoOverlay}>
                <RevealOnScroll
                  className={styles.desktopReveal}
                  visibleClassName={styles.desktopRevealVisible}
                  threshold={0.15}
                >
                  <img
                    src="/BB_FindWork_Section1Text.webp"
                    alt="Ready to get to work?"
                    className={styles.findWorkSectionTwoTextImage}
                  />
                </RevealOnScroll>
              </div>

              <RevealOnScroll
                className={styles.mobileReveal}
                visibleClassName={styles.mobileRevealVisible}
                threshold={0.12}
              >
                <img
                  src="/BB_Mobile_FindWork_S1.webp"
                  alt="Ready to get to work?"
                  className={styles.findWorkSectionTwoMobileImage}
                />
              </RevealOnScroll>
            </section>

          </div>

      {/* =====================================================
          BANNER 2
          ===================================================== */}
      <section
        className={`${styles.findWorkBanner} ${styles.findWorkBannerTwo}`}
      >
        <div className={styles.findWorkBannerContent}>
          <RevealOnScroll
            className={styles.bannerReveal}
            visibleClassName={styles.bannerRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_Concept_S1.5_Overlay.webp"
              alt="Building Beyond 2032"
              className={styles.findWorkBannerImage}
            />
          </RevealOnScroll>
        </div>
      </section>

      {/* =====================================================
          SECTION 3
          Desktop: background + animated overlay
          Mobile: animated flattened image
          ===================================================== */}
      <section className={styles.findWorkSectionThree}>
        <div className={styles.findWorkSectionThreeOverlay}>
          <RevealOnScroll
            className={styles.desktopReveal}
            visibleClassName={styles.desktopRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_FindWork_Overlay1.webp"
              alt="Building Beyond 2032 construction opportunities"
              className={styles.findWorkSectionThreeImage}
            />
          </RevealOnScroll>
        </div>

        <RevealOnScroll
          className={styles.mobileReveal}
          visibleClassName={styles.mobileRevealVisible}
          threshold={0.12}
        >
          <img
            src="/BB_Mobile_FindWork_S2.webp"
            alt="Building Beyond 2032 construction opportunities"
            className={styles.findWorkSectionThreeMobileImage}
          />
        </RevealOnScroll>
      </section>
    </>
  );
}
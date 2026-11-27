import type { Metadata } from "next";
import DisableScrollSnap from "@/components/disable-scroll-snap";
import RevealOnScroll from "@/components/reveal-on-scroll";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Building Beyond 2032",
  description:
    "Contact Building Beyond 2032 to learn more about construction jobs, apprenticeships, industry pathways, partnerships, and opportunities connected to Queensland's construction future.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Building Beyond 2032",
    description:
      "Get in touch with Building Beyond 2032 about construction jobs, apprenticeships, industry pathways, employers, and community partnerships.",
    url: "https://www.buildingbeyond2032.com.au/contact",
    siteName: "Building Beyond 2032",
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Building Beyond 2032",
    description:
      "Contact Building Beyond 2032 about construction opportunities, apprenticeships, pathways, and partnerships in Queensland.",
  },
};

const emailHref = `mailto:qntqueries@cfmeu.org?subject=${encodeURIComponent(
  "Building Beyond 2032 enquiry"
)}&body=${encodeURIComponent(
  "Hi Building Beyond 2032 team,\n\nI would like to make an enquiry about:\n\n"
)}`;

export default function ContactPage() {
  return (
    <>
      <DisableScrollSnap />

      {/* =====================================================
          HERO
          Background remains static.
          Heading overlay animates into view.
          Email button remains interactive.
          ===================================================== */}
      <section className={styles.contactHeroSection}>
        <div className={styles.contactHeroContent}>
          <h1 className={styles.visuallyHidden}>
            Contact Building Beyond 2032
          </h1>

          <RevealOnScroll
            className={styles.contactReveal}
            visibleClassName={styles.contactRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_Contact_Heading_Overlay.webp"
              alt="Contact Us Now"
              className={styles.contactHeadingImage}
            />
          </RevealOnScroll>

          <a
            href={emailHref}
            className={styles.emailButton}
            aria-label="Email Building Beyond 2032"
          >
            <img
              src="/BB_Web_Contact_Email_Button.webp"
              alt="Email Us"
              className={styles.emailButtonImage}
            />
          </a>
        </div>
      </section>

      {/* =====================================================
          SECTION 1
          Background remains static.
          Banner text overlay animates.
          ===================================================== */}
      <section className={styles.contactSectionOne}>
        <div className={styles.contactSectionOneContent}>
          <RevealOnScroll
            className={styles.contactReveal}
            visibleClassName={styles.contactRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_Contact_Banner_Overlay.webp"
              alt="Building Beyond 2032 contact information"
              className={styles.contactSectionOneTextImage}
            />
          </RevealOnScroll>
        </div>
      </section>

      {/* =====================================================
          SECTION 2
          Desktop:
          Static CSS background + animated overlay.

          Mobile:
          Single flattened mobile image remains static.
          ===================================================== */}
      <section className={styles.contactSectionTwo}>
        <div className={styles.contactSectionTwoContent}>
          <RevealOnScroll
            className={styles.contactReveal}
            visibleClassName={styles.contactRevealVisible}
            threshold={0.15}
          >
            <img
              src="/BB_Web_Contact_S2_Overlay.webp"
              alt="Building Beyond 2032 contact information"
              className={styles.contactSectionTwoTextImage}
            />
          </RevealOnScroll>
        </div>

        <img
          src="/BB_Mobile_Contact_S2.webp"
          alt="Building Beyond 2032 contact information"
          className={styles.contactSectionTwoMobileImage}
        />
      </section>
    </>
  );
}
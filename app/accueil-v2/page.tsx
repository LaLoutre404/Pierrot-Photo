import type { Metadata } from "next";
import Link from "next/link";
import { HomeHeroMotion } from "@/components/home-hero-motion";
import { PhotoFrame } from "@/components/photo-frame";
import { categorySlugs } from "@/content/site";
import { getSiteTexts } from "@/lib/get-site-texts";
import { HOME_UNIVERSE_SLOTS } from "@/lib/home-slots";
import { getHomePhotos } from "@/lib/photos";
import styles from "./page.module.css";

// Variantes ciblées de GradientText (React Bits), ProgressiveBlur (Skiper UI)
// et LineHoverLink (Vengeance UI) : voir docs/third-party-ui.md.

export const metadata: Metadata = {
  title: "Accueil v2 — aperçu",
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default async function AccueilV2Page() {
  const [photos, t] = await Promise.all([getHomePhotos(), getSiteTexts()]);

  return (
    <>
      <noscript>
        <style>{`body:has(.home-hero) .wordmark{visibility:visible!important;transform:none!important} .home-hero .home-hero__content{visibility:visible!important;opacity:1!important}`}</style>
      </noscript>

      <section className={`home-hero ${styles.cover}`} aria-labelledby="accueil-v2-title">
        <HomeHeroMotion />
        <PhotoFrame
          photo={photos.hero}
          className={`home-hero__image ${styles.coverImage}`}
          priority
          sizes="(max-width: 700px) 100vw, 65vw"
          label="Photographie principale du portfolio à importer"
        />
        <div className={`home-hero__veil ${styles.veil}`} aria-hidden="true" />

        <div className={`home-hero__content ${styles.content}`}>
          <div className={styles.topline}>
            <p>{t["home.hero.name"]}</p>
            <span>01 / 03</span>
          </div>

          <div className={styles.headline}>
            <p>{t["home.contact.kicker"]}</p>
            <h1 id="accueil-v2-title">{t["home.hero.title"]}</h1>
          </div>

          <div className={styles.bottomline}>
            <span>{t["brand.role"]}</span>
            <Link className={styles.lineHoverLink} href="/contact">{t["home.contact.link"]} <span aria-hidden="true">↗</span></Link>
          </div>
        </div>

        <a className={`home-hero__scroll ${styles.scroll}`} href="#accueil-v2-univers">
          {t["home.hero.scroll"]}
        </a>
        <span className={styles.vertical} aria-hidden="true">{t["brand.name"]}</span>
      </section>

      <section className={styles.index} id="accueil-v2-univers" aria-labelledby="accueil-v2-univers-title">
        <div className={styles.indexIntro}>
          <p>{t["home.univers.eyebrow"]}</p>
          <h2 id="accueil-v2-univers-title"><span className={styles.gradientText}>{t["home.univers.title"]}</span></h2>
        </div>
        <div className={styles.indexGrid}>
          {categorySlugs.map((slug, index) => (
            <Link className={styles.indexCard} href={`/galerie/${slug}`} key={slug}>
              <PhotoFrame
                photo={photos[HOME_UNIVERSE_SLOTS[slug]]}
                className={styles.indexPhoto}
                sizes="(max-width: 700px) 100vw, 33vw"
                label={`Série ${t[`gallery.${slug}.title`]} à importer`}
              />
              <span className={styles.progressiveBlur} aria-hidden="true" />
              <span className={styles.indexNumber}>0{index + 1}</span>
              <div className={styles.indexLabel}>
                <span>{t[`gallery.${slug}.eyebrow`]}</span>
                <h3>{t[`gallery.${slug}.title`]}</h3>
                <span aria-hidden="true">↗</span>
              </div>
            </Link>
          ))}
        </div>
        <p className={styles.designCredit}>Effet de flou inspiré de <a href="https://www.skiper-ui.com/v1/skiper41" target="_blank" rel="noopener noreferrer">Skiper UI</a></p>
      </section>
    </>
  );
}

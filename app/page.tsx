import type { Metadata } from "next";
import Link from "next/link";
import { HomeHeroMotion } from "@/components/home-hero-motion";
import { PhotoFrame } from "@/components/photo-frame";
import { QuoteReveal } from "@/components/quote-reveal";
import { categorySlugs } from "@/content/site";
import { getSiteTexts } from "@/lib/get-site-texts";
import { HOME_UNIVERSE_SLOTS } from "@/lib/home-slots";
import { getHomePhotos } from "@/lib/photos";
import styles from "./page.module.css";

// Variantes ciblées de GradientText (React Bits), ProgressiveBlur (Skiper UI)
// et LineHoverLink (Vengeance UI) : voir docs/third-party-ui.md.

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Découvrez le portfolio photographique de Pierre Bousquet : portraits, spectacle vivant et sport.",
};

export const revalidate = 60;

export default async function HomePage() {
  const [photos, t] = await Promise.all([getHomePhotos(), getSiteTexts()]);

  return (
    <>
      <noscript>
        <style>{`body:has(.home-hero) .wordmark{visibility:visible!important;transform:none!important}.home-hero-stage{height:auto!important}.home-hero{position:relative!important;top:auto!important}.home-hero .home-hero__content{visibility:visible!important;opacity:1!important}.home-hero__scroll,.home-hero .${styles.vertical}{opacity:1!important;pointer-events:auto!important}`}</style>
      </noscript>

      <div className="home-hero-stage">
        <section className={`home-hero ${styles.cover}`} aria-labelledby="portfolio-title">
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
              <h1 id="portfolio-title">{t["home.hero.title"]}</h1>
            </div>

            <div className={styles.bottomline}>
              <span>{t["brand.role"]}</span>
              <Link className={styles.lineHoverLink} href="/contact">{t["home.contact.link"]} <span aria-hidden="true">↗</span></Link>
            </div>
          </div>

          <a className={`home-hero__scroll ${styles.scroll}`} href="#a-propos">
            {t["home.hero.scroll"]}
          </a>
          <span className={styles.vertical} aria-hidden="true">{t["brand.name"]}</span>
        </section>
      </div>

      <section className="about-section" id="a-propos" aria-labelledby="about-title">
        <div className="about-section__image">
          <PhotoFrame
            photo={photos.about}
            label="Portrait de Pierre Bousquet à importer"
            sizes="(max-width: 768px) 100vw, 42vw"
          />
        </div>
        <div className="about-section__copy">
          <p className="eyebrow">{t["home.about.eyebrow"]}</p>
          <h2 id="about-title">{t["home.about.title"]}</h2>
          <p>{t["home.about.paragraph1"]}</p>
          <p>{t["home.about.paragraph2"]}</p>
        </div>
      </section>

      <section className="skills-section" aria-labelledby="skills-title">
        <div className="skills-section__heading">
          <p className="eyebrow">{t["home.skills.eyebrow"]}</p>
          <h2 id="skills-title"><span className={`${styles.gradientText} ${styles.gradientTextLight}`}>{t["home.skills.title"]}</span></h2>
        </div>
        <ol className="editorial-row" aria-label="Compétences photographiques">
          {([1, 2, 3, 4] as const).map((number) => (
            <li className="skill-card" key={number}>
              <PhotoFrame
                photo={photos[`skills-${number}`]}
                label={`Photographie de compétences ${number} à choisir dans l’administration`}
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              <span className="skill-card__title">{t[`home.skills.item${number}`]}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="quote-section">
        <PhotoFrame
          photo={photos.quote}
          className="quote-section__image"
          sizes="100vw"
          label="Photographie du bandeau citation à importer"
        />
        <div className="quote-section__veil" aria-hidden="true" />
        <QuoteReveal text={t["home.quote.text"]} author={t["home.quote.author"]} />
      </section>

      <section className={styles.index} id="univers" aria-labelledby="univers-title">
        <div className={styles.indexIntro}>
          <h2 id="univers-title"><span className={styles.gradientText}>{t["home.univers.title"]}</span></h2>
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
      </section>

      <section className="contact-callout">
        <div className="contact-callout__inner">
          <p>{t["home.contact.kicker"]}</p>
          <div className="contact-callout__content">
            <h2>{t["home.contact.title"]}</h2>
            <Link className="contact-callout__button" href="/contact">
              <span className="contact-callout__button-label">{t["home.contact.link"]}</span>
              <span className="contact-callout__button-arrow" aria-hidden="true">↗</span>
              <span className="contact-callout__corner contact-callout__corner--top-left" aria-hidden="true" />
              <span className="contact-callout__corner contact-callout__corner--top-right" aria-hidden="true" />
              <span className="contact-callout__corner contact-callout__corner--bottom-left" aria-hidden="true" />
              <span className="contact-callout__corner contact-callout__corner--bottom-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

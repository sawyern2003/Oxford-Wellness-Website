import { useRef } from "react";
import { Link } from "wouter";
import { ArrowDown, MoveRight } from "lucide-react";
import { heroImage } from "./heroImage";
import { usePaperStage } from "./usePaperStage";
import "./visit.css";

const art = "/images/visit/";

function WoodstockRoad() {
  return (
    <div className="visit-set visit-street" aria-hidden>
      <img className="visit-spires" src={`${art}oxford.webp`} width="1024" height="576" alt="" />
      <svg className="visit-swifts" viewBox="0 0 170 90" fill="currentColor">
        <defs>
          <path id="swift" d="M0 7Q10 6 15 13Q17 4 31 0Q20 5 17 15L15 16Q9 9 0 7" />
        </defs>
        <use href="#swift" transform="translate(56 20) rotate(-9)" />
        <use href="#swift" transform="translate(88 42) scale(.6) rotate(19)" />
        <use href="#swift" transform="translate(18 64) scale(.46)" />
        <use href="#swift" transform="translate(133 4) scale(.4) rotate(27)" />
      </svg>
      <div className="visit-building">
        <img {...heroImage} fetchPriority="high" />
      </div>
      <img className="visit-tree" src={`${art}chestnut.webp`}
        srcSet={`${art}chestnut-576.webp 576w, ${art}chestnut.webp 1024w`}
        sizes="(max-width: 767px) 66vw, 44vw" width="1024" height="1024" alt="" />
      <img className="visit-verge" src={`${art}garden.webp`} width="720" height="405" alt="" />
      <img className="visit-lamp" src={`${art}lamp.webp`} width="360" height="640" alt="" />
      <div className="visit-bicycle">
        {[1, 2, 3, 4, 5, 6].map(frame => (
          <img key={frame} src={`/cyclist-frame-${frame}-sm.avif`} width="687" height="573"
            fetchPriority="low" decoding="async" alt="" />
        ))}
      </div>
    </div>
  );
}

function Inside() {
  return (
    <div className="visit-set visit-room" aria-hidden>
      <img className="visit-windows" src={`${art}windows.webp`} width="550" height="318" alt="" />
      <img className="visit-lounge" src={`${art}lounge.webp`} width="1024" height="768" alt="" />
      <img className="visit-door" src={`${art}door.webp`} width="820" height="887" alt="" />
    </div>
  );
}

function AtTheDesk() {
  return (
    <div className="visit-set visit-desk" aria-hidden>
      <img className="visit-portrait" src="/images/home/inga-watercolour-760.webp"
        width="760" height="1142" fetchPriority="low" alt="" />
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  usePaperStage(root);

  return (
    <div className="visit" ref={root}>
      <div className="visit-stage">
        <WoodstockRoad />
        <Inside />
        <AtTheDesk />
      </div>
      <section className="visit-page visit-opening" aria-labelledby="hero-heading">
        <div className="visit-verse">
          <h1 id="hero-heading" className="home-display text-balance md:w-[104%]">
            A holistic women’s health clinic <br /><em>in North Oxford</em>
          </h1>
          <p>Private care for women’s health, skin and intimate health with Dr Inga Taganova, GP.</p>
          <Link href="/treatments" className="visit-link">
            Explore treatments <MoveRight strokeWidth={1.2} aria-hidden />
          </Link>
        </div>
        <div className="visit-margin">
          <a className="visit-scroll" href="#inside">
            <ArrowDown size={18} strokeWidth={1.3} aria-hidden /> Scroll to step inside
          </a>
          <Link className="visit-address" href="/contact#parking">Belsyre Court, Woodstock Road</Link>
        </div>
      </section>
      <section id="inside" className="visit-page visit-conversation" aria-labelledby="inside-heading">
        <div className="visit-verse">
          <h2 id="inside-heading" className="home-display">What’s changed<br /><em>for you?</em></h2>
          <p>Perhaps you’re waking in the night, noticing a change in your skin or finding intimacy uncomfortable.</p>
          <p>You can start with what you’ve noticed, even if you don’t know what to call it.</p>
          <Link className="visit-link" href="/conditions">Browse by concern <MoveRight strokeWidth={1.2} aria-hidden /></Link>
        </div>
      </section>
      <section className="visit-page visit-doctor" aria-labelledby="doctor-heading">
        <div className="visit-verse">
          <h2 id="doctor-heading" className="home-display">Dr Inga <em>Taganova</em></h2>
          <p className="visit-registration">GP · MRCGP · GMC 4727817</p>
          <blockquote>“My approach has always been to look beyond individual symptoms and understand how everything fits together.”</blockquote>
          <p>You’ll see Dr Inga at every visit. She has over 30 years of medical experience and training in obstetrics and gynaecology.</p>
          <div className="flex flex-wrap items-center gap-x-7">
            <Link className="visit-link js-book-cta" href="/book">Book with Dr Inga <MoveRight strokeWidth={1.2} aria-hidden /></Link>
            <Link className="visit-link" href="/about">About Dr Inga</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

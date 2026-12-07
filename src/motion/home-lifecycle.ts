import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initHeroEntrance, initHeroPhotoMorph, initAboutReveal } from '@/motion/hero-morph';
import { initManifestoReveal, initSkillsTapePin } from '@/motion/home-scroll';
import { initExperienceAccordion, initServicesTabs } from '@/motion/home-ui';

gsap.registerPlugin(ScrollTrigger);

let homeContext: gsap.Context | null = null;
let lifecycleBound = false;

function unmountHome(): void {
  homeContext?.revert();
  homeContext = null;
  ScrollTrigger.getAll().forEach((st) => st.kill());
}

function mountHome(): void {
  if (!document.getElementById('hero')) return;

  unmountHome();
  initExperienceAccordion();
  initServicesTabs();

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    const manifestoText = document.getElementById('manifesto-text');
    if (manifestoText) manifestoText.style.color = '#121214';
    return;
  }

  homeContext = gsap.context(() => {
    initHeroEntrance();
    initHeroPhotoMorph();
    initAboutReveal();
    initManifestoReveal();
    initSkillsTapePin();
  });
}

export function bindHomeLifecycle(): void {
  if (lifecycleBound) {
    mountHome();
    return;
  }

  lifecycleBound = true;
  document.addEventListener('astro:page-load', mountHome);
  document.addEventListener('astro:before-swap', unmountHome);

  if (document.readyState !== 'loading') {
    mountHome();
  }
}

/**
 * Hero intro styles, rendered with the page itself (not in globals.css) so the
 * opening always matches the page, even when a dev server holds an old
 * stylesheet. Started by the site loader setting <html data-loaded>.
 *
 * Sequence: the loader's stairs lift (right to left) and uncover the hero
 * photo, which settles from a slight zoom; as the stairs clear, the headline
 * lines rise from their masks while the navbar slides down into view; then
 * the buttons and the slide counter.
 */
const CSS = `
@media (prefers-reduced-motion: no-preference) {
  /* No mask: the photo is full size under the stairs. It settles from a
     slight zoom while the columns lift. */
  .hero-media {
    transform: scale(1.06);
  }
  html[data-loaded] .hero-media {
    transform: none;
    transition: transform 1.8s cubic-bezier(0.22, 1, 0.36, 1);
  }
  /* The navbar stays out of view (above the top edge of the screen) during the
     stairs and the rectangle, then slides down with the headline, same timing. */
  .site-header-bar {
    opacity: 0;
    transform: translateY(-110%);
  }
  html[data-loaded] .site-header-bar {
    opacity: 1;
    transform: none;
    transition:
      transform 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.9s,
      opacity 0.6s ease 0.9s;
  }
  .hero-line > span {
    transform: translateY(110%);
  }
  html[data-loaded] .hero-line > span {
    transform: none;
    transition: transform 1.1s cubic-bezier(0.22, 1, 0.36, 1);
    transition-delay: calc(0.9s + var(--i, 0) * 0.14s);
  }
  .hero-rise {
    opacity: 0;
    transform: translateY(18px);
  }
  html[data-loaded] .hero-rise {
    opacity: 1;
    transform: none;
    transition:
      opacity 0.8s ease,
      transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
    transition-delay: calc(1.4s + var(--i, 0) * 0.12s);
  }
}

/* Each headline line is its own mask: clipped only at the bottom (where the
   text rises from), with room kept for descenders and the soft text shadow. */
.hero-line {
  display: block;
  padding-bottom: 0.12em;
  margin-bottom: -0.12em;
  clip-path: inset(-0.6em -0.6em 0 -0.6em);
}
.hero-line > span {
  display: block;
}
`;

export function HeroIntroStyle() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}

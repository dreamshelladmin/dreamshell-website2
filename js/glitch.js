/*
 * Gives every text link the glitch hover effect (see .glitch in styles.css).
 * The effect's two colored layers are pseudo-elements that repeat the link's
 * text, so each link needs its text copied into data-text.
 */
function applyGlitch(root = document) {
  root.querySelectorAll('a').forEach((link) => {
    const text = link.textContent.trim();
    // Buttons have their own hover style; the glitch layers would cover their fill.
    if (!text || link.querySelector('img') || link.classList.contains('button')) return;
    link.classList.add('glitch');
    link.dataset.text = text;
  });
}

applyGlitch();

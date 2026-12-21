import { useEffect, type RefObject } from "react";

/** Keep caret tracking inside the passage. The browser handles page scrolling
 * when the real input receives focus.
 */
export function useTypingViewport(ref: RefObject<HTMLTextAreaElement | HTMLInputElement | null>, enabled = true) {
  useEffect(() => {
    const input = ref.current;
    if (!enabled || !input) return;
    let frame = 0;
    const viewport = window.visualViewport;
    const prompt = input.parentElement?.querySelector<HTMLElement>("[data-typing-prompt]");
    function followCharacter() {
      // Some prompts auto-insert separators. Follow the character the user needs to type.
      const current = prompt?.querySelector<HTMLElement>("[data-typing-follow]") ??
        prompt?.querySelector<HTMLElement>(".current, [data-typing-current='true']");
      if (!prompt || !current) return;
      const box = prompt.getBoundingClientRect(), caret = current.getBoundingClientRect();
      if (caret.bottom > box.bottom - 12) prompt.scrollTop += caret.bottom - box.bottom + 24;
      else if (caret.top < box.top + 12) prompt.scrollTop -= box.top + 12 - caret.top;
    }
    const observer = new MutationObserver(followCharacter);
    if (prompt && !prompt.classList.contains("typing-viewport")) observer.observe(prompt, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "data-typing-current", "data-typing-follow"] });
    function fit() {
      if (!prompt || document.activeElement !== input ||
        !window.matchMedia("(max-width: 900px), (pointer: coarse)").matches) return;
      const height = viewport?.height ?? window.innerHeight;
      const normalHeight = prompt.classList.contains("typing-viewport") ? 150 : 180;
      // Preserve the idle height unless the visible area is too short.
      const fittedHeight = Math.max(60, height - 130);
      if (fittedHeight < normalHeight) {
        prompt.style.setProperty("--typing-visible-height", `${fittedHeight}px`);
      } else {
        prompt.style.removeProperty("--typing-visible-height");
      }
      if (!prompt.hasAttribute("data-whole-lines")) followCharacter();
    }
    function schedule() { cancelAnimationFrame(frame); frame = requestAnimationFrame(fit); }
    function blur() {
      cancelAnimationFrame(frame);
      prompt?.style.removeProperty("--typing-visible-height");
    }
    input.addEventListener("focus", schedule);
    input.addEventListener("blur", blur);
    viewport?.addEventListener("resize", schedule);
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      input.removeEventListener("focus", schedule); input.removeEventListener("blur", blur);
      viewport?.removeEventListener("resize", schedule); window.removeEventListener("resize", schedule);
      prompt?.style.removeProperty("--typing-visible-height");
    };
  }, [enabled, ref]);
}

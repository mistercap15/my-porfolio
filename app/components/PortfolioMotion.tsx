"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import "./portfolioMotion.css";

function installPointer() {
  const tag = document.createElement("span");
  tag.className = "actionHint";
  tag.ariaHidden = "true";
  document.body.append(tag);
  let magnet: HTMLElement | null = null;
  function reset() {
    tag.hidden = true;
    if (magnet) magnet.style.removeProperty("translate");
    magnet = null;
  }
  function move(e: PointerEvent) {
    const t = e.target;
    if (
      !(t instanceof Element) ||
      e.pointerType !== "mouse" ||
      !t.closest(".portfolio") ||
      t.closest("#home")
    )
      return reset();
    const label = t.closest(".readingGrid a,.readerNext")
      ? "Read ↗"
      : t.closest(".address button")
        ? "Copy"
        : t.closest('a[href^="/work/"]')
          ? "View project ↗"
          : "";
    tag.hidden = !label;
    if (label) {
      if (tag.textContent !== label) tag.textContent = label;
      tag.style.transform =
        "translate3d(" +
        Math.min(innerWidth - 142, e.clientX + 17) +
        "px," +
        Math.min(innerHeight - 45, e.clientY + 18) +
        "px,0)";
    }
    const next = t.closest<HTMLElement>(
      ".caseLink,.tradeLinks a,#contact .introFoot a,.address button,.openPreview",
    );
    if (next !== magnet) {
      if (magnet) magnet.style.removeProperty("translate");
      magnet = next;
    }
    if (magnet) {
      const r = magnet.getBoundingClientRect();
      magnet.style.translate =
        ((e.clientX - r.left) / r.width - 0.5) * 10 +
        "px " +
        ((e.clientY - r.top) / r.height - 0.5) * 8 +
        "px";
    }
  }
  reset();
  document.addEventListener("pointermove", move);
  document.addEventListener("pointerleave", reset);
  window.addEventListener("scroll", reset);
  window.addEventListener("blur", reset);
  document.addEventListener("click", reset, true);
  return () => {
    reset();
    tag.remove();
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerleave", reset);
    window.removeEventListener("scroll", reset);
    window.removeEventListener("blur", reset);
    document.removeEventListener("click", reset, true);
  };
}

function mark(scope: Element) {
  scope.querySelector(".showcase")?.setAttribute("data-shared", "art");
  scope.querySelector("h1,h2,h3")?.setAttribute("data-shared", "title");
}
function clear() {
  document
    .querySelectorAll("[data-shared]")
    .forEach((el) => el.removeAttribute("data-shared"));
  delete document.documentElement.dataset.journey;
}
export default function PortfolioMotion() {
  const router = useRouter();
  useEffect(() => {
    const media = matchMedia(
      "(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)",
    );
    let dispose: (() => void) | undefined;
    function update() {
      dispose?.();
      dispose = media.matches ? installPointer() : undefined;
    }
    update();
    media.addEventListener("change", update);
    function navigate(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        !document.startViewTransition ||
        matchMedia("(prefers-reduced-motion:reduce)").matches
      )
        return;
      const link =
        e.target instanceof Element
          ? e.target.closest<HTMLAnchorElement>(
              '.portfolio a[href^="/work/"],.projectPage nav a[href^="/#work-"]',
            )
          : null;
      if (
        !link ||
        link.target ||
        (link.hash && !link.hash.startsWith("#work-"))
      )
        return;
      const back = !!link.hash;
      const source =
        link.closest(".project,.nextCase,.caseIntro") ||
        (back ? document.querySelector(".caseIntro") : link);
      if (!source || document.documentElement.dataset.journey) return;
      e.preventDefault();
      document.documentElement.dataset.journey = back ? "back" : "in";
      mark(source);
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            const observer = new MutationObserver(() => {
              const destination = back
                ? document.getElementById(link.hash.slice(1))
                : Array.from(
                    document.querySelectorAll<HTMLElement>(".projectPage"),
                  ).find(
                    (el) => el.dataset.slug === link.pathname.split("/").pop(),
                  );
              if (!destination) return;
              observer.disconnect();
              clearTimeout(timeout);
              let top = 0;
              if (back) {
                const deck = destination.closest(".workDeck");
                if (deck?.getAttribute("data-stacked") === "true") {
                  const slots = Array.from(deck.querySelectorAll(".workSlot"));
                  const box = deck.getBoundingClientRect();
                  top =
                    scrollY +
                    box.top +
                    (box.height * slots.indexOf(destination)) / slots.length -
                    innerHeight * 0.12;
                } else
                  top =
                    scrollY +
                    destination.getBoundingClientRect().top -
                    innerHeight * 0.1;
              }
              window.scrollTo({ top, behavior: "instant" });
              mark(destination);
              resolve();
            });
            const timeout = setTimeout(() => {
              observer.disconnect();
              resolve();
            }, 3000);
            observer.observe(document.body, {
              childList: true,
              subtree: true,
              attributes: true,
              attributeFilter: ["data-slug"],
            });
            router.push(link.pathname + link.hash, { scroll: false });
          }),
      );
      transition.finished.then(clear, clear);
    }
    document.addEventListener("click", navigate, true);
    return () => {
      dispose?.();
      media.removeEventListener("change", update);
      document.removeEventListener("click", navigate, true);
    };
  }, [router]);
  return null;
}

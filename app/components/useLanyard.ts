import { useEffect, useRef } from "react";

// A fixed-step chain with a heavier rigid link from the clip to the card's center.
const links = 8;
const dt = 1 / 120;
const clamp = (n: number, limit: number) =>
  Math.min(limit, Math.max(-limit, n));
type Point = { x: number; y: number; px: number; py: number; weight: number };

export function useLanyard(onFlip: () => void) {
  const area = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = area.current!;
    const home = host.closest("#home")!;
    const card = host.querySelector<HTMLElement>(".pass")!;
    const path = host.querySelector<SVGPathElement>("path[data-strap]")!;
    const ribbon = host.querySelector<SVGSVGElement>(".lanyard")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let points: Point[] = [],
      width = 0,
      length = 0,
      radius = 0,
      frame = 0,
      previous = 0,
      accumulator = 0,
      elapsed = 0,
      stretch = 0,
      stretchVelocity = 0;
    let dragged = false;
    let held: {
      id: number;
      startX: number;
      startY: number;
      jointX: number;
      jointY: number;
      gripX: number;
      gripY: number;
      angle: number;
      time: number;
    } | null = null;
    const clip = () => points[links],
      center = () => points[links + 1];
    function render() {
      const joint = clip(),
        body = center();
      const angle = Math.atan2(joint.x - body.x, body.y - joint.y);
      const bias = reduced.matches ? 0 : 0.085;
      card.style.transform = `translate3d(${joint.x}px,${joint.y}px,0) rotate(${angle + bias}rad)`;
      let d = `M0 ${-length}`;
      for (let i = 1; i < links; i++) {
        const a = points[i],
          b = points[i + 1];
        d += ` Q${a.x} ${a.y} ${(a.x + b.x) / 2} ${(a.y + b.y) / 2}`;
      }
      path.setAttribute("d", d + ` L${joint.x} ${joint.y}`);
    }
    function reset() {
      if (!host.isConnected) return;
      stretch = stretchVelocity = 0;
      cancelAnimationFrame(frame);
      frame = 0;
      held = null;
      delete host.dataset.active;
      width = host.clientWidth;
      const jointOffset = width * 0.12;
      radius = card.offsetHeight / 2 + jointOffset;
      const mount = parseFloat(
        getComputedStyle(host).getPropertyValue("--strap-drop"),
      );
      const drop = Number.isFinite(mount)
        ? mount
        : host.getBoundingClientRect().top - home.getBoundingClientRect().top + 6;
      length = Math.max(40, drop - jointOffset);
      // WebKit can discard a filtered path drawn outside a 1px SVG on rotation.
      // Keep the entire strap inside its viewport with the clip at (0, 0).
      const halfWidth = Math.ceil(width * 1.3);
      const above = Math.ceil(length) + 8;
      const height = above + width;
      ribbon.setAttribute("width", String(halfWidth * 2));
      ribbon.setAttribute("height", String(height));
      ribbon.setAttribute(
        "viewBox",
        `${-halfWidth} ${-above} ${halfWidth * 2} ${height}`,
      );
      // Leave room for the metal buckle on the shorter mounted strap.
      ribbon.querySelector("textPath")?.setAttribute(
        "startOffset",
        Number.isFinite(mount) ? "83%" : "97%",
      );
      ribbon.style.marginLeft = -halfWidth + "px";
      ribbon.style.top = -(above + jointOffset) + "px";
      card.style.transformOrigin = `50% -${jointOffset}px`;
      points = Array.from({ length: links + 2 }, (_, i) => {
        const y = i > links ? radius : (i / links - 1) * length;
        return {
          x: 0,
          y,
          px: 0,
          py: y,
          weight: i === 0 ? 0 : i === links + 1 ? 0.15 : i === links ? 0.4 : 1,
        };
      });
      render();
    }
    function step() {
      stretchVelocity += -stretch * 0.025 - stretchVelocity * 0.15;
      stretch += stretchVelocity;
      for (const p of points.slice(1)) {
        const vx = clamp((p.x - p.px) * 0.989, width * 0.045),
          vy = clamp((p.y - p.py) * 0.989, width * 0.045);
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + width * 13 * dt * dt;
      }
      for (let pass = 0; pass < 18; pass++) {
        for (let i = 1; i < points.length; i++) {
          const a = points[i - 1],
            b = points[i],
            dx = b.x - a.x,
            dy = b.y - a.y;
          const distance = Math.hypot(dx, dy) || 0.001;
          const rest = i > links ? radius : (length + stretch) / links;
          const correction =
            (distance - rest) / distance / (a.weight + b.weight);
          a.x += dx * correction * a.weight;
          a.y += dy * correction * a.weight;
          b.x -= dx * correction * b.weight;
          b.y -= dy * correction * b.weight;
        }
      }
    }
    function tick(now: number) {
      const delta = Math.max(0, Math.min(0.05, (now - previous) / 1000));
      previous = now;
      accumulator += delta;
      elapsed += delta;
      while (accumulator >= dt) {
        step();
        accumulator -= dt;
      }
      render();
      if (
        !held &&
        elapsed > 1 &&
        (elapsed > 8 ||
          points.every(
            (p) => Math.abs(p.x) < 0.5 && Math.abs(p.x - p.px) < 0.02,
          ))
      ) {
        reset();
        return;
      }
      frame = requestAnimationFrame(tick);
    }
    function wake() {
      host.dataset.active = "true";
      elapsed = 0;
      if (frame) return;
      previous = performance.now();
      accumulator = 0;
      frame = requestAnimationFrame(tick);
    }
    function down(e: PointerEvent) {
      if (held || !e.isPrimary || e.button !== 0) return;
      dragged = false;
      card.querySelector("button")!.setPointerCapture(e.pointerId);
      cancelAnimationFrame(frame);
      frame = 0;
      const rect = host.getBoundingClientRect(),
        joint = clip();
      held = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        jointX: joint.x,
        jointY: joint.y,
        gripX: e.clientX - rect.left - width / 2 - joint.x,
        gripY: e.clientY - rect.top + width * 0.12 - joint.y,
        angle: Math.atan2(joint.x - center().x, center().y - joint.y),
        time: e.timeStamp,
      };
    }
    function move(e: PointerEvent) {
      if (!held || held.id !== e.pointerId) return;
      const dx = e.clientX - held.startX,
        dy = e.clientY - held.startY;
      if (!dragged && Math.hypot(dx, dy) < (e.pointerType === "touch" ? 12 : 8))
        return;
      dragged = true;
      host.dataset.active = "true";
      // Rotate around the grabbed point so the badge stays under the finger.
      const change = reduced.matches ? 0 : -clamp(dx / width, 0.95) * 0.22;
      const cos = Math.cos(change),
        sin = Math.sin(change);
      const x = clamp(
        held.jointX + dx + held.gripX * (1 - cos) + held.gripY * sin,
        Math.min(width * 1.1, innerWidth * 0.19),
      );
      const y = Math.max(
        -length * 0.78,
        clamp(
          held.jointY + dy + held.gripY * (1 - cos) - held.gripX * sin,
          width * 0.6,
        ),
      );
      const angle = held.angle + change;
      const span = Math.hypot(x, length + y);
      stretch = Math.max(0, span - length);
      stretchVelocity = 0;
      const slack =
        Math.sqrt(Math.max(0, length * length - span * span)) * 0.36;
      const velocityScale = (dt * 1000) / Math.max(12, e.timeStamp - held.time);
      held.time = e.timeStamp;
      function place(p: Point, nx: number, ny: number) {
        p.px = nx - clamp((nx - p.x) * velocityScale, width * 0.028);
        p.py = ny - clamp((ny - p.y) * velocityScale, width * 0.028);
        p.x = nx;
        p.y = ny;
      }
      for (let i = 1; i <= links; i++) {
        const t = i / links;
        place(
          points[i],
          x * t + slack * Math.sin(Math.PI * t),
          -length + (length + y) * t,
        );
      }
      place(
        center(),
        x - radius * Math.sin(angle),
        y + radius * Math.cos(angle),
      );
      render();
    }
    function release(e: PointerEvent) {
      if (!held || held.id !== e.pointerId) return;
      if (
        e.type === "pointerup" &&
        (e.clientX !== held.startX || e.clientY !== held.startY) &&
        !dragged
      )
        move(e);
      if (e.type === "pointerup" && !dragged) onFlip();
      // A paused grip has no remaining throw velocity.
      if (e.timeStamp - held.time > 65 || e.type === "pointercancel") {
        for (const p of points) {
          p.px = p.x;
          p.py = p.y;
        }
      }
      held = null;
      if (reduced.matches) reset();
      else {
        wake();
        if (!dragged) delete host.dataset.active;
      }
    }
    function kick(e: KeyboardEvent) {
      if (
        !["ArrowLeft", "ArrowRight"].includes(e.key) ||
        held ||
        reduced.matches
      )
        return;
      e.preventDefault();
      center().px =
        center().x + (e.key === "ArrowLeft" ? 1 : -1) * width * 0.034;
      wake();
    }
    let first = true;
    const observer = new ResizeObserver(() => {
      reset();
      if (first && !reduced.matches) {
        center().px += width * 0.012;
        wake();
        delete host.dataset.active;
      }
      first = false;
    });
    observer.observe(host);
    observer.observe(home);
    reset();
    card.addEventListener("pointerdown", down);
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerup", release);
    card.addEventListener("pointercancel", release);
    card.addEventListener("lostpointercapture", release);
    card.addEventListener("keydown", kick);
    reduced.addEventListener("change", reset);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      card.removeEventListener("pointerdown", down);
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerup", release);
      card.removeEventListener("pointercancel", release);
      card.removeEventListener("lostpointercapture", release);
      card.removeEventListener("keydown", kick);
      reduced.removeEventListener("change", reset);
    };
  }, [onFlip]);
  return area;
}

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return undefined;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf;

    const render = () => {
      tx += (x - tx) * 0.18;
      ty += (y - ty) * 0.18;
      cursor.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      raf = requestAnimationFrame(render);
    };

    const move = (event) => {
      x = event.clientX;
      y = event.clientY;
    };

    const setHover = (event) => {
      const interactive = event.target.closest("a, button, input, textarea, [data-cursor]");
      cursor.classList.toggle("is-hover", Boolean(interactive));
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", setHover);
    raf = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", setHover);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor__ring" />
      <span className="custom-cursor__dot" />
      {Array.from({ length: 4 }, (_, index) => (
        <span
          key={index}
          className="custom-cursor__sparkle"
          style={{
            "--angle": `${index * 88 + 22}deg`,
            "--distance": `${18 + index * 4}px`,
          }}
        />
      ))}
    </div>
  );
}

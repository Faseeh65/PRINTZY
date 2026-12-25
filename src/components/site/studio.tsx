import { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { responsiveImageProps } from "@/data/images";

import { industryPhotos, previews } from "@/data/showcase";
import { Reveal } from "./primitives";

const number = (i: number) => String(i + 1).padStart(2, "0");
function Dieline() {
  return (
    <svg aria-hidden viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <path
        pathLength="1"
        d="M50 138h40V84l10-10h58v64l6-31h70l8 31V74h58l10 10v54h40l14 14v96l-14 14h-40v54l-10 10h-58v-64l-8 31h-70l-6-31v64h-58l-10-10v-54H50Z"
      />
      <path
        strokeDasharray="4 4"
        d="M90 138v124m68 0V138m84 0v124m68 0V138M50 138h300M50 262h300"
      />
      <path d="M20 30h20M30 20v20M360 370h20m-10-10v20M20 370h20m-10-10v20M360 30h20m-10-10v20" />
    </svg>
  );
}

export function Directory({
  items,
  industry = false,
}: {
  items: readonly { title: string; text: string; to: string }[];
  industry?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);
  const photos = industry ? industryPhotos : previews;
  return (
    <div className="directory">
      <Reveal className="preview">
        {!industry && <Dieline />}
        <div>
          {[...new Set(photos)].map((src) => (
            <img
              key={src}
              alt=""
              loading="lazy"
              width={800}
              height={800}
              src={src}
              {...responsiveImageProps(src, "40vw")}
              data-active={src === photos[active]}
            />
          ))}
        </div>
      </Reveal>
      <div className="entries">
        {items.map(({ title, text, to }, i) => (
          <div key={title} className="entry">
            <button
              className="entry-photo"
              aria-label={"Preview " + title}
              aria-expanded={expanded === i}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <img
                alt=""
                loading="lazy"
                width={800}
                height={800}
                src={photos[i]}
                {...responsiveImageProps(photos[i]!, "65px")}
              />
              <span aria-hidden>{expanded === i ? "-" : "+"}</span>
            </button>
            <Link
              to={to}
              onFocus={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              data-active={active === i}
            >
              <span aria-hidden>{number(i)}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="sr-only">Explore {title}</span>
              </div>
              <ArrowUpRight aria-hidden />
            </Link>
            {expanded === i && (
              <img
                className="inline-photo"
                width={800}
                height={800}
                src={photos[i]}
                alt={title}
                {...responsiveImageProps(photos[i]!)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Timeline({ steps }: { steps: { title: string; text: string }[] }) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = ref.current;
    if (!list || !("IntersectionObserver" in window)) return;
    let io: IntersectionObserver;
    function observe() {
      if (!list) return;
      io?.disconnect();
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries)
            if (entry.isIntersecting)
              setActive(Number((entry.target as HTMLElement).dataset["step"]));
        },
        {
          rootMargin:
            "-" +
            Math.floor(innerHeight * 0.4) +
            "px 0px -" +
            Math.floor(innerHeight * 0.48) +
            "px",
        },
      );
      for (const li of list.querySelectorAll("[data-step]")) io.observe(li);
    }
    observe();
    window.addEventListener("resize", observe);
    return () => {
      window.removeEventListener("resize", observe);
      io.disconnect();
    };
  }, []);
  return (
    <ol ref={ref} className="timeline">
      <li aria-hidden className="progress">
        <i style={{ transform: "scaleY(" + (active + 1) / steps.length + ")" }} />
      </li>
      {steps.map((s, i) => (
        <li key={s.title} data-step={i} data-active={i === active}>
          <span aria-hidden>{number(i)}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

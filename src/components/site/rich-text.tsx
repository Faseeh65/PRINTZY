import { Fragment } from "react";
import { Link } from "@tanstack/react-router";

const TOKEN_REGEX = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;

const LINK_CLASS =
  "font-medium text-primary underline underline-offset-4 transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2";

function renderInternalLink(href: string, label: string, key: string) {
  if (href.startsWith("/blog/")) {
    return (
      <Link
        key={key}
        to="/blog/$slug"
        params={{ slug: href.slice("/blog/".length) }}
        className={LINK_CLASS}
      >
        {label}
      </Link>
    );
  }

  if (href.startsWith("/products/")) {
    return (
      <Link
        key={key}
        to="/products/$slug"
        params={{ slug: href.slice("/products/".length) }}
        className={LINK_CLASS}
      >
        {label}
      </Link>
    );
  }

  if (href === "/contact") {
    return (
      <Link key={key} to="/contact" className={LINK_CLASS}>
        {label}
      </Link>
    );
  }

  return (
    <a key={key} href={href} className={LINK_CLASS}>
      {label}
    </a>
  );
}

/**
 * Lightweight inline renderer for `**bold**` and `[label](url)` spans.
 * Internal paths use TanStack Router links; external URLs open safely in a new tab.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN_REGEX);

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;

        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={index} className="font-semibold text-foreground">
              {part.slice(2, -2)}
            </strong>
          );
        }

        const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          const [, label, href] = linkMatch;
          if (label && href) {
            if (href.startsWith("/")) {
              return renderInternalLink(href, label, `${index}-${href}`);
            }
            return (
              <a
                key={`${index}-${href}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                {label}
              </a>
            );
          }
        }

        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}

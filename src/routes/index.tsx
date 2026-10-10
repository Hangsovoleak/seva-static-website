import { createFileRoute } from "@tanstack/react-router";
import sevaCss from "@/styles/seva.css?url";
import { SevaLanding } from "@/components/seva/SevaLanding";

const TITLE = "SEVA — One Tap Trusted Direct Booking";
const DESC =
  "Book verified service providers directly in one tap. Transparent pricing, safe deposits, real-time chat and 24h support.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Noto+Sans+Khmer:wght@400;600;700&display=swap",
      },
      { rel: "stylesheet", href: sevaCss },
    ],
  }),
  component: SevaLanding,
});

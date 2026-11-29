import { cn } from "@/lib/utils";

const DEFAULT_AVATARS = [
  "https://cdn.21st.dev/assets/mirror/20/202f28d9108e13136b34315b1c8dac25678f9dc5cb2f004c713d930cf285e62c.jpg",
  "https://cdn.21st.dev/assets/mirror/ce/ce1536afd37b7d4e6c9ffbee65b35e6897d4467ab07efc9b6466b6c1744654f9.jpg",
  "https://cdn.21st.dev/assets/mirror/a5/a5daca55ac260069e7a61ad9126a5913eec37ca03cb8cbc29cc37f8d13d2d2dd.jpg",
  "https://cdn.21st.dev/assets/mirror/60/60c2053e9aa4900708d262ddb15313d1f5b9e5daad2c0f6ace8c41f4fd78a015.jpg",
];

const Star = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="#FACC15"
    stroke="#FACC15"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
  </svg>
);

export const GoogleLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden>
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

type GoogleRatingProps = {
  rating?: number;
  reviewCount?: string;
  avatars?: string[];
  className?: string;
};

/** Avatar stack + five stars + Google badge. Adapted from the 21st.dev rating demo. */
export function GoogleRating({
  rating = 4.9,
  reviewCount = "500+",
  avatars = DEFAULT_AVATARS,
  className,
}: GoogleRatingProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center divide-x divide-white/30 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 ring-1 ring-white/25 backdrop-blur-md",
        className
      )}
    >
      <div className="flex -space-x-3 pr-3">
        {avatars.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className="size-9 rounded-full border-2 border-white object-cover transition hover:-translate-y-1"
            style={{ zIndex: i + 1 }}
          />
        ))}
      </div>
      <div className="pl-3 text-left">
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} />
          ))}
          <span className="ml-1.5 text-sm font-semibold">{rating.toFixed(1)}</span>
        </div>
        <p className="flex items-center gap-1.5 text-xs text-white/80">
          <span className="grid size-4 place-items-center rounded-full bg-white">
            <GoogleLogo className="size-3" />
          </span>
          Rated on Google · <span className="font-medium text-white">{reviewCount}</span> reviews
        </p>
      </div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/doorichet-logo.jpeg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Doorichet — حسابات التواصل" },
      { name: "description", content: "تابعوا متجر Doorichet للكروشيه على انستقرام وسناب شات" },
    ],
  }),
  component: Index,
});

const links = [
  {
    name: "انستقرام",
    handle: "@doorichet",
    href: "https://www.instagram.com/doorichet?bqrl=MWZwZGo1Ym5xenVycw%3D%3D&utm_source=qr",
    color: "text-rose",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "سناب شات",
    handle: "تابعونا على سناب",
    href: "https://snapchat.com/t/TJbenFqK",
    color: "text-sand",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M12 3c3 0 5 2.2 5 5.2v2.3l1.6-.5c.6-.2 1 .6.5 1l-1.9 1.2c.5 1.6 1.7 2.8 3.3 3.3-.3.8-1.4 1-2.4 1.1l-.4 1.3c-1-.2-2-.2-2.8.3-.9.6-1.7 1.3-2.9 1.3s-2-.7-2.9-1.3c-.8-.5-1.8-.5-2.8-.3l-.4-1.3c-1-.1-2.1-.3-2.4-1.1 1.6-.5 2.8-1.7 3.3-3.3L4.9 11c-.5-.4-.1-1.2.5-1l1.6.5V8.2C7 5.2 9 3 12 3z" />
      </svg>
    ),
  },
  {
    name: "تيك توك",
    handle: "@doorichet",
    href: "https://www.tiktok.com/@doorichet?_r=1&_t=ZS-9CCV9ZwcsxK",
    color: "text-sage",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
        <path d="M14 3c.4 2.6 2.2 4.4 5 4.6" />
      </svg>
    ),
  },
];

function Stitches({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 120" fill="none" aria-hidden>
      <path
        className="thread"
        d="M-10 80 C 40 10, 80 110, 130 50 S 220 0, 260 60 S 350 110, 410 30"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M-10 90 C 40 20, 80 120, 130 60 S 220 10, 260 70 S 350 120, 410 40"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="2 7"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

function YarnBall({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <circle cx="30" cy="30" r="22" />
      <path d="M12 20c10 4 26 4 36 0M9 32c12 5 30 5 42 0M14 44c8 3 24 3 32 0M22 9c-6 12-6 30 0 42M38 9c6 12 6 30 0 42" opacity="0.7" />
      <path d="M50 42c6 6 8 12 4 16" strokeLinecap="round" />
    </svg>
  );
}

function Index() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background font-sans text-foreground">
      <Stitches className="pointer-events-none absolute -top-4 left-0 w-full text-rose/50" />
      <Stitches className="pointer-events-none absolute -bottom-6 left-0 w-full rotate-180 text-sage/50" />
      <YarnBall className="floaty pointer-events-none absolute right-4 top-28 h-12 w-12 text-sky/50" />
      <YarnBall className="floaty pointer-events-none absolute bottom-32 left-5 h-10 w-10 text-rose/50 [animation-delay:2s]" />

      <div className="relative mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 py-16">
        <img
          src={logo.url}
          alt="شعار Doorichet"
          width={224}
          height={224}
          className="h-56 w-56 rounded-full bg-card object-cover shadow-[0_12px_40px_-12px] shadow-rose/40 ring-8 ring-card"
        />
        <p className="mt-6 text-center text-lg text-foreground/80">
          قطع كروشيه مصنوعة يدويًا بكل حب 🧶
        </p>
        <p className="mt-1 font-brand text-sand">By Ghadeer Ainousah</p>

        <div className="mt-10 flex w-full flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-4 rounded-2xl border-2 border-dashed border-rose/40 bg-card/80 px-5 py-4 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-rose hover:shadow-md"
            >
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-background ${l.color}`}>
                {l.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-bold">{l.name}</span>
                <span className="block truncate text-sm text-foreground/60" dir="auto">{l.handle}</span>
              </span>
              <span className="text-rose transition-transform group-hover:-translate-x-1">←</span>
            </a>
          ))}
        </div>

        <p className="mt-12 font-brand text-xl text-rose">Doorichet</p>
      </div>
    </main>
  );
}

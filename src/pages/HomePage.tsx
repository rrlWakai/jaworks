import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ChevronsDown,
  Factory,
  Globe,
  Home,
  Menu,
  Moon,
  Paintbrush,
  Share2,
  Star,
  Sun,
  Trees,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.8, ease: "easeOut" as const },
};

const services = [
  {
    icon: Home,
    title: "House Construction",
    body: "From groundbreaking to the final architectural detail, we build residences that stand the test of time.",
  },
  {
    icon: Building2,
    title: "Renovation",
    body: "Transforming existing structures into modern masterpieces with surgical precision and aesthetic vision.",
  },
  {
    icon: Wrench,
    title: "Structural Engineering",
    body: "Specialized technical consultation ensuring structural integrity for complex industrial-luxury designs.",
  },
  {
    icon: Paintbrush,
    title: "Interior Finish",
    body: "Meticulous material selection and application for high-end textures and luxury industrial finishes.",
  },
  {
    icon: Trees,
    title: "Landscape Design",
    body: "Integrating structures with their natural surroundings through bold, sustainable outdoor planning.",
  },
  {
    icon: Factory,
    title: "Civil Works",
    body: "Foundational infrastructure projects that require immense scale and unwavering precision.",
  },
];

const feedCards = [
  {
    tag: "Steelwork",
    title: "Mastering Structural Steel",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA9NHSbsysbkLu5di636ljNuU7cArceOTEzC0ePGV0rc9FSszKZQWig42Ce7-KG1fWmtBP8T9qBKr7WsAn5yLWNsMX7WxnNUiWZE4D64xfsSS3Hv02GXpgl4IlCe8Ntcs2N6r9rRuH8n7r4TlO4iEek7h0hBQHGso1--2pk2W-NQGXlIDzTlPovQYwWw_b9MIWo_0q77YxYZRFWXiUxey8lWX1rVpJAsvynqqURDQZxuTf_sW5r3se9nsY1Bsf4fY-owLxHzmxM4Cw",
  },
  {
    tag: "Engineering",
    title: "Precision in Planning",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC6pT3UekAyhKBFSfcz-6WSGDarCKCzSphzxOBYEbGxMxTVhBED9cvHWlegtQs-eC9vulPEG9uFqYewHWR8-dUCEjcIJaS1aaRmmJElRTUoGjZ5Mk9HQP140agIoF1YnHbnso2-ESlOS-G9Eau15mdtok5R9A6vSJY29VVlP3JRXewCyxsQx7ls3FaxJAOg8TwPoBbVVDLM_IqCQJzBbQCYucrcVSEm2UCms5JLq4IxjFmsOx-L0XWxQho9HD4vNh2EggFZiZCczSs",
  },
  {
    tag: "Field Updates",
    title: "Setting the Facade",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCm1Xcw08LRoQsocrNo2_PHpSB44EQg87pma6R8bR0JJMHWaUSERtOS6U8-q7X5BZL0X5XQu1-XBj_kF0fMbUFmJNajw_QtMByo4GcRdTlqOJF3oeGEEUWTEWZu8cxzw8uRTgBYVy23joH_8W8CcaubWMfToHezR10I2lVLD5Julo4SaiCcpgL0V-mnKhBuqJNkUOUTQYrR3h_HI7LyYnsLQEbnvB6LT8t504ezpyPnKlu2QhxdYqn1OsKuGz_LvyrrbEcBt5KxWws",
  },
];

export default function HomePage() {
  const [dark, setDark] = useState(false);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef({ active: false, startX: 0, startLeft: 0 });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollerRef.current) return;
    dragging.current = {
      active: true,
      startX: e.pageX - scrollerRef.current.offsetLeft,
      startLeft: scrollerRef.current.scrollLeft,
    };
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragging.current.active || !scrollerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollerRef.current.offsetLeft;
    scrollerRef.current.scrollLeft =
      dragging.current.startLeft - (x - dragging.current.startX) * 2;
  };

  const stopDrag = () => {
    dragging.current.active = false;
  };

  return (
    <main className="bg-white text-[#171f33] selection:bg-[#005ac2] selection:text-white">
      <section className="relative flex h-screen items-center justify-center overflow-hidden">
        <img
          className="absolute inset-0 h-full w-full object-cover brightness-[0.4]"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzjnlSRCGfPm33JcDCK1gmZx803EoWbcHXWcx7ou__jxfVh1QktoV_5wxVxD_FkIsUgbzmczZ3YCrbjCI55zx6RnQpAFVp3jOrP1-PcXd-nIqouU-SsriJrENfM2tdGg1dQ1Sjl6AuctqAG_Znd9Gyy7sdJBWTi-g2GqH1OIEMqZY5hfHZDP3zG3_74DNzkekPPrVAQVlD3Ma_gF-OTZqDbOaeUkf734BmA93AZNmjUFUtNnnnivP8j58s-_BEaBgcbt0qRJGv7SY"
          alt="Luxury construction site"
        />
        <button
          onClick={() => setDark((v) => !v)}
          className="absolute right-8 top-8 z-20 rounded-full bg-white/15 p-2 text-white backdrop-blur hover:bg-white/25"
          aria-label="Toggle theme"
        >
          {dark ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <button
          className="absolute left-8 top-8 z-20 rounded-full bg-white/15 p-2 text-white backdrop-blur md:hidden"
          aria-label="Menu"
        >
          <Menu size={20} />
        </button>
        <div className="relative z-10 px-4 text-center md:px-16">
          <motion.p
            {...reveal}
            className="mb-6 font-mono text-sm tracking-[0.2em] text-white"
          >
            Jaworks Construction
          </motion.p>
          <motion.h1
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.08 }}
            className="mx-auto mb-8 max-w-4xl font-display text-[40px] font-bold leading-tight text-white md:text-6xl"
          >
            We believe home is not a place, it’s a feeling.
          </motion.h1>
          <motion.div
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.15 }}
            className="flex flex-col items-center justify-center gap-4 md:flex-row"
          >
            <button className="group inline-flex items-center gap-2 rounded bg-[#005ac2] px-8 py-4 font-mono text-sm uppercase tracking-widest text-white shadow-lg transition hover:brightness-110">
              Start Your Legacy
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </button>
            <button className="rounded border border-white/50 bg-white/70 px-8 py-4 font-mono text-sm uppercase tracking-widest text-[#171f33] backdrop-blur hover:bg-white">
              Our Process
            </button>
          </motion.div>
        </div>
        <ChevronsDown className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-[#005ac2]" />
      </section>

      <section className="container-shell bg-white py-24">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <motion.div {...reveal} className="mb-12 text-left">
              <span className="mb-4 block font-mono text-sm uppercase tracking-[0.2em] text-[#005ac2]">
                PRECISION. POWER. PERFORMANCE.
              </span>
              <h2 className="mb-8 font-display text-4xl font-bold leading-tight md:text-5xl">
                ENGINEERING THE FUTURE, HONORING THE LEGACY.
              </h2>
              <p className="text-lg text-[#44474f]">
                For over a decade, JAWORKS has defined the intersection of raw
                industrial power and refined architectural elegance. We do not
                just build structures; we engineer monuments to human ingenuity.
              </p>
            </motion.div>
            <motion.div
              {...reveal}
              transition={{ ...reveal.transition, delay: 0.1 }}
              className="grid gap-8"
            >
              {[
                [
                  Building2,
                  "Uncompromising Precision",
                  "Measured to the millimeter, built for the millennium.",
                ],
                [
                  Wrench,
                  "Industrial Power",
                  "Harnessing raw strength to create enduring structural foundations.",
                ],
                [
                  Home,
                  "Architectural Elegance",
                  "Sophisticated design meets uncompromising industrial utility.",
                ],
              ].map(([Icon, title, desc]) => (
                <div key={title as string} className="flex items-start gap-6">
                  <div className="rounded-lg bg-[#ebeef5] p-4 text-[#005ac2]">
                    <Icon className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="mb-2 text-lg font-semibold uppercase tracking-wide">
                      {title as string}
                    </h4>
                    <p className="text-sm text-[#44474f]">{desc as string}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.2 }}
          >
            <div className="relative h-[400px] overflow-hidden rounded-2xl shadow-2xl lg:h-[600px]">
              <img
                className="h-full w-full object-cover"
                alt="Industrial construction"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR5BDNJWwyQtk70Q4CsJ7-NjuBPMhpjGjgIoZUzvLHP_9R6lEz37HM_P38wxf1y5npN7-wBDRz9Re8h8-fRW1I9uFMEp1UFQi0fCcdw-o1jOPlmDUnOJmXKDWc6JyEgxYvM3hCMEbRP913NseGWqxSP4DyT44-L8SWGeRrCR7d__5HWaLZ7EK67pPB_HXOMRKu-DqYV5srPaUI_uZaYiVAhw1QiS1Q9jsXtzvLEKO5RHA4936cgfbEFugXp7clhXLZoVRhHC2yVAM"
              />
              <div className="absolute inset-0 rounded-2xl border-2 border-[#005ac2]/10" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-shell py-28">
        <div className="mb-16">
          <span className="mb-2 block font-mono text-sm uppercase tracking-widest text-[#005ac2]">
            EXPERTISE
          </span>
          <h2 className="font-display text-4xl font-semibold">
            Core Disciplines
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, title, body }) => (
            <motion.div
              key={title}
              whileHover={{ y: -4 }}
              className="rounded-lg border border-[#c4c6d0] bg-[#f7f9ff] p-10 shadow-sm transition-shadow hover:shadow-xl"
            >
              <Icon className="mb-6 h-9 w-9 text-[#005ac2]" />
              <h3 className="mb-4 font-display text-3xl font-semibold">
                {title}
              </h3>
              <p className="mb-8 text-[#44474f]">{body}</p>
              <a
                className="flex items-center gap-2 font-mono text-sm uppercase text-[#005ac2]"
                href="#"
              >
                DISCOVER MORE <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-[#f8f9fc]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="group relative h-[600px] overflow-hidden">
            <img
              className="h-full w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDy1jR01Eq8EujrP8FWy-zVuZ787pGZqDhrB7Yzt2WXnAJ26UEKo8gxmZOPGw8bmEd1TxtGh7DrR3rs-071cX0G-oHZLYVMZ1jjfuDvwFgH7yI20VWC1iUAPBq3ig_-36Ge6LwDbe2wE76iKo71xfdjiyluAYV7ckS_EX9guVWm0vrb-1b4Y6AFCo0jDioj58M5wI6n5pjILMiCSYmfy9nKXM-x6CSC8PO3SeZCk5ecRk9r-z2tksmN0mHvkJ3-MqaAThIrPQ6ViE4"
              alt="Transformation"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-[#171f33]/20 opacity-0 transition-opacity group-hover:opacity-100">
              <div className="rounded bg-[#005ac2] px-4 py-2 font-mono text-xs uppercase tracking-widest text-white">
                TRANSFORMATION 042
              </div>
            </div>
          </div>
          <motion.div
            {...reveal}
            className="flex flex-col justify-center p-4 md:p-16"
          >
            <span className="mb-4 font-mono text-sm uppercase tracking-widest text-[#005ac2]">
              TRANSFORMATIONS
            </span>
            <h2 className="mb-6 font-display text-4xl font-semibold">
              Redefining Space
            </h2>
            <p className="mb-10 max-w-xl text-lg text-[#44474f]">
              Witness the evolution from raw material to architectural
              excellence.
            </p>
            <div>
              <button className="rounded bg-[#171f33] px-8 py-4 font-mono text-sm uppercase tracking-widest text-white shadow-md hover:bg-[#005ac2]">
                View All Projects
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="overflow-hidden bg-white py-28">
        <div className="container-shell mb-16 flex items-end justify-between">
          <div>
            <span className="mb-2 block font-mono text-sm uppercase tracking-widest text-[#005ac2]">
              CONTENT HUB
            </span>
            <h2 className="font-display text-4xl font-semibold">
              Live from the Field
            </h2>
          </div>
          <a
            href="#"
            className="hidden font-mono text-sm uppercase tracking-widest text-[#44474f] hover:text-[#171f33] md:block"
          >
            VIEW HUB
          </a>
        </div>
        <div
          ref={scrollerRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseLeave={stopDrag}
          onMouseUp={stopDrag}
          className="flex gap-6 overflow-x-auto px-4 pb-10 md:px-16"
        >
          {feedCards.map((card, idx) => (
            <motion.div
              key={card.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: idx * 0.1 }}
              className="group relative aspect-[9/16] min-w-[300px] overflow-hidden rounded-xl bg-[#ebeef5] shadow-md md:min-w-[400px]"
            >
              <img
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={card.image}
                alt={card.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171f33]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="mb-2 inline-block rounded-sm bg-[#d8e2ff] px-3 py-1 font-mono text-[10px] uppercase text-[#001a42]">
                  {card.tag}
                </span>
                <p className="text-2xl font-semibold leading-tight text-white">
                  {card.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-[#f7f9ff] px-4 py-28 md:px-16">
        <div className="container-shell">
          <motion.div {...reveal} className="mb-16 text-center">
            <span className="mb-2 block font-mono text-sm uppercase tracking-widest text-[#005ac2]">
              TESTIMONIALS
            </span>
            <h2 className="font-display text-4xl font-semibold">
              Client Voices
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              [
                "A",
                "Alexander Vance",
                "VANCE PROPERTIES",
                "The level of precision Jaworks brought to our industrial loft project was unmatched.",
              ],
              [
                "M",
                "Marcus Thorne",
                "PRIVATE RESIDENT",
                "Engineering excellence paired with an eye for luxury. Jaworks engineers legacies.",
              ],
              [
                "L",
                "Lydia Chen",
                "CITY TECH HUBS",
                "Transparent, authoritative, and professional across every phase of our commercial build.",
              ],
            ].map(([initial, name, role, quote], i) => (
              <motion.article
                key={name as string}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.1 }}
                className="rounded-lg border border-[#747781]/20 bg-white/70 p-10 shadow-sm backdrop-blur-xl"
              >
                <div className="mb-6 flex gap-1 text-[#005ac2]">
                  {Array.from({ length: 5 }).map((_, n) => (
                    <Star key={n} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="mb-10 text-lg italic leading-relaxed text-[#171f33]">
                  "{quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d8e2ff] font-display text-xl text-[#005ac2]">
                    {initial}
                  </div>
                  <div>
                    <h4 className="font-mono text-sm uppercase tracking-wide">
                      {name}
                    </h4>
                    <p className="text-[10px] uppercase tracking-widest text-[#44474f]">
                      {role}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative flex items-center justify-center overflow-hidden py-[200px]">
        <img
          className="absolute inset-0 h-full w-full object-cover brightness-50"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk6A_hOZJ954qKA9Gz7d6LiJZqBzgXtEAZVJuuC6GZLJJpQMBbOiYLpbMndIjanmSsiU-Q1qOmU4cz4xnJberT7ItIWl4C2lIPfAFC-PQp7iFhwi7_8r84uj5CcqVt9zRbbA-19mmnGvIvZJ9jokRuBN1AVhgnjAzKrR12KMqx38Knrb1ORnor6sZrvqXLrzSObiBztB_BzWvggSwCfIv7mB7awxheJN19-EcOhbkjpDtn9ZvhEVYocWbN8W9tJkhYeDNTD3HnRFQ"
          alt="Bridge structure"
        />
        <motion.div
          {...reveal}
          className="relative z-10 px-4 text-center md:px-16"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-white backdrop-blur">
            <Sparkles size={14} />
            Private Build Advisory
          </span>
          <h2 className="mb-8 font-display text-4xl font-bold text-white drop-shadow-lg md:text-6xl">
            Ready to Build Your Legacy?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-base text-white/85 md:text-lg">
            Bring us your timeline, target budget, and vision. We will return a
            precision-first execution path within 48 hours.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="group inline-flex items-center gap-2 rounded bg-gradient-to-r from-[#005ac2] to-[#0078ff] px-10 py-4 font-mono text-sm uppercase tracking-widest text-white shadow-[0_14px_40px_rgba(0,90,194,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(0,90,194,0.6)]">
              Request A Private Consultation
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </button>
            <button className="rounded border border-white/40 bg-white/10 px-10 py-4 font-mono text-sm uppercase tracking-widest text-white backdrop-blur transition hover:bg-white/20">
              View Case Studies
            </button>
          </div>
        </motion.div>
      </section>

      <section className="border-t border-[#c4c6d0] bg-white px-4 py-16 md:px-16">
        <div className="container-shell grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-6 font-display text-3xl">JAWORKS</div>
            <p className="mb-8 max-w-sm text-[#44474f]">
              Defining the intersection of raw industrial power and luxury
              architectural design since 2024.
            </p>
            <div className="flex gap-4">
              <a
                className="flex h-10 w-10 items-center justify-center rounded border border-[#c4c6d0] text-[#44474f] hover:bg-[#005ac2] hover:text-white"
                href="#"
              >
                <Share2 size={16} />
              </a>
              <a
                className="flex h-10 w-10 items-center justify-center rounded border border-[#c4c6d0] text-[#44474f] hover:bg-[#005ac2] hover:text-white"
                href="#"
              >
                <Globe size={16} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="mb-6 font-mono text-sm uppercase tracking-widest text-[#005ac2]">
              EXPLORE
            </h4>
            <ul className="space-y-4 text-[#44474f]">
              <li>
                <a href="#">Transformations</a>
              </li>
              <li>
                <a href="#">Services</a>
              </li>
              <li>
                <a href="#">Content Hub</a>
              </li>
              <li>
                <a href="#">Sustainability</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-6 font-mono text-sm uppercase tracking-widest text-[#005ac2]">
              LEGAL
            </h4>
            <ul className="space-y-4 text-[#44474f]">
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms of Service</a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

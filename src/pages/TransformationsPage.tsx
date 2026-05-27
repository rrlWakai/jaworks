import { motion } from "framer-motion";
import { Bolt, DraftingCompass } from "lucide-react";
import { useState } from "react";

export default function TransformationsPage() {
  const [split, setSplit] = useState(50);

  return (
    <main className="pb-20 pt-32">
      <section className="container-shell mb-12">
        <span className="mb-4 block font-mono text-sm text-[--color-brand]">
          PORTFOLIO
        </span>
        <h1 className="max-w-4xl font-display text-6xl font-bold">
          Engineering <span className="text-zinc-400">The Impossible.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-[#424754]">
          Explore our signature transformations where industrial precision meets
          luxury living.
        </p>
      </section>

      <section className="container-shell mb-16">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="relative h-[400px] overflow-hidden rounded md:h-[600px]">
              <img
                className="absolute inset-0 h-full w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMsjrdLNK61GYGsAXl0psMFYEMay0neZ_C0vaYM15rqOoZ85REs0tQfDD7i3aISPylzIrvdKOXDaRhWTqntIM6-R6C-S-XSOy7O468xhw1gNOCuK4cPKN0YszqhtPpuspNY9nULj-igObslM-RiZa1v2xiIUKKWNZbO6ya1p3PGSvrlkPeP-L79ha92ILi7GbtwxcZq42MZZ-hyWP5vAzjVLRwMCizF6463VpTYF_moEM2gGzgOlWnh0y11Q5DL-aCz3ICy0tUNso"
                alt="After"
              />
              <div
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${split}%` }}
              >
                <img
                  className="absolute inset-0 h-full w-[200%] max-w-none object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPccu9L35xbhb10c9Zmj9NsFApuUzz7hm2qRZ5pcr3495-NrDXJl1bCTGxY3Zy962TCBjy7oSRXKWFDBJ3oEHAz9sb1fT9mQroUvP-XSryiHXiPXjN4culE0nBslFHHwyifSogK1Nna5EY50qyq688yqOZj8UP_x75W2b-xNsc8E8ibKj8FPzcQdFBvYsNPp1Mu8p4YaKM4P0Ey9hpbHUGb2G0li9tEZhxE_MLfG49odAohAaygQnUjcBWoISFHw6la1OISGlzijU"
                  alt="Before"
                />
              </div>
              <div className="absolute left-4 top-4 z-20 border border-zinc-300 bg-white/90 px-4 py-1.5 font-mono text-sm">
                BEFORE
              </div>
              <div className="absolute right-4 top-4 z-20 border border-[--color-brand] bg-[--color-brand] px-4 py-1.5 font-mono text-sm text-white">
                AFTER
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={split}
                onChange={(e) => setSplit(Number(e.target.value))}
                className="absolute bottom-6 left-1/2 z-20 w-72 -translate-x-1/2"
              />
            </div>
          </div>
          <div className="lg:col-span-4 lg:pl-8">
            <h2 className="mb-6 font-display text-4xl font-semibold">
              The Obsidian Estate
            </h2>
            <p className="mb-8 leading-relaxed text-[#424754]">
              We took a derelict industrial warehouse frame and transmuted it
              into a 12,000 sq ft sanctuary of glass, basalt, and
              titanium-reinforced concrete.
            </p>
            <div className="space-y-4 text-[--color-brand]">
              <div className="flex items-center gap-4">
                <Bolt size={18} />
                <span className="font-mono text-sm">
                  18 MONTH TRANSFORMATION
                </span>
              </div>
              <div className="flex items-center gap-4">
                <DraftingCompass size={18} />
                <span className="font-mono text-sm">
                  LUXURY INDUSTRIAL STYLE
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f9ff] py-16">
        <div className="container-shell mb-12 text-center">
          <h2 className="mb-4 font-display text-4xl font-semibold">
            Precision in the Details
          </h2>
          <p className="mx-auto max-w-xl text-[#424754]">
            True luxury is found in the unyielding precision of joints and
            materials.
          </p>
        </div>
        <div className="container-shell grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.article whileHover={{ y: -3 }} className="space-y-6">
            <div className="aspect-[4/5] overflow-hidden border border-zinc-200">
              <img
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPBiZbP7F2fk-kL2gPcgKl2vKMzvBrs-qM52uHCDQrUVfKOC8_1DQpZ4XBdaiQ1ESpJDW9VOOU1pDjxpaZ-lgxuDVOjkazjJwnf9yfoFvGy2qUIhDe3i8cMSucPfaNhXMG2f_7ohHQp0f9sFjOTW9OX4wpJVOfXL2mRWdVziJ0etGub6993568sed-EJ3sCBcr03yO4i5-viHxO1R-kjPvq5XesYdCIEp8DNHF9fuDvf7uloNZMdlRaUIK2Lm2udhr5FfJy-BWfX8"
                alt="Structural detail"
              />
            </div>
            <div>
              <span className="font-mono text-sm text-[--color-brand]">
                PHASE 01: STRUCTURAL INTEGRITY
              </span>
              <h3 className="mt-2 font-display text-3xl font-semibold">
                Unyielding Foundations
              </h3>
            </div>
          </motion.article>
          <motion.article whileHover={{ y: -3 }} className="space-y-6 md:mt-20">
            <div className="aspect-[4/5] overflow-hidden border border-zinc-200">
              <img
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBum8KTptfLopK_kx2v3aD2imKk9f-6bJwLSrghCbOMAEHY3ZrxeUhoKQJlekOExPckBm4aHgEsngtsamzo_y4r4tvpO6jDrawSyHKHagdy-lsPPihAsnfWqi1F_MZXwhDey-KS1snFxyc9od88Zq138clDJ50lfeA0MyyVIJzIqVe34aIgc3fUssoshxNG2jx_WMLWhbwia1oRbuGQKt9tTqOvRCowYnfM0BWl6FL6AvvoVpFXGwx4jgK_QbkTH5jedrfCi-u8Tv0"
                alt="Interior detail"
              />
            </div>
            <div>
              <span className="font-mono text-sm text-[--color-brand]">
                PHASE 02: REFINED FINISHES
              </span>
              <h3 className="mt-2 font-display text-3xl font-semibold">
                The Art of Living
              </h3>
            </div>
          </motion.article>
        </div>
      </section>

      <section className="container-shell py-16">
        <div className="mb-12 flex items-end justify-between gap-4">
          <div>
            <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-[--color-brand]">
              ARCHIVE
            </span>
            <h2 className="font-display text-4xl font-semibold text-[#171f33]">
              Completed Works
            </h2>
          </div>
        </div>

        <div className="grid h-auto grid-cols-1 gap-4 md:h-[800px] md:grid-cols-12 md:grid-rows-2">
          <article className="group relative h-[500px] overflow-hidden border border-zinc-300 md:col-span-7 md:row-span-2 md:h-full">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvkKEEUVBLLj2PWJBRkviBaSRUlmVBReCu4_KAsZF5ZYwkuQXJNtoJjRwCrTEET1v3bzcd_qnUQhXY2ZWhvYoXciRbUIiMyng_i77kaNizTc2w5VS5HeZ-5rNy5N0TyrHl7UJqpUGqEdVJKOQ2L2y3MOFWAOBCditJGaG-Hd5WzQQ6hhnrUhQ6JZsb0utAg4-r3G7TmkfOIA4WmhZFIY_YhnkXp_IdIOx8wNVk3J0YHfpH_Q_AhNtZHEQVK0YNf3mSo_cmIS57eAo"
              alt="The Cantilever House"
              className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-full border-t border-zinc-300 bg-white/85 p-6 backdrop-blur">
              <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-[--color-brand]">
                Malibu, CA
              </p>
              <h3 className="font-display text-4xl font-semibold text-[#171f33]">
                The Cantilever House
              </h3>
            </div>
          </article>

          <article className="group relative h-[300px] overflow-hidden border border-zinc-300 md:col-span-5 md:h-full">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMNV-BfqMaY3eusT9Ws6MzHWwDDytMggcT1fVXokqJjbIjEH0yUT1T7CiIDewqLCPvz5BXl82jGS0nasjBbuIvnDGwd2A3vDaLwdjT90hdfr87rQa3CQatipEzSEmKLNcSz97drSf7IDh3WeTjm6B59qNJ2dNbWMbIlXhJPshweJmHsfpxtRA7bHCpNivtVN4qJjdwzPiDbWH8cyqKXi3gNjb32zUiLo9OqHHY0DViicZzPpcQMXizAF0WJ-JnS5ADSdtgSGTdOp0"
              alt="Culinary Atelier"
              className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/35 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-full border-t border-zinc-300 bg-white/85 p-4 backdrop-blur">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#6b7280]">
                Culinary Atelier
              </p>
            </div>
          </article>

          <article className="group relative h-[300px] overflow-hidden border border-zinc-300 md:col-span-5 md:h-full">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1XGwqTeqeMIhTsiulHL3oTyl-NXvPw3RvbMWuGTFi8j5UYAJTi5URFRPGb607G6dOJ3OqOhKmmQhiD792ZWNGsgoJCtFht3l-1yO0NYHIXlVV9zSExR43wbirVV1GLFaq6YEcj9JOP9uvTJpJ_-0lGYytgNI0ma8BQ1xb1j4dX9UxTk-mHKbJ91yH9hREP79zxPxEdg3OqPePHabooqTcQc0sectyt6O5FhPtGmZzmHB3VbwolcO8wF6w0ocscYU6gh5T_shTekk"
              alt="Forest Retreat"
              className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/35 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-full border-t border-zinc-300 bg-white/85 p-4 backdrop-blur">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#6b7280]">
                Forest Retreat
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

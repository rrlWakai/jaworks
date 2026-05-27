import { motion } from "framer-motion";
import { CheckCircle2, Heart, PlayCircle, TrendingUp, Wrench } from "lucide-react";

const videos = [
  {
    title: "Foundations: Phase 1",
    views: "24.5k views",
    desc: "Pouring 500 cubic yards for the main structural core.",
    tag: "LIVE",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMkR-iiWQz-MTeu-sHFsy5nB8PlFWyd51sMKccKp1z288De-fLm6tCaGdH1YRbiLVI6DMk4AEQY64i1ANrYsQEGlrOmpml3GVl7BEA5-J4znt9EbKAZM2DIyWurxDH1i9q1v1czr71wdmWgkt-DrikfVG1UU_GhG_1mJ-gKV3mD7vVYvgZpmTTuIujL64HnHa2MxsFZidNbX-CpB3nD_m8BT-3JzA3lFczlNU0Bm5tTi_PbDUKkBNzribYIvhqjjwV2yX_FW1fDis",
  },
  {
    title: "Precision Welding",
    views: "12.2k views",
    desc: "The art of structural integrity at 2000 degrees.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1mVeURAnO75nQDwKlstX5NF0VEqM8o1tV8r71DD6j_-tBX1aJLaR-zm9bZVQzrvfwM94CuP4ET6Miap7cpQPvNhWFnNeYICi-wz5uK-rrkfN93NIKtq-wJzEli4KIQCpZ_RQRBBc8liZcHxIv_b9PCCx1406hcsCmlBr7rdebmoEi8WA9ma6AnhWc4qr0GF9fduw29T8S7116kknEQhUdyr6vLqTVH6cZwuaIQ76PFIqs6rOvV64kFL-VyiLkEDlEBVtEGXpVues",
  },
  {
    title: "Skyline Shift",
    views: "45.1k views",
    desc: "Watching the city evolve through our lens.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJi4Tz9XFEs1vPPN1QtNtYW_XHLg_B9hCGA1id_QKjx918OdaLBtWRgIHnrE57DN0CM3IplEq7b8l-GUmlp1BUXb70HRI-m-2lpI9fy73nX8JXUL9jsuVM_dMfDgpJPzC0l_7TdXJohrYYzcQ9S87R74m7INLfWQLEb92sW4AaiVJPyMZBveuQlaSclDbKjLgapyH1YH9SzqqKrQUMRWZgXbIKRtE1nILyBQMzsPY8XZTFnkqw6XRoNvIM1gpr0eX8pUmf7E99mYc",
  },
  {
    title: "Tech Integration",
    views: "8.9k views",
    desc: "How we use robotics to ensure 100% precision.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfSeJ2AY-CBNSX2d690N0GOmixcOVLCBvdZUIzLtsUcPnlER1xeAHe36Phvna5JJNYdlxPmV81ItnWsuvMfTeRZ-_oOCufSgqIqseZkq9H6ZXLex87TS5ic3zSfIRN9tZ1DrU8DTTmx9SqUXxd_YaSVxglhR_SApwWYu1nvAkWPsK-dNATp9IVXWOaswOlxvstWf2c2mMqsd-kPiS2gWjioDzZGCBX7ScRVHWh2K7lC32u4hiAPiyuTEpRHV6x6Ed8yV5byAkyqKc",
  },
];

export default function ContentHubPage() {
  return (
    <main className="pb-20 pt-32">
      <section className="container-shell mb-12">
        <div className="flex flex-col gap-8 border-l-4 border-[--color-brand] pl-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <span className="mb-4 block font-mono text-sm uppercase tracking-widest text-[--color-brand]">Behind the Blueprints</span>
            <h1 className="font-display text-5xl font-bold text-[#171b23]">Follow Our Journey</h1>
            <p className="mt-6 max-w-2xl text-lg text-[#424754]">Real-time updates from our heavy industrial sites.</p>
          </div>
          <div>
            <p className="font-display text-4xl font-semibold">142K</p>
            <p className="font-mono text-xs uppercase tracking-widest text-[#424754]">Builders Following</p>
          </div>
        </div>
      </section>

      <section className="container-shell mb-16">
        <div className="mb-8 flex items-center gap-4">
          <PlayCircle className="text-[--color-brand]" />
          <h2 className="font-display text-3xl font-semibold uppercase tracking-widest">Live From the Field</h2>
        </div>
        <div className="flex snap-x gap-6 overflow-x-auto pb-8">
          {videos.map((v, i) => (
            <motion.article key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="group relative h-[560px] w-[320px] flex-shrink-0 snap-start overflow-hidden rounded-xl shadow-lg">
              <img src={v.src} alt={v.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-6">
                <div className="mb-3 flex items-center gap-2">
                  {v.tag ? <span className="rounded-sm bg-[--color-brand] px-2 py-0.5 font-mono text-[10px] text-white">{v.tag}</span> : null}
                  <span className="text-lg font-semibold text-white">{v.title}</span>
                </div>
                <p className="mb-4 text-sm text-white/80">{v.desc}</p>
                <div className="flex items-center justify-between">
                  <button className="rounded-full border border-white/30 bg-white/20 p-2 text-white"><Heart size={16} /></button>
                  <span className="font-mono text-xs text-white/80">{v.views}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="container-shell mb-16 grid grid-cols-1 items-start gap-6 md:grid-cols-12">
        <div className="group relative overflow-hidden rounded-xl border border-zinc-200 shadow-sm md:col-span-8">
          <div className="aspect-video overflow-hidden">
            <img className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIQZk_vOakSFzy788AMATAtS7SqP--_WSvgogE-KCatuRZmfdcz7ALLWjv7azpb1ZELOcQBXn2XPG2jHfsO6P863ofuFuSIJ1vwWBG_bMRHzCFPjqm9duZ6y1QlzB6x-7f53O8rHNzeKCT0HQcv63SD52Cy2eMmkx2qEI0AY7Cl1YiQf6tTCXY9w1zFHqr2Hs_as4sYl1Usxk7lBytc7986eeI7VD0uMP61Z8GDKpJh8HX4qsN2WwDDF6AP3jLJhtmCdK_qfEUbSQ" alt="Industrial complex" />
          </div>
          <div className="mx-8 mb-8 mt-[-60px] rounded-xl border border-zinc-200 bg-white/85 p-8 backdrop-blur-xl">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h3 className="text-3xl font-semibold">Monumental Handover</h3>
                <p className="text-[#424754]">The Zenith Facility is officially operational.</p>
              </div>
              <CheckCircle2 className="text-[--color-brand]" />
            </div>
            <p className="border-t border-zinc-200 pt-6 font-mono text-sm">Shared by the Zenith Team</p>
          </div>
        </div>

        <div className="flex flex-col gap-6 md:col-span-4">
          <div className="rounded-r-xl border-l-4 border-[--color-brand] bg-[#f0f4f9] p-8">
            <div className="mb-4 flex items-center gap-3 text-[--color-brand]"><Wrench size={18} /><span className="font-mono text-sm uppercase tracking-widest">Toolbox Talk</span></div>
            <p className="mb-6 text-lg italic">"Safety is the foundation of everything we build."</p>
            <span className="font-mono text-xs text-[#424754]">2 hours ago · SITE-B</span>
          </div>
          <div className="rounded-r-xl border-l-4 border-emerald-600 bg-[#e7e8ee] p-8">
            <div className="mb-4 flex items-center justify-between"><span className="font-mono text-sm uppercase tracking-widest text-emerald-700">Milestone</span><TrendingUp className="text-emerald-700" size={18} /></div>
            <h4 className="mb-3 text-2xl font-semibold">Zero Incidents</h4>
            <p className="text-sm text-[#424754]">500,000 man-hours without a lost-time injury across all project sites.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

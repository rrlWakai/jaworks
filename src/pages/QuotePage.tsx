import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

export default function QuotePage() {
  return (
    <main className="pb-20 pt-32">
      <section className="mx-auto mb-16 max-w-7xl px-6 md:px-10">
        <div className="max-w-4xl">
          <span className="mb-4 block font-mono text-sm tracking-[0.2em] text-zinc-500">PRECISION ENGINEERED INQUIRY</span>
          <h1 className="mb-8 font-display text-6xl font-bold uppercase text-[#1c1b1b]">Start Your Feeling</h1>
          <p className="max-w-2xl text-lg text-[#4c4546]">Whether it is a monumental industrial complex or a high-end architectural marvel, your vision deserves the authority of JAWORKS engineering.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 md:px-10 lg:grid-cols-12">
        <div className="border border-zinc-300 bg-white p-8 shadow-sm md:p-12 lg:col-span-7">
          <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <label className="border-b-2 border-zinc-300 pb-4"><span className="mb-2 block font-mono text-sm font-bold">FULL NAME</span><input placeholder="John Doe" className="w-full bg-transparent outline-none" /></label>
              <label className="border-b-2 border-zinc-300 pb-4"><span className="mb-2 block font-mono text-sm font-bold">EMAIL ADDRESS</span><input type="email" placeholder="john@company.com" className="w-full bg-transparent outline-none" /></label>
            </div>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <label className="border-b-2 border-zinc-300 pb-4"><span className="mb-2 block font-mono text-sm font-bold">PROJECT TYPE</span><select className="w-full bg-transparent outline-none"><option>Industrial Complex</option><option>Luxury Residential</option><option>Commercial High-Rise</option><option>Infrastructure Restoration</option></select></label>
              <label className="border-b-2 border-zinc-300 pb-4"><span className="mb-2 block font-mono text-sm font-bold">ESTIMATED BUDGET</span><select className="w-full bg-transparent outline-none"><option>$1M - $5M</option><option>$5M - $20M</option><option>$20M - $100M</option><option>$100M+</option></select></label>
            </div>
            <label className="block border-b-2 border-zinc-300 pb-4"><span className="mb-2 block font-mono text-sm font-bold">PROJECT BRIEF</span><textarea rows={4} placeholder="Describe the scale and requirements of your project..." className="w-full resize-none bg-transparent outline-none" /></label>
            <button className="group inline-flex items-center gap-2 bg-gradient-to-r from-black to-zinc-800 px-16 py-5 font-mono text-sm font-bold uppercase tracking-[0.15em] text-white shadow-[0_12px_32px_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(0,0,0,0.45)]">
              SEND PROPOSAL
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </button>
          </form>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="h-full space-y-10 border border-zinc-300 bg-[#f6f3f2] p-10">
            <div>
              <h3 className="mb-6 border-b border-zinc-300 pb-2 font-display text-3xl font-semibold">Direct Lines</h3>
              <div className="space-y-8">
                <div className="flex items-start gap-4"><div className="flex h-10 w-10 items-center justify-center bg-black text-white"><Mail size={18} /></div><div><p className="font-mono text-sm font-bold">INQUIRIES</p><p className="text-[#4c4546]">projects@jaworks.construction</p></div></div>
                <div className="flex items-start gap-4"><div className="flex h-10 w-10 items-center justify-center bg-black text-white"><Phone size={18} /></div><div><p className="font-mono text-sm font-bold">GLOBAL HOTLINE</p><p className="text-[#4c4546]">+1 (800) JA-WORKS</p></div></div>
              </div>
            </div>
            <div>
              <h3 className="mb-6 border-b border-zinc-300 pb-2 font-display text-3xl font-semibold">HQ Command</h3>
              <div className="flex items-start gap-4"><div className="flex h-10 w-10 items-center justify-center bg-black text-white"><MapPin size={18} /></div><p className="text-[#4c4546]">88 Industrial Way, Sector 4<br />Chicago, IL 60601, USA</p></div>
            </div>
          </div>
          <div className="relative h-64 overflow-hidden border border-zinc-300">
            <img className="h-full w-full object-cover grayscale contrast-125 brightness-90 transition-transform duration-700 hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJ3didb9IY_6YLNLBiNAa2kNRrg_7D5-xQWjeTTJT7Rs1kPPfiVqIo6JZg7wJy38VaqXK46guT0IFscNZcRy270y3IbvV8fzM7h2qzCd_1QNly6j6kLJzuKqiatefMZAoIAvNHeR0eAyqDHbETz-WiV5jzHShoM7sVb20DRE50KVTkDuSUehxjw9oKle_Ipjlk845AEB1S_UMW2cop_7rt2RHyBCguC_F6mlJNMqMs41ciq_OV5p7jf5mUuoG31_eJf7YWkMgHXXw" alt="HQ map" />
          </div>
        </div>
      </section>
    </main>
  );
}

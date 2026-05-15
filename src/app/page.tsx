import Image from "next/image";
import Faq from "@/components/Faq";
import RatesCalculator from "@/components/RatesCalculator";
import FeatureCard from "@/components/FeatureCard";

export default function Home() {
  return (
    <div className="font-sans">
      {/* হিরো সেকশন - গভীর নীল গ্রেডিয়েন্ট */}
      <section id="hero" className="relative overflow-hidden bg-[linear-gradient(180deg,#071736_0%,#0b2a69_40%,#0a1030_100%)] text-white min-h-screen pt-16 flex items-center">
        <div className="absolute inset-0 pointer-events-none">
          <Image src="/assets/hero.jpg" alt="Hero background" fill className="object-cover opacity-70" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,20,40,0.0)_0%,rgba(10,16,48,0.6)_70%)]" />
          <div className="absolute inset-0" style={{backgroundImage:"radial-gradient(1px 1px at 25px 25px, rgba(255,255,255,0.25) 1px, transparent 1px)",backgroundSize:"50px 50px",opacity:0.15}} />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-xs text-white/90">
              <span>দ্রুত ও নিরাপদ</span>
            </div>
            <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
              প্রিয়জন এর কাছে ভালোবাসা পাঠান <span className="text-sky-300">🩵</span>
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-xl">
              বিশ্বব্যাপী ৫ লক্ষ+ গ্রাহকের সাথে যোগ দিন।
            </p>
           
            <div className="mt-6 flex items-center gap-2 text-white/80">
              <div className="flex items-center gap-1 text-yellow-400">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <span className="text-sm">৪.৮ স্টোর রেটিং</span>
            </div>
          </div>
          <div className="relative">
            <RatesCalculator />
          </div>
        </div>
      </section>

      <section className="relative bg-neutral-50 min-h-screen flex items-center justify-center">
        {/* decorative corner images */}
        <div className="absolute inset-0">
          <Image src="/assets/1.avif" alt="" width={256} height={256} className="absolute top-6 left-4 sm:top-8 sm:left-8 w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-52 lg:h-52 rounded-full object-cover shadow-2xl ring-4 ring-white/70 transition-transform duration-300 ease-out hover:scale-110 select-none" />
          <Image src="/assets/2.avif" alt="" width={256} height={256} className="absolute top-6 right-4 sm:top-8 sm:right-8 w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-52 lg:h-52 rounded-full object-cover shadow-2xl ring-4 ring-white/70 transition-transform duration-300 ease-out hover:scale-110 select-none" />
          <Image src="/assets/3.avif" alt="" width={256} height={256} className="absolute bottom-6 left-4 sm:bottom-8 sm:left-8 w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-52 lg:h-52 rounded-full object-cover shadow-2xl ring-4 ring-white/70 transition-transform duration-300 ease-out hover:scale-110 select-none" />
          <Image src="/assets/4.avif" alt="" width={256} height={256} className="absolute bottom-6 right-4 sm:bottom-8 sm:right-8 w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-52 lg:h-52 rounded-full object-cover shadow-2xl ring-4 ring-white/70 transition-transform duration-300 ease-out hover:scale-110 select-none" />
        </div>
        {/* কেন্দ্রের টেক্সট */}
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-neutral-900">
            বিশ্বব্যাপী <span className="text-sky-600">৫,০০,০০০+</span> গ্রাহকের বিশ্বস্ত
          </h2>
          <p className="mt-4 text-lg text-neutral-700">যুক্তরাষ্ট্র, যুক্তরাজ্য, ইইউ, আফ্রিকা এবং এশিয়া জুড়ে তাৎক্ষণিক, সাশ্রয়ী এবং নিরাপদ ট্রান্সফার।</p>
          <a href="/nala.apk" download="nala.apk" className="mt-6 inline-flex rounded-full bg-sky-600 text-white px-6 py-3 text-sm font-medium">NALA ডাউনলোড করুন</a>
        </div>
      </section>

      {/* Two-row feature layout */}
      <section className="py-16 sm:py-24 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Left: Text block with decorative floating cards */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">পরিবারের কাছে টাকা পাঠান</h2>
              <p className="mt-4 text-neutral-700 max-w-prose">প্রিয়জনের কাছে রেমিট্যান্স পাঠানো এখন আরও সহজ এবং নিরাপদ।</p>
              <p className="mt-3 text-neutral-700 max-w-prose">NALA অ্যাপ দিয়ে প্রিয়জনের কাছে দ্রুত টাকা পাঠান।</p>
              <div className="mt-8 relative h-80 sm:h-96">
                {/* halo */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-64 w-64 sm:h-72 sm:w-72 rounded-full bg-sky-100/60 blur-0" />
                </div>
                {/* top pill */}
                <div className="absolute left-1/2 -translate-x-1/2 top-10 rounded-2xl bg-white shadow-xl ring-1 ring-black/5 px-4 py-3 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-sky-700">💙</span>
                  <span className="text-sm text-neutral-800">মায়ের কাছে পাঠানো হয়েছে ✅</span>
                </div>
                {/* middle card */}
                <div className="absolute left-1/2 -translate-x-1/2 top-28 sm:top-32 w-[320px] sm:w-[360px] rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 px-5 py-4 flex items-center gap-3">
                  <Image src="/assets/1.avif" alt="Friend avatar" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
                  <div className="flex-1">
                    <div className="font-medium text-neutral-900">NALA বন্ধুদের কাছে পাঠান</div>
                    <div className="mt-1 text-xs text-neutral-600">যোগাযোগ নির্বাচন করুন</div>
                  </div>
                  <span className="text-xl">👋</span>
                </div>
                {/* bottom pill */}
                <div className="absolute left-1/2 -translate-x-1/2 bottom-6 w-[280px] rounded-2xl bg-white shadow-xl ring-1 ring-black/5 px-4 py-3 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-sky-700">💙</span>
                  <span className="text-sm text-neutral-800">সবচেয়ে ভালো বন্ধুর কাছ থেকে $১০০ পেয়েছেন!</span>
                </div>
              </div>
            </div>

            {/* Right: Feature card */}
            <div>
              <div className="rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-sky-100 flex items-center justify-center ring-1 ring-sky-200">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7 text-sky-700">
                      <path d="M4 14l4-4 4 4 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-neutral-900">সর্বোচ্চ এক্সচেঞ্জ রেট</h3>
                    <p className="mt-2 text-neutral-700">আপনার কষ্টার্জিত টাকা দেশে পাঠান সর্বোচ্চ রেটে।</p>
                    <p className="mt-2 text-neutral-800"><span className="font-semibold">প্রতিদিন ১০,০০,০০০ টাকা পর্যন্ত পাঠান</span> — যেকোনো সময়, আপনার ফোন থেকে।</p>
                  </div>
                </div>
              </div>
              {/* Desktop-only: Stay in Control card stacked under the right card */}
              <div className="hidden md:block mt-6 rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 p-6 sm:p-8">
                <h3 className="text-2xl font-semibold tracking-tight text-neutral-900">পূর্ণ নিয়ন্ত্রণে থাকুন</h3>
                <p className="mt-2 text-neutral-700">রিয়েল-টাইম আপডেট এবং তাৎক্ষণিক নোটিফিকেশন দিয়ে প্রতিটি ট্রান্সফার ট্র্যাক করুন।</p>
              </div>
            </div>
          </div>

          {/* Mobile-only full-width: Stay in Control card */}
          <div className="md:hidden mt-10 sm:mt-12 rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 p-6 sm:p-8">
            <h3 className="text-2xl font-semibold tracking-tight text-neutral-900">পূর্ণ নিয়ন্ত্রণে থাকুন</h3>
            <p className="mt-2 text-neutral-700 max-w-3xl">রিয়েল-টাইম আপডেট এবং তাৎক্ষণিক নোটিফিকেশন দিয়ে প্রতিটি ট্রান্সফার ট্র্যাক করুন।</p>
          </div>
        </div>
      </section>

     

      {/* Download section */}
      <section className="py-16 sm:py-24 bg-[#071736] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Large phone mockup with real screenshot */}
            <div className="relative mx-auto w-full max-w-md aspect-[9/19]">
              <div className="absolute inset-0 rounded-[3rem] bg-neutral-900 shadow-2xl" />
              <div className="absolute left-3 right-3 top-4 bottom-4 rounded-[2.5rem] bg-black overflow-hidden">
                <Image src="/assets/phone_1.png" alt="NALA app screenshot" fill className="object-cover" />
              </div>
            </div>

            {/* Right: Heading, CTA */}
            <div>
              <h2 className="text-4xl sm:text-5xl font-semibold leading-tight">NALA ডাউনলোড করুন!</h2>
              <a href="/nala.apk" download="nala.apk" className="mt-10 inline-flex items-center gap-2 rounded-full bg-sky-500 hover:bg-sky-400 px-8 py-3 text-base font-medium shadow-lg transition">
                <span>ডাউনলোড</span>
                <Image src="/assets/logo_3.svg" alt="NALA" width={54} height={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">প্রায়শই জিজ্ঞাসিত প্রশ্ন</h2>
          <div className="mt-6">
            <Faq />
          </div>
        </div>
      </section>

      
    </div>
  );
}

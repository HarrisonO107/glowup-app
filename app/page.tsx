type ProgressMetric = {
  readonly label: string;
  readonly value: number;
};

const glowMetrics: ReadonlyArray<ProgressMetric> = [
  { label: "Hydration", value: 72 },
  { label: "Radiance", value: 88 },
  { label: "Clarity", value: 65 },
  { label: "Texture", value: 81 },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFF9F0] font-sans overflow-x-hidden">

      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
        <span className="text-2xl font-black tracking-tight text-[#FF4D8D]">maxxi✦</span>
        <button className="bg-[#FF4D8D] text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-[#e6437d] transition-colors">
          Try for free
        </button>
      </nav>

      {/* Hero */}
      <section className="hero-gradient max-w-6xl mx-auto px-6 pt-14 pb-16 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 bg-[#FFE8F3] text-[#FF4D8D] text-sm font-semibold px-4 py-2 rounded-full mb-8">
          ✨ AI-powered glow-up advisor
        </div>

        <h1 className="text-6xl md:text-7xl font-black text-[#1A1A2E] leading-tight tracking-tight max-w-4xl mb-5">
          Your personal{" "}
          <span className="text-[#FF4D8D] relative inline-block">
            glow-up
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
              <path d="M2 8C50 3 100 10 150 6C200 2 250 9 298 5" stroke="#FFB3D4" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </span>{" "}
          starts here
        </h1>

        <p className="text-lg md:text-xl text-gray-400 font-normal max-w-xl mb-8 leading-relaxed">
          Upload your photo and unlock your best angles — personalised beauty, skincare, and style built around your unique features.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button className="bg-[#FF4D8D] text-white text-lg font-bold px-8 py-4 rounded-full hover:bg-[#e6437d] transition-all hover:scale-105 hover:shadow-xl hover:shadow-pink-200 shadow-lg shadow-pink-200">
            Get my glow-up plan →
          </button>
          <span className="text-sm text-gray-400">Free · No sign up needed</span>
        </div>

        {/* Trust microcopy */}
        <div className="flex items-center gap-3 mt-5">
          <div className="flex items-center">
            <div className="w-7 h-7 rounded-full bg-pink-300 border-2 border-white" />
            <div className="w-7 h-7 rounded-full bg-purple-300 border-2 border-white -ml-2" />
            <div className="w-7 h-7 rounded-full bg-amber-300 border-2 border-white -ml-2" />
          </div>
          <p className="text-sm text-gray-400">
            <span className="text-gray-600 font-semibold">2,400+</span> people already glowing
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {[
            { icon: "💆‍♀️", label: "Skincare routine", sub: "Personalised for you" },
            { icon: "✨", label: "AI face analysis", sub: "In seconds" },
            { icon: "💄", label: "Makeup tips", sub: "For your features" },
          ].map(({ icon, label, sub }) => (
            <div
              key={label}
              className="flex items-center gap-3 bg-white rounded-2xl px-5 py-3 shadow-md border border-gray-50"
            >
              <span className="text-2xl">{icon}</span>
              <div className="text-left">
                <p className="font-bold text-sm text-gray-800">{label}</p>
                <p className="text-xs text-gray-400">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Product Preview */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <p className="text-center text-sm text-gray-400 mb-6 font-medium">Here&apos;s what your personalised report looks like</p>
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-pink-50 overflow-hidden">

          {/* Browser chrome */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100 bg-gray-50/80">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <span className="text-xs text-gray-400 font-medium mx-auto pr-14">
              Your Glow-Up Report — maxxi AI
            </span>
          </div>

          {/* Three columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">

            {/* Face Analysis */}
            <div className="p-7">
              <p className="text-xs font-bold text-[#FF4D8D] uppercase tracking-widest mb-4">
                Face Analysis
              </p>
              <ul className="space-y-3">
                {[
                  { trait: "Face Shape", value: "Heart" },
                  { trait: "Skin Type", value: "Combination" },
                  { trait: "Undertone", value: "Warm Golden" },
                  { trait: "Best Feature", value: "Cheekbones" },
                ].map(({ trait, value }) => (
                  <li key={trait} className="flex justify-between items-center text-sm py-1">
                    <span className="text-gray-400">{trait}</span>
                    <span className="font-semibold text-gray-800 bg-[#FFF9F0] px-3 py-1 rounded-full text-xs">{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Morning Routine */}
            <div className="p-7">
              <p className="text-xs font-bold text-[#FF4D8D] uppercase tracking-widest mb-4">
                Morning Routine
              </p>
              <ol className="space-y-3 list-none">
                {[
                  "Gentle foaming cleanser",
                  "Vitamin C serum",
                  "SPF 50 moisturiser",
                  "Tinted lip balm",
                ].map((step, i) => (
                  <li key={step} className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="w-6 h-6 rounded-full bg-[#FFE8F3] text-[#FF4D8D] font-bold text-xs flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* Glow Potential */}
            <div className="p-7">
              <p className="text-xs font-bold text-[#FF4D8D] uppercase tracking-widest mb-4">
                Glow Potential
              </p>
              <ul className="space-y-4">
                {glowMetrics.map(({ label, value }) => (
                  <li key={label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-gray-500">{label}</span>
                      <span className="font-semibold text-gray-800">{value}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#FF4D8D] to-[#FF8AC4] rounded-full"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#FF4D8D] font-bold text-sm uppercase tracking-widest mb-3">How it works</p>
            <h2 className="text-4xl md:text-5xl font-black text-[#1A1A2E]">Three steps to your best self</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_32px_1fr_32px_1fr] gap-4 md:gap-0 items-center">

            {/* Step 01 */}
            <div className="bg-[#FFF9F0] rounded-3xl p-8 flex flex-col items-start h-full">
              <div className="flex items-center gap-3 w-full mb-5">
                <span className="text-xs font-bold text-[#FF4D8D] uppercase tracking-widest shrink-0">Step 01</span>
                <span className="flex-1 h-px bg-[#FFB3D4]" />
              </div>
              <div className="w-14 h-14 bg-[#FF4D8D] rounded-2xl flex items-center justify-center text-2xl mb-5">
                📸
              </div>
              <h3 className="text-xl font-black text-[#1A1A2E] mb-3">Upload your photo</h3>
              <p className="text-gray-500 leading-[1.7] text-sm">
                Take a selfie or upload a photo. Our AI analyses your unique facial features in seconds.
              </p>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex justify-center items-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="#FFB3D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Step 02 — emphasized */}
            <div className="relative bg-gradient-to-br from-[#FF4D8D] to-[#FF8AC4] rounded-3xl p-10 flex flex-col items-start ring-4 ring-pink-200 ring-offset-2">
              <span className="absolute top-4 right-4 bg-white text-[#FF4D8D] text-xs font-bold px-3 py-1 rounded-full">
                ✦ Core feature
              </span>
              <div className="flex items-center gap-3 w-full mb-5">
                <span className="text-xs font-bold text-white/70 uppercase tracking-widest shrink-0">Step 02</span>
                <span className="flex-1 h-px bg-white/30" />
              </div>
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl mb-5">
                🤖
              </div>
              <h3 className="text-xl font-black text-white mb-3">AI does the work</h3>
              <p className="text-white/80 leading-[1.7] text-sm">
                Our AI identifies your face shape, best features, skin type, and builds your personalised plan.
              </p>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex justify-center items-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="#FFB3D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Step 03 */}
            <div className="bg-[#FFF9F0] rounded-3xl p-8 flex flex-col items-start h-full">
              <div className="flex items-center gap-3 w-full mb-5">
                <span className="text-xs font-bold text-[#FF4D8D] uppercase tracking-widest shrink-0">Step 03</span>
                <span className="flex-1 h-px bg-[#FFB3D4]" />
              </div>
              <div className="w-14 h-14 bg-[#FF4D8D] rounded-2xl flex items-center justify-center text-2xl mb-5">
                💅
              </div>
              <h3 className="text-xl font-black text-[#1A1A2E] mb-3">Get your glow-up plan</h3>
              <p className="text-gray-500 leading-[1.7] text-sm">
                Receive tailored skincare, makeup, hair, and style tips made specifically for you.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#FF4D8D] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready to glow up? ✨</h2>
          <p className="text-pink-100 text-lg mb-10">Join thousands of girls already on their glow-up journey.</p>
          <button className="bg-white text-[#FF4D8D] text-lg font-black px-8 py-4 rounded-full hover:scale-105 transition-all shadow-xl">
            Start for free →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A2E] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-2xl font-black text-[#FF4D8D]">maxxi✦</span>
          <p className="text-gray-500 text-sm">Your AI-powered glow-up advisor</p>
          <p className="text-gray-600 text-sm">© 2026 Maxxi. All rights reserved.</p>
        </div>
      </footer>

    </main>
  );
}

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
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-24 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 bg-[#FFE8F3] text-[#FF4D8D] text-sm font-semibold px-4 py-2 rounded-full mb-8">
          ✨ AI-powered glow-up advisor
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-[#1A1A2E] leading-tight max-w-4xl mb-6">
          Your personal{" "}
          <span className="text-[#FF4D8D] relative inline-block">
            glow-up
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
              <path d="M2 8C50 3 100 10 150 6C200 2 250 9 298 5" stroke="#FFB3D4" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </span>{" "}
          starts here
        </h1>

        <p className="text-lg md:text-xl text-gray-500 max-w-xl mb-10 leading-relaxed">
          Upload your photo and get a personalised beauty, skincare, and style plan crafted just for your unique features.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button className="bg-[#FF4D8D] text-white text-lg font-bold px-8 py-4 rounded-full hover:bg-[#e6437d] transition-all hover:scale-105 shadow-lg shadow-pink-200">
            Get my glow-up plan →
          </button>
          <span className="text-sm text-gray-400">Free · No sign up needed</span>
        </div>

        {/* Floating badges */}
        <div className="relative mt-16 w-full max-w-2xl h-48 hidden md:block">
          <div className="absolute left-0 top-4 bg-white rounded-2xl shadow-lg px-5 py-3 flex items-center gap-3">
            <span className="text-3xl">💆‍♀️</span>
            <div className="text-left">
              <p className="font-bold text-sm text-gray-800">Skincare routine</p>
              <p className="text-xs text-gray-400">Personalised for you</p>
            </div>
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bg-white rounded-2xl shadow-lg px-5 py-3 flex items-center gap-3">
            <span className="text-3xl">✨</span>
            <div className="text-left">
              <p className="font-bold text-sm text-gray-800">AI face analysis</p>
              <p className="text-xs text-gray-400">In seconds</p>
            </div>
          </div>
          <div className="absolute right-0 top-4 bg-white rounded-2xl shadow-lg px-5 py-3 flex items-center gap-3">
            <span className="text-3xl">💄</span>
            <div className="text-left">
              <p className="font-bold text-sm text-gray-800">Makeup tips</p>
              <p className="text-xs text-gray-400">For your features</p>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#FFF9F0] rounded-3xl p-8 flex flex-col items-start">
              <div className="w-14 h-14 bg-[#FF4D8D] rounded-2xl flex items-center justify-center text-2xl mb-6">
                📸
              </div>
              <span className="text-xs font-bold text-[#FF4D8D] uppercase tracking-widest mb-2">Step 01</span>
              <h3 className="text-xl font-black text-[#1A1A2E] mb-3">Upload your photo</h3>
              <p className="text-gray-500 leading-relaxed">Take a selfie or upload a photo. Our AI analyses your unique facial features in seconds.</p>
            </div>

            <div className="bg-[#FFF0F7] rounded-3xl p-8 flex flex-col items-start">
              <div className="w-14 h-14 bg-[#FF4D8D] rounded-2xl flex items-center justify-center text-2xl mb-6">
                🤖
              </div>
              <span className="text-xs font-bold text-[#FF4D8D] uppercase tracking-widest mb-2">Step 02</span>
              <h3 className="text-xl font-black text-[#1A1A2E] mb-3">AI does the work</h3>
              <p className="text-gray-500 leading-relaxed">Our AI identifies your face shape, best features, skin type, and builds your personalised plan.</p>
            </div>

            <div className="bg-[#FFF9F0] rounded-3xl p-8 flex flex-col items-start">
              <div className="w-14 h-14 bg-[#FF4D8D] rounded-2xl flex items-center justify-center text-2xl mb-6">
                💅
              </div>
              <span className="text-xs font-bold text-[#FF4D8D] uppercase tracking-widest mb-2">Step 03</span>
              <h3 className="text-xl font-black text-[#1A1A2E] mb-3">Get your glow-up plan</h3>
              <p className="text-gray-500 leading-relaxed">Receive tailored skincare, makeup, hair, and style tips made specifically for you.</p>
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

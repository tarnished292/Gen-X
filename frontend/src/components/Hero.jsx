import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";

export default function Hero({ onOpenChat }) {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-10 pt-12 md:pt-20 pb-16">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-[#eeeafd] text-[#7660c6] rounded-full px-4 py-2 text-xs font-semibold mb-7">
            <Sparkles size={14} />
            YOUR EVERYDAY SHOPPING DESTINATION
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-[-0.06em] leading-[1.05]">
            Good things.
            <br />
            <span className="text-[#8975db]">Better living.</span>
          </h1>

          <p className="text-gray-500 mt-6 text-base md:text-lg max-w-md leading-relaxed">
            Discover products you'll love, at prices that make sense.
            Shopping made simple, right here in Nepal.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href="#shop"
              className="bg-[#25251f] text-white px-7 py-4 rounded-full text-sm font-semibold hover:bg-black flex items-center gap-3"
            >
              Explore collection <ArrowRight size={17} />
            </a>

            <button
              onClick={onOpenChat}
              className="border border-gray-300 px-6 py-4 rounded-full text-sm font-semibold hover:bg-white"
            >
              Talk to AI
            </button>
          </div>

          <div className="flex gap-7 mt-12">
            <div>
              <p className="text-xl font-bold">500+</p>
              <p className="text-xs text-gray-500 mt-1">Happy customers</p>
            </div>
            <div>
              <p className="text-xl font-bold">50+</p>
              <p className="text-xs text-gray-500 mt-1">Products</p>
            </div>
            <div>
              <p className="text-xl font-bold">24/7</p>
              <p className="text-xs text-gray-500 mt-1">AI assistance</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
            alt="Modern retail store"
            className="w-full h-[420px] md:h-[520px] object-cover rounded-[2rem]"
          />

          <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur rounded-2xl p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">Shopping made easier</p>
              <p className="font-bold mt-1">Meet your AI shopping assistant.</p>
            </div>
            <button
              onClick={onOpenChat}
              className="bg-[#8975db] text-white p-3 rounded-full"
              aria-label="Open AI assistant"
            >
              <MessageCircle size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

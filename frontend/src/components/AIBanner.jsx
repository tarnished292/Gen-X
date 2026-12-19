import { ArrowRight, Bot, Sparkles } from "lucide-react";

export default function AIBanner({ onOpenChat }) {
  return (
    <section id="about" className="bg-[#26251f] text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-[#c5b7ff] text-xs font-bold tracking-widest">
            <Sparkles size={16} /> MEET YOUR SHOPPING COMPANION
          </div>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-5 leading-tight">
            Questions?
            <br />
            We've got an AI for that.
          </h2>

          <p className="text-gray-400 mt-5 leading-relaxed max-w-md">
            From checking stock to understanding delivery options, our intelligent
            assistant helps customers get answers without waiting for a human response.
          </p>

          <button
            onClick={onOpenChat}
            className="mt-8 bg-[#8975db] px-6 py-4 rounded-full text-sm font-semibold flex items-center gap-3 hover:bg-[#7762c7]"
          >
            Chat with Sajilo AI <ArrowRight size={17} />
          </button>
        </div>

        <div className="bg-[#35342e] border border-white/10 rounded-3xl p-6 md:p-8">
          <div className="flex items-center gap-3 border-b border-white/10 pb-5">
            <div className="bg-[#8975db] p-3 rounded-xl">
              <Bot size={23} />
            </div>
            <div>
              <p className="font-semibold">Sajilo AI Assistant</p>
              <p className="text-xs text-emerald-400 mt-1">Online · Available 24/7</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="bg-[#45443c] p-4 rounded-2xl rounded-tl-sm text-sm max-w-[85%]">
              Namaste! How can I help you today?
            </div>
            <div className="bg-[#8975db] p-4 rounded-2xl rounded-tr-sm text-sm max-w-[85%] ml-auto">
              Do you deliver to Pokhara?
            </div>
            <div className="bg-[#45443c] p-4 rounded-2xl rounded-tl-sm text-sm max-w-[85%]">
              Yes! We deliver across Nepal. Pokhara orders usually take 3–5 business days.
            </div>
          </div>

          <button
            onClick={onOpenChat}
            className="w-full mt-7 bg-white text-[#26251f] py-4 rounded-xl text-sm font-bold hover:bg-gray-200"
          >
            Try the AI assistant
          </button>
        </div>
      </div>
    </section>
  );
}

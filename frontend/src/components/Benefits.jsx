import { Truck, ShieldCheck, Headphones } from "lucide-react";

const benefits = [
  { icon: Truck, title: "Delivery across Nepal", text: "Convenient delivery service" },
  { icon: ShieldCheck, title: "Secure payments", text: "eSewa, Khalti and COD" },
  { icon: Headphones, title: "AI-powered assistance", text: "Here to help, anytime" },
];

export default function Benefits() {
  return (
    <section className="border-y border-black/5 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {benefits.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-4">
            <Icon className="text-[#8975db]" size={25} />
            <div>
              <p className="text-sm font-bold">{title}</p>
              <p className="text-xs text-gray-500 mt-1">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

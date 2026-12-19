export default function Footer() {
  return (
    <footer className="bg-[#faf9f6] px-5 md:px-10 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-6">
        <div>
          <h2 className="text-2xl font-black">
            sajilo<span className="text-[#8975db]">.</span>
          </h2>
          <p className="text-xs text-gray-500 mt-2">
            Smart shopping. Smarter assistance.
          </p>
        </div>
        <p className="text-xs text-gray-500 self-end">
          © 2026 Sajilo Store. Hackathon demonstration only.
        </p>
      </div>
    </footer>
  );
}

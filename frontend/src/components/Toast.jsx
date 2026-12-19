import { X } from "lucide-react";

const tones = { info: "bg-night", success: "bg-emerald-700", error: "bg-red-700" };

export default function Toast({ toast, onDismiss }) {
  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4">
      {toast && (
        <div className={`pointer-events-auto flex max-w-md items-start gap-3 rounded-lg px-4 py-3 text-sm text-white shadow-lg ${tones[toast.tone] ?? tones.info}`}>
          <span>{toast.text}</span>
          <button onClick={onDismiss} aria-label="Dismiss message" className="mt-0.5 opacity-80 hover:opacity-100">
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

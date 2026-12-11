import { Volume2, VolumeX } from "lucide-react";
import { setSound, useSound } from "../../lib/sound";

export default function SoundToggle() {
  const on = useSound();
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-pressed={on}
      aria-label="Interface sound"
      title={on ? "Sound on" : "Sound off"}
      onClick={() => setSound(!on)}
    >
      {on ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
    </button>
  );
}

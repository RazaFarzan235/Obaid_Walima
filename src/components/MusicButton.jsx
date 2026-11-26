import { Volume2, VolumeX } from 'lucide-react';

/** Fixed mute/unmute button (top-right). */
export default function MusicButton({ muted, onToggle }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex gap-2">
      <button
        type="button"
        onClick={onToggle}
        aria-label={muted ? 'Unmute music' : 'Mute music'}
        className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors h-10 w-10 border border-primary/50 text-primary-foreground bg-primary hover:bg-primary/90 backdrop-blur-sm shadow-gold [&_svg]:size-4 [&_svg]:shrink-0"
      >
        {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
    </div>
  );
}

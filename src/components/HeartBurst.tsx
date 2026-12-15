import type { CSSProperties } from 'react';
import { Heart } from 'lucide-react';

/** Gold hearts flying out from the centre. Give it a new key to play it again. */
export default function HeartBurst({ size = 70 }: { size?: number }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-10">
      {Array.from({ length: 9 }, (_, i) => {
        const angle = (i / 9) * Math.PI * 2;
        const reach = size * (i % 2 ? 1 : 0.65);
        return (
          <Heart
            key={i}
            className="burst absolute -ml-2 -mt-2 h-4 w-4 fill-gold-400 text-gold-700"
            style={{ '--dx': `${Math.cos(angle) * reach}px`, '--dy': `${Math.sin(angle) * reach}px` } as CSSProperties}
          />
        );
      })}
    </span>
  );
}

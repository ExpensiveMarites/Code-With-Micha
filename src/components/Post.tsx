import { type ReactNode, useEffect, useState } from 'react';
import { Check, Heart, Pin, Share2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Avatar from './Avatar';
import HeartBurst from './HeartBurst';

const STORAGE_KEY = 'liked-posts';

function readLikes(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

interface Props {
  id: string;
  /** The small line under the name, such as the date or type of project. */
  meta: string;
  pinned?: boolean;
  tone?: 'white' | 'emerald';
  /** Raise this number to like the post from outside, such as by double-tapping a photo. */
  likeSignal?: number;
  children: ReactNode;
  /** Extra buttons, shown after Like and Share. */
  actions?: ReactNode;
}

export default function Post({ id, meta, pinned, tone = 'white', likeSignal = 0, children, actions }: Props) {
  const [liked, setLiked] = useState(() => readLikes().includes(id));
  const [bursts, setBursts] = useState(0);
  const [shared, setShared] = useState(false);

  const setLike = (like: boolean) => {
    const others = readLikes().filter((item) => item !== id);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(like ? [...others, id] : others));
    } catch {
      // Private browsing can block storage. The heart still works until the page closes.
    }
    setLiked(like);
    if (like) setBursts((count) => count + 1);
  };

  useEffect(() => {
    if (likeSignal) setLike(true);
    // Only a new double-tap should trigger this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [likeSignal]);

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      window.prompt('Copy this link', url);
    }
  };

  return (
    <article id={id} className={`post card tone-${tone} !rounded-none sm:!rounded-2xl`}>
      <header className="flex items-center gap-3 px-5 pt-4">
        <Avatar />
        <div className="min-w-0 leading-tight">
          <p className="font-bold">{PROFILE.name}</p>
          <p className="mt-0.5 text-sm text-soft">{meta}</p>
        </div>
        {pinned && (
          <p className="ml-auto flex items-center gap-1.5 text-sm font-semibold text-soft">
            <Pin className="h-4 w-4" aria-hidden="true" /> Pinned
          </p>
        )}
      </header>

      {children}

      <footer className="mx-5 mt-4 flex flex-wrap items-center gap-x-1 gap-y-2 border-t border-line py-2">
        <button type="button" onClick={() => setLike(!liked)} aria-pressed={liked} className="-ml-3 flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold hover:bg-current/10">
          <span className="relative">
            {bursts > 0 && <HeartBurst key={bursts} size={46} />}
            <Heart key={String(liked)} className={`h-5 w-5 ${liked ? 'pop fill-gold-400 text-gold-400' : ''}`} />
          </span>
          {liked ? 'Liked' : 'Like'}
        </button>
        <button type="button" onClick={share} className="flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold hover:bg-current/10">
          {shared ? <Check className="h-5 w-5" /> : <Share2 className="h-5 w-5" />}
          <span aria-live="polite">{shared ? 'Link copied' : 'Share'}</span>
        </button>
        {actions && <div className="ml-auto flex gap-2">{actions}</div>}
      </footer>
    </article>
  );
}

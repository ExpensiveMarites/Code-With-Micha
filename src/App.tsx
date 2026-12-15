import { useEffect, useState } from 'react';
import Intro from './components/Intro';
import Navigation from './components/Navigation';
import ProfileHeader from './components/ProfileHeader';
import Stories from './components/Stories';
import StoryViewer from './components/StoryViewer';
import Feed, { type View } from './components/Feed';
import Sidebar from './components/Sidebar';

export default function App() {
  const [view, setView] = useState<View>('all');
  const [tag, setTag] = useState<string | null>(null);
  const [story, setStory] = useState<number | null>(null);

  // Opens the right post when someone follows a shared link.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  const scrollTo = (id: string) => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());

  const show = (next: View) => {
    setTag(null);
    setView(next);
    scrollTo(next === 'all' ? 'top' : 'feed');
  };
  const showTag = (next: string) => {
    setView('all');
    setTag(next);
    scrollTo('feed');
  };
  const message = () => {
    setTag(null);
    setView('all');
    scrollTo('contact');
  };

  return (
    <div id="top" className="mx-auto grid overflow-x-clip max-w-[76rem] md:grid-cols-[4.5rem_minmax(0,1fr)] md:gap-6 md:px-5 lg:grid-cols-[4.5rem_minmax(0,38rem)_minmax(0,1fr)] xl:grid-cols-[14rem_minmax(0,38rem)_minmax(0,1fr)]">
      <Intro />
      <Navigation view={tag ? null : view} onShow={show} onMessage={message} />
      <main className="min-w-0 pb-24 md:py-5">
        <ProfileHeader onMessage={message} />
        <Stories onOpen={setStory} />
        <Feed view={view} tag={tag} onShow={show} onTag={showTag} onClearTag={() => setTag(null)} onStory={setStory} />
      </main>
      <Sidebar activeTag={tag} onTag={showTag} onMessage={message} />
      {story !== null && <StoryViewer start={story} onClose={() => setStory(null)} />}
    </div>
  );
}

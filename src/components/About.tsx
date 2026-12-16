import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../data/portfolioData';
import portrait from '../assets/profile-cutout.webp';

const INTRO =
  'I’m Micha, a full-stack developer from Cavite. I design the screens, write the server code and set up the database, so one person can take your idea all the way to a working product.';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative z-10 rounded-t-[2rem] bg-white md:rounded-t-[3rem]">
      <div className="mx-auto max-w-[76rem] px-5 pb-16 pt-24 md:px-10 md:py-28">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_18rem] lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div className="order-2 md:order-1">
            <h2 id="about-title" className="sr-only">
              About
            </h2>
            <p className="text-[clamp(1.35rem,2.5vw,2.1rem)] font-medium leading-snug tracking-tight">
              {INTRO.split(' ').map((word, i) => (
                <span key={i}>
                  <span className="word">{word}</span>{' '}
                </span>
              ))}
            </p>
            <p className="mt-6 max-w-[38rem] leading-relaxed text-soft">
              I use AI to speed up routine coding and debugging. I decide the structure, and I’m responsible for the result.
            </p>
          </div>
          <div className="portrait order-1 w-44 overflow-hidden rounded-[2rem] bg-gold md:order-2 md:w-full">
            <img src={portrait} alt="Portrait of Michaela Joyce Raquin" width={870} height={859} className="w-full pt-6" />
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <h3 className="sr-only">Experience</h3>
          {EXPERIENCE.map((job, i) => (
            <div key={job.org} className={`reveal grid gap-6 border-t border-ink/15 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12 ${i ? 'mt-12' : ''}`}>
              <div>
                {i === 0 && (
                  <p aria-hidden="true" className="mb-2 text-xl font-semibold">
                    Experience
                  </p>
                )}
                <p className="text-soft">{job.period}</p>
              </div>
              <div>
                <h4 className="text-lg font-semibold">{job.title}</h4>
                <p className="text-soft">{job.org}</p>
                <ul className="mt-4 space-y-2 leading-relaxed">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 grid gap-6 border-t border-ink/15 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
          <h3 className="text-xl font-semibold">Skills</h3>
          <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title}>
                <dt className="font-semibold">{group.title}</dt>
                <dd className="mt-1 leading-relaxed text-soft">{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal mt-12 grid gap-6 border-t border-ink/15 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
          <h3 className="text-xl font-semibold">Education</h3>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {EDUCATION.map((item) => (
              <li key={item.title}>
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-soft">{[item.org, item.period].filter(Boolean).join(', ')}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

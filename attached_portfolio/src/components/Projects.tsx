import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { MOCK_MOVIES, GENRES } from '../data/movies';
import { Github, ExternalLink, Play, Search, Film, X, Star, Calendar, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import { ProjectItem, TMDBMovie } from '../types';

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  
  // Movie Sandbox states
  const [showSandbox, setShowSandbox] = useState(false);
  const [movieQuery, setMovieQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [activeMovie, setActiveMovie] = useState<TMDBMovie | null>(MOCK_MOVIES[0]);
  const [trailerId, setTrailerId] = useState<string | null>(null); // video player modal state

  // Filter and search live movie streaming sandbox (Simulating TMDB API)
  const filteredMovies = useMemo(() => {
    return MOCK_MOVIES.filter((movie) => {
      const matchesGenre = selectedGenre === 'All' || movie.genres.includes(selectedGenre);
      const matchesSearch = movie.title.toLowerCase().includes(movieQuery.toLowerCase()) || 
                            movie.overview.toLowerCase().includes(movieQuery.toLowerCase());
      return matchesGenre && matchesSearch;
    });
  }, [movieQuery, selectedGenre]);

  return (
    <section id="projects" className="relative py-28 px-4 md:px-8 bg-[#020205] overflow-hidden">
      
      {/* Decorative grids */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute bottom-1/4 left-12 w-80 h-80 bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Head description */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-mono text-xs text-purple-400 tracking-[0.3em] uppercase block mb-3">// WORK ARCHIVE & DEPLOYMENTS</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Cinematic <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 text-glow-purple">Web Systems</span>
            </h2>
          </div>
          <div className="max-w-md text-gray-400 text-sm leading-relaxed font-mono">
            Each project encapsulates strict software engineering discipline integrated with polished visuals. Click the Streamer demo to run the sandbox live.
          </div>
        </div>

        {/* Primary Projects Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {PROJECTS_DATA.map((project) => {
            const isHovered = hoveredProject === project.id;
            const isMovie = project.id === 'movie-streaming';

            return (
              <motion.div
                key={project.id}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden relative group backdrop-blur-md shadow-2xl flex flex-col h-full hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all"
              >
                {/* Visual mouse-tracking glow replacement overlay */}
                <span className="absolute inset-0 bg-gradient-to-tr from-purple-500/0 via-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                {/* Card Banner Image */}
                <div className="h-56 w-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0724] via-transparent to-transparent z-10" />
                  <motion.img
                    src={project.bannerUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 z-20 px-2.5 py-1 bg-[#020205]/85 border border-white/10 rounded-md font-mono text-[9px] uppercase tracking-wider text-cyan-300">
                    {project.type}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-xl font-display font-bold text-white mb-2.5 group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-xs leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Tech Chips */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.map((chip, idx) => (
                        <span key={idx} className="font-mono text-[10px] text-cyan-300 bg-cyan-950/20 border border-cyan-800/20 px-2 py-0.5 rounded">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Core Metrics footer indicator in card */}
                  {project.stats && (
                    <div className="grid grid-cols-3 gap-2 border-t border-purple-500/10 pt-4 mb-6 text-center">
                      {project.stats.map((stat, idx) => (
                        <div key={idx}>
                          <span className="text-[10px] font-mono text-gray-500 block">{stat.label}</span>
                          <span className="text-xs font-mono font-bold text-white">{stat.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Operational Buttons */}
                  <div className="flex items-center gap-3 mt-auto">
                    {isMovie ? (
                      <button
                        onClick={() => setShowSandbox(true)}
                        className="flex-grow px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-black rounded-lg font-mono text-xs font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 group cursor-pointer shadow-md hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-all"
                      >
                        <Play className="w-3.5 h-3.5 fill-black" />
                        <span>LAUNCH STREAMER</span>
                      </button>
                    ) : (
                      <a
                        href={project.demoUrl}
                        className="flex-grow px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-lg font-mono text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>LIVE PREVIEW</span>
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white/5 border border-white/10 hover:border-purple-400 rounded-lg text-gray-400 hover:text-white transition-all cursor-pointer"
                      title="View GitHub Source"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>


        {/* ========================================================= */}
        {/* LAUNCHED LIVE MOVIE STREAMING PROTO / TMDB SIMULATION SANDBOX */}
        {/* ========================================================= */}
        <AnimatePresence>
          {showSandbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-12 bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-2xl shadow-[0_0_80px_rgba(34,211,238,0.1)] relative"
            >
              {/* Head close triggers */}
              <div className="flex items-center justify-between border-b border-purple-500/20 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400">
                    <Film className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-white font-display font-bold text-lg md:text-xl flex items-center gap-2">
                      CineVerse Sandbox (TMDB API Intercept Live Node)
                    </h3>
                    <p className="text-[10px] font-mono text-purple-400 uppercase tracking-widest hidden sm:block">
                      Fully Integrated Interactive Movie Client inside portfolio
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSandbox(false)}
                  className="p-2 bg-purple-500/10 border border-purple-500/20 text-purple-300 hover:text-white rounded-full cursor-pointer hover:bg-purple-500/20 transition-all font-mono text-xs flex items-center gap-1.5"
                >
                  <X className="w-4 h-4" /> <span>SHUTDOWN UNIT</span>
                </button>
              </div>

              {/* Dynamic Sandbox Layout (Movie Hero block + movie slider) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left side in Sandbox: Selected Movie Big projection view */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                  
                  {activeMovie ? (
                    <div 
                      className="relative h-[250px] sm:h-[400px] w-full rounded-2xl overflow-hidden flex items-end p-6 md:p-8 border border-white/5 transition-all duration-500"
                    >
                      {/* Giant movie backdrop banner underlay */}
                      <div className="absolute inset-0">
                        <div className="absolute inset-0 bg-gradient-to-t from-[#06021e] via-black/40 to-black/10 z-10" />
                        <img 
                          src={activeMovie.backdropUrl} 
                          alt={activeMovie.title} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content Projection details inside search-hero */}
                      <div className="relative z-10 max-w-xl text-left">
                        <div className="flex flex-wrap items-center gap-2.5 mb-2.5 font-mono text-[10px]">
                          <span className="px-2 py-0.5 bg-yellow-500/25 border border-yellow-500/50 text-yellow-300 rounded font-bold flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400" /> {activeMovie.rating}
                          </span>
                          <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-300 rounded flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {activeMovie.releaseDate}
                          </span>
                          <span className="text-gray-400">{activeMovie.genres.join(' | ')}</span>
                        </div>

                        <h4 className="text-2xl sm:text-4xl font-display font-black text-white mb-3 tracking-tight">
                          {activeMovie.title}
                        </h4>

                        <p className="text-gray-300 text-xs leading-normal mb-5 line-clamp-2 sm:line-clamp-3">
                          {activeMovie.overview}
                        </p>

                        {/* Playing the actual Trailer movie Modal */}
                        <button
                          onClick={() => setTrailerId(activeMovie.videoUrl)}
                          className="px-6 py-2.5 bg-[#e11d48] hover:bg-[#f43f5e] text-white font-mono text-xs font-semibold uppercase tracking-wider rounded-lg flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-[0_0_15px_rgba(225,29,72,0.4)]"
                        >
                          <Play className="w-4 h-4 fill-white" />
                          <span>WATCH MOVIE TRAILER</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="h-[250px] sm:h-[400px] bg-[#0c0724] rounded-2xl flex items-center justify-center border border-dashed border-purple-500/20 text-gray-400 font-mono text-xs">
                      SELECT A CINEMATIC NODE FROM THE SLIDER BELOW TO PROJECT.
                    </div>
                  )}
                </div>

                {/* Right side in Sandbox: Live Search, Genre filters & movie listings */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                  
                  {/* Local Live Search bar inside streamer */}
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400/60" />
                    <input
                      type="text"
                      placeholder="Search simulation database..."
                      value={movieQuery}
                      onChange={(e) => setMovieQuery(e.target.value)}
                      className="w-full bg-[#020205] border border-white/10 focus:border-cyan-400 text-white placeholder-gray-500 text-xs font-mono rounded-xl pl-10 pr-4 py-3 outline-none transition-all"
                    />
                  </div>

                  {/* Sandbox genre horizontal checklist */}
                  <div className="flex flex-wrap gap-1.5 pb-2 border-b border-white/10">
                    {GENRES.map((g) => (
                      <button
                        key={g}
                        onClick={() => setSelectedGenre(g)}
                        className={`text-[10px] font-mono px-2.5 py-1 rounded transition-all cursor-pointer ${
                          selectedGenre === g 
                            ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-200'
                            : 'bg-white/5 text-gray-400 hover:text-white border border-transparent hover:border-white/10'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>

                  {/* Filtered Movies horizontal list */}
                  <div className="flex flex-col gap-3 max-h-[250px] overflow-y-auto pr-1">
                    {filteredMovies.length > 0 ? (
                      filteredMovies.map((movie) => {
                        const isActive = activeMovie?.id === movie.id;
                        return (
                          <div
                            key={movie.id}
                            onClick={() => setActiveMovie(movie)}
                            className={`p-2.5 bg-[#0a0a1a]/60 hover:bg-[#15152a]/80 border rounded-xl flex items-center gap-3 cursor-pointer transition-all ${
                              isActive ? 'border-cyan-400 bg-cyan-500/10 shadow-[0_0_10px_rgba(34,211,238,0.2)]' : 'border-white/5 hover:border-white/10'
                            }`}
                          >
                            <img 
                              src={movie.posterUrl} 
                              alt={movie.title} 
                              referrerPolicy="no-referrer"
                              className="w-10 h-14 object-cover rounded-lg"
                            />
                            <div className="flex-grow text-left">
                              <h5 className="text-xs font-display font-bold text-white leading-tight">
                                {movie.title}
                              </h5>
                              <p className="text-[10px] font-mono text-purple-400 mt-1">{movie.genres[0]} • ⭐ {movie.rating}</p>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-[10px] font-mono text-gray-500 text-center py-6">
                        No movie simulation matches search parameters. Try writing &quot;Silicon&quot; or &quot;Neon&quot;.
                      </p>
                    )}
                  </div>

                </div>

              </div>

              {/* Bottom Sandbox stats indicating code parameters */}
              <div className="mt-8 border-t border-purple-500/20 pt-4 flex flex-wrap gap-6 text-[10px] font-mono text-gray-500">
                <p>SIMULATION LAYER: <span className="text-emerald-400 font-bold">ACTIVE</span></p>
                <p>MOCKING TMDB FETCH LATENCY: <span className="text-white">12ms</span></p>
                <p>RESPONSIVE CONTROLS: <span className="text-cyan-400">100% READY</span></p>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* ========================================================= */}
      {/* VIDEO PLAYER TRAILER MODAL */}
      {/* ========================================================= */}
      <AnimatePresence>
        {trailerId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div className="w-full max-w-4xl bg-[#020205] border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.25)] relative">
              
              {/* Head details in Video Modal */}
              <div className="p-4 bg-[#0a0a1a] border-b border-white/5 flex justify-between items-center text-white">
                <span className="font-mono text-xs text-rose-500 tracking-wider flex items-center gap-1.5 font-bold uppercase">
                  <span className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-pulse" /> CINEMATIC PROJECTION ENGINE
                </span>
                <button
                  onClick={() => setTrailerId(null)}
                  className="p-1 px-3 bg-white/5 border border-white/10 hover:border-red-500 hover:bg-red-500 hover:text-white rounded-lg text-xs font-mono tracking-wider transition-all cursor-pointer"
                >
                  CLOSE PROJECTION
                </button>
              </div>

              {/* Embedded safe sandbox Video Frame */}
              <div className="aspect-video w-full bg-black">
                <iframe
                  title=" ट्रेलर प्रोजेक्ट"
                  className="w-full h-full border-0"
                  src={`https://www.youtube.com/embed/${trailerId}?autoplay=1`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Footer advice */}
              <div className="p-3 bg-[#03000d] font-mono text-[10px] text-gray-500 text-center uppercase">
                Now streaming a custom high fidelity synthwave/sci-fi simulation node directly into parent container.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

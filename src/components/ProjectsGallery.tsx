import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Grid, Star, ExternalLink, Github, Terminal, ArrowRight, ArrowDownUp, AlertCircle, FileCode } from "lucide-react";
import { STATIC_PROJECTS, Project, BIO_DATA } from "../types";

export default function ProjectsGallery() {
  const [githubRepos, setGithubRepos] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorState, setErrorState] = useState<string | null>(null);

  // User filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"stars" | "name" | "featured">("featured");

  // Fetch from GitHub on component load
  useEffect(() => {
    async function fetchRepos() {
      try {
        setLoading(true);
        const response = await fetch(`https://api.github.com/users/${BIO_DATA.githubUser}/repos?sort=updated&per_page=100`);
        if (!response.ok) {
          throw new Error("GitHub API rate limits or connection issue. Loading verified local project snapshots.");
        }
        const data = await response.json();
        
        // Map data from GitHub format to our structured interface
        const formattedRepos: Project[] = data
          .filter((repo: any) => !repo.fork) // ONLY show original projects
          .map((repo: any) => ({
            id: String(repo.id),
            name: repo.name,
            description: repo.description || "A professional software project developed and managed via git version control.",
            html_url: repo.html_url,
            homepage: repo.homepage || "",
            topics: repo.topics && repo.topics.length > 0 
              ? repo.topics 
              : [repo.language || "HTML5", "CSS3", "JavaScript"],
            stargazers_count: repo.stargazers_count || 0,
            language: repo.language || "JavaScript",
            isFeatured: repo.stargazers_count > 0 || repo.name.toLowerCase().includes("portfolio") || repo.name.toLowerCase().includes("todo")
          }));

        // Merge with static metadata to ensure rich descriptions and high-fidelity project listings
        const merged: Project[] = [];
        
        // Add static ones with priority
        STATIC_PROJECTS.forEach(staticProj => {
          // Check if already fetched from github by name
          const match = formattedRepos.find(r => r.name.toLowerCase() === staticProj.name.toLowerCase() || r.html_url.toLowerCase().includes(staticProj.id.toLowerCase()));
          if (match) {
            merged.push({
              ...match,
              description: staticProj.description || match.description,
              topics: [...new Set([...staticProj.topics, ...match.topics])],
              isFeatured: staticProj.isFeatured
            });
          } else {
            merged.push(staticProj);
          }
        });

        // Add remaining original repositories from GitHub
        formattedRepos.forEach(repo => {
          const alreadyAdded = merged.some(m => m.name.toLowerCase() === repo.name.toLowerCase() || m.html_url === repo.html_url);
          if (!alreadyAdded) {
            merged.push(repo);
          }
        });

        setGithubRepos(merged);
      } catch (err: any) {
        console.warn("GitHub API fetch warning:", err);
        setErrorState(err.message || "Failed to load public repositories from GitHub. Using fallbacks.");
        // Fall back entirely to the rich curated static projects
        setGithubRepos(STATIC_PROJECTS);
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
  }, []);

  // Compute all unique tags/topics for filtering (e.g. JS, CSS, React)
  const allTags = ["All", "JavaScript", "HTML", "CSS", "UI", "Portfolio"];

  // Filter projects list
  const filteredProjects = githubRepos.filter((project) => {
    // Matching Search Query
    const nameMatch = project.name.toLowerCase().includes(searchQuery.toLowerCase());
    const descMatch = project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const queryMatch = nameMatch || descMatch;

    if (!queryMatch) return false;

    // Matching Selected Tag
    if (selectedTag === "All") return true;
    
    const tagQuery = selectedTag.toLowerCase();
    
    // Check main language or array topics
    const langMatch = project.language?.toLowerCase() === tagQuery;
    const topicMatch = project.topics.some(t => t.toLowerCase().includes(tagQuery));
    
    // Support abbreviation maps
    if (tagQuery === "js") return langMatch || topicMatch || project.topics.some(t => t.toLowerCase() === "javascript");
    if (tagQuery === "ui") return project.topics.some(t => t.toLowerCase().includes("ui") || t.toLowerCase().includes("design") || t.toLowerCase().includes("figma"));

    return langMatch || topicMatch;
  });

  // Sort filtered list
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortBy === "stars") {
      return (b.stargazers_count || 0) - (a.stargazers_count || 0);
    }
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }
    // "featured" first, then standard projects
    const aFeat = a.isFeatured ? 1 : 0;
    const bFeat = b.isFeatured ? 1 : 0;
    if (bFeat !== aFeat) return bFeat - aFeat;
    
    return (b.stargazers_count || 0) - (a.stargazers_count || 0);
  });

  return (
    <section className="py-20 bg-zinc-900/10 border-b border-zinc-900 relative">
      <div className="absolute top-[40%] right-[3%] w-[280px] h-[280px] rounded-full bg-emerald-500/[0.02] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-mono rounded-md mb-3">
              <Grid size={13} className="text-emerald-400" />
              <span>Responsive Gallery Showcase</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
              My Professional <span className="text-emerald-400">Project Catalog</span>
            </h2>
            <p className="mt-2 text-zinc-400 text-sm sm:text-base max-w-2xl font-sans">
              Live GitHub repository synchronization: custom mini-apps, vanilla web layouts, and interactive UI creations fetched directly from my GitHub profile <b>({BIO_DATA.githubUser})</b>.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <a 
              href={BIO_DATA.githubUrl} 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-900 hover:bg-zinc-850 hover:text-white border border-zinc-800 hover:border-zinc-700 text-zinc-300 font-mono text-xs rounded-lg transition-all"
            >
              <Github size={15} className="text-emerald-400" />
              <span>ZombieP99 on GitHub</span>
            </a>
          </div>
        </div>

        {/* Dynamic Warning if fell back (not severe, just informational) */}
        {errorState && (
          <div className="mb-6 p-4 bg-zinc-900/40 border border-zinc-800/80 rounded-xl flex items-center justify-between text-xs font-mono text-zinc-400 gap-3">
            <div className="flex items-center gap-2">
              <AlertCircle size={14} className="text-zinc-550 flex-shrink-0" />
              <span>Offline snapshot loaded. Displaying Yousef's verified professional portfolio & JS projects.</span>
            </div>
            <span className="hidden sm:inline text-zinc-600">Local fallback active</span>
          </div>
        )}

        {/* Toolbar & Controls Panel */}
        <div className="bg-zinc-950 border border-zinc-850 p-5 rounded-2xl mb-8 flex flex-col md:flex-row gap-4 items-center justify-between backdrop-blur-md">
          {/* Quick Search */}
          <div className="relative w-full md:max-w-xs">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800/80 focus:border-emerald-500/50 rounded-lg text-xs sm:text-sm text-white placeholder-zinc-500 outline-none transition-all font-sans"
            />
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 justify-center w-full md:w-auto">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1.5 text-xs font-mono font-medium rounded-lg border transition-all cursor-pointer ${
                  selectedTag === tag
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                    : "border-transparent bg-transparent text-zinc-400 hover:text-white"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2 self-stretch md:self-auto justify-between border-t border-zinc-900 pt-3 md:pt-0 md:border-none">
            <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
              <ArrowDownUp size={13} className="text-zinc-500" />
              <span>Sort:</span>
            </div>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="py-1.5 pl-2 pr-8 bg-zinc-900 border border-zinc-800 text-xs font-mono rounded-lg text-zinc-200 focus:outline-none focus:border-emerald-500/30"
            >
              <option value="featured">Featured Status</option>
              <option value="stars">Stargazers Index</option>
              <option value="name">Repository Tag Alphabetical</option>
            </select>
          </div>
        </div>

        {/* Gallery Grid */}
        <AnimatePresence mode="popLayout">
          {sortedProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 bg-zinc-900/10 border border-dashed border-zinc-800/80 rounded-2xl"
            >
              <FileCode size={36} className="mx-auto text-zinc-600 mb-3" />
              <h4 className="text-zinc-300 font-semibold text-base font-sans">No matches found</h4>
              <p className="text-zinc-500 text-xs font-mono mt-1">Try modifying your search query or reset your tag filter tabs</p>
              <button
                onClick={() => { setSearchQuery(""); setSelectedTag("All"); }}
                className="mt-4 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-xs font-mono rounded-lg transition-all cursor-pointer"
              >
                Reset Search Filters
              </button>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {sortedProjects.map((project: Project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  className="bg-zinc-950/60 border border-zinc-850 hover:border-zinc-700 p-6 rounded-xl flex flex-col justify-between transition-all group relative overflow-hidden"
                >
                  {/* Highlight card element if highlighted */}
                  {project.isFeatured && (
                    <div className="absolute top-0 right-0">
                      <div className="bg-emerald-500/10 text-emerald-400 border-l border-b border-emerald-555/20 font-mono text-[9px] font-bold uppercase py-1 px-2.5 rounded-bl-lg tracking-wider">
                        ★ Featured App
                      </div>
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* Folder / Tech Language Header */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-semibold px-2 py-0.5 bg-emerald-950/20 border border-emerald-500/10 rounded">
                        {project.language || "HTML / CSS"}
                      </span>
                      
                      {project.stargazers_count !== undefined && project.stargazers_count > 0 && (
                        <div className="flex items-center gap-1 text-xs font-mono text-zinc-500">
                          <Star size={12} className="text-amber-400 fill-amber-400/20" />
                          <span>{project.stargazers_count}</span>
                        </div>
                      )}
                    </div>

                    {/* Project Title */}
                    <div className="space-y-1">
                      <h3 className="text-base sm:text-lg font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors font-sans leading-tight">
                        {project.name.replace(/-/g, " ")}
                      </h3>
                      
                      {/* Sub-URL repo naming for validation checks */}
                      <span className="text-[10px] font-mono text-zinc-600 block truncate">
                        {project.html_url.replace("https://", "")}
                      </span>
                    </div>

                    {/* Project Description */}
                    <p className="text-zinc-400 text-xs sm:text-sm font-sans leading-relaxed min-h-[60px] line-clamp-3">
                      {project.description}
                    </p>

                    {/* Topics Row */}
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {project.topics.slice(0, 4).map((topic, tIdx) => (
                        <span 
                          key={topic + tIdx} 
                          className="text-[10px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-850 px-2 py-0.5 rounded"
                        >
                          {topic.toLowerCase()}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Links at base */}
                  <div className="flex items-center gap-4 pt-6 border-t border-zinc-900/60 mt-6 relative z-10">
                    <a
                      href={project.html_url}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="text-xs font-mono font-medium text-zinc-400 hover:text-white transition-all flex items-center gap-1"
                    >
                      <Github size={13} className="text-emerald-400" />
                      <span>Source Code</span>
                    </a>

                    {project.homepage ? (
                      <a
                        href={project.homepage}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="text-xs font-mono font-medium text-zinc-400 hover:text-white transition-all flex items-center gap-1"
                      >
                        <ExternalLink size={13} className="text-emerald-400" />
                        <span>Live Preview</span>
                      </a>
                    ) : (
                      <span className="text-[10px] font-mono text-zinc-600 italic">
                        Local-first code
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

import { motion, AnimatePresence } from 'motion/react';
import { Section, Card, Button } from '../ui/Layout';
import { TRANSLATED_PROJECTS, COMPACT_SKILLS } from '@/src/constants';
import { ProjectCategory } from '@/src/types';
import { ExternalLink, Filter, X, Check } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/src/lib/utils';
import { useLanguage } from '@/src/lib/LanguageContext';

export function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" subtitle={t('about.subtitle')} title={t('about.title')}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-square max-w-md w-full mx-auto lg:mx-0 group"
        >
          <div className="absolute inset-0 bg-slate-900/50 border border-slate-800 rounded-3xl backdrop-blur-sm shadow-xl shadow-cyan-500/5 -rotate-3 group-hover:rotate-0 transition-transform duration-700" />
          <div className="relative h-full w-full rounded-2xl overflow-hidden bg-slate-900 p-4 border border-slate-800">
            <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-500 p-1">
              <img
                src="/images/christiansaccani.jpeg"
                alt="Christian Saccani"
                className="w-full h-full rounded-2xl object-cover grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 bg-slate-950"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          <p className="text-xl md:text-2xl font-light leading-relaxed text-white">
            {t('about.p1')}
          </p>
          <p className="text-base md:text-lg leading-relaxed text-slate-400">
            {t('about.p2')}
          </p>
          <p className="text-base md:text-lg leading-relaxed text-slate-400">
            {t('about.p3')}
          </p>

          <div className="pt-6 border-t border-slate-800/80">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">
              {t('about.skillsLabel')}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-400">
              {COMPACT_SKILLS.map((skill, idx) => (
                <span key={skill} className="inline-flex items-center gap-3">
                  <span className="text-slate-300 font-medium">{skill}</span>
                  {idx < COMPACT_SKILLS.length - 1 && (
                    <span aria-hidden="true" className="text-slate-700">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Projects() {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  const categories: { id: 'All' | ProjectCategory; label: string }[] = [
    { id: 'All', label: t('projects.all') },
    { id: 'Web Development', label: t('projects.webDev') },
    { id: 'Business Automation', label: t('projects.automation') },
  ];

  const getCategoryLabel = (cat: ProjectCategory) => {
    if (cat === 'Web Development') return t('projects.webDev');
    return t('projects.automation');
  };

  const projects = TRANSLATED_PROJECTS[language];

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(filter));

  return (
    <Section id="projects" subtitle={t('projects.subtitle')} title={t('projects.title')}>
      {/* Filtering Bar */}
      <div className="flex flex-wrap items-center gap-3 mb-12 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-2 text-slate-500 mr-2">
          <Filter size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">
            {t('projects.filterLabel')}:
          </span>
        </div>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={cn(
              'text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-lg transition-all duration-300 cursor-pointer whitespace-nowrap',
              filter === cat.id
                ? 'bg-cyan-500 text-slate-950'
                : 'text-slate-400 hover:text-white bg-slate-900/50 border border-slate-800'
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <Card
            key={project.id}
            className="group flex flex-col hover:bg-slate-800/50 cursor-pointer"
            onClick={() => setSelectedImage(project.image)}
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0 opacity-85"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent transition-colors duration-500" />
            </div>

            <div className="p-8 flex flex-col flex-grow">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-cyan-400 mb-3">
                {project.categories.map((cat, idx) => (
                  <span key={cat} className="inline-flex items-center gap-2">
                    <span>{getCategoryLabel(cat)}</span>
                    {idx < project.categories.length - 1 && (
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                {project.description}
              </p>

              <ul className="space-y-2 mb-6">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check size={13} className="text-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-4 mb-8 pt-6 border-t border-slate-800 flex-grow">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                    {t('projects.problemLabel')}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {project.problemSolved}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                    {t('projects.resultLabel')}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {project.results}
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button size="md" variant="outline" className="w-full">
                    {t('projects.visitWebsite')} <ExternalLink size={14} />
                  </Button>
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-xl p-4 lg:p-10 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-7xl max-h-full w-full h-fit flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="fixed bottom-8 right-8 lg:absolute lg:top-0 lg:right-0 lg:-top-12 lg:-right-12 p-3 bg-white/20 lg:bg-white/10 hover:bg-white text-white hover:text-black rounded-full transition-all duration-300 z-[101] shadow-2xl backdrop-blur-md border border-white/10"
                aria-label="Close image preview"
              >
                <X size={18} className="lg:w-6 lg:h-6" />
              </button>
              <img
                src={selectedImage}
                alt="Selected project"
                className="w-full h-auto max-h-[95vh] lg:max-h-[85vh] object-contain rounded-xl shadow-2xl border border-slate-800 rotate-90 lg:rotate-0 scale-[1.4] md:scale-[1.1] lg:scale-100"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {filteredProjects.length === 0 && (
        <div className="py-20 text-center text-neutral-600">
          <p className="text-xl font-light tracking-widest uppercase">
            {t('projects.empty')}
          </p>
        </div>
      )}
    </Section>
  );
}

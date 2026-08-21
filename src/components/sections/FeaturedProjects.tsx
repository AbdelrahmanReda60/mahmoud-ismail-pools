'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { projectsData } from '@/data/projects';
import { Project, ProjectCategory } from '@/types';
import { useTranslation } from '@/lib/i18n';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectLightbox } from '@/components/interactive/ProjectLightbox';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Eye, MapPin, Wrench, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FeaturedProjects() {
  const { locale, t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: t('projects.filterAll') },
    { id: 'pools', label: t('projects.filterPools') },
    { id: 'fountains', label: t('projects.filterFountains') },
    { id: 'mechanical', label: t('projects.filterMechanical') },
    { id: 'contracting', label: t('projects.filterContracting') },
  ];

  const filteredProjects =
    activeCategory === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 lg:py-28 bg-slate-900 text-slate-100 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag={t('projects.tag')}
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200',
                activeCategory === cat.id
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30 scale-105'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="card-hover group cursor-pointer rounded-3xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl flex flex-col"
            >
              {/* Cover Image */}
              <div className="relative h-60 w-full overflow-hidden bg-slate-900">
                <Image
                  src={project.coverImage}
                  alt={project.title[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="card-hover-image object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                {/* Category Badge */}
                <div className="absolute top-3.5 start-3.5">
                  <Badge variant="cyan" className="text-[11px] backdrop-blur-md bg-slate-950/80 border-cyan-500/40 uppercase">
                    {project.category}
                  </Badge>
                </div>

                {/* Hover Quick Action Indicator */}
                <div className="absolute inset-0 bg-cyan-950/40 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] flex items-center justify-center transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-cyan-600 text-white flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                    <Eye className="w-6 h-6" />
                  </div>
                </div>

                {/* Photo Count Pill */}
                {project.gallery.length > 1 && (
                  <div className="absolute bottom-3 end-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-[11px] text-slate-200 border border-white/10 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{project.gallery.length}</span>
                  </div>
                )}
              </div>

              {/* Project Card Content */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors leading-snug">
                    {project.title[locale]}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {project.description[locale]}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
                  {project.location && (
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                      <span>{project.location[locale]}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Wrench className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span className="truncate">{project.role[locale]}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Lightbox */}
      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

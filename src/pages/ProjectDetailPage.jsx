import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, Cpu, Activity, Layers, Code2, X } from 'lucide-react';
import { cmsService } from '../lib/cmsService';
import { useAuth } from '../context/AuthContext';
import CircuitBackground from '../components/visuals/CircuitBackground';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { isAdmin } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [zoomImage, setZoomImage] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const data = await cmsService.getProjectBySlug(slug, isAdmin);
        if (mounted) setProject(data);
      } catch (err) {
        console.error(err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [slug, isAdmin]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#04070D] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#04070D] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <Cpu className="w-12 h-12 text-slate-600" />
        <h1 className="text-2xl font-bold font-display text-white">Project Not Found</h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-400/15 border border-cyan-400/40 text-cyan-300 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </div>
    );
  }

  const artifacts = [
    {
      title: 'Architecture Diagram',
      url: project.architecture_diagram_url,
      icon: Layers,
    },
    {
      title: 'Simulation Waveforms',
      url: project.waveform_url,
      icon: Activity,
    },
    {
      title: 'RTL Schematic / Code Screenshot',
      url: project.rtl_screenshot_url,
      icon: Code2,
    },
  ].filter((a) => Boolean(a.url));

  return (
    <div className="min-h-screen bg-[#04070D] text-slate-100 relative">
      <CircuitBackground />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-mono text-cyan-300 hover:text-cyan-200"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Projects
        </Link>

        <header className="glass-panel rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="px-3 py-1 rounded-lg text-xs font-mono uppercase bg-cyan-400/15 border border-cyan-400/35 text-cyan-300">
              {project.category}
            </span>

            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition-colors"
              >
                <Github className="w-4 h-4 text-cyan-300" />
                <span>View Repository on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-display text-white">
            {project.title}
          </h1>

          <p className="text-base text-slate-300 leading-relaxed">{project.short_description}</p>

          <div className="flex flex-wrap gap-2">
            {(project.technologies || []).map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-[#04070D] border border-slate-700 text-cyan-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {project.thumbnail_url && (
          <div className="glass-panel rounded-2xl overflow-hidden">
            <img
              src={project.thumbnail_url}
              alt={project.title}
              className="w-full max-h-[420px] object-cover cursor-zoom-in"
              onClick={() => setZoomImage({ title: project.title, url: project.thumbnail_url })}
            />
          </div>
        )}

        <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold font-display text-white">
            Engineering & Architecture Overview
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line">
            {project.full_description || project.short_description}
          </p>
        </section>

        {artifacts.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xl font-bold font-display text-white">
              Hardware Artifacts, Diagrams & Waveforms
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {artifacts.map((art, idx) => {
                const Icon = art.icon;
                return (
                  <div key={idx} className="glass-panel rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase text-cyan-300">
                      <Icon className="w-4 h-4" />
                      <span>{art.title}</span>
                    </div>
                    <img
                      src={art.url}
                      alt={art.title}
                      onClick={() => setZoomImage(art)}
                      className="w-full max-h-[480px] object-contain rounded-xl bg-[#04070D] border border-slate-800 cursor-zoom-in"
                    />
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {zoomImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomImage(null)}
        >
          <button
            type="button"
            className="absolute top-5 right-5 p-2 rounded-lg bg-slate-800 text-white"
            onClick={() => setZoomImage(null)}
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={zoomImage.url}
            alt={zoomImage.title}
            className="max-w-full max-h-[90vh] object-contain rounded-xl"
          />
        </div>
      )}
    </div>
  );
}

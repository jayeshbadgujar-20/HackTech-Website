"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Images,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { TiltCard } from "./TiltCard";

export function ProjectCard({ project }: { project: ProjectItem }) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const hasGallery = Boolean(project.gallery && project.gallery.length > 0);
  const galleryImages = project.gallery || [project.image];

  useEffect(() => {
    if (!galleryOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGalleryOpen(false);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % galleryImages.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [galleryOpen, galleryImages.length]);

  const accentStyle = {
    "--card-accent": "var(--accent-it)",
  } as CSSProperties;

  return (
    <>
      <TiltCard accentColor="var(--accent-it)" maxTilt={3.5}>
        <article
          style={accentStyle}
          className="luxury-card rounded-2xl overflow-hidden flex flex-col h-full group hover:!transform-none"
        >
          {/* Crisp static image frame (zero hover animation on image itself) */}
          <div className="relative z-10 aspect-[4/3] w-full overflow-hidden bg-[#061A20]">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="w-full h-full object-cover object-top"
              loading="lazy"
              decoding="async"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#05161B]/78 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-accent text-on-accent text-[10px] uppercase tracking-[0.16em] font-semibold">
                {project.year}
              </span>
              {project.isSample ? (
                <span className="px-3 py-1 rounded-full bg-[#05161B]/70 backdrop-blur-md text-[#E6F4F5] text-[10px] uppercase tracking-[0.16em] border border-white/20">
                  Sample Case Study
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full bg-[#05161B]/75 backdrop-blur-md text-[#5CD6E0] text-[10px] uppercase tracking-[0.16em] border border-[#5CD6E0]/40 font-semibold">
                  Live Project
                </span>
              )}
            </div>
          </div>

          <div className="relative z-10 p-6 flex flex-col flex-1">
            <p className="text-[11px] uppercase tracking-[0.16em] text-it font-semibold">
              {project.category}
            </p>
            <h3 className="mt-1.5 font-serif text-2xl text-fg leading-snug">
              {project.title}
            </h3>
            <p className="mt-2.5 text-sm text-fg-muted leading-relaxed flex-1">
              {project.shortDescription}
            </p>

            <div className="mt-5 pt-4 border-t border-border/60 flex flex-wrap gap-1.5">
              {project.deliverables.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-full glass-pill text-[11px] text-fg-muted"
                >
                  {item}
                </span>
              ))}
            </div>

            {(hasGallery || project.href) && (
              <div className="mt-5 pt-4 border-t border-border/60 flex flex-wrap items-center gap-2.5">
                {hasGallery && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(0);
                      setGalleryOpen(true);
                    }}
                    className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 rounded-full border border-border bg-surface/60 text-xs uppercase tracking-[0.12em] font-medium text-fg hover:border-accent hover:text-accent transition-colors duration-300 cursor-pointer"
                  >
                    <Images className="w-3.5 h-3.5" />
                    Screens ({galleryImages.length})
                  </button>
                )}
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 rounded-full bg-accent text-on-accent text-xs uppercase tracking-[0.12em] font-semibold hover:bg-accent-hover transition-colors duration-300"
                  >
                    {project.linkLabel || "Visit Live"}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </article>
      </TiltCard>

      {/* Clean Screenshot Lightbox Modal rendered via Portal to document.body
          so ancestor transforms/backdrop-filters never break fixed centering */}
      {mounted &&
        galleryOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} screenshots`}
            className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-[#05161B]/92 backdrop-blur-md"
            style={{ width: "100vw", height: "100dvh" }}
            onClick={() => setGalleryOpen(false)}
          >
            <div
              className="relative w-full max-w-4xl rounded-2xl bg-[#082027] border border-[#265965] shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-4 sm:px-5 py-3 border-b border-[#1F4A55] flex items-center justify-between gap-3 shrink-0">
                <div className="min-w-0">
                  <h4 className="font-serif text-lg sm:text-xl text-[#E6F4F5] truncate">
                    {project.title}
                  </h4>
                  <p className="text-xs text-[#9DC3C9]">
                    Screenshot {activeIndex + 1} of {galleryImages.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setGalleryOpen(false)}
                  aria-label="Close screenshots"
                  className="shrink-0 inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-full border border-[#265965] text-[#E6F4F5] hover:border-[#5CD6E0] hover:text-[#5CD6E0] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Active Image View */}
              <div className="relative flex-1 min-h-0 flex items-center justify-center bg-[#05161B] p-3 sm:p-5 overflow-hidden">
                <img
                  src={galleryImages[activeIndex]}
                  alt={`${project.title} screenshot ${activeIndex + 1}`}
                  className="max-h-[62dvh] sm:max-h-[66dvh] w-auto max-w-full object-contain rounded-lg border border-[#1F4A55]"
                />
                {galleryImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous screenshot"
                      onClick={() =>
                        setActiveIndex(
                          (prev) =>
                            (prev - 1 + galleryImages.length) %
                            galleryImages.length
                        )
                      }
                      className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#082027]/90 border border-[#265965] text-[#E6F4F5] hover:border-[#5CD6E0] hover:text-[#5CD6E0] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next screenshot"
                      onClick={() =>
                        setActiveIndex(
                          (prev) => (prev + 1) % galleryImages.length
                        )
                      }
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#082027]/90 border border-[#265965] text-[#E6F4F5] hover:border-[#5CD6E0] hover:text-[#5CD6E0] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              {galleryImages.length > 1 && (
                <div className="px-3 sm:px-5 py-2.5 sm:py-3 border-t border-[#1F4A55] flex items-center justify-start sm:justify-center gap-2 sm:gap-2.5 overflow-x-auto bg-[#071C21] shrink-0">
                  {galleryImages.map((src, idx) => (
                    <button
                      key={`${src}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Open screenshot ${idx + 1}`}
                      className={`shrink-0 w-14 h-10 sm:w-16 sm:h-12 rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                        idx === activeIndex
                          ? "border-[#5CD6E0] opacity-100"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

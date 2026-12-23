'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { IconType } from 'react-icons';
import { SiAnthropic, SiDatabricks } from 'react-icons/si';
import { certificationsData, Certification } from '@/lib/data';
import { ArrowUpRight, BadgeCheck, CalendarDays, ScanLine } from 'lucide-react';

const providerIcons: Record<string, IconType> = {
  Anthropic: SiAnthropic,
  Databricks: SiDatabricks,
};

function ProviderIcon({
  provider,
  initial,
  accent,
  className,
}: {
  provider: string;
  initial: string;
  accent: string;
  className: string;
}) {
  const Icon = providerIcons[provider];

  if (!Icon) {
    return <span className="font-mono text-xs font-bold tracking-tight text-ink">{initial}</span>;
  }

  return <Icon className={className} style={{ color: accent }} aria-hidden="true" />;
}

export default function Certifications() {
  const [providerFilter, setProviderFilter] = useState('All');
  const [active, setActive] = useState<Certification>(certificationsData[0]);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const visibleCredentials =
    providerFilter === 'All'
      ? certificationsData
      : certificationsData.filter((item) => item.provider === providerFilter);
  const providerFilters = [
    'All',
    ...Array.from(new Set(certificationsData.map((item) => item.provider))),
  ];

  const selectProvider = (filter: string) => {
    setProviderFilter(filter);
    const first =
      filter === 'All'
        ? certificationsData[0]
        : certificationsData.find((item) => item.provider === filter);
    if (first) setActive(first);
  };

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="py-24 md:py-32 border-t border-line/70 overflow-hidden"
    >
      <div className="container-custom">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div>
            <div className="mono-tag mb-3">Credentials</div>
            <h2 className="heading-display text-3xl sm:text-4xl md:text-5xl text-ink">
              Verified <span className="heading-serif-accent font-serif italic text-mute">knowledge.</span>
            </h2>
          </div>
          <p className="text-mute text-sm max-w-md">
            Formal study across AI agents, generative models, Claude, Bedrock, and the Model
            Context Protocol.
          </p>
        </div>

        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-5 transition-all duration-700 delay-100 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          {/* Credential reader */}
          <div className="lg:col-span-5">
            <div className="relative flex h-[560px] flex-col rounded-[32px] border border-line bg-paper text-ink p-5 sm:p-7 overflow-hidden shadow-[0_12px_42px_-24px_rgba(13,13,13,.18)]">
              <div
                className="absolute -right-28 -top-28 w-72 h-72 rounded-full blur-[1px]"
                style={{ background: `${active.accent}12` }}
              />
              <div className="absolute inset-0 opacity-[0.035]" style={{
                backgroundImage:
                  'linear-gradient(rgba(13,13,13,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(13,13,13,.8) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }} />

              <div className="relative z-10 flex shrink-0 items-center justify-between pb-5 border-b border-line">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.16em] text-mute">
                  <ScanLine className="w-3.5 h-3.5" />
                  Credential Viewer
                </div>
              </div>

              <div
                key={active.id}
                className="relative z-10 flex min-h-0 flex-1 flex-col animate-in fade-in duration-300 pt-5"
              >
                <div
                  data-lenis-prevent
                  className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1 pb-5"
                >
                  <div className="flex items-start justify-between gap-5">
                    <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 rounded-2xl border border-line bg-card p-2.5 flex items-center justify-center shadow-inner">
                      <ProviderIcon
                        provider={active.provider}
                        initial={active.providerInitial}
                        accent={active.accent}
                        className="h-full w-full"
                      />
                    </div>

                    <div className="relative w-20 h-20 shrink-0">
                      <div
                        className="absolute inset-0 rounded-full border border-dashed border-ink/20 animate-[spin_24s_linear_infinite]"
                      />
                      <div className="absolute inset-[7px] rounded-full border border-ink/10" />
                      <div
                        className="absolute inset-[15px] rounded-full flex items-center justify-center"
                        style={{ backgroundColor: active.accent }}
                      >
                        <BadgeCheck className="w-7 h-7 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-7">
                    <div
                      className="text-[10px] font-mono uppercase tracking-[0.18em]"
                      style={{ color: active.accent }}
                    >
                      {active.provider} · Academy
                    </div>
                    <h3 className="mt-3 max-w-[420px] text-2xl sm:text-[32px] font-bold leading-[1.08] tracking-[-0.035em]">
                      {active.name}
                    </h3>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {active.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-line bg-card/80 px-3 py-1.5 text-[10px] font-mono text-ink-2"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 border-t border-line pt-4">
                  <div className="mb-4">
                    <div>
                      <div className="flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-wider text-mute">
                        <CalendarDays className="w-3 h-3" />
                        Issued
                      </div>
                      <div className="mt-1.5 text-xs font-semibold text-ink">{active.issued}</div>
                    </div>
                  </div>
                  <a
                    href={active.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full items-center justify-between rounded-full bg-ink px-5 py-3.5 text-xs font-mono font-bold text-card transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <span>Open verification</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Credential archive */}
          <div className="lg:col-span-7">
            <div className="h-[560px] rounded-[32px] border border-line bg-card p-5 sm:p-7 flex flex-col overflow-hidden">
              <div className="flex shrink-0 flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line">
                <div className="flex items-center gap-3">
                  <div className="text-xs font-mono font-semibold text-ink">Credential Archive</div>
                  <div className="rounded-full bg-paper border border-line px-2.5 py-1 text-[10px] font-mono text-mute">
                    {String(visibleCredentials.length).padStart(2, '0')}
                  </div>
                </div>

                <div
                  aria-label="Filter certifications by provider"
                  className="flex w-full min-w-0 gap-1.5 overflow-x-auto scrollbar-none sm:w-auto sm:max-w-[65%]"
                  style={{ scrollbarWidth: 'none' }}
                >
                  {providerFilters.map((filter) => (
                    <button
                      key={filter}
                      onClick={() => selectProvider(filter)}
                      className={`shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-mono transition-all ${
                        providerFilter === filter
                          ? 'border-ink bg-ink text-card'
                          : 'border-line bg-paper text-mute hover:border-ink/30 hover:text-ink'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <div
                data-lenis-prevent
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1 pt-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {visibleCredentials.map((item, index) => {
                  const isActive = active.id === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActive(item)}
                      className={`group relative min-h-[186px] rounded-[22px] border p-5 text-left transition-all duration-300 ${
                        isActive
                          ? 'border-ink bg-paper shadow-[0_10px_30px_-18px_rgba(13,13,13,.45)] -translate-y-1'
                          : 'border-line bg-white hover:border-ink/30 hover:-translate-y-1'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className="flex min-w-0 items-center gap-2.5"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border bg-white p-1.5">
                            <ProviderIcon
                              provider={item.provider}
                              initial={item.providerInitial}
                              accent={item.accent}
                              className="h-full w-full"
                            />
                          </span>
                          <span className="truncate text-[10px] font-mono text-mute">
                            {item.provider}
                          </span>
                        </div>
                        <div
                          className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all ${
                            isActive
                              ? 'border-ink bg-ink text-card'
                              : 'border-line text-mute group-hover:border-ink/30'
                          }`}
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      <div className="mt-5">
                        <h3 className="mt-1.5 min-h-[44px] text-sm sm:text-[15px] font-bold leading-snug text-ink">
                          {item.archiveName}
                        </h3>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3">
                        <span className="text-[9px] font-mono text-mute">{item.issued}</span>
                      </div>
                    </button>
                  );
                })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

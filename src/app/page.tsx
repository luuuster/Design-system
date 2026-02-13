"use client";

import { Button } from "@/components/Button";
import type { ButtonVariant, ButtonSize } from "@/components/Button";

/* ---- Ícones inline (SVG) para não depender de lib externa ---- */

function HeartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

/* ---- Helpers ---- */

const variants: ButtonVariant[] = ["primary", "secondary", "outline", "ghost", "link", "destructive"];
const sizes: ButtonSize[] = ["sm", "md", "lg"];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-neutral-800 border-b border-neutral-200 pb-2">
        {title}
      </h2>
      {children}
    </section>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ---- Page ---- */

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-3 h-3 rounded-full bg-primary-50" />
            <p className="text-sm font-medium text-neutral-500 uppercase tracking-wider">
              Design System
            </p>
          </div>
          <h1 className="text-4xl font-bold text-neutral-900">
            Button Component
          </h1>
          <p className="text-lg text-neutral-500 mt-2">
            Componente base reutilizável — 6 variantes, 4 tamanhos, estados interativos
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-12 space-y-16">

        {/* 1. Variantes */}
        <Section title="Variantes">
          <p className="text-sm text-neutral-500">
            Cada variante comunica uma intenção de ação diferente.
          </p>
          <div className="flex flex-wrap items-center gap-3 p-6 bg-white rounded-lg border border-neutral-200">
            {variants.map((v) => (
              <Button key={v} variant={v}>
                {capitalize(v)}
              </Button>
            ))}
          </div>
        </Section>

        {/* 2. Tamanhos */}
        <Section title="Tamanhos">
          <p className="text-sm text-neutral-500">
            sm (14px) · md (16px) · lg (18px) · icon (40x40)
          </p>
          <div className="flex flex-wrap items-end gap-3 p-6 bg-white rounded-lg border border-neutral-200">
            {sizes.map((s) => (
              <Button key={s} size={s}>
                {s.toUpperCase()}
              </Button>
            ))}
            <Button size="icon" variant="outline" aria-label="Configurações">
              <SettingsIcon />
            </Button>
          </div>
        </Section>

        {/* 3. Estados */}
        <Section title="Estados">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Default */}
            <div className="p-6 bg-white rounded-lg border border-neutral-200 space-y-3">
              <h3 className="text-sm font-medium text-neutral-500">Default</h3>
              <div className="flex flex-wrap gap-3">
                <Button>Default</Button>
                <Button variant="secondary">Default</Button>
                <Button variant="destructive">Default</Button>
              </div>
            </div>

            {/* Disabled */}
            <div className="p-6 bg-white rounded-lg border border-neutral-200 space-y-3">
              <h3 className="text-sm font-medium text-neutral-500">Disabled</h3>
              <div className="flex flex-wrap gap-3">
                <Button disabled>Disabled</Button>
                <Button variant="secondary" disabled>Disabled</Button>
                <Button variant="outline" disabled>Disabled</Button>
                <Button variant="ghost" disabled>Disabled</Button>
                <Button variant="link" disabled>Disabled</Button>
                <Button variant="destructive" disabled>Disabled</Button>
              </div>
            </div>

            {/* Loading */}
            <div className="p-6 bg-white rounded-lg border border-neutral-200 space-y-3">
              <h3 className="text-sm font-medium text-neutral-500">Loading</h3>
              <div className="flex flex-wrap gap-3">
                <Button loading>Enviando...</Button>
                <Button variant="secondary" loading>Processando...</Button>
                <Button variant="destructive" loading>Excluindo...</Button>
              </div>
            </div>

            {/* Loading Icon */}
            <div className="p-6 bg-white rounded-lg border border-neutral-200 space-y-3">
              <h3 className="text-sm font-medium text-neutral-500">Loading (icon-only)</h3>
              <div className="flex flex-wrap gap-3">
                <Button size="icon" loading aria-label="Carregando" />
                <Button size="icon" variant="secondary" loading aria-label="Carregando" />
                <Button size="icon" variant="outline" loading aria-label="Carregando" />
              </div>
            </div>
          </div>
        </Section>

        {/* 4. Com ícones */}
        <Section title="Com Ícones">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Ícone à esquerda */}
            <div className="p-6 bg-white rounded-lg border border-neutral-200 space-y-3">
              <h3 className="text-sm font-medium text-neutral-500">Ícone à esquerda</h3>
              <div className="flex flex-wrap gap-3">
                <Button iconLeft={<HeartIcon />}>Curtir</Button>
                <Button variant="secondary" iconLeft={<SearchIcon />}>Buscar</Button>
                <Button variant="outline" iconLeft={<PlusIcon />}>Adicionar</Button>
              </div>
            </div>

            {/* Ícone à direita */}
            <div className="p-6 bg-white rounded-lg border border-neutral-200 space-y-3">
              <h3 className="text-sm font-medium text-neutral-500">Ícone à direita</h3>
              <div className="flex flex-wrap gap-3">
                <Button iconRight={<ArrowRightIcon />}>Próximo</Button>
                <Button variant="link" iconRight={<ArrowRightIcon />}>Saiba mais</Button>
              </div>
            </div>

            {/* Ambos */}
            <div className="p-6 bg-white rounded-lg border border-neutral-200 space-y-3">
              <h3 className="text-sm font-medium text-neutral-500">Ambos os lados</h3>
              <div className="flex flex-wrap gap-3">
                <Button iconLeft={<HeartIcon />} iconRight={<ArrowRightIcon />}>Favoritar</Button>
              </div>
            </div>

            {/* Icon-only */}
            <div className="p-6 bg-white rounded-lg border border-neutral-200 space-y-3">
              <h3 className="text-sm font-medium text-neutral-500">Icon-only</h3>
              <div className="flex flex-wrap gap-3">
                <Button size="icon" aria-label="Curtir">
                  <HeartIcon />
                </Button>
                <Button size="icon" variant="secondary" aria-label="Configurações">
                  <SettingsIcon />
                </Button>
                <Button size="icon" variant="outline" aria-label="Buscar">
                  <SearchIcon />
                </Button>
                <Button size="icon" variant="ghost" aria-label="Adicionar">
                  <PlusIcon />
                </Button>
                <Button size="icon" variant="destructive" aria-label="Excluir">
                  <TrashIcon />
                </Button>
              </div>
            </div>
          </div>
        </Section>

        {/* 5. Full Width */}
        <Section title="Full Width">
          <div className="max-w-md space-y-3 p-6 bg-white rounded-lg border border-neutral-200">
            <Button fullWidth>Comprar Ingresso</Button>
            <Button fullWidth variant="secondary" iconRight={<ArrowRightIcon />}>
              Ver Evento
            </Button>
            <Button fullWidth variant="outline">Cancelar</Button>
          </div>
        </Section>

        {/* 6. Todas as combinações variante × tamanho */}
        <Section title="Variante x Tamanho">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="text-left py-3 pr-4 text-neutral-500 font-medium">Variante</th>
                  {sizes.map((s) => (
                    <th key={s} className="text-center py-3 px-4 text-neutral-500 font-medium">
                      {s.toUpperCase()}
                    </th>
                  ))}
                  <th className="text-center py-3 px-4 text-neutral-500 font-medium">ICON</th>
                </tr>
              </thead>
              <tbody>
                {variants.map((v) => (
                  <tr key={v} className="border-b border-neutral-100">
                    <td className="py-4 pr-4 font-medium text-neutral-700">{capitalize(v)}</td>
                    {sizes.map((s) => (
                      <td key={s} className="py-4 px-4 text-center">
                        <Button variant={v} size={s}>{capitalize(v)}</Button>
                      </td>
                    ))}
                    <td className="py-4 px-4 text-center">
                      <Button variant={v} size="icon" aria-label={v}>
                        <HeartIcon />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-neutral-400">
          <p>Design System — Plataforma de Eventos</p>
          <p>React · TypeScript · Tailwind CSS v4</p>
        </div>
      </footer>
    </div>
  );
}

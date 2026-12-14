import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getIdea, getIdeas } from "@/lib/content";
import { identity } from "@/lib/site-data";
import { SITE_URL } from "@/lib/site-url";

export const dynamicParams = false;

export function generateStaticParams() {
  return getIdeas().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const idea = getIdea(slug);
  if (!idea) return {};
  return {
    title: `${idea.title}（${idea.titleEn}） · ${identity.handle}`,
    description: idea.definitionZh,
    alternates: { canonical: `/ideas/${idea.slug}` },
    openGraph: {
      title: `${idea.title} · ${identity.handle}`,
      description: idea.definitionZh,
      type: "article",
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function IdeaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idea = getIdea(slug);
  if (!idea) notFound();

  const url = `${SITE_URL}/ideas/${idea.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: idea.title,
    alternativeHeadline: idea.titleEn,
    description: idea.definitionEn,
    inLanguage: ["zh-CN", "en"],
    url,
    mainEntityOfPage: url,
    author: { "@id": `${SITE_URL}/#person` },
    about: {
      "@type": "DefinedTerm",
      name: idea.title,
      alternateName: "Shibenwei",
      description: idea.definitionZh,
    },
  };

  return (
    <main className="mx-auto max-w-2xl px-6 pb-24 pt-10 sm:px-8">
      <nav className="font-lab mb-14 flex items-center gap-6 text-xs tracking-[0.2em] text-[var(--muted)]">
        <Link href="/profile#fde" className="transition-colors hover:text-[var(--text)]">
          ← PROFILE
        </Link>
        <Link href="/" className="transition-colors hover:text-[var(--text)]">
          THE LAB
        </Link>
      </nav>

      {!idea.published && (
        <p lang="zh-CN" className="mb-8 rounded-md border border-[var(--human)]/50 p-4 text-sm leading-6 text-[var(--human-soft)]">
          草稿预览，只在本地可见。确认后把 content/ideas/{idea.slug}.md 里的 publish 改成 true。
        </p>
      )}

      <header>
        <h1 lang="zh-CN" className="font-display text-4xl font-extrabold">{idea.title}</h1>
        <p className="mt-3 leading-7 text-[var(--muted)]">{idea.titleEn}</p>
        <p lang="zh-CN" className="mt-8 text-xl leading-9 text-[var(--text)]">{idea.definitionZh}</p>
        <p className="mt-5 leading-7 text-[var(--text)]/90">{idea.definitionEn}</p>
        <p className="mt-6 text-sm leading-6 text-[var(--human)]">{idea.honestLine}</p>
      </header>

      <article
        lang="zh-CN"
        className="note-body mt-10 leading-8 text-[var(--text)]/90"
        dangerouslySetInnerHTML={{ __html: idea.html }}
      />

      <p className="mt-14 border-t border-[var(--line)] pt-6 text-sm leading-6 text-[var(--muted)]">
        Written by{" "}
        <Link href="/profile" className="text-[var(--text)] underline underline-offset-4 hover:text-[var(--human-soft)]">
          {identity.handle} ({identity.name})
        </Link>
      </p>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}

import Image from 'next/image';
import Link from 'next/link';

interface Summary {
  title: string;
  extract?: string;
  description?: string;
  thumbnail?: { source: string; width: number; height: number };
  content_urls?: { desktop?: { page?: string } };
}

async function getSummary(title: string): Promise<Summary | null> {
  const endpoint = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
  const res = await fetch(endpoint, { next: { revalidate: 3600 } });
  if (!res.ok) return null;
  return (await res.json()) as Summary;
}

export default async function ArticlePage({ params }: { params: { title: string } }) {
  const decoded = decodeURIComponent(params.title);
  const summary = await getSummary(decoded);

  if (!summary) {
    return (
      <main>
        <p>Article not found.</p>
        <p><Link className="link" href="/">? Back to search</Link></p>
      </main>
    );
  }

  return (
    <main>
      <p><Link className="link" href="/">? Back to results</Link></p>
      <article className="card" style={{ overflow: 'hidden' }}>
        {summary.thumbnail?.source && (
          <Image
            className="thumb"
            src={summary.thumbnail.source}
            alt={summary.title}
            width={summary.thumbnail.width}
            height={summary.thumbnail.height}
          />
        )}
        <div className="card-body">
          <h1 className="title" style={{ fontSize: 28, margin: 0 }}>{summary.title}</h1>
          {summary.description && <p className="snippet" style={{ marginTop: 8 }}>{summary.description}</p>}
          {summary.extract && <p style={{ marginTop: 12 }}>{summary.extract}</p>}
          {summary.content_urls?.desktop?.page && (
            <div className="footer" style={{ marginTop: 12 }}>
              <a className="link" href={summary.content_urls.desktop.page} target="_blank" rel="noreferrer">Read on Wikipedia ?</a>
            </div>
          )}
        </div>
      </article>
    </main>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import SearchBox from '../components/Search';

interface WikiSearchItem {
  id: number;
  key: string; // page title key
  title: string;
  excerpt?: string;
  thumbnail?: { url: string; width: number; height: number };
  description?: string;
}

async function searchWikipedia(query: string): Promise<WikiSearchItem[]> {
  const endpoint = `https://en.wikipedia.org/w/rest.php/v1/search/page?q=${encodeURIComponent(query)}&limit=21`;
  const res = await fetch(endpoint, { next: { revalidate: 3600 } });
  if (!res.ok) return [];
  const data = await res.json();
  return (data?.pages ?? []) as WikiSearchItem[];
}

export default async function Page({ searchParams }: { searchParams?: { q?: string } }) {
  const q = (searchParams?.q ?? 'horse').slice(0, 80);
  const results = await searchWikipedia(q);

  return (
    <main>
      <section className="hero">
        <h1 style={{ margin: 0 }}>Discover Horse Knowledge</h1>
        <p className="snippet" style={{ marginTop: 8 }}>
          Search articles, breeds, anatomy, history, and culture. Data from Wikipedia.
        </p>
        <div style={{ marginTop: 12 }}>
          <SearchBox />
        </div>
      </section>

      <div className="footer" style={{ marginBottom: 8 }}>
        <span>Showing results for: <strong>{q}</strong></span>
        <a className="link" href={`https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(q)}`} target="_blank" rel="noreferrer">Open on Wikipedia</a>
      </div>

      <section className="grid">
        {results.map((item) => (
          <article key={item.id} className="card">
            <Link href={`/article/${encodeURIComponent(item.key)}`}>
              <div>
                <Image 
                  className="thumb"
                  src={item.thumbnail?.url ?? `https://upload.wikimedia.org/wikipedia/commons/0/0e/Horse_fallback_image.jpg`}
                  alt={item.title}
                  width={item.thumbnail?.width ?? 640}
                  height={item.thumbnail?.height ?? 360}
                />
              </div>
            </Link>
            <div className="card-body">
              <Link className="title link" href={`/article/${encodeURIComponent(item.key)}`}>{item.title}</Link>
              <p className="snippet" dangerouslySetInnerHTML={{ __html: item.excerpt ?? '' }} />
              <div className="footer">
                <span>{item.description ?? 'Article'}</span>
                <a className="link" href={`https://en.wikipedia.org/wiki/${encodeURIComponent(item.key)}`} target="_blank" rel="noreferrer">Wikipedia ?</a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

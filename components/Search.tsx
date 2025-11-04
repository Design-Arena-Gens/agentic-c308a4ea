"use client";
import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function SearchBox() {
  const router = useRouter();
  const params = useSearchParams();
  const [query, setQuery] = useState<string>(params.get('q') ?? 'horse');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setQuery(params.get('q') ?? 'horse');
  }, [params]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    const url = q ? `/?q=${encodeURIComponent(q)}` : '/';
    router.push(url);
  }

  return (
    <form className="search" onSubmit={onSubmit} role="search" aria-label="Search horse content">
      <input
        ref={inputRef}
        className="input"
        name="q"
        placeholder="Search horses, breeds, anatomy, history?"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search"
      />
      <button className="button" type="submit">Search</button>
    </form>
  );
}

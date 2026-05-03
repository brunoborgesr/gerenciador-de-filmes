'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { buscarFilme } from '@/lib/omdb';
import { Filme } from '@/lib/types';

interface Props {
  onResult: (filme: Filme | null) => void;
}

export function SearchBar({ onResult }: Props) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    if (!query.trim()) return;
    setLoading(true);
    const resultado = await buscarFilme(query);
    onResult(resultado);
    setLoading(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="Ex: Inception, Interstellar..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          disabled={loading}
        />
        <Button onClick={handleSearch} disabled={loading}>
          {loading ? 'Buscando...' : 'Buscar'}
        </Button>
      </div>

      {loading && (
        <div className="flex gap-4">
          <Skeleton className="h-40 w-28" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      )}
    </div>
  );
}
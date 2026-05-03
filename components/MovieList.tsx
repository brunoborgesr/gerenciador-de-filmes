'use client';

import { useState } from 'react';
import { Filme } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { MovieCard } from './MovieCard';

interface Props {
  filmes: Filme[];
  onRemove: (id: string) => void;
  onToggle: (id: string) => void;
}

export function MovieList({ filmes, onRemove, onToggle }: Props) {
  const [filtro, setFiltro] = useState('todos');

  const filmesFiltrados = filtro === 'todos'
    ? filmes
    : filmes.filter(f => f.status === filtro);

  return (
    <div className="space-y-4">

      <p className="text-sm text-muted-foreground">
        {filmes.length} filmes salvos
      </p>

      <div className="flex gap-2">
        <Button size="sm" variant={filtro === 'todos' ? 'default' : 'outline'} onClick={() => setFiltro('todos')}>
          Todos
        </Button>
        <Button size="sm" variant={filtro === 'assistido' ? 'default' : 'outline'} onClick={() => setFiltro('assistido')}>
          Assistidos
        </Button>
        <Button size="sm" variant={filtro === 'pendente' ? 'default' : 'outline'} onClick={() => setFiltro('pendente')}>
          Pendentes
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filmesFiltrados.map(filme => (
          <MovieCard
            key={filme.id}
            filme={filme}
            onRemove={onRemove}
            onToggle={onToggle}
          />
        ))}
      </div>

    </div>
  );
}
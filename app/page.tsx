'use client';

import { useState, useEffect } from 'react';
import { Filme } from '@/lib/types';
import { listarFilmes, salvarFilme, removerFilme, toggleStatus } from '@/lib/storage';
import { SearchBar } from '@/components/SearchBar';
import { MovieResult } from '@/components/MovieResult';
import { MovieList } from '@/components/MovieList';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function Home() {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [resultado, setResultado] = useState<Filme | null>(null);
  const [mensagem, setMensagem] = useState('');

  // carrega os filmes quando a página abre
  useEffect(() => {
    setFilmes(listarFilmes());
  }, []);

  function handleResult(filme: Filme | null) {
    if (!filme) {
      setMensagem('Filme não encontrado.');
      setResultado(null);
    } else {
      setResultado(filme);
      setMensagem('');
    }
  }

  function handleSalvar(filme: Filme) {
    const salvo = salvarFilme(filme);
    if (!salvo) {
      setMensagem('Filme já está na lista!');
      return;
    }
    setResultado(null);
    setMensagem('');
    setFilmes(listarFilmes());
  }

  function handleRemove(id: string) {
    removerFilme(id);
    setFilmes(listarFilmes());
  }

  function handleToggle(id: string) {
    toggleStatus(id);
    setFilmes(listarFilmes());
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">

      <h1 className="text-2xl ">Meus Filmes</h1>

      <SearchBar onResult={handleResult} />

      {mensagem && (
        <Alert variant="destructive">
          <AlertDescription>{mensagem}</AlertDescription>
        </Alert>
      )}

      {resultado && (
        <MovieResult filme={resultado} onSalvar={handleSalvar} />
      )}

      <MovieList
        filmes={filmes}
        onRemove={handleRemove}
        onToggle={handleToggle}
      />

    </main>
  );
}
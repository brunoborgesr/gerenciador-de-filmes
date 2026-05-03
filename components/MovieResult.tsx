'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Filme } from '@/lib/types';

interface Props {
  filme: Filme;
  onSalvar: (filme: Filme) => void;
}

export function MovieResult({ filme, onSalvar }: Props) {
  return (
    <Card>
      <CardContent className="flex gap-4 p-4">

        <img
          src={filme.poster}
          alt={filme.title}
          className="w-28 h-40 object-cover rounded"
        />

        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-bold">{filme.title}</h2>
          <p className="text-sm text-muted-foreground">
            {filme.year} · {filme.genre}
          </p>
          <p className="text-sm">{filme.plot}</p>
          <Button onClick={() => onSalvar(filme)}>
            Salvar na lista
          </Button>
        </div>

      </CardContent>
    </Card>
  );
}
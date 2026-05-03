'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Filme } from '@/lib/types';

interface Props {
  filme: Filme;
  onRemove: (id: string) => void;
  onToggle: (id: string) => void;
}

export function MovieCard({ filme, onRemove, onToggle }: Props) {
  return (
    <Card className="flex flex-col">
      <img
        src={filme.poster}
        alt={filme.title}
        className="w-full h-56 object-cover rounded-t-lg"
      />
      <CardContent className="flex flex-col gap-2 p-4">
        <Badge variant={filme.status === 'assistido' ? 'default' : 'secondary'}>
          {filme.status}
        </Badge>
        <h3 className="text-sm">{filme.title}</h3>
        <p className="text-xs text-muted-foreground">{filme.year}</p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onToggle(filme.id)}
        >
          {filme.status === 'assistido' ? 'Marcar pendente' : 'Marcar assistido'}
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onRemove(filme.id)}
        >
          Remover
        </Button>
      </CardContent>
    </Card>
  );
}
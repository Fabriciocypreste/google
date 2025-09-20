import type { Content } from '@/lib/types';

const VOD_STREAM_URL = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
const LIVE_STREAM_URL = 'https://cph-p-4.imedia.dk/Manifest/master.m3u8';

const contentData: Content[] = [
  // Channels (TV Ao Vivo)
  {
    id: '1',
    title: 'Canal de Notícias 24h',
    description: 'Fique por dentro das últimas notícias do Brasil e do mundo, com atualizações em tempo real.',
    type: 'channel',
    genres: ['Notícias'],
    posterUrl: 'https://picsum.photos/seed/p_news/400/600',
    backdropUrl: 'https://picsum.photos/seed/b_news/1280/720',
    releaseYear: 2024,
    rating: 9.1,
    streamUrl: LIVE_STREAM_URL,
  },
  {
    id: '2',
    title: 'Esportes Action',
    description: 'Transmissão ao vivo dos principais eventos esportivos, incluindo futebol, basquete e mais.',
    type: 'channel',
    genres: ['Esportes'],
    posterUrl: 'https://picsum.photos/seed/p_sports/400/600',
    backdropUrl: 'https://picsum.photos/seed/b_sports/1280/720',
    releaseYear: 2024,
    rating: 8.8,
    streamUrl: LIVE_STREAM_URL,
  },
  {
    id: '3',
    title: 'Cine Brasil',
    description: 'Uma seleção dos melhores filmes do cinema nacional, de clássicos a lançamentos recentes.',
    type: 'channel',
    genres: ['Filmes', 'Nacional'],
    posterUrl: 'https://picsum.photos/seed/p_cinebrasil/400/600',
    backdropUrl: 'https://picsum.photos/seed/b_cinebrasil/1280/720',
    releaseYear: 2024,
    rating: 8.5,
    streamUrl: VOD_STREAM_URL,
  },
  {
    id: '4',
    title: 'Kids TV',
    description: 'Programação infantil segura e divertida, com desenhos animados e programas educativos.',
    type: 'channel',
    genres: ['Infantil', 'Animação'],
    posterUrl: 'https://picsum.photos/seed/p_kids/400/600',
    backdropUrl: 'https://picsum.photos/seed/b_kids/1280/720',
    releaseYear: 2024,
    rating: 8.2,
    streamUrl: VOD_STREAM_URL,
  },

  // Movies (Video on Demand)
  {
    id: '101',
    title: 'A Fuga das Estrelas',
    description: 'Em um futuro distante, um grupo de rebeldes tenta escapar de uma galáxia tiranizada por um imperador sombrio.',
    type: 'movie',
    genres: ['Sci-Fi', 'Aventura'],
    posterUrl: 'https://picsum.photos/seed/p101/400/600',
    backdropUrl: 'https://picsum.photos/seed/b101/1280/720',
    releaseYear: 2023,
    rating: 8.6,
    duration: '2h 15m',
    streamUrl: VOD_STREAM_URL,
  },
  {
    id: '102',
    title: 'O Enigma da Mansão',
    description: 'Um detetive particular é contratado para investigar um assassinato misterioso em uma mansão isolada.',
    type: 'movie',
    genres: ['Mistério', 'Suspense'],
    posterUrl: 'https://picsum.photos/seed/p102/400/600',
    backdropUrl: 'https://picsum.photos/seed/b102/1280/720',
    releaseYear: 2022,
    rating: 7.9,
    duration: '1h 58m',
    streamUrl: VOD_STREAM_URL,
  },
    {
    id: '103',
    title: 'Meu Verão Inesquecível',
    description: 'Dois jovens se apaixonam durante as férias de verão, mas precisam enfrentar desafios para ficarem juntos.',
    type: 'movie',
    genres: ['Romance', 'Comédia'],
    posterUrl: 'https://picsum.photos/seed/p103/400/600',
    backdropUrl: 'https://picsum.photos/seed/b103/1280/720',
    releaseYear: 2021,
    rating: 7.5,
    duration: '1h 45m',
    streamUrl: VOD_STREAM_URL,
  },
    {
    id: '104',
    title: 'Agente Sombra',
    description: 'Uma espiã internacional precisa impedir que uma arma perigosa caia em mãos erradas.',
    type: 'movie',
    genres: ['Ação', 'Espionagem'],
    posterUrl: 'https://picsum.photos/seed/p104/400/600',
    backdropUrl: 'https://picsum.photos/seed/b104/1280/720',
    releaseYear: 2024,
    rating: 9.2,
    duration: '2h 05m',
    streamUrl: VOD_STREAM_URL,
  },
];

export function getContent(): Content[] {
  return contentData;
}

export function getContentById(id: string): Content | undefined {
  return contentData.find((item) => item.id === id);
}

export function getTrending(limit: number = 10): Content[] {
  return [...contentData].sort((a, b) => b.rating - a.rating).slice(0, limit);
}

export function getGenres(): string[] {
  const allGenres = contentData.flatMap((item) => item.genres);
  return [...new Set(allGenres)].sort();
}

import type { Content } from '@/lib/types';

const contentData: Content[] = [
  // Brazil IPTV Channels from iptv-org/iptv
  {
    id: 'tv_globo_minas_hd',
    title: 'TV Globo Minas HD',
    description: 'Canal de TV aberta brasileiro sediado em Belo Horizonte, Minas Gerais.',
    type: 'channel',
    genres: ['Variedades', 'Notícias'],
    posterUrl: 'https://picsum.photos/seed/p_globo_minas/400/600',
    backdropUrl: 'https://picsum.photos/seed/b_globo_minas/1280/720',
    releaseYear: 2024,
    rating: 9.2,
  },
  {
    id: 'tv_globo_sao_paulo_hd',
    title: 'TV Globo São Paulo HD',
    description: 'Canal de TV aberta brasileiro sediado em São Paulo, São Paulo.',
    type: 'channel',
    genres: ['Variedades', 'Notícias'],
    posterUrl: 'https://picsum.photos/seed/p_globo_sp/400/600',
    backdropUrl: 'https://picsum.photos/seed/b_globo_sp/1280/720',
    releaseYear: 2024,
    rating: 9.5,
  },
  {
    id: 'sbt_hd',
    title: 'SBT HD',
    description: 'Sistema Brasileiro de Televisão, um dos principais canais de TV aberta do Brasil.',
    type: 'channel',
    genres: ['Variedades', 'Entretenimento'],
    posterUrl: 'https://picsum.photos/seed/p_sbt/400/600',
    backdropUrl: 'https://picsum.photos/seed/b_sbt/1280/720',
    releaseYear: 2024,
    rating: 8.8,
  },
  {
    id: 'record_tv_hd',
    title: 'Record TV HD',
    description: 'Canal de televisão comercial aberto brasileiro.',
    type: 'channel',
    genres: ['Variedades', 'Notícias', 'Religioso'],
    posterUrl: 'https://picsum.photos/seed/p_record/400/600',
    backdropUrl: 'https://picsum.photos/seed/b_record/1280/720',
    releaseYear: 2024,
    rating: 8.5,
  },
  {
    id: 'band_hd',
    title: 'Band HD',
    description: 'Rede Bandeirantes de Televisão, canal de TV aberta brasileiro.',
    type: 'channel',
    genres: ['Variedades', 'Esportes', 'Notícias'],
    posterUrl: 'https://picsum.photos/seed/p_band/400/600',
    backdropUrl: 'https://picsum.photos/seed/b_band/1280/720',
    releaseYear: 2024,
    rating: 8.3,
  },
  {
    id: 'cnn_brasil_hd',
    title: 'CNN Brasil HD',
    description: 'Canal de notícias brasileiro por assinatura.',
    type: 'channel',
    genres: ['Notícias'],
    posterUrl: 'https://picsum.photos/seed/p_cnn_brasil/400/600',
    backdropUrl: 'https://picsum.photos/seed/b_cnn_brasil/1280/720',
    releaseYear: 2024,
    rating: 8.9,
  },
   {
    id: 'jovempan_news_hd',
    title: 'Jovem Pan News HD',
    description: 'Canal de notícias brasileiro.',
    type: 'channel',
    genres: ['Notícias', 'Política'],
    posterUrl: 'https://picsum.photos/seed/p_jovempan/400/600',
    backdropUrl: 'https://picsum.photos/seed/b_jovempan/1280/720',
    releaseYear: 2024,
    rating: 8.1,
  },
  {
    id: 'tv_cultura_hd',
    title: 'TV Cultura HD',
    description: 'Canal de televisão público brasileiro com foco em programação educativa e cultural.',
    type: 'channel',
    genres: ['Cultura', 'Educativo'],
    posterUrl: 'https://picsum.photos/seed/p_cultura/400/600',
    backdropUrl: 'https://picsum.photos/seed/b_cultura/1280/720',
    releaseYear: 2024,
    rating: 9.0,
  },
  // Adding some movies and series for variety
    {
    id: '1',
    title: 'Cosmic Odyssey',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    type: 'movie',
    genres: ['Sci-Fi', 'Adventure'],
    posterUrl: 'https://picsum.photos/seed/p1/400/600',
    backdropUrl: 'https://picsum.photos/seed/b1/1280/720',
    releaseYear: 2024,
    rating: 8.6,
    duration: '2h 49m',
  },
  {
    id: '2',
    title: 'The Silent Thief',
    description: 'A master thief is forced out of retirement for one last heist.',
    type: 'movie',
    genres: ['Crime', 'Thriller', 'Action'],
    posterUrl: 'https://picsum.photos/seed/p2/400/600',
    backdropUrl: 'https://picsum.photos/seed/b2/1280/720',
    releaseYear: 2023,
    rating: 7.9,
    duration: '2h 10m',
  },
  {
    id: '3',
    title: 'Echoes of the Past',
    description: 'A series of strange events lead a historian to uncover a forgotten secret that changes everything.',
    type: 'series',
    genres: ['Mystery', 'Drama', 'Thriller'],
    posterUrl: 'https://picsum.photos/seed/p3/400/600',
    backdropUrl: 'https://picsum.photos/seed/b3/1280/720',
    releaseYear: 2022,
    rating: 8.9,
    seasons: 3,
  },
  {
    id: '5',
    title: 'The Glitch',
    description: 'In a future where AI governs the world, a simple coding error creates a sentient program that threatens to unravel civilization.',
    type: 'series',
    genres: ['Sci-Fi', 'Thriller'],
    posterUrl: 'https://picsum.photos/seed/p5/400/600',
    backdropUrl: 'https://picsum.photos/seed/b5/1280/720',
    releaseYear: 2024,
    rating: 9.2,
    seasons: 1,
  },
  {
    id: '18',
    title: 'Love in Paris',
    description: 'Two strangers meet by chance in Paris and spend one unforgettable day together.',
    type: 'movie',
    genres: ['Romance', 'Comedy', 'Drama', 'Adult'],
    posterUrl: 'https://picsum.photos/seed/p18/400/600',
    backdropUrl: 'https://picsum.photos/seed/b18/1280/720',
    releaseYear: 2019,
    rating: 7.8,
    duration: '1h 50m',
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

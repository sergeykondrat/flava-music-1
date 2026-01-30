
import { Release } from './types';

export const ADMIN_CREDENTIALS = {
  login: 'flavam',
  password: '1133993311q'
};

export const MONTHS_RU = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

export const INITIAL_RELEASES: Release[] = [
  {
    id: '1',
    artist: 'Miyagi & Эндшпиль',
    title: 'Narrative',
    date: '2024-05-15',
    label: 'Hajime Records',
    promoBudget: 500000,
    links: ['https://spotify.com', 'https://music.apple.com'],
    coverUrl: 'https://picsum.photos/seed/miyagi/600/600',
    notes: 'Главный релиз года'
  },
  {
    id: '2',
    artist: 'Scriptonite',
    title: 'Fantasy',
    date: '2024-06-20',
    label: 'Musica3',
    promoBudget: 300000,
    links: ['https://youtube.com'],
    coverUrl: 'https://picsum.photos/seed/scrip/600/600',
    notes: 'Experimental hip-hop'
  },
  {
    id: '3',
    artist: 'Saluki',
    title: 'Wild EA$T',
    date: '2024-05-20',
    label: 'Warner Music',
    promoBudget: 150000,
    links: ['https://spotify.com'],
    coverUrl: 'https://picsum.photos/seed/saluki/600/600',
    notes: 'Modern production'
  },
  {
    id: '4',
    artist: 'Oxxxymiron',
    title: 'Beauty and Ugliness',
    date: '2023-12-01',
    label: 'Independent',
    promoBudget: 0,
    links: ['https://music.apple.com'],
    coverUrl: 'https://picsum.photos/seed/oxxy/600/600',
    notes: 'Classic album'
  }
];

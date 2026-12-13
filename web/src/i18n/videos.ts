import type { Lang } from './config';
import { field } from './localize';
import videos from '../data/videos.json';

export type LocalizedVideo = {
  id: string;
  src: string;
  title: string;
  summary: string;
  duration: string;
};

export function getVideos(lang: Lang): LocalizedVideo[] {
  return videos.map((v) => ({
    id: v.id,
    src: v.src,
    title: field(lang, v as Record<string, unknown>, 'title'),
    summary: field(lang, v as Record<string, unknown>, 'summary'),
    duration: v.duration,
  }));
}

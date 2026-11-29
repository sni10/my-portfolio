import { getCollection, type CollectionEntry } from 'astro:content';

export const langs = ['ru', 'uk', 'en'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'ru';

export const t = {
  ru: {
    projects: 'Проекты', github: 'GitHub проекты', portfolio: 'Портфолио', more: 'Подробнее →',
    back: '← Все проекты', empty: 'Пока пусто.', prev: 'Предыдущий скриншот', next: 'Следующий скриншот',
    close: 'Закрыть', zoom: 'Масштаб', error: 'Не удалось загрузить картинку',
  },
  uk: {
    projects: 'Проєкти', github: 'GitHub проєкти', portfolio: 'Портфоліо', more: 'Детальніше →',
    back: '← Усі проєкти', empty: 'Поки порожньо.', prev: 'Попередній скріншот', next: 'Наступний скріншот',
    close: 'Закрити', zoom: 'Масштаб', error: 'Не вдалося завантажити зображення',
  },
  en: {
    projects: 'Projects', github: 'GitHub projects', portfolio: 'Portfolio', more: 'Details →',
    back: '← All projects', empty: 'Nothing here yet.', prev: 'Previous screenshot', next: 'Next screenshot',
    close: 'Close', zoom: 'Zoom', error: 'The image could not be loaded',
  },
} satisfies Record<Lang, Record<string, string>>;

// /my-portfolio + /uk (none for the default language) + path
export const href = (lang: Lang, path = '/') =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + (lang === defaultLang ? '' : `/${lang}`) + path;

export type Project = {
  id: string; title: string; summary: string; images: string[]; stack: string[];
  kind: 'site' | 'github'; url: string[]; repos: string[]; api: string[]; order: number;
  entry: CollectionEntry<'projects'>; // the translated md, for its body
};

// ru projects with the lang's title/summary/body on top; no translation yet = ru text
export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = await getCollection('projects');
  const byId = new Map(all.map((e) => [e.id, e]));
  return all
    .filter((e) => e.id.startsWith(`${defaultLang}/`))
    .map((ru) => {
      const id = ru.id.slice(defaultLang.length + 1);
      const tr = byId.get(`${lang}/${id}`) ?? ru;
      const d = ru.data;
      if (!d.images) throw new Error(`${ru.id}: images are required in the ${defaultLang} file`);
      return {
        id, title: tr.data.title, summary: tr.data.summary, images: d.images, stack: d.stack ?? [],
        kind: d.kind ?? 'site', url: d.url, repos: d.repos, api: d.api, order: d.order ?? 0, entry: tr,
      };
    })
    .sort((a, b) => a.order - b.order);
}

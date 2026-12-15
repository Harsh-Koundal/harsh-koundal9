import type {MetadataRoute} from 'next';
import {certifications, personal} from '@/data/portfolio';
import {siteUrl} from '@/lib/site-url';
export default function sitemap(): MetadataRoute.Sitemap {
  // Portfolio sections share the homepage URL. List new indexable routes here.
  const documents = [personal.resume, ...certifications.flatMap(item => item.credentialUrl ?? [])];
  return [{url:siteUrl}, ...documents.map(path => ({url:new URL(path, siteUrl).href}))];
}

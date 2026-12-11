import type {MetadataRoute} from 'next';
import {siteUrl} from '@/lib/site-url';
export default function sitemap(): MetadataRoute.Sitemap {
  // Portfolio sections share the homepage URL. List new indexable routes here.
  return [{url:siteUrl}];
}

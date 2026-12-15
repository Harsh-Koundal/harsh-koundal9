import type {MetadataRoute} from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Harsh Koundal Portfolio',
    short_name: 'Harsh Koundal',
    description: 'Harsh Koundal, Software Engineer specializing in backend and full-stack development.',
    start_url: '/',
    scope: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      {src:'/icon.svg', sizes:'any', type:'image/svg+xml'},
      {src:'/apple-icon.png', sizes:'180x180', type:'image/png'},
    ],
  };
}

// Comprime los videos de los proyectos para la web a partir de los archivos originales.
// Uso: npm run media  (requiere las carpetas originales en ~/Desktop/Me)
// H.264 a 720p (540p el vertical), audio AAC 64 kbps y faststart, en public/media/.
// Las capturas y los pósters vienen del diseño de referencia: ver scripts/sync-reference.mjs.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import ffmpeg from 'ffmpeg-static';

const ME = join(homedir(), 'Desktop/Me');
const MEDIA = 'public/media';

const videos = [
  { src: 'freelance/Proyecto odontologia-saas/anuncio-sonrisa/out/sonrisa-un-dia-16x9.mp4', out: 'sonrisa.mp4', scale: '1280:-2', crf: 30 },
  { src: 'Proyectos personales/motion-graphics-ia/biomech-promo/out/biomech-promo-funciones.mp4', out: 'biomech-promo.mp4', scale: '540:-2', crf: 30, fps: 30 },
  { src: 'Proyectos personales/PurpleDinosaur/promo/out/purple-dino-trailer.mp4', out: 'purple-dino.mp4', scale: '1280:-2', crf: 32 },
  { src: 'hackaton/ribu-restaurantes-16x9.mp4', out: 'ribu.mp4', scale: '1280:-2', crf: 30 },
  // Versiones en inglés: /en/ las muestra en lugar de las de español (atributos *-en en la referencia).
  { src: 'Proyectos personales/motion-graphics-ia/biomech-promo/out/biomech-promo-funciones-en.mp4', out: 'biomech-en.mp4', scale: '540:-2', crf: 30, fps: 30 },
  { src: 'ceti/videos/out/ceti-jovenes-16x9.mp4', out: 'ceti.mp4', scale: '1280:-2', crf: 30, fps: 30 },
  { src: 'ceti/videos/out/ceti-jovenes-16x9-en.mp4', out: 'ceti-en.mp4', scale: '1280:-2', crf: 30, fps: 30 },
  { src: 'Proyectos personales/motion-graphics-ia/gasto-ia-promo/out/gasto-ia-promo-v3-horizontal.mp4', out: 'capped.mp4', scale: '1280:-2', crf: 30, fps: 30 },
  { src: 'Proyectos personales/motion-graphics-ia/gasto-ia-promo/out/gasto-ia-promo-v3-horizontal-en.mp4', out: 'capped-en.mp4', scale: '1280:-2', crf: 30, fps: 30 },
  { src: 'freelance/Proyecto odontologia-saas/anuncio-sonrisa/out/sonrisa-un-dia-16x9-en.mp4', out: 'sonrisa-en.mp4', scale: '1280:-2', crf: 30, fps: 30 },
  // SGO solo tiene video en inglés: /en/ lo muestra y / se queda con las capturas.
  { src: 'Proyectos personales/motion-graphics-ia/sgo-promo/out/sgo-promo-horizontal.mp4', out: 'sgo-en.mp4', scale: '1280:-2', crf: 30, fps: 30 },
];

// npm run media -- capped.mp4 ceti.mp4  →  solo esos archivos
const only = process.argv.slice(2);

mkdirSync(MEDIA, { recursive: true });
for (const v of videos) {
  if (only.length && !only.includes(v.out)) continue;
  const vf = v.fps ? `scale=${v.scale},fps=${v.fps}` : `scale=${v.scale}`;
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', join(ME, v.src), '-vf', vf, '-c:v', 'libx264',
    '-preset', 'slow', '-crf', String(v.crf), '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '64k',
    '-movflags', '+faststart', join(MEDIA, v.out)], { stdio: 'inherit' });
  console.log('video', v.out);
}

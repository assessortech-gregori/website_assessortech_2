export const e = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const tirarAspas = (s) => String(s ?? '').trim().replace(/^["“”]+|["“”]+$/g, '');

export const limitar = (s, n) => {
  const t = String(s ?? '').trim();
  if (t.length <= n) return t;
  const corte = t.slice(0, n);
  return corte.slice(0, corte.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…';
};

export const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

const svg = (d, extra = '') =>
  `<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;

export const ico = {
  seta: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  setaCima: svg('<path d="M7 17 17 7M8 7h9v9"/>'),
  baixo: svg('<path d="m6 9 6 6 6-6"/>'),
  check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  fechar: svg('<path d="m6 6 12 12M18 6 6 18"/>'),
  busca: svg('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 6 8.5-6"/>'),
  fone: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
  pino: svg('<path d="M12 21.5s7-7.2 7-12.5a7 7 0 0 0-14 0c0 5.300 7 12.500 7 12.500z"/><circle cx="12" cy="9" r="2.500"/>'),
  cadeado: svg('<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>'),
  olho: svg('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>'),
  registro: svg('<path d="M7 4h10a2 2 0 0 1 2 2v14l-3-2-2 2-2-2-2 2-2-2-3 2V6a2 2 0 0 1 2-2z"/><path d="M9 9h6M9 13h6"/>'),
  banco: svg('<ellipse cx="12" cy="6" rx="7.500" ry="3"/><path d="M4.500 6v6c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3V6M4.500 12v6c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3v-6"/>'),
  consulta: svg('<path d="M8 6h12M8 12h12M8 18h8"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>'),
  rede: svg('<rect x="3" y="4" width="18" height="12" rx="2.500"/><path d="M8 20h8M12 16v4"/>'),
  limite: svg('<path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 18 4-6"/>'),
  whats:
    '<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.480 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.900 11.900 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.890-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.860 9.860 0 0 0 1.510 5.260L3.474 19.500l3.180-1.307zm11.387-5.464c-.074-.124-.272-.198-.570-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.470-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.390-1.475-.883-.788-1.480-1.761-1.653-2.059-.173-.297-.018-.458.130-.606.134-.133.297-.347.446-.521.151-.172.200-.296.300-.495.099-.198.050-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.500-.669-.510l-.570-.010c-.198 0-.521.074-.794.372s-1.040 1.016-1.040 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.200 5.076 4.487.710.306 1.263.489 1.694.626.712.226 1.360.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>',
  linkedin:
    '<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M20.450 20.450h-3.550v-5.570c0-1.330-.020-3.040-1.850-3.040-1.850 0-2.130 1.450-2.130 2.940v5.670H9.360V9h3.410v1.560h.050c.480-.900 1.640-1.850 3.370-1.850 3.600 0 4.270 2.370 4.270 5.460v6.280zM5.340 7.430a2.060 2.060 0 1 1 0-4.120 2.060 2.060 0 0 1 0 4.120zM7.120 20.450H3.560V9h3.560v11.450zM22.220 0H1.770C.790 0 0 .770 0 1.720v20.560C0 23.230.790 24 1.770 24h20.450c.980 0 1.780-.770 1.780-1.720V1.720C24 .770 23.200 0 22.220 0z"/></svg>',
  instagram: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r=".8" fill="currentColor"/>'),
};

export const pontos = '<span class="pontos" aria-hidden="true"><i></i><i></i><i></i></span>';

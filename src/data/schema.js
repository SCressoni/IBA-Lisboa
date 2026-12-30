import { SITE } from './site.js';
import { EVENTOS } from './conteudo.js';

/** Dados estruturados (schema.org) para o Google perceber quem somos, onde estamos e quando nos reunimos. */
export function schema(url, imagem) {
  const id = `${url}#igreja`;
  const address = { '@type': 'PostalAddress', streetAddress: SITE.rua, addressLocality: 'São Marcos, Cacém', addressRegion: 'Lisboa', addressCountry: 'PT' };
  const local = { '@type': 'Place', name: SITE.nome, address };
  const semanal = (name, dia, hora) => ({ '@type': 'Schedule', name, repeatFrequency: 'P1W', byDay: `https://schema.org/${dia}`, startTime: hora, scheduleTimezone: 'Europe/Lisbon' });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Church', '@id': id, name: SITE.nome, alternateName: SITE.curto, url, image: imagem, logo: new URL('icone-512.png', url).href,
        description: SITE.descricao, address, hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.pesquisa)}`,
        areaServed: ['Lisboa', 'Sintra', 'Cacém', 'Amadora', 'Oeiras'], sameAs: [SITE.instagram, SITE.youtube],
        parentOrganization: { '@type': 'Organization', name: 'Igreja Batista Atitude', url: SITE.sede },
        event: [
          { '@type': 'Event', name: 'Culto de Celebração', location: local, organizer: { '@id': id }, eventSchedule: semanal('Domingo', 'Sunday', '10:00:00') },
          { '@type': 'Event', name: 'Culto da Resposta', location: local, organizer: { '@id': id }, eventSchedule: semanal('Quarta-feira', 'Wednesday', '20:30:00') },
        ],
      },
      { '@type': 'WebSite', '@id': `${url}#site`, url, name: SITE.nome, inLanguage: 'pt-PT', publisher: { '@id': id } },
      { '@type': 'WebPage', '@id': `${url}#pagina`, url, name: SITE.titulo, description: SITE.descricao, inLanguage: 'pt-PT', isPartOf: { '@id': `${url}#site` }, about: { '@id': id }, primaryImageOfPage: imagem },
      ...EVENTOS.filter((e) => e.quando && Date.parse(`${e.quando}:00Z`) > Date.now()).map((e) => ({
        '@type': 'Event', name: `${e.t} | ${SITE.curto}`, description: e.p, startDate: comFuso(e.quando), image: imagem, url: `${url}#eventos`,
        eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: local, organizer: { '@id': id }, isAccessibleForFree: true,
      })),
    ],
  };
}

/** Junta o fuso de Lisboa (+00:00 ou +01:00, conforme a hora de verão). */
function comFuso(quando) {
  const nome = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', timeZoneName: 'longOffset' }).formatToParts(new Date(`${quando}:00Z`)).find((p) => p.type === 'timeZoneName').value;
  return `${quando}:00${nome.replace('GMT', '') || '+00:00'}`;
}

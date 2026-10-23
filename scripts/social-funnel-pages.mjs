import {mkdirSync, writeFileSync} from 'node:fs';

export function writeSocialFunnelPages(page) {
  const root = 'dist/tools/fasttrack-social-funnel';
  const pages = [
    {
      path: `${root}/index.html`,
      base: '../../',
      title: 'FastTrack Social Funnel — Cey Studios',
      description: 'FastTrack Social Funnel, Windows için sosyal içerik hazırlama ve inceleme aracıdır.',
      content: `<section class="hero shell"><span class="eyebrow">Cey Studios / Windows aracı</span><h1>FastTrack<br><em>Social Funnel.</em></h1><p>Çok dilli sosyal kampanyaları Windows üzerinde inceleyip yönetmek için masaüstü aracı.</p><p>TikTok videoları içerik sahibinin onayıyla taslak olarak yüklenir.</p><p><a href="./privacy/">Gizlilik politikası</a> · <a href="./terms/">Kullanım koşulları</a></p></section>`,
    },
    {
      path: `${root}/privacy/index.html`,
      base: '../../../',
      title: 'FastTrack Social Funnel Gizlilik Politikası — Cey Studios',
      description: 'FastTrack Social Funnel Windows aracının gizlilik politikası.',
      content: `<section class="hero shell"><span class="eyebrow">FastTrack Social Funnel</span><h1>Gizlilik<br><em>politikası.</em></h1><p>Windows masaüstü aracına ilişkin gizlilik bilgileri.</p><p><a href="../">Araca dön</a> · <a href="../terms/">Kullanım koşulları</a></p></section>`,
    },
    {
      path: `${root}/terms/index.html`,
      base: '../../../',
      title: 'FastTrack Social Funnel Kullanım Koşulları — Cey Studios',
      description: 'FastTrack Social Funnel Windows aracının kullanım koşulları.',
      content: `<section class="hero shell"><span class="eyebrow">FastTrack Social Funnel</span><h1>Kullanım<br><em>koşulları.</em></h1><p>Windows masaüstü aracına ilişkin kullanım koşulları.</p><p><a href="../">Araca dön</a> · <a href="../privacy/">Gizlilik politikası</a></p></section>`,
    },
  ];
  for (const entry of pages) {
    mkdirSync(entry.path.slice(0, entry.path.lastIndexOf('/')), {recursive: true});
    writeFileSync(entry.path, page(entry.title, entry.description, entry.content, entry.base));
  }
}

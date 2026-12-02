const requestedLang = new URLSearchParams(location.search).get('lang');
let lang = requestedLang === 'en' || (!requestedLang && document.documentElement.lang === 'en') ? 'en' : 'ru';
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (label, url) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`;
function projectLinks(p){const c=copy[lang];const links=p.links.filter(([name])=>!['Updates','Announcement'].includes(name));return links.map(([name,url])=>link(name==='Telegram'?c.tryBot:name==='GitHub'?c.code:name==='Results'?c.source:name,url)).join('');}
function projectBody(p,compact=false){const t=p[lang],c=copy[lang];const parts=t.contribution.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[t.contribution];const contribution=compact?`<p class="contribution"><strong>${c.contribution}.</strong> ${esc(t.contribution)}</p>`:`<div class="contribution"><strong>${c.contribution}</strong><ul>${parts.map(v=>`<li>${esc(v.trim())}</li>`).join('')}</ul></div>`;return `<p class="project-label">${esc(t.label)}</p><h3>${esc(t.title)}</h3><p class="project-description">${esc(t.desc)}</p><div class="project-stack" aria-label="${lang==='ru'?'Технологии':'Technologies'}">${p.stack.map(v=>`<span>${esc(v)}</span>`).join('')}</div><div class="project-links">${projectLinks(p)}${p.private?`<span class="private-code">${c.privateCode}</span>`:''}</div><details class="project-details"><summary>${c.projectDetails}</summary>${contribution}<p>${esc(t.context)}</p><ul>${t.features.map(v=>`<li>${esc(v)}</li>`).join('')}</ul></details>`;}
function renderProjects(){
 const grid=document.querySelector('#project-grid');if(!grid)return;const c=copy[lang];
 const selected=['boompi','dnd','alfa'].map(id=>projects.find(p=>p.id===id));
 grid.innerHTML=selected.map(p=>`<article class="project ${p.id==='dnd'?'text-only':''}"><div class="project-copy">${projectBody(p)}</div>${p.id==='boompi'?`<figure class="project-media"><video controls playsinline preload="none" poster="assets/boompi-stream-poster.png" aria-label="${esc(c.demoCaption)}" aria-describedby="boompi-description"><source src="assets/boompi-stream.mp4" type="video/mp4"><a href="assets/boompi-stream.mp4">${c.videoFallback}</a></video><figcaption>${esc(c.demoCaption)} · ${link(c.source,'https://t.me/boompi_ai/20')}</figcaption><details class="video-description"><summary>${c.demoText}</summary><p id="boompi-description">${esc(c.demoDescription)}</p></details></figure>`:p.id==='alfa'?`<figure class="project-media"><a href="assets/alfa-insights.webp" target="_blank" rel="noopener"><img src="assets/alfa-insights.webp" alt="${esc(c.alfaCaption)}" loading="lazy" width="1600" height="1000"></a><figcaption>${esc(c.alfaCaption)}</figcaption></figure>`:''}</article>`).join('');
 document.querySelector('#other-projects').innerHTML=projects.filter(p=>!selected.includes(p)).map(p=>`<article class="extra-project">${projectBody(p,true)}</article>`).join('');
}
function awardMarkup(a){const c=copy[lang];return `<a class="award" href="${esc(a.url)}" target="_blank" rel="noopener" aria-label="${esc(a[lang].title+' — '+a[lang].result+' · '+(a[lang].source||c.source))}"><span class="award-year">${a.year}</span><div><h3>${esc(a[lang].title)}</h3><p>${esc(a[lang].desc)}</p></div><span class="award-result">${esc(a[lang].result)}</span><span class="award-arrow" aria-hidden="true">↗</span></a>`;}
function recordMarkup(award, index) {
  const entry = award[lang];
  const url = document.body.classList.contains('cv-page') && award.url.startsWith('assets/')
    ? new URL(award.url, 'https://jafarkor.github.io/').href : award.url;
  return `<a class="record" href="${esc(url)}" target="_blank" rel="noopener">
    <time>${award.year}</time><span><strong>${esc(entry.title)}</strong><small>${esc(awardSummaries[lang][index])}</small></span>
    <em>${esc(entry.result)}</em></a>`;
}
function render(){const c=copy[lang];document.documentElement.lang=lang;document.title=lang==='ru'?'Джафар Корчагин — Backend-разработчик':'Jafar Korchagin — Backend developer';document.querySelectorAll('[data-t]').forEach(el=>{el.textContent=c[el.dataset.t]||el.dataset.t});document.querySelector('.portrait img')?.setAttribute('alt',c.cvTitle);const language=document.querySelector('#language');if(language){language.textContent=lang==='ru'?'EN':'RU';language.setAttribute('aria-label',lang==='ru'?'Switch language to English':'Переключить язык на русский')}const cv=document.querySelector('#cv-link');if(cv)cv.href=lang==='en'?'cv/':'cv/ru/';renderProjects();const list=document.querySelector('#award-list');if(list){list.innerHTML=featuredAwards.map(recordMarkup).join('');document.querySelector('#other-awards-list').innerHTML=awards.filter(award => !featuredAwards.includes(award)).map(awardMarkup).join('')}const cert=document.querySelector('#certificate-list');if(cert)cert.innerHTML=certificates.map(a=>`<a class="certificate" href="${a.url}" target="_blank" rel="noopener">${esc(a[lang].title)} ↗<p>${esc(a[lang].desc)}</p></a>`).join('');if(document.body.classList.contains('cv-page'))renderCV();}

function renderCV() {
  const c = copy[lang];
  const ru = lang === 'ru';
  const download = document.querySelector('#download-cv');
  download.href = 'assets/Jafar-Korchagin-' + lang.toUpperCase() + '.pdf';
  download.textContent = ru ? 'Скачать PDF' : 'Download PDF';
  const portfolio = 'https://jafarkor.github.io/' + (ru ? 'ru/' : '');
  const cases = [
    [ru ? 'МГТС · «Код города»' : 'MGTS · City Code',
      ru ? 'Выиграли трек «ИИ и автоматизация процессов» с кейсом по анализу отзывов стажёров и наставников.' : 'Our team won the AI and Process Automation track for a case on analysing feedback from interns and mentors.'],
    [ru ? 'Заповедный хакатон · ЦУ' : 'Nature Reserve Hackathon · Central University',
      ru ? 'С командой CUshki разработал «Особь» — прототип, который распознаёт отдельных лошадей Пржевальского по фото.' : 'With team CUshki, built a prototype to identify individual Przewalski’s horses from photos.']
  ];
  const selected = [
    ['boompi', ru ? 'Telegram-ассистент' : 'Telegram assistant', c.productOne],
    ['vpn', ru ? 'Сервис подписок' : 'Subscription service', c.productTwo],
    ['shturman', ru ? 'AI-планировщик поездок' : 'AI travel planner',
      ru ? 'Собрал интерфейс на React и Telegram-бота. Согласовал форматы данных и связал интерфейс с AI-агентом.' : 'Built the React interface and Telegram bot. Defined data contracts and connected the interface to the AI agent.']
  ];
  const roles = ru ? ['Контакты','Инструменты','Обучение','Командные победы','Разработка','Другие достижения'] :
    ['Contact','Toolkit','Coursework','Team wins','Development projects','Other awards'];
  const skills = [['Backend','Python · FastAPI · SQL · aiogram'], ['ML / AI','PyTorch · scikit-learn · LLM API'], [ru?'Разработка':'Delivery','Docker · Git · Linux · React']];
  const otherAwards = featuredAwards.slice(2).map(award => {
    const t = award[lang];
    return `<a class="distinction" href="${esc(new URL(award.url, 'https://jafarkor.github.io/').href)}"><time>${award.year}</time><span>${esc(t.title)}</span><b>${esc(t.result)}</b></a>`;
  }).join('');
  document.querySelector('#cv-content').innerHTML = `
    <header class="cv-lead"><img class="cv-mobile-photo" src="assets/portrait.jpg" alt=""><p class="cv-target">${ru ? 'Стажировка · Backend' : 'Internship · Backend'}</p>
      <h1>${esc(c.cvTitle)}</h1><p class="cv-specialty">${ru ? 'Python-разработчик' : 'Python developer'}</p>
      <p class="cv-bio">${ru ? 'Создаю API и Telegram-сервисы, подключаю языковые модели. Выступаю за сборную Центрального университета по хакатонам.' : 'I build APIs and Telegram services and integrate language models. I compete with Central University’s hackathon team.'}</p>
    </header>
    <aside class="cv-rail"><img class="cv-photo" src="assets/portrait.jpg" alt="">
      <div class="rail-section"><h2>${roles[0]}</h2><a href="mailto:korjafar@gmail.com">korjafar@gmail.com</a><a href="https://t.me/korjafar">t.me/korjafar</a><a href="https://github.com/Jafarkor">github.com/Jafarkor</a><a href="${portfolio}">jafarkor.github.io</a></div>
      <div class="rail-section"><h2>${roles[1]}</h2>${skills.map(([label,stack])=>`<p><b>${label}</b>${stack}</p>`).join('')}</div>
      <div class="rail-section"><h2>${roles[2]}</h2><p><b>${ru?'Сириус':'Sirius'}</b>${ru?'C++ · с отличием, 2024':'C++ · with distinction, 2024'}</p><p><b>${ru?'Код будущего':'Code of the Future'}</b>${ru?'Python · 144 академических часа':'Python · 144 academic hours'}</p></div>
    </aside>
    <div class="cv-body"><section><h2>${roles[3]}</h2>${cases.map(([title,desc],i)=>`<article class="cv-win"><span class="rank">${ru?'1-е место':'1st place'}<small>2026</small></span><div><h3>${link(title,awards[i].url)}</h3><p>${desc}</p></div></article>`).join('')}</section>
      <section><h2>${roles[4]}</h2>${selected.map(([id,kind,desc])=>{
        const project=projects.find(p=>p.id===id);
        const title=esc(project[lang].title);
        return `<article class="cv-build"><h3>${project.links.length ? link(project[lang].title,project.links[0][1]) : title}</h3><span>${kind}</span><p>${esc(desc)}</p></article>`;
      }).join('')}</section>
      <section><h2>${roles[5]}</h2>${otherAwards}</section>
    </div>`;
  document.querySelector('#portfolio-back').href=lang==='en'?'/':'/ru/';}

document.querySelector('#language')?.addEventListener('click',()=>{const cv=document.body.classList.contains('cv-page');location.href=cv?(lang==='en'?'/cv/ru/':'/cv/'):(lang==='en'?'/ru/':'/');});
document.querySelector('#print-cv')?.addEventListener('click',()=>window.print());render();

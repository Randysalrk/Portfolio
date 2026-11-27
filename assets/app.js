"use strict";
const portfolio = window.portfolio;
const $ = (s) => document.querySelector(s);
const escapeHTML = (text) => String(text).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const imageTag=(image,cls='')=>`<img class="${cls}" src="${escapeHTML(image.src)}" alt="${escapeHTML(image.caption)}" loading="lazy" decoding="async">`;
function projectVisual(p){
 if(p.thumbnail?.logoCrop){return `<div class="cut2sew-logo-window"><img src="${escapeHTML(p.thumbnail.src)}" alt="${escapeHTML(p.thumbnail.caption)}"></div><span class="screen-label">SYSTEM IMPLEMENTATION</span>`;}
 if(p.thumbnail){return imageTag(p.thumbnail)+'<span class="screen-label">APPLICATION HOME</span>';}
 if(p.images.length){return imageTag(p.images[0],p.images[0].portrait?'card-portrait':'')+'<span class="screen-label">'+(p.category==='data'?'PROJECT PHOTOGRAPH':'PROJECT SCREEN')+'</span>';}
 return '<div class="cut-cover"><span>PREPARE / ALIGN / ENABLE</span><strong>Cut<span>2</span>Sew</strong><p>People. Process. Readiness.</p></div>';
}
$('#project-grid').innerHTML=portfolio.projects.map(p=>`<article class="project-card" data-category="${escapeHTML(p.category)}"><div class="project-visual actual-visual ${p.images[0]?.portrait?'portrait-visual':''}">${projectVisual(p)}</div><div class="project-copy"><p class="project-label">${escapeHTML(p.label)}</p><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.subtitle)}</p><div class="tags">${p.stack.map(s=>`<span>${escapeHTML(s)}</span>`).join('')}</div></div><button class="project-open" data-project="${escapeHTML(p.id)}" aria-haspopup="dialog" aria-controls="case-dialog" aria-label="Read ${escapeHTML(p.title)} case study">Explore project <span aria-hidden="true">+</span></button></article>`).join('');
for(const button of document.querySelectorAll('[data-filter]'))button.addEventListener('click',()=>{
 for(const b of document.querySelectorAll('[data-filter]')){const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));}
 let count=0;for(const card of document.querySelectorAll('.project-card')){card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;if(!card.hidden)count++;}
 $('#project-status').textContent=`Showing ${count} ${count===1?'project':'projects'}.`;
});
const dialog=$('#case-dialog');let opener=null,currentProject=null;
function syncScrollLock(){document.body.classList.toggle('modal-open',dialog.open||$('#image-dialog').open);}
function openProject(id,button){
 const p=portfolio.projects.find(p=>p.id===id);if(!p)return;currentProject=p;opener=button;
 $('#case-content').innerHTML=`<p class="case-category">${escapeHTML(p.label)}</p><h2 id="case-title">${escapeHTML(p.title)}</h2><p class="case-subtitle">${escapeHTML(p.subtitle)}</p><div class="case-role"><span><strong>My role:</strong> ${escapeHTML(p.role)}</span><span>${p.stack.map(escapeHTML).join(' · ')}</span></div>${p.recognition?`<div class="case-recognition"><span aria-hidden="true">✦</span>${escapeHTML(p.recognition)}</div>`:''}${p.status?`<p class="case-status">${escapeHTML(p.status)}</p>`:''}${p.images.length?`<section class="case-gallery-section"><h3>Project gallery</h3><p>Choose an image to view it in full.</p><div class="case-gallery ${p.images.every(i=>i.portrait)?'portrait-gallery':''}">${p.images.map((im,i)=>`<figure><button class="gallery-open ${im.portrait?'portrait-thumb':''}" data-gallery-index="${i}" aria-label="Enlarge ${escapeHTML(im.caption)}">${imageTag(im)}<span aria-hidden="true">View image +</span></button><figcaption>${escapeHTML(im.caption)}</figcaption></figure>`).join('')}</div></section>`:''}${p.story?`<section class="implementation-story"><p class="eyebrow">THE IMPLEMENTATION JOURNEY</p><h3>From understanding the process to rollout readiness.</h3><ol class="story-timeline">${p.story.map(stage=>`<li><div class="story-step"><h4>${escapeHTML(stage.stage)}</h4><p>${escapeHTML(stage.detail)}</p><span class="story-status">${escapeHTML(stage.status)}</span></div></li>`).join('')}</ol></section>`:''}${p.challenges?`<section class="challenge-section"><h3>Practical challenges & planned controls</h3><div class="challenge-grid">${p.challenges.map(c=>`<article><h4>${escapeHTML(c.title)}</h4><p>${escapeHTML(c.issue)}</p><p><strong>Documented response:</strong> ${escapeHTML(c.response)}</p><span>${escapeHTML(c.status)}</span></article>`).join('')}</div></section>`:''}<div class="case-text-grid"><section class="case-section"><h3>The business problem</h3><p>${escapeHTML(p.problem)}</p></section><section class="case-section"><h3>My contribution</h3><p>${escapeHTML(p.contribution)}</p></section><section class="case-section"><h3>The approach</h3><ul>${p.approach.map(a=>`<li>${escapeHTML(a)}</li>`).join('')}</ul></section><section class="case-section"><h3>What the work supports</h3><p>${escapeHTML(p.outcome)}</p></section></div><p class="case-note">${escapeHTML(p.note||'')}</p>`;
 dialog.showModal();dialog.scrollTop=0;syncScrollLock();$('#close-dialog').focus();
}
document.addEventListener('click',e=>{const button=e.target.closest('[data-project]');if(button)openProject(button.dataset.project,button);});
$('#close-dialog').addEventListener('click',()=>dialog.close());
function backdropClose(modal,e){if(e.target!==modal)return;const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}
dialog.addEventListener('click',e=>backdropClose(dialog,e));
dialog.addEventListener('close',()=>{syncScrollLock();if(opener)opener.focus();});
const imageDialog=$('#image-dialog');let imageList=[],imageIndex=0,imageOpener=null;
function renderImage(){const im=imageList[imageIndex];$('#large-image').src=im.src;$('#large-image').alt=im.caption;$('#image-title').textContent=im.caption;$('#image-position').textContent=`${imageIndex+1} / ${imageList.length}`;$('#previous-image').disabled=imageIndex===0;$('#next-image').disabled=imageIndex===imageList.length-1;}
function openImages(list,index,button){imageList=list;imageIndex=index;imageOpener=button;renderImage();imageDialog.showModal();syncScrollLock();$('#close-image').focus();}
$('#case-content').addEventListener('click',e=>{const b=e.target.closest('[data-gallery-index]');if(b&&currentProject)openImages(currentProject.images,Number(b.dataset.galleryIndex),b);});
for(const b of document.querySelectorAll('[data-feature-image]'))b.addEventListener('click',()=>openImages([{src:'./assets/images/'+b.dataset.featureImage,caption:b.dataset.imageCaption||'Team recognition at the Future Stars event'}],0,b));
$('#close-image').addEventListener('click',()=>imageDialog.close());imageDialog.addEventListener('click',e=>backdropClose(imageDialog,e));imageDialog.addEventListener('close',()=>{syncScrollLock();if(imageOpener)imageOpener.focus();});
$('#previous-image').addEventListener('click',()=>{if(imageIndex>0){imageIndex--;renderImage();}});$('#next-image').addEventListener('click',()=>{if(imageIndex<imageList.length-1){imageIndex++;renderImage();}});
imageDialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'&&imageIndex<imageList.length-1){imageIndex++;renderImage();e.preventDefault();}else if(e.key==='ArrowLeft'&&imageIndex>0){imageIndex--;renderImage();e.preventDefault();}});
$('.menu-toggle').addEventListener('click',()=>{const expanded=$('.menu-toggle').getAttribute('aria-expanded')==='true';$('.menu-toggle').setAttribute('aria-expanded',String(!expanded));$('#navigation').classList.toggle('open',!expanded);});
for(const a of document.querySelectorAll('#navigation a'))a.addEventListener('click',()=>{$('#navigation').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');});
for(const a of document.querySelectorAll('.email-link'))a.href=`mailto:${portfolio.email}`;
$('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(portfolio.email);$('#copy-status').textContent='Email address copied.';}catch{$('#copy-status').textContent=portfolio.email;}});
const names={github:'GitHub',linkedin:'LinkedIn',behance:'Behance'};
for(const [key,url]of Object.entries(portfolio.links)){if(!url)continue;try{const parsed=new URL(url);if(parsed.protocol!=='https:')continue;const a=document.createElement('a');a.href=url;a.textContent=names[key]||key;a.target='_blank';a.rel='noopener noreferrer';$('#social-links').append(a);}catch{}}
$('#year').textContent=new Date().getFullYear();
const sample={fg:[920,1100,860,1240,980,1050],baseline:[690,770,700,930,735,840],followup:[885,1065,825,1180,950,1010]};
function renderDashboard(){const mode=$('#period').value,values=sample[mode];const fg=sample.fg.reduce((a,b)=>a+b,0),aql=values.reduce((a,b)=>a+b,0),gap=(aql-fg)/fg*100;$('#fg-total').textContent=fg.toLocaleString('en-US');$('#aql-total').textContent=aql.toLocaleString('en-US');$('#gap-total').textContent=`${gap.toFixed(1)}%`;
  $('#bar-chart').innerHTML=sample.fg.map((value,i)=>`<div class="bar-group"><span class="bar fg" style="height:${value/1400*100}%"></span><span class="bar aql" style="height:${values[i]/1400*100}%"></span></div>`).join('');
  $('#bar-chart').setAttribute('aria-label',`Synthetic example, ${mode==='baseline'?'before':'after'} follow-up. FG ${fg}, AQL ${aql}, recording gap ${gap.toFixed(1)} percent. Exact module figures are available in the sample data table.`);
  $('#chart-insight').textContent=mode==='baseline'?'Investigate the largest recording differences, then validate the workflow with operational users.':'This sample illustrates a smaller recording gap after follow-up. Validate the underlying process before drawing a conclusion.';
  $('#sample-data').innerHTML=sample.fg.map((value,i)=>`<tr><th scope="row">M0${i+1}</th><td>${value.toLocaleString('en-US')}</td><td>${values[i].toLocaleString('en-US')}</td><td>${(values[i]-value).toLocaleString('en-US')}</td></tr>`).join('');
}
$('#period').addEventListener('change',renderDashboard);renderDashboard();

// Shuffle a complete deck so every project is shown before the next cycle.
const showcase=$('#recognition');
let spotlightDeck=[],spotlightIndex=0,spotlightImage=null;
let spotlightPaused=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function shuffledProjects(previousId){
 const deck=[...portfolio.projects];
 for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
 if(deck.length>1&&deck[0].id===previousId)[deck[0],deck[1]]=[deck[1],deck[0]];
 return deck;
}
function renderSpotlight(announce=false){
 const p=spotlightDeck[spotlightIndex];
 $('#spotlight-title').textContent=p.title;
 $('#spotlight-subtitle').textContent=p.subtitle;
 $('#spotlight-description').textContent=p.outcome;
 $('#spotlight-open').dataset.project=p.id;
 $('#spotlight-open').setAttribute('aria-label',`Explore ${p.title} project`);
 const badge=$('#spotlight-recognition');badge.hidden=!p.recognition;badge.textContent=p.recognition||'';
 spotlightImage=p.id==='data-improvement'?{src:'./assets/images/award-team.png',caption:'Team recognition at the Future Stars event'}:(p.thumbnail||p.images[0]);
 const image=$('#spotlight-image');image.src=spotlightImage.src;image.alt=spotlightImage.caption;
 $('#spotlight-image-open').setAttribute('aria-label',`Enlarge ${p.title} project image`);
 $('#spotlight-caption').textContent=`My role: ${p.role}`;
 $('#spotlight-position').textContent=`${spotlightIndex+1} / ${spotlightDeck.length}`;
 if(announce)$('#spotlight-status').textContent=`Featured project: ${p.title}`;
}
function advanceSpotlight(direction,announce=false){
 if(direction<0)spotlightIndex=(spotlightIndex-1+spotlightDeck.length)%spotlightDeck.length;
 else if(spotlightIndex===spotlightDeck.length-1){const previousId=spotlightDeck[spotlightIndex].id;spotlightDeck=shuffledProjects(previousId);spotlightIndex=0;}
 else spotlightIndex++;
 renderSpotlight(announce);
}
function syncSpotlightPause(){const b=$('#spotlight-pause');b.textContent=spotlightPaused?'Play':'Pause';b.setAttribute('aria-label',spotlightPaused?'Start project rotation':'Pause project rotation');}
$('#spotlight-previous').addEventListener('click',()=>advanceSpotlight(-1,true));
$('#spotlight-next').addEventListener('click',()=>advanceSpotlight(1,true));
$('#spotlight-pause').addEventListener('click',()=>{spotlightPaused=!spotlightPaused;syncSpotlightPause();});
$('#spotlight-image-open').addEventListener('click',e=>openImages([spotlightImage],0,e.currentTarget));
spotlightDeck=shuffledProjects();renderSpotlight();syncSpotlightPause();
setInterval(()=>{if(!spotlightPaused&&!document.hidden&&!dialog.open&&!imageDialog.open&&!showcase.matches(':hover')&&!showcase.contains(document.activeElement))advanceSpotlight(1);},8000);

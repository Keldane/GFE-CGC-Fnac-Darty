'use strict';
const text={
 'Infos du test':'Cette page est un prototype de démonstration. Les articles et l’adresse de contact sont des exemples. Aucun formulaire n’envoie de données.',
 'J’adhère':'Parcours d’adhésion de démonstration. Un futur site pourra renvoyer vers la procédure officielle validée par la section. Rien n’est envoyé dans ce test.',
 'J’ai besoin d’un conseil':'Dans le futur site, cette rubrique pourra orienter les collègues vers les interlocuteurs de la section. Cette maquette ne recueille aucune demande.',
 'Je recherche une aide juridique':'Exemple d’accès à des ressources et à un accompagnement. Aucun dossier personnel ni renseignement juridique n’est demandé ici.',
 'Je veux me former':'Aperçu de la rubrique formation. Elle pourra regrouper les dates et modalités validées par la section.',
 'J’ai besoin de soutien':'Rubrique de démonstration pour présenter les possibilités d’accompagnement. Aucun message n’est envoyé.',
 'Mentions légales':'Prototype de démonstration, distinct de tout site officiel. Les coordonnées sont fictives.',
 'Confidentialité':'Aucun formulaire, compte, traceur externe ni envoi de données dans cette maquette.'
};
const filters=['Négociations','Vos droits','Santé & conditions de travail','Rémunération','Communiqués'];
const rows=[
 ['2026-12-12','12 décembre 2026','Titre d’article fictif n° 1 : négociation annuelle, ce qu’il faut retenir',['Négociations','Rémunération','Communiqués'],'blue','Communiqué'],
 ['2026-12-05','5 décembre 2026','Forfait-jours : quelles sont les règles ?',['Vos droits','Santé & conditions de travail'],'green'],
 ['2026-11-28','28 novembre 2026','Titre d’article fictif n° 3 sur la vie du CSE',['Communiqués','Santé & conditions de travail'],'gray'],
 ['2026-11-21','21 novembre 2026','Exemple de fiche : préparer son entretien',['Vos droits'],'green'],
 ['2026-11-14','14 novembre 2026','Exemple de dossier : comprendre la rémunération',['Rémunération'],'blue'],
 ['2026-11-07','7 novembre 2026','Exemple de brève : les temps forts de la section',['Communiqués'],'gray'],
 ['2026-10-31','31 octobre 2026','Exemple de dossier : organiser le dialogue social',['Négociations'],'blue']
];
const modal=document.querySelector('#detail'), title=document.querySelector('#dialog-title'), body=document.querySelector('#dialog-text');
let opener=null, filter=null, page=0, showAll=false;
function open(titleText,bodyText){
 opener=document.activeElement;title.textContent=titleText;body.textContent=bodyText;modal.showModal();
}
modal.addEventListener('close',()=>opener?.focus());
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close();}});
document.querySelectorAll('[data-dialog]').forEach(x=>x.addEventListener('click',()=>open(x.dataset.dialog,text[x.dataset.dialog])));
const news=document.querySelector('#news-grid'),dots=document.querySelector('.dots'),list=document.querySelector('.filters'), status=document.querySelector('#news-status'), all=document.querySelector('#all');
function make(tag, cls, label){const n=document.createElement(tag);if(cls)n.className=cls;if(label)n.textContent=label;return n;}
function render(focus){
 const data=rows.filter(r=>!filter||r[3].includes(filter)),pageCount=Math.ceil(data.length/3);
 const visible=showAll?data:data.slice(page*3,page*3+3);
 news.replaceChildren();dots.replaceChildren();list.replaceChildren();
 for(const [iso,stamp,name,,color,tag] of visible){
   const article=make('article','article'), btn=make('button'), thumb=make('span','thumbnail '+color,'Image 16:9'), time=make('time','',stamp);
   thumb.setAttribute('aria-hidden','true');if(tag)thumb.append(make('span','tag',tag));time.dateTime=iso;
   btn.append(thumb,time,make('strong','',name));btn.addEventListener('click',()=>open(name,'Article de démonstration. Le titre et la date illustrent la mise en page ; aucune information syndicale officielle n’est publiée ici.'));article.append(btn);news.append(article);
 }
 dots.hidden=showAll||pageCount<=1;
 if(!dots.hidden)for(let i=0;i<pageCount;i++){
   const btn=make('button');btn.setAttribute('aria-label','Page '+(i+1));btn.dataset.page=String(i);
   if(i===page)btn.setAttribute('aria-current','true');
   btn.append(make('span'));btn.addEventListener('click',()=>{page=i;render({type:'page',i});});dots.append(btn);
 }
 for(const [i,name] of filters.entries()){
    const btn=make('button','',name);btn.setAttribute('aria-pressed',String(filter===name));btn.dataset.filter=String(i);
    btn.addEventListener('click',()=>{filter=filter===name?null:name;page=0;showAll=false;render({type:'filter',i});});list.append(btn);
 }
 all.textContent=showAll?'Réduire le fil d’info':'Voir tout le fil d’info';all.setAttribute('aria-expanded',String(showAll));
 status.textContent=visible.length+' article'+(visible.length===1?'':'s')+' à l’écran'+(filter?' · '+filter:'');
 if(focus) document.querySelector('[data-'+focus.type+'="'+focus.i+'"]')?.focus();
}
all.addEventListener('click',()=>{showAll=!showAll;filter=null;page=0;render();});
const menu=document.querySelector('.menu-button'),nav=document.querySelector('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');}
menu.addEventListener('click',()=>toggle(menu.getAttribute('aria-expanded')==='false'));
nav.querySelectorAll('a').forEach(x=>x.addEventListener('click',()=>toggle(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus();}});
render();

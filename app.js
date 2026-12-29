'use strict';
const $ = s => document.querySelector(s);
const menu = $('#nav'), burger = $('#burger');
function toggleMenu(open) { menu.classList.toggle('open',open); burger.setAttribute('aria-expanded',String(open)); burger.setAttribute('aria-label',open?'Close menu':'Open menu'); }
burger.addEventListener('click',()=>toggleMenu(!menu.classList.contains('open')));
menu.addEventListener('click',e=>{if(e.target.closest('a'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
const slides = [...document.querySelectorAll('.heroimg')];
const slideButtons = [...document.querySelectorAll('[data-slide]')];
const slideLabels = ['Collection stories','Product details','Everyday apparel','Made to move'];
const carouselMotion = matchMedia('(prefers-reduced-motion: reduce)');
const carouselPause = $('#carouselPause');
let currentSlide = 0, carouselTimer, carouselPaused = carouselMotion.matches;
function showSlide(index) {
 currentSlide = (index + slides.length) % slides.length;
 slides.forEach((slide,i)=>slide.classList.toggle('active',i===currentSlide));
 slideButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===currentSlide)));
 $('#slideLabel').textContent=slideLabels[currentSlide];
}
function syncCarousel() {
 clearInterval(carouselTimer);
 carouselPause.textContent=carouselPaused?'Play':'Pause';
 carouselPause.setAttribute('aria-label',carouselPaused?'Play photo carousel':'Pause photo carousel');
 if(!carouselPaused && !document.hidden) carouselTimer=setInterval(()=>{if(!$('#viewer').open && !$('#nav').classList.contains('open'))showSlide(currentSlide+1);},5000);
}
slideButtons.forEach((button,i)=>button.addEventListener('click',()=>{showSlide(i);syncCarousel();}));
carouselPause.addEventListener('click',()=>{carouselPaused=!carouselPaused;syncCarousel();});
$('.slideControls').addEventListener('focusin',event=>{if(event.target!==carouselPause){carouselPaused=true;syncCarousel();}});
carouselMotion.addEventListener('change',()=>{carouselPaused=carouselMotion.matches;syncCarousel();});
document.addEventListener('visibilitychange',syncCarousel);
syncCarousel();

const projects = [{"video": "https://raw.githubusercontent.com/Offshorecreative/wellnes-video/main/SPORTWEAR.mp4", "poster": "assets/activewear-film-poster.webp", "category": "Campaign film", "title": "Activewear in motion", "description": "An activewear production combining styling, movement and personality."}, {"category": "Studio photography", "title": "Collection in focus", "description": "Two studio portraits bringing people, styling and activewear together.", "images": [{"src": "assets/wellness-activewear-group.webp", "alt": "Four models wearing black activewear in a studio"}, {"src": "assets/wellness-activewear-duo.webp", "alt": "Two models wearing white and gray activewear in a studio"}]}, {"video": "https://raw.githubusercontent.com/Offshorecreative/video-marketplace/main/AWANI-Product-Video-Reels-v011.mp4", "poster": "assets/marketplace-video-01.webp", "category": "Product reel", "title": "AWANI Tropical Flavors", "description": "A product-focused creative production by Offshore Creative."}, {"video": "https://raw.githubusercontent.com/Offshorecreative/video-marketplace/main/AWANI-Product-Video-Reels-v012.mp4", "poster": "assets/marketplace-video-02.webp", "category": "Product reel", "title": "AWANI A Taste of Bali", "description": "A product-focused creative production by Offshore Creative."}, {"video": "https://raw.githubusercontent.com/Offshorecreative/video-marketplace/main/Copy-of-Studio-Balii-Blis-1.mp4", "poster": "assets/marketplace-video-03.webp", "category": "Fashion film", "title": "Bali Blis Studio Collection", "description": "A product-focused creative production by Offshore Creative."}, {"video": "https://raw.githubusercontent.com/Offshorecreative/video-marketplace/main/ET-191026-NEW-Change-Shirt%20JKT-ADS.mp4", "poster": "assets/marketplace-video-04.webp", "category": "Apparel campaign", "title": "Oversized Tee in Motion", "description": "A product-focused creative production by Offshore Creative."}, {"video": "https://raw.githubusercontent.com/Offshorecreative/video-marketplace/main/ET-211026-Totebag-Motion%20ADS-v1-4.mp4", "poster": "assets/marketplace-video-05.webp", "category": "Motion graphics", "title": "Tote Bag Motion Ad", "description": "A product-focused creative production by Offshore Creative."}, {"video": "https://raw.githubusercontent.com/Offshorecreative/video-marketplace/main/ET-261001-Hat-Motion-ADS.mp4", "poster": "assets/marketplace-video-06.webp", "category": "Motion graphics", "title": "Cap Motion Ad", "description": "A product-focused creative production by Offshore Creative."}, {"category": "Product photography / 13 photos", "title": "Product Photoshoot", "description": "Product, apparel, swimwear and activewear photography.", "images": [{"src": "assets/product-photo-01.webp", "alt": "AWANI preserve jars arranged in a studio"}, {"src": "assets/product-photo-02.webp", "alt": "AWANI preserve jar with toast"}, {"src": "assets/product-photo-03.webp", "alt": "Model wearing pink crochet swimwear and a matching cap"}, {"src": "assets/product-photo-04.webp", "alt": "Model in a black T-shirt and denim shorts seated in a studio"}, {"src": "assets/product-photo-05.webp", "alt": "Seated model showcasing a black T-shirt"}, {"src": "assets/product-photo-06.webp", "alt": "Yellow crochet swimwear held up against a studio backdrop"}, {"src": "assets/product-photo-07.webp", "alt": "Two models wearing colorful crochet swimwear"}, {"src": "assets/product-photo-08.webp", "alt": "Model wearing a pink activewear set"}, {"src": "assets/product-photo-09.webp", "alt": "Model in a neutral fitted sports outfit"}, {"src": "assets/product-photo-10.webp", "alt": "Model in a pale green activewear set"}, {"src": "assets/product-photo-11.webp", "alt": "Seated model wearing black activewear"}, {"src": "assets/product-photo-12.webp", "alt": "Model in black activewear with arms raised"}, {"src": "assets/product-photo-13.webp", "alt": "Model wearing black activewear seated on the studio floor"}]}];
const viewer = $('#viewer');
const fullPhoto = $('#fullPhoto'), fullVideo = $('#fullVideo');
const galleryControls = $('#galleryControls');
const youtubeHolder = $('#youtubeHolder');
const soundButton = viewer.querySelector('.sound');
function syncSound() {
  soundButton.textContent = fullVideo.muted ? 'Sound on' : 'Mute';
  soundButton.setAttribute('aria-label', fullVideo.muted ? 'Turn sound on' : 'Mute sound');
}
soundButton.addEventListener('click', () => { fullVideo.muted = !fullVideo.muted; syncSound(); });
fullVideo.addEventListener('volumechange', syncSound);
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const previewVideos = [...document.querySelectorAll('.previewVideo')];
const visiblePreviews = new Set();
let lastProjectButton, currentProject, photoIndex = 0;

function syncPreviews() {
  previewVideos.forEach(video => {
    if (visiblePreviews.has(video) && !viewer.open && !document.hidden && !motionPreference.matches) {
      if (!video.getAttribute('src')) video.src = video.dataset.src;
      video.muted = true;
      video.play().catch(() => {});
    } else video.pause();
  });
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) visiblePreviews.add(entry.target);
      else visiblePreviews.delete(entry.target);
    });
    syncPreviews();
  }, {threshold: 0.15});
  previewVideos.forEach(video => {
    observer.observe(video);
    video.addEventListener('play', () => {
      if (!visiblePreviews.has(video) || viewer.open || document.hidden || motionPreference.matches) video.pause();
    });
  });
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    fullVideo.pause();
    youtubeHolder.querySelector('iframe')?.contentWindow?.postMessage(JSON.stringify({event:'command',func:'pauseVideo',args:[]}), 'https://www.youtube.com');
  }
  syncPreviews();
});
motionPreference.addEventListener('change', syncPreviews);

function showPhoto(index) {
  if (!currentProject?.images) return;
  const photos = currentProject.images;
  photoIndex = (index + photos.length) % photos.length;
  fullPhoto.src = photos[photoIndex].src;
  fullPhoto.alt = photos[photoIndex].alt;
  $('#photoCount').textContent = `${photoIndex + 1} / ${photos.length}`;
}
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  currentProject = projects[Number(button.dataset.project)];
  lastProjectButton = button;
  const p = currentProject;
  $('#category').textContent = p.category;
  $('#projectTitle').textContent = p.title;
  $('#projectDescription').textContent = p.description;
  $('#videoStatus').hidden = true;
  youtubeHolder.replaceChildren();
  youtubeHolder.hidden = !p.youtube;
  soundButton.hidden = !p.video;
  fullPhoto.hidden = !!(p.video || p.youtube);
  fullVideo.hidden = !p.video;
  galleryControls.hidden = !p.images;
  if (p.video) {
    fullVideo.poster = p.poster;
    fullVideo.src = p.video;
    fullVideo.setAttribute('aria-label', p.title);
    fullVideo.muted = true;
    syncSound();
  } else if (p.youtube) {
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube.com/embed/${p.youtube}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
    frame.title = p.title;
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    youtubeHolder.append(frame);
  } else {
    showPhoto(0);
  }
  viewer.showModal();
  document.body.classList.add('modal-open');
  syncPreviews();
  if (p.video) fullVideo.play().catch(() => {
    if (!viewer.open || currentProject !== p) return;
    $('#videoStatus').textContent = 'Tap the play button to watch this video.';
    $('#videoStatus').hidden = false;
  });
}));
fullVideo.addEventListener('playing', () => { $('#videoStatus').hidden = true; });
fullVideo.addEventListener('error', () => {
  if (!viewer.open || !currentProject?.video) return;
  $('#videoStatus').textContent = 'The video could not load. Please close it and try again.';
  $('#videoStatus').hidden = false;
});
$('#previousPhoto').addEventListener('click', () => showPhoto(photoIndex - 1));
$('#nextPhoto').addEventListener('click', () => showPhoto(photoIndex + 1));
viewer.addEventListener('keydown', event => {
  if (!currentProject?.images) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(photoIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const bounds = viewer.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
});
viewer.addEventListener('close', () => {
  youtubeHolder.replaceChildren();
  youtubeHolder.hidden = true;
  soundButton.hidden = true;
  fullVideo.pause();
  fullVideo.removeAttribute('src');
  fullVideo.load();
  currentProject = null;
  document.body.classList.remove('modal-open');
  lastProjectButton?.focus({preventScroll: true});
  syncPreviews();
});
const sectors={"spa": {"title": "Show the fit. Tell the story.", "text": "Bring texture, silhouette and movement into focus. From an individual piece to a full collection, create a visual world people can see themselves in.", "items": ["On-model photography and collection films", "Detail shots for fabric, fit and finish", "Launch assets for your store and social channels"], "cta": "Talk about your collection"}, "studio": {"title": "Make the ritual feel real.", "text": "Pair clear product imagery with textures, routines and demonstrations that help people understand how your products belong in their day.", "items": ["Styled product and texture photography", "How-to videos and routine-led content", "Consistent launch and campaign visuals"], "cta": "Talk about your beauty brand"}, "retreat": {"title": "Give your products a place.", "text": "Show scale, materials and everyday use through considered styling. Help customers picture each piece in their own space.", "items": ["Styled interiors and product details", "Use-case films and collection stories", "Product page and seasonal campaign assets"], "cta": "Talk about your home collection"}, "fitness": {"title": "Bring the flavor to the screen.", "text": "Capture the packaging, preparation and moments around your product with food styling and a distinct visual direction.", "items": ["Packaging and styled food photography", "Preparation films and short-form edits", "Launch creative and social content"], "cta": "Talk about your food brand"}, "product": {"title": "Small details. A strong impression.", "text": "Show what makes your products useful, considered and distinctive, from materials and finish to the way people use them.", "items": ["Product portraits and close-up details", "Lifestyle imagery and demonstrations", "Creative assets for your listings and ads"], "cta": "Talk about your product"}};
const tabs=[...document.querySelectorAll('[data-sector]')];
function setSector(tab){const s=sectors[tab.dataset.sector];tabs.forEach(t=>{t.setAttribute('aria-selected',String(t===tab));t.tabIndex=t===tab?0:-1});$('#sectorPanel').setAttribute('aria-labelledby',tab.id);$('#sectorTitle').textContent=s.title;$('#sectorText').textContent=s.text;$('#sectorList').replaceChildren(...s.items.map(text=>{const li=document.createElement('li');li.textContent=text;return li}));$('#sectorCta').textContent=s.cta}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>setSector(tab));tab.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();setSector(tabs[n]);tabs[n].focus()})});
const form=$('#inquiry');
['name','brand'].forEach(name=>form.elements[name].addEventListener('input',()=>form.elements[name].setCustomValidity('')));
form.addEventListener('submit',e=>{e.preventDefault();for(const name of ['name','brand']){if(!form.elements[name].value.trim()){form.elements[name].setCustomValidity('Please fill in this field.');form.reportValidity();return}}
const data=new FormData(form);const rows=[['Name',data.get('name')],['Brand / business',data.get('brand')],['Instagram / website',data.get('profile')],['Services',data.getAll('service').join(', ')],['Ideal start date',data.get('date')],['Project details',data.get('details')]];
const message=['Hi Offshore Creative!','I’d like to discuss an e-commerce project.',...rows.filter(([,value])=>value?.trim()).map(([label,value])=>`${label}: ${value.trim()}`)].join('\n\n');
const url='https://wa.me/628113935959?text='+encodeURIComponent(message);window.open(url,'_blank','noopener,noreferrer');
const status=$('#formStatus');status.hidden=false;status.replaceChildren(document.createTextNode('Your brief is ready. '));const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Continue to WhatsApp';status.append(link);
});

const collectionLink = document.querySelector('.combinedGallery');
const photoCollection = document.querySelector('#products-people-gallery');
collectionLink.addEventListener('click', event => {
 event.preventDefault();
 photoCollection.hidden = false;
 collectionLink.setAttribute('aria-expanded', 'true');
 photoCollection.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start'});
 document.querySelector('#galleryTitle').focus({preventScroll: true});
});

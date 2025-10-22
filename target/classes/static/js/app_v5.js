document.addEventListener('DOMContentLoaded', () => {
  const audio = document.getElementById('audio');
  const cardsEl = document.getElementById('cards');
  const sideListContent = document.getElementById('sideListContent');
  const sectionTitle = document.getElementById('sectionTitle');
  const playBtn = document.getElementById('play');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const seek = document.getElementById('seek');
  const miniPlay = document.getElementById('miniPlay');
  const miniTitle = document.getElementById('miniTitle');
  const miniArtist = document.getElementById('miniArtist');
  const poster = document.getElementById('poster');
  const trackTitle = document.getElementById('trackTitle');
  const trackMeta = document.getElementById('trackMeta');
  const volume = document.getElementById('volume');
  const searchInput = document.getElementById('search');
  const clearSearch = document.getElementById('clearSearch');

  let data = [];
  let currentIndex = -1;
  let playing = false;

  // Helper para crear póster SVG de películas
  function svgPoster(title, subtitle, bg="#111"){
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'>
      <rect width='100%' height='100%' fill='${bg}'/>
      <text x='50%' y='44%' font-size='32' fill='#ffffff' font-weight='700' text-anchor='middle' font-family='Arial'>${escapeHtml(title.slice(0,18))}</text>
      <text x='50%' y='60%' font-size='14' fill='#9a9a9a' text-anchor='middle' font-family='Arial'>${escapeHtml(subtitle)}</text>
    </svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }
  function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  // Películas
  const MOVIES = [
    { id:'mv1', type:'movies', title:'Iron Man', release_date:'2008', duration:126*60, overview:'El multimillonario Tony Stark crea una armadura para salvar su vida y proteger al mundo.', trailer:'https://www.youtube.com/embed/8hYlB38asDY' },
    { id:'mv2', type:'movies', title:'The Avengers', release_date:'2012', duration:143*60, overview:'Los superhéroes se unen para detener una amenaza global.', trailer:'https://www.youtube.com/embed/eOrNdBpGMv8' },
    { id:'mv3', type:'movies', title:'Black Panther', release_date:'2018', duration:134*60, overview:'T\'Challa regresa a Wakanda para ser rey y enfrenta enemigos poderosos.', trailer:'https://www.youtube.com/embed/xjDjIWPwcPU' },
    { id:'mv4', type:'movies', title:'Thor: Ragnarok', release_date:'2017', duration:130*60, overview:'Thor debe escapar de un planeta y detener el fin de Asgard.', trailer:'https://www.youtube.com/embed/ue80QwXMRHg' },
    { id:'mv5', type:'movies', title:'Doctor Strange', release_date:'2016', duration:115*60, overview:'Un neurocirujano descubre las artes místicas y protege la realidad.', trailer:'https://www.youtube.com/embed/HSzx-zryEgM' },
    { id:'mv6', type:'movies', title:'Avengers: Infinity War', release_date:'2018', duration:149*60, overview:'Los héroes luchan contra Thanos para salvar el universo.', trailer:'https://www.youtube.com/embed/6ZfuNTqbHE8' }
  ];

  const MUSIC = [
    { id:'feid1', type:'music', title:'Alakran', artist:'Feid', album:'Ferxxocalipsis', duration:230, image:'/assets/images/FXCS.jpg', src:'/assets/music/ALAKRAN.mp3' },
    { id:'badbunny1', type:'music', title:'Moscow Mule', artist:'Bad Bunny', album:'Un Verano Sin Ti', duration:180, image:'/assets/images/UVST.jpg', src:'/assets/music/Moscow Mule.mp3' },
     { id:'gunsnroses1', type:'music', title:'Sweet Child O´ Mine', artist:'Guns N Roses', album:'Appettite For Destruction', duration:180, image:'/assets/images/AFD.jpg', src:'/assets/music/Moscow Mule.mp3' }
   
  ];

  // Combinar datos
  data = MUSIC.concat(MOVIES.map(mv => Object.assign({}, mv, { image: svgPoster(mv.title, mv.release_date, '#0b0b0b') })));

  function formatDuration(s){
    if(!s) return '--';
    if(s>=3600){ const h=Math.floor(s/3600), m=Math.floor((s%3600)/60); return `${h}h ${m}m`; }
    const m=Math.floor(s/60), sec=s%60; return `${m}:${String(sec).padStart(2,'0')}`;
  }

  function renderCards(items){
    cardsEl.innerHTML='';
    if(items.length===0){ cardsEl.innerHTML='<div style="color:var(--muted)">No hay resultados.</div>'; return; }
    items.forEach(item=>{
      const card=document.createElement('div'); card.className='card';
      const posterHtml = `<img src="${item.image}" style="width:84px;height:84px;border-radius:6px;object-fit:cover">`;
      card.innerHTML = `
        <div class="poster" data-id="${item.id}">${posterHtml}</div>
        <div class="info">
          <div class="title">${item.title}</div>
          <div class="meta">${item.artist || item.release_date || ''} • ${formatDuration(item.duration)}</div>
          ${item.type==='movies'?`<div style="font-size:13px;color:var(--muted);margin-top:6px">${item.overview}</div>`:''}
        </div>
        <div class="actions">
          <button class="btn play" data-id="${item.id}">⏵</button>
          <button class="btn fav" data-id="${item.id}">${localStorage.getItem('fav_'+item.id)?'♥':'♡'}</button>
          ${item.type==='movies'?`<button class="btn trailer" data-id="${item.id}">Ver Tráiler</button>`:''}
        </div>
      `;
      cardsEl.appendChild(card);
    });
    attachCardHandlers();
  }

  function attachCardHandlers(){
    document.querySelectorAll('.card .play').forEach(btn=> btn.onclick = e=> playById(e.currentTarget.dataset.id));
    document.querySelectorAll('.card .fav').forEach(btn=> btn.onclick = e=>{
      const id=e.currentTarget.dataset.id;
      if(localStorage.getItem('fav_'+id)){ localStorage.removeItem('fav_'+id); e.currentTarget.textContent='♡'; }
      else { localStorage.setItem('fav_'+id,'1'); e.currentTarget.textContent='♥'; }
    });
    document.querySelectorAll('.card .trailer').forEach(btn=> btn.onclick = e=> showTrailer(e.currentTarget.dataset.id));
    document.querySelectorAll('.poster').forEach(p=> p.onclick = e=> playById(e.currentTarget.dataset.id));
  }

  function playById(id){
    const idx = data.findIndex(d=>d.id===id);
    if(idx<0) return;
    const item = data[idx];
    currentIndex = idx;
    if(item.type==='movies'){
      updateUIForItem(item);
      trackTitle.textContent = item.title;
      trackMeta.textContent = item.release_date || '';
      poster.innerHTML = `<img src="${item.image}" style="width:64px;height:64px;object-fit:cover;border-radius:6px">`;
      playBtn.textContent = '⏵';
      playing = false;
      return;
    }
    if(item.src){ audio.src = item.src; playBtn.textContent='⏵'; playing=false; }
    updateUIForItem(item);
  }

  function updateUIForItem(item){
    miniTitle.textContent = item.title;
    miniArtist.textContent = item.artist || item.release_date || '';
    trackTitle.textContent = item.title;
    trackMeta.textContent = item.artist || item.release_date || '';
    poster.textContent = '';
  }

  function showTrailer(id){
    const item = data.find(d=>d.id===id);
    if(!item || !item.trailer){ alert('No trailer disponible'); return; }
    const modal = document.createElement('div');
    modal.style = 'position:fixed;inset:0;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;z-index:9999;';
    modal.innerHTML = `<div style="width:90%;max-width:1000px;background:#000;border-radius:8px;padding:12px">
      <button id="closeModal" style="float:right">Cerrar</button>
      <div style="padding-top:56%;position:relative">
        <iframe src="${item.trailer}?autoplay=1" frameborder="0" allow="autoplay; encrypted-media" style="position:absolute;inset:0;width:100%;height:100%"></iframe>
      </div>
    </div>`;
    document.body.appendChild(modal);
    modal.querySelector('#closeModal').onclick = ()=> document.body.removeChild(modal);
  }

  // Controles
  playBtn.onclick = ()=> {
    if(currentIndex<0 || !audio.src) return;
    if(playing){ audio.pause(); playing=false; playBtn.textContent='⏵'; miniPlay.textContent='⏵'; }
    else { audio.play(); playing=true; playBtn.textContent='⏸'; miniPlay.textContent='⏸'; }
  };
  prevBtn.onclick = ()=> {
    const music=data.filter(d=>d.type==='music');
    if(music.length===0) return;
    if(currentIndex<0){ playById(music[0].id); return; }
    let idx=music.findIndex(m=>m.id===data[currentIndex].id);
    idx=(idx-1+music.length)%music.length;
    playById(music[idx].id);
  };
  nextBtn.onclick = ()=> {
    const music=data.filter(d=>d.type==='music');
    if(music.length===0) return;
    if(currentIndex<0){ playById(music[0].id); return; }
    let idx=music.findIndex(m=>m.id===data[currentIndex].id);
    idx=(idx+1)%music.length;
    playById(music[idx].id);
  };
  audio.ontimeupdate = ()=> {
    if(!audio.duration) return;
    seek.value = Math.floor((audio.currentTime/audio.duration)*100);
    document.getElementById('miniSeek').value = seek.value;
  };
  seek.oninput = e=> { if(!audio.duration) return; audio.currentTime = (e.target.value/100)*audio.duration; };
  miniPlay.onclick = ()=> playBtn.onclick();
  volume.oninput = e=> audio.volume = e.target.value;
  searchInput.oninput = e=> filterAndShow(currentTabType, e.target.value);
  clearSearch.onclick = ()=> { searchInput.value=''; filterAndShow(currentTabType,''); };

  let currentTabType = 'all';

  document.querySelectorAll('.tab').forEach(t=> t.onclick = e=>{
    document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
    e.currentTarget.classList.add('active');
    currentTabType = e.currentTarget.dataset.type;
    filterAndShow(currentTabType, searchInput.value);
  });

  document.querySelectorAll('.nav-btn').forEach(b=> b.onclick = e=>{
    document.querySelectorAll('.nav-btn').forEach(x=>x.classList.remove('active'));
    e.currentTarget.classList.add('active');
    const s=e.currentTarget.dataset.section;
    sectionTitle.textContent = s.charAt(0).toUpperCase()+s.slice(1);
    if(s==='favorites'){ renderCards(data.filter(d=> localStorage.getItem('fav_'+d.id))); return; }
    currentTabType = (s==='music'||s==='movies') ? s : 'all';
    document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active', x.dataset.type==='all'));
    filterAndShow(currentTabType, searchInput.value);
  });

  function filterAndShow(type='all', q=''){
    let items = data.slice();
    if(type!=='all') items = items.filter(i=> i.type===type);
    if(q) items = items.filter(i=> (i.title + ' ' + (i.artist||'')).toLowerCase().includes(q.toLowerCase()));
    renderCards(items);
  }

  // Inicializar
  renderSideList(data.filter(d=>d.type==='music').concat(data.filter(d=>d.type==='movies')));
  // Activar tab "Todo" desde el inicio y renderizar todo
  currentTabType = 'all';
  document.querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x.dataset.type === 'all'));
  filterAndShow(currentTabType, '');
});

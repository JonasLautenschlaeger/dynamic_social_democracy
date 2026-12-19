/* An independent set of controls for the hosted Dynamic Social Democracy game. */
function startPicker() {
(() => {
  'use strict';
  const base = 'https://originn0.github.io/dynamic_social_democracy/';
  if (self !== top || ![base,base + 'index.html'].includes(location.origin + location.pathname)) return;
  if (window.dsdPicker) return;
  const content = document.getElementById('content');
  const tools = document.getElementById('tools_wrapper');
  const engine = () => window.dendryUI && window.dendryUI.dendryEngine;
  const decks = [
    {key:'party', id:'main.party', name:'Party Actions'},
    {key:'govt', id:'main.govt', name:'Cabinet'}
  ];
  function elem(tag,cls,text) {
    const n=document.createElement(tag);
    if (cls) n.className=cls;
    if (text !== undefined) n.textContent=text;
    return n;
  }
  function button(cls,text) {
    const n=elem('button',cls,text);
    n.type='button';
    return n;
  }
  if (!content || !engine() || typeof engine()._compileChoices !== 'function') {
    const note=elem('div','', 'The game or its card controls could not load. Check your connection. ');
    note.style.cssText='padding:20px; font:16px/1.5 sans-serif; background:#fff3dc; color:#281c17';
    const retry=button('','Try again');
    retry.style.cssText='min-height:44px; margin:4px; padding:6px 16px';
    retry.onclick=()=>location.reload();
    note.append(retry);
    document.body.prepend(note);
    return;
  }
  const styles=elem('style');
  styles.textContent=`
    body { --cp-paper:#fffaf0; --cp-ink:#2b201a; --cp-muted:#645951; --cp-line:#d8cfc0;
      --cp-chip:#eee3d1; --cp-red:#922634; --cp-blue:#21495b; --cp-gold:#ffda8f; }
    body.dark-mode { --cp-paper:#272422; --cp-ink:#fffaef; --cp-muted:#dfd3c4; --cp-line:#514c46;
      --cp-chip:#453e37; --cp-red:#9e2b3c; --cp-blue:#25566c; }
    #cp-status { box-sizing:border-box; text-indent:0; text-align:left; display:none!important;
      cursor:pointer; touch-action:manipulation; margin:0; font:inherit; appearance:none; padding:0; border:0 }
    #cp-status svg { flex:none; display:block }
    html.cp-hide-news #content.cp-table :is(.scrollable-box, #news_tab) { display:none!important }
    html.cp-hide-cards #content :is(ul.decks,ul.hand,.deck-description,.hand-description),
    html.cp-hide-cards #content hr:has(+ :is(.deck-description,.hand-description)) { display:none!important }
    #options label.cp-display { display:flex; align-items:center; gap:10px; min-height:44px;
      cursor:pointer; font-weight:600; text-align:left }
    #options .cp-display input { margin:0; flex:none }
    #content.cp-browsing > :not(#cp-actions) { display:none!important }
    #cp-actions h1:focus { outline:none }
    #content ul.pinned-cards { flex-wrap:wrap }
    #content .cp-slot .card-caption { cursor:pointer }
    #content .cp-slot [aria-disabled="true"] { cursor:default; opacity:.6 }
    @media (max-width:820px) {
      #mid_panel { margin:0 auto; max-width:595px; }
      #page, #tools_wrapper { position:static; }
      #tools_wrapper { margin:0 auto 8px; max-width:595px; }
      #tools_wrapper.cp-pregame { display:none!important; }
      #tools_wrapper .tools { float:none; margin:0 0 8px; width:100%; box-sizing:border-box; overflow:auto; }
      #tools_wrapper.cp-compact:not(.cp-expanded) .tools { display:none!important; }
      #cp-status:not([hidden]) { display:flex!important; justify-content:space-between; align-items:center; gap:8px;
        min-height:45px; width:100%; background:var(--cp-paper); color:var(--cp-ink);
        padding:9px 12px; border:1px solid var(--cp-line); border-radius:6px; font:500 13px/1.4 system-ui,sans-serif; }
      #cp-status .cp-show { display:flex; align-items:center; gap:5px; font-weight:650; }
      #cp-status[aria-expanded=true] svg { transform:rotate(180deg); }
      #mid_panel header { text-align:center; line-height:1.3; margin:8px auto; max-width:100%; }
      #mid_panel #header-links { float:none; display:flex; align-items:center; justify-content:space-around;
        padding:0; margin:6px 0 0; box-shadow:none; border-top:1px solid var(--cp-line); border-bottom:1px solid var(--cp-line); }
      #mid_panel #header-links a { flex:1; text-align:center; padding:11px 4px; line-height:1.25; }
      #mid_panel header h2 { display:block; font-size:14px; margin-top:3px }
      #content { box-sizing:border-box; width:100%; max-width:100%; padding:13px; }
      #content .scrollable-box { width:auto; max-width:100%; }
      #content .pinned-text-description { white-space:pre-line; }
      #content .choices li { min-height:28px; }
      #content .choices a { line-height:1.5; }
      #content ul.hand, #content ul.decks, #content ul.pinned-cards { display:grid; grid-template-columns:repeat(auto-fit,minmax(118px,1fr)); justify-items:center; gap:14px 4px; }
      #content .deck,#content .card-in-hand,#content .pinned-card { margin:0; text-align:center; }
      #content .card:hover { left:auto; top:auto; }
      #save, #options { background:#15110dbd; overscroll-behavior:contain; z-index:8; }
      .overlay .overlay_top { box-sizing:border-box; width:calc(100% - 16px); margin:14px auto; overflow:auto;
        background:var(--cp-paper); color:var(--cp-ink); padding:12px; border:none; border-radius:12px;
        font:14px/1.35 system-ui,sans-serif; }
      .overlay .overlay_top button, #save input::file-selector-button {
        border:0; border-radius:6px; min-height:42px; padding:6px 12px; font:600 14px/1.2 system-ui,sans-serif;
        color:var(--cp-ink); background:var(--cp-chip); }
      .overlay .overlay_top button:active { filter:brightness(.88); }
      #save table, #save tbody { display:block; }
      #save tr { display:grid; grid-template-columns: minmax(0,1fr) repeat(3,auto);
        align-items:center; gap:5px; padding:7px 0; border-bottom:1px solid var(--cp-line); }
      #save td { padding:0; }
      #save tr td:first-child { font-weight:600; }
      #save tr td:nth-child(3) { grid-column:4;grid-row:1; }
      #save tr td:nth-child(5) { grid-column:3;grid-row:1; }
      #save tr:last-child { border-bottom:0; padding-bottom:0; }
      #save tr:last-child td, #save td[colspan], #save .save_info { grid-column:1/-1; }
      #save .save_info { grid-row:2; min-width:0; color:var(--cp-muted); font-size:12px; overflow-wrap:anywhere; }
      #save .save_button, #options tr:last-child td:first-child button, #save tr:last-child button {
        background:var(--cp-red); color:#fffaf1; }
      #save .delete_button { background:transparent; color:var(--link-color); }
      #save input { display:block; width:100%; margin-top:5px; }
      #save tr:last-child button { width:100%; }
      #options table { width:100%; border-collapse:collapse; }
      #options tr:nth-child(even):not(:last-child) { display:none; }
      #options tr:last-child { border-top:1px solid var(--cp-line); }
      #options tr:last-child td { padding:12px 0 0; }
      #options tr:last-child td:last-child { text-align:right; }
      #options tr:not(:last-child) { height:54px; }
      #options td:first-child { font-weight:600; }
      #options input { width:19px; height:19px; accent-color:var(--cp-red); }
      #options label { display:grid; align-items:center; min-height:44px; }
      #options tbody { display:block; }
      #options tr:not(:last-child) { display:grid; align-items:center;
        grid-template-columns:minmax(0,1.4fr) minmax(0,.85fr) 33px minmax(0,.85fr) 30px; }
      #options tr:last-child { display:flex; justify-content:space-between; }
      #options .overlay_top { padding:8px 12px 14px; }
    }
    @media (max-width:360px) {
      #save .overlay_top button { padding:6px 8px; font-size:13px; }
      #options .overlay_top { font-size:13px; }
    }
  `;
  document.head.append(styles);
  // Hide only the rendered table areas. The hand still belongs to the engine.
  const displayOptions=document.getElementById('options');
  function displaySetting(id,preference,title) {
    if (!displayOptions) return;
    const label=elem('label','cp-display');
    const toggle=elem('input');
    toggle.type='checkbox';
    toggle.id=id;
    try { toggle.checked=localStorage.getItem(preference)==='1'; } catch {}
    const apply=()=>document.documentElement.classList.toggle(id,toggle.checked);
    apply();
    toggle.addEventListener('change',()=>{
      apply();
      try { localStorage.setItem(preference,toggle.checked?'1':'0'); } catch {}
    });
    label.append(toggle,elem('span','',title));
    const table=displayOptions.querySelector('table');
    if (table) table.before(label);
    else (displayOptions.querySelector('.overlay_top') || displayOptions).prepend(label);
  }
  displaySetting('cp-hide-cards','dsd.hideDecksAndHand','Hide decks and hand');
  displaySetting('cp-hide-news','dsd.hideNews','Hide news');
  const vectors={
    party:'M4 5.5 9 4m-5 1.5-2 12 3 .6M9 5V2l11 1-.2 2M8 7h13v15H8zM11 11h7m-7 4h7m-7 3h4',
    govt:'M2 9h20L12 3 2 9Zm3 3v6m4.7-6v6m4.6-6v6m4.7-6v6M3 21h18',
    close:'M6 6l12 12M6 18 18 6',
    next:'M9 5l7 7-7 7',
    down:'M5 9l7 7 7-7',
    find:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0Zm-2.2 5.3L21 21',
    lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3'
  };
  function icon(name,size=20) {
    const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
    for (const [k,v] of Object.entries({viewBox:'0 0 24 24',width:size,height:size,fill:'none',stroke:'currentColor',
      'stroke-linecap':'round','stroke-linejoin':'round','stroke-width':'1.8','aria-hidden':'true'})) svg.setAttribute(k,v);
    path.setAttribute('d',vectors[name]); svg.append(path);
    return svg;
  }
  function plain(value) {
    if (!value) return '';
    const template=document.createElement('template');
    template.innerHTML=window.dendryUI.contentToHTML.convertLine(value);
    return template.content.textContent.replace(/\s+/g,' ').trim();
  }
  const status=button(); status.id='cp-status'; status.hidden=true;
  status.setAttribute('aria-expanded','false');
  const stamp=elem('span'),more=elem('span','cp-show','Status');
  more.append(icon('down',15)); status.append(stamp,more);
  if (tools) tools.prepend(status);
  function expand(show) {
    tools.classList.toggle('cp-expanded',show);
    status.setAttribute('aria-expanded',String(show));
  }
  status.onclick=()=>expand(!tools.classList.contains('cp-expanded'));

  const page=elem('section'); page.id='cp-actions';
  const heading=elem('h1'); heading.tabIndex=-1;
  const intro=elem('p');
  const list=elem('ul','choices');
  page.append(heading,intro,list);
  page.addEventListener('keydown',ev=>{
    if (ev.key==='Escape') { ev.preventDefault(); close(true); }
  });

  let active=null, lastScene=null, lastEngine=null;
  function onTable(e) {
    return !!(e && e.state && !e.state.gameOver && (e.state.sceneId==='main'||e.state.sceneId==='main.main_easy')
      && e.getCurrentScene().isHand && Array.isArray(e.state.currentHands[e.state.sceneId]));
  }
  // Ask the engine for the entire eligible set, before its random pick.
  // This includes eligible cards already in hand so they, too, can be played.
  function options(e,d) {
    if (!onTable(e)) return [];
    const deck=e.game.scenes[d.id];
    const hand=e.state.currentHands[e.state.sceneId];
    if (!deck || !deck.isDeck || !(e.getCurrentChoices()||[]).some(c=>c.id===d.id)) return [];
    if (!e._runPredicate(deck.viewIf,true) || !e._runPredicate(deck.chooseIf,true)) return [];
    const seen=new Set(), results=[];
    for (const c of e._compileChoices(deck)||[]) {
      const scene=e.game.scenes[c.id];
      if (!c.canChoose || !scene || !scene.isCard || seen.has(c.id)) continue;
      seen.add(c.id);
      results.push({id:c.id,title:plain(c.title)||c.id.replace(/_/g,' '),sub:plain(c.subtitle),
        held:hand.some(h=>h.id===c.id)});
    }
    return results.sort((a,b)=>a.title.localeCompare(b.title,'en'));
  }
  function close(restore=false) {
    const previous=active;
    active=null;
    content.classList.remove('cp-browsing');
    page.remove();
    if (restore && previous) {
      window.scrollTo(0,previous.scroll);
      content.querySelector('.cp-deck[data-deck="'+previous.deck.key+'"]')?.focus({preventScroll:true});
    }
  }
  function choice(title,action,subtitle='') {
    const item=elem('li'),link=elem('a','',title);
    link.href='#';
    if (active.state.qualities.rubicon) link.style.color='#E0E0E0';
    link.onclick=ev=>{
      ev.preventDefault();
      ev.stopPropagation();
      action();
    };
    item.append(link);
    if (subtitle) item.append(elem('div','subtitle',subtitle));
    list.append(item);
    return link;
  }
  function showRows() {
    list.replaceChildren();
    for (const card of active.cards) {
      const row=choice(card.title,()=>play(card.id),card.sub);
      row.dataset.card=card.id;
    }
    choice('Return to main',()=>close(true)).className='cp-return';
  }
  function open(d) {
    const e=engine(),cards=options(e,d);
    if (!cards.length) { refresh(); return; }
    active={e,state:e.state,scene:e.state.sceneId,deck:d,cards,scroll:window.scrollY};
    heading.textContent=d.name;
    intro.textContent=d.key==='party'?'What should the party focus on?':'Which matter should we bring before the cabinet?';
    if (e.state.qualities.difficulty<=0 && e.state.currentHands[e.state.sceneId].length>=e.getCurrentScene().maxCards)
      intro.textContent+=' Your hand is full. Returning a new card will leave it in the deck.';
    showRows();
    content.classList.add('cp-browsing');
    content.append(page);
    heading.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  function play(id) {
    const e=engine(),which=active;
    if (!which || which.e!==e || which.state!==e.state || !onTable(e) || which.scene!==e.state.sceneId) {
      close();refresh();return;
    }
    const now=options(e,which.deck);
    const c=now.find(card=>card.id===id);
    if (!c) { which.cards=now; showRows(); refresh(); return; }
    close();
    // Same path as tapping a card in the ordinary hand, including action costs and timers.
    e.playCard(c.id);
    // With game animations disabled there is no automatic page scroll.
    if (!window.dendryUI.animate) window.scrollTo(0,0);
  }
  function refresh() {
    // Avoid observing our own changes inside the game's content.
    observer.disconnect();
    try { renderPickers(); }
    finally { observer.observe(content,{childList:true,subtree:true}); }
  }
  function renderPickers() {
    const e=engine();
    if (!e || !e.state) return;
    const s=e.state, q=s.qualities;
    content.classList.toggle('cp-table',onTable(e));
    const changed=lastScene!==s.sceneId||lastEngine!==e;
    if (active && (changed || active.state!==s || !onTable(e) || !page.isConnected)) close();
    if (active) return;
    lastScene=s.sceneId; lastEngine=e;
    if (tools) {
      const compact=!!(q.started && q.year && q.month && !s.gameOver && !s.sceneId.startsWith('ending_slides'));
      status.hidden=!compact;
      tools.classList.toggle('cp-pregame',!q.started);
      tools.classList.toggle('cp-compact',compact);
      if (changed) expand(false);
      if (compact) {
        const month=new Intl.DateTimeFormat('en',{month:'short'}).format(new Date(2000,q.month-1,1));
        stamp.textContent=month+' '+q.year+(q.rubicon?' · W'+q.week:'')+'  ·  '+q.resources+(q.resources===1?' resource':' resources');
      }
    }
    if (!onTable(e)) return;
    // The game's return action appends even with no free slot. Keep every
    // previously held card and drop just that extra entry on a full hand.
    const hand=s.currentHands[s.sceneId],limit=e.getCurrentScene().maxCards;
    if (hand.length===limit+1 && hand[limit].id===s.lastPlayedCard?.id) hand.pop();
    if (changed && !window.dendryUI.animate) window.scrollTo(0,0);
    // Dendry replaces the advisor list when drawing, loading or changing scenes.
    const list=content.querySelector('ul.pinned-cards');
    const strip=list || elem('ul','pinned-cards');
    strip.id='cp-pair';
    if (!list) content.append(strip);
    for (const old of strip.querySelectorAll('.cp-slot, [card-id="cabinet"]')) {
      (old.closest('li') || old).remove();
    }
    const shuffle=strip.querySelector('[card-id="shuffle_leadership_pinned"]')?.closest('li') || null;
    for (const d of decks) {
      const n=options(e,d).length, b=elem('a','card cp-deck');
      b.href='#';
      b.setAttribute('role','button');
      const slot=elem('li','pinned-card cp-slot');
      const img=elem('img','card-img');
      img.alt='';
      img.src=d.key==='party'?'img/Vorwaerts_nr_1.png':'img/muller_cabinet.jpg';
      const hint=n?n+(n===1?' card':' cards'):d.key==='govt' && q.time<6?'Opens June 1928':'No cards';
      b.title=d.name+' · '+hint;
      b.setAttribute('aria-label',b.title);
      b.dataset.deck=d.key;
      b.setAttribute('aria-disabled',String(!n));
      b.append(img);
      // Keep Dendry’s delegated advisor handler from playing a second card.
      b.addEventListener('click',event=>{
        event.preventDefault();
        event.stopPropagation();
        if (n) open(d);
      });
      b.addEventListener('keydown',event=>{
        if (event.key===' ') { event.preventDefault(); b.click(); }
      });
      const caption=elem('span','card-caption',d.name);
      caption.onclick=()=>b.click();
      slot.append(b,caption);
      strip.insertBefore(slot,shuffle);
    }
  }
  window.dsdPicker={back() {
    if (active) { close(true); return true; }
    if (document.getElementById('save')?.style.display==='block') { window.dendryUI.hideSaveSlots(); return true; }
    if (document.getElementById('options')?.style.display==='block') { window.hideOptions(); return true; }
    if (tools && tools.classList.contains('cp-expanded') && status.offsetHeight) { expand(false); return true; }
    if (engine().state.sceneId.startsWith('library')) { window.showStats(); return true; }
    return false;
  }};
  // The host redraws #content after actions, draws, state restores and mode changes.
  const observer=new MutationObserver(refresh);
  refresh();
})();
}
if (document.readyState === 'complete') startPicker()
else window.addEventListener('load', () => setTimeout(startPicker, 250), {once:true})

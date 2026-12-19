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
    {key:'party', id:'main.party', name:'Party Affairs'},
    {key:'govt', id:'main.govt', name:'Government Affairs'}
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
    #cp-pair, #cp-pair *, #cp-sheet, #cp-sheet *, #cp-status { box-sizing:border-box; text-indent:0; text-align:left }
    #cp-pair[hidden], #cp-sheet [hidden], #cp-status, #cp-sheet:not([open]) { display:none !important }
    #cp-pair { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px;
      position:relative; margin:0 auto 10px; max-width:595px; color:var(--cp-ink); z-index:1; clear:both; }
    #cp-pair button, #cp-sheet button, #cp-status { cursor:pointer; touch-action:manipulation; margin:0;
      font:inherit; -webkit-tap-highlight-color:transparent; appearance:none; padding:0; border:0 }
    #cp-pair .cp-deck, #cp-sheet .cp-top { background:var(--cp-red); color:#fffaf1; }
    #cp-pair .cp-deck { display:flex; flex-direction:column; justify-content:space-between; gap:9px;
      min-height:94px; padding:12px 12px 13px; border-radius:8px; box-shadow:0 2px 3px #24130420; }
    #cp-pair [data-deck="govt"], #cp-sheet[data-deck="govt"] .cp-top { background:var(--cp-blue) }
    #cp-pair button:disabled { background:var(--cp-chip); color:var(--cp-muted); box-shadow:inset 0 0 0 1px var(--cp-line); cursor:default; }
    #cp-pair button:not(:disabled):active { filter:brightness(.88) }
    #cp-pair .cp-meta { display:flex; align-items:center; justify-content:space-between; width:100%; gap:4px;
      color:var(--cp-gold); font:600 12px/1.25 system-ui,sans-serif; }
    #cp-pair .cp-deck:disabled .cp-meta { color:inherit }
    #cp-pair .cp-label { font:600 clamp(16px,4.45vw,20px)/1.16 Georgia,serif; overflow-wrap:normal; }
    #cp-pair svg, #cp-sheet svg, #cp-status svg { flex:none; display:block; }
    #cp-pair .cp-info { display:flex; width:100%; align-items:center; justify-content:space-between; gap:5px }
    #cp-pair .cp-action { font:500 12px/1.3 system-ui,sans-serif; color:inherit; }
    #cp-sheet { position:fixed; inset:auto 0 0; width:min(100%,520px); max-width:100%;
      max-height:92vh; max-height:92dvh; border:0; margin:0 auto; padding:0; overflow:hidden;
      border-radius:18px 18px 0 0; background:var(--cp-paper); color:var(--cp-ink);
      box-shadow:0 -8px 48px #10100e33; display:flex; flex-direction:column; font:15px/1.35 system-ui,sans-serif; }
    #cp-sheet::backdrop { background:#15110dda }
    #cp-sheet .cp-top { flex:none; padding:16px 14px 15px 20px; display:flex; align-items:center;
      justify-content:space-between; gap:8px; }
    #cp-sheet .cp-kicker { color:var(--cp-gold); font:650 11px/1.4 system-ui,sans-serif;
      letter-spacing:1.55px; text-transform:uppercase; }
    #cp-sheet .cp-heading { font:600 25px/1.18 Georgia,serif; margin:5px 0 0; }
    #cp-sheet .cp-close { width:44px; height:44px; flex:none; border-radius:50%;
      color:inherit; background:#ffffff19; display:grid; place-items:center; }
    #cp-sheet .cp-search { flex:none; position:relative; margin:13px 15px 12px; color:var(--cp-muted); }
    #cp-sheet .cp-search svg { position:absolute; top:13px; left:13px; pointer-events:none; }
    #cp-sheet input { appearance:none; width:100%; line-height:1.25; font:16px/1.25 system-ui,sans-serif;
      padding:10px 12px 10px 40px; min-height:46px; border-radius:7px; color:var(--cp-ink);
      background:transparent; border:1px solid var(--cp-line); }
    #cp-sheet input::placeholder { color:var(--cp-muted); opacity:1; }
    #cp-sheet .cp-items { overflow-y:auto; overscroll-behavior:contain; min-height:0;
      padding:0 15px max(14px,env(safe-area-inset-bottom)); }
    #cp-sheet .cp-row { display:flex; align-items:center; justify-content:space-between; gap:10px; width:100%;
      min-height:57px; background:transparent; padding:13px 5px; border-top:1px solid var(--cp-line); color:var(--cp-ink); }
    #cp-sheet .cp-row:active, #cp-sheet .cp-row:focus-visible, #cp-sheet .cp-close:active { background:var(--cp-chip); color:var(--cp-ink); }
    #cp-sheet .cp-title { flex:1; font:500 18px/1.3 Georgia,serif; overflow-wrap:anywhere; }
    #cp-sheet .cp-held { font:600 11px/1.3 system-ui,sans-serif; color:var(--cp-muted); padding:4px 8px; background:var(--cp-chip); border-radius:5px; }
    #cp-sheet .cp-empty { color:var(--cp-muted); padding:22px 4px; }
    #cp-sheet .cp-row svg { color:var(--cp-muted); }
    #cp-sheet .cp-sub { display:block; font:13px/1.4 system-ui,sans-serif; color:var(--cp-muted); margin-top:3px; }
    #cp-sheet .cp-tip { flex:none; margin:0 18px 10px; color:var(--cp-muted); font:13px/1.35 system-ui,sans-serif; }
    html.cp-modal, html.cp-modal body {overflow:hidden!important}
    @media (min-width:560px) and (min-height:520px) {
      #cp-sheet { inset:0; margin:auto; border-radius:14px; max-height:86vh; }
    }
    @media (max-height:460px) {
      #cp-sheet { max-height:100vh; max-height:100dvh; border-radius:0 }
      #cp-sheet .cp-top { padding:5px 14px; }
      #cp-sheet .cp-heading { font-size:20px; margin-top:0; }
      #cp-sheet .cp-kicker { font-size:10px; }
      #cp-sheet .cp-search { margin:6px 12px; }
      #cp-sheet .cp-row { min-height:49px; padding:9px 5px; }
    }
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
      #cp-pair .cp-deck { padding:10px; }
      #cp-pair .cp-label { font-size:15px; }
      #cp-pair .cp-meta { font-size:11px; }
      #cp-pair .cp-action { font-size:11px; }
      #cp-sheet .cp-heading { font-size:22px; }
    }
  `;
  document.head.append(styles);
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
  const pair=elem('section'); pair.id='cp-pair'; pair.hidden=true;
  pair.setAttribute('aria-label','Pick a card to play');
  content.before(pair);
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

  const dialog=elem('dialog'); dialog.id='cp-sheet';
  dialog.setAttribute('aria-labelledby','cp-heading');
  const head=elem('div','cp-top'), headingGroup=elem('div'), label=elem('div','cp-kicker');
  const heading=elem('div','cp-heading'); heading.id='cp-heading';
  headingGroup.append(label,heading);
  const dismiss=button('cp-close'); dismiss.setAttribute('aria-label','Close card picker');
  dismiss.append(icon('close',22)); head.append(headingGroup,dismiss);
  const search=elem('div','cp-search'), input=elem('input');
  input.type='search'; input.autocomplete='off'; input.placeholder='Find a card';
  input.setAttribute('aria-label','Find a card'); input.enterKeyHint='done';
  search.append(icon('find',19),input);
  const tip=elem('div','cp-tip');
  const list=elem('div','cp-items'); list.setAttribute('aria-live','polite');
  dialog.append(head,search,tip,list); document.body.append(dialog);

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
  function close() {
    active=null;
    document.documentElement.classList.remove('cp-modal');
    if (dialog.open) dialog.close();
  }
  dismiss.onclick=close;
  dialog.addEventListener('cancel',ev=>{ev.preventDefault(); close()});
  dialog.addEventListener('click',ev=>{
    if (ev.target!==dialog) return;
    const r=dialog.getBoundingClientRect();
    if (ev.clientY<r.top || ev.clientY>r.bottom || ev.clientX<r.left || ev.clientX>r.right) close();
  });
  const clean=s=>s.toLocaleLowerCase('en').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  function showRows() {
    if (!active) return;
    const query=clean(input.value);
    const matches=active.cards.filter(c=>clean(c.title).includes(query));
    list.replaceChildren();
    label.textContent='Click to play  ·  '+matches.length+(matches.length===1?' card':' cards');
    for (const c of matches) {
      const row=button('cp-row');
      row.dataset.card=c.id;
      const title=elem('span','cp-title',c.title);
      if (c.sub) title.append(elem('span','cp-sub',c.sub));
      row.append(title);
      if (c.held) row.append(elem('span','cp-held','In hand'));
      row.append(icon('next',16));
      row.onclick=()=>play(c.id);
      list.append(row);
    }
    if (!matches.length) list.append(elem('div','cp-empty',query?'No matches. Try another name.':'No cards are available this turn.'));
    list.scrollTop=0;
  }
  input.addEventListener('input',showRows);
  input.addEventListener('keydown',ev=>{if(ev.key==='Enter') input.blur()});
  function open(d) {
    const e=engine(),cards=options(e,d);
    if (!cards.length) { refresh(); return; }
    active={e, state:e.state, scene:e.state.sceneId, deck:d, cards};
    heading.textContent=d.name;
    dialog.dataset.deck=d.key;
    input.value='';
    search.hidden=cards.length<7;
    tip.hidden=!(e.state.qualities.difficulty<=0 && e.state.currentHands[e.state.sceneId].length>=e.getCurrentScene().maxCards);
    tip.textContent='Your hand is full. Returning a new card will leave it in the deck.';
    showRows();
    document.documentElement.classList.add('cp-modal');
    dialog.showModal();
    dismiss.focus({preventScroll:true});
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
    const e=engine();
    if (!e || !e.state) return;
    const s=e.state, q=s.qualities;
    const changed=lastScene!==s.sceneId||lastEngine!==e;
    if (active && (changed || active.state!==s || !onTable(e))) close();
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
    pair.hidden=!onTable(e);
    if (pair.hidden) return;
    // The game's return action appends even with no free slot. Keep every
    // previously held card and drop just that extra entry on a full hand.
    const hand=s.currentHands[s.sceneId],limit=e.getCurrentScene().maxCards;
    if (hand.length===limit+1 && hand[limit].id===s.lastPlayedCard?.id) hand.pop();
    if (changed && !window.dendryUI.animate) window.scrollTo(0,0);
    pair.replaceChildren();
    for (const d of decks) {
      const n=options(e,d).length, b=button('cp-deck'), meta=elem('span','cp-meta');
      b.dataset.deck=d.key; b.disabled=!n;
      b.setAttribute('aria-haspopup','dialog');
      const locked=d.key==='govt' && !n && q.time<6;
      meta.append(icon(d.key,22),elem('span','',n?n+(n===1?' card':' cards'):locked?'Locked':'No cards'));
      const info=elem('span','cp-info');
      info.append(elem('span','cp-action',n?'Choose a card':locked?'Opens June 1928':'Unavailable'),icon(n?'next':'lock',15));
      b.append(meta,elem('span','cp-label',d.name),info);
      b.addEventListener('click',()=>open(d));
      pair.append(b);
    }
  }
  window.dsdPicker={back() {
    if (dialog.open) { close(); return true; }
    if (document.getElementById('save')?.style.display==='block') { window.dendryUI.hideSaveSlots(); return true; }
    if (document.getElementById('options')?.style.display==='block') { window.hideOptions(); return true; }
    if (tools && tools.classList.contains('cp-expanded') && status.offsetHeight) { expand(false); return true; }
    if (engine().state.sceneId.startsWith('library')) { window.showStats(); return true; }
    return false;
  }};
  // The host redraws #content after actions, draws, state restores and mode changes.
  new MutationObserver(refresh).observe(content,{childList:true,subtree:true});
  refresh();
})();
}
if (document.readyState === 'complete') startPicker()
else window.addEventListener('load', () => setTimeout(startPicker, 250), {once:true})

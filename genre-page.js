(() => {
 const catalog={
  fiction:[["The Winter Garden","Clara Thorne","$16.99","cover-rose","THE WINTER GARDEN","4.8"],["The Quiet Room","Elena Rostova","$14.95","cover-blue","THE QUIET ROOM","4.9"]],
  mystery:[["Lost in the Woods","David Sterling","$18.50","cover-green","LOST IN THE WOODS","4.9"]],
  fantasy:[],biography:[["A Life of Light","Maya Lin","$22.00","cover-cream","A LIFE OF LIGHT","4.7"]],
  poetry:[],history:[],children:[],art:[]
 };
 const key=document.body.dataset.genre;
 const items=catalog[key]||[];
 const grid=document.querySelector("#category-books");
 const empty=document.querySelector("#category-empty");
 if(!items.length){empty.hidden=false;return;}
 grid.innerHTML=items.map((b,i)=>'<article class="book-card"><div class="book-cover '+b[3]+'"><span class="cover-kicker">THE NOOK PRESS</span><strong>'+b[4]+'</strong><small>'+b[1].toUpperCase()+'</small></div><div class="book-info"><div class="book-meta"><span>'+key.toUpperCase()+'</span><span>★ '+b[5]+'</span></div><h3>'+b[0]+'</h3><p>'+b[1]+'</p><div class="book-bottom"><strong>'+b[2]+'</strong><button class="add-button" data-index="'+i+'">Add to bag ↗</button></div></div></article>').join("");
 grid.querySelectorAll(".add-button").forEach(btn=>btn.addEventListener("click",()=>{btn.textContent="Added ✓";document.querySelector("#category-note").textContent="Added "+items[Number(btn.dataset.index)][0]+" to your bag.";}));
 const themeButton=document.querySelector("#theme-toggle");
 if(localStorage.getItem("nook-theme")==="dark")document.documentElement.dataset.theme="dark";
 function sync(){const dark=document.documentElement.dataset.theme==="dark";themeButton.textContent=dark?"☀":"☾";themeButton.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");}
 themeButton.addEventListener("click",()=>{const dark=document.documentElement.dataset.theme!=="dark";if(dark)document.documentElement.dataset.theme="dark";else delete document.documentElement.dataset.theme;localStorage.setItem("nook-theme",dark?"dark":"light");sync();});sync();
 const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".desktop-nav");
 menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"✕":"☰";});
 nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰";}));
})();
(() => {
 const catalog={
  fiction:[
   {title:"The Winter Garden",author:"Clara Thorne",price:"$16.99",cover:"cover-rose",art:"THE WINTER GARDEN",rating:"4.8",note:"A tender story of family, memory and new beginnings.",label:"EDITOR'S PICK"},
   {title:"The Quiet Room",author:"Elena Rostova",price:"$14.95",cover:"cover-blue",art:"THE QUIET ROOM",rating:"4.9",note:"An intimate novel about the things we leave unsaid.",label:"READER FAVOURITE"},
   {title:"The Paper House",author:"M. A. Ellis",price:"$19.00",cover:"cover-cream",art:"THE PAPER HOUSE",rating:"4.7",note:"A winding tale of secrets tucked between the pages.",label:"NEW ARRIVAL"}
  ],
  mystery:[
   {title:"Lost in the Woods",author:"David Sterling",price:"$18.50",cover:"cover-green",art:"LOST IN THE WOODS",rating:"4.9",note:"A remote village. A missing person. Nothing is as it seems.",label:"BESTSELLER"},
   {title:"The Last Alibi",author:"Nora Vale",price:"$17.50",cover:"cover-rose",art:"THE LAST ALIBI",rating:"4.7",note:"A sharp, twist-filled mystery for one-sitting readers.",label:"STAFF PICK"}
  ],
  fantasy:[
   {title:"The Atlas of Elsewhere",author:"Iris Wren",price:"$21.00",cover:"cover-green",art:"ATLAS OF ELSEWHERE",rating:"4.8",note:"A mapmaker discovers a world beyond every map.",label:"EDITOR'S PICK"},
   {title:"A Sky Full of Spells",author:"Theo Rowan",price:"$18.99",cover:"cover-blue",art:"A SKY FULL OF SPELLS",rating:"4.9",note:"Magic, mischief and a little found family.",label:"READER FAVOURITE"}
  ],
  biography:[
   {title:"A Life of Light",author:"Maya Lin",price:"$22.00",cover:"cover-cream",art:"A LIFE OF LIGHT",rating:"4.7",note:"A thoughtful portrait of a life shaped by creativity.",label:"EDITOR'S PICK"},
   {title:"Letters to Tomorrow",author:"Amara James",price:"$20.00",cover:"cover-rose",art:"LETTERS TO TOMORROW",rating:"4.8",note:"An inspiring memoir about courage and change.",label:"NEW ARRIVAL"}
  ],
  poetry:[
   {title:"Small Hours",author:"Leah Hart",price:"$14.00",cover:"cover-blue",art:"SMALL HOURS",rating:"4.9",note:"Quiet poems for the spaces between everything.",label:"READER FAVOURITE"},
   {title:"Wildflower Notes",author:"R. S. Hale",price:"$16.00",cover:"cover-cream",art:"WILDFLOWER NOTES",rating:"4.8",note:"A collection rooted in nature, wonder and hope.",label:"STAFF PICK"}
  ],
  history:[
   {title:"The Shape of Yesterday",author:"Thomas Avery",price:"$24.00",cover:"cover-rose",art:"THE SHAPE OF YESTERDAY",rating:"4.8",note:"The human stories behind the moments that changed us.",label:"EDITOR'S PICK"},
   {title:"A City Remembered",author:"Nina Clarke",price:"$19.50",cover:"cover-green",art:"A CITY REMEMBERED",rating:"4.6",note:"A vivid journey through streets and generations.",label:"NEW ARRIVAL"}
  ],
  children:[
   {title:"The Moonlit Treehouse",author:"Poppy Reed",price:"$12.99",cover:"cover-green",art:"THE MOONLIT TREEHOUSE",rating:"4.9",note:"A magical bedtime adventure for curious little minds.",label:"FAMILY FAVOURITE"},
   {title:"The Little Cloud Parade",author:"Sam Rivera",price:"$11.50",cover:"cover-blue",art:"THE LITTLE CLOUD PARADE",rating:"4.8",note:"A joyful picture-book journey through the sky.",label:"READ-ALOUD PICK"}
  ],
  art:[
   {title:"The Art of Noticing",author:"Mina Okafor",price:"$28.00",cover:"cover-cream",art:"THE ART OF NOTICING",rating:"4.9",note:"A beautiful invitation to see the everyday differently.",label:"EDITOR'S PICK"},
   {title:"Colour & Form",author:"Julian Park",price:"$32.00",cover:"cover-rose",art:"COLOUR & FORM",rating:"4.7",note:"An inspiring visual journey through modern design.",label:"NEW ARRIVAL"}
  ]
 };
 const key=document.body.dataset.genre,items=catalog[key]||[];
 const grid=document.querySelector("#category-books"),empty=document.querySelector("#category-empty");
 if(grid&&items.length){
  grid.innerHTML=items.map((b,i)=>'<article class="book-card category-book-card"><div class="book-cover '+b.cover+'"><span class="cover-kicker">THE NOOK PRESS</span><strong>'+b.art+'</strong><small>'+b.author.toUpperCase()+'</small></div><div class="book-info"><div class="book-meta"><span>'+b.label+'</span><span>★ '+b.rating+'</span></div><h3>'+b.title+'</h3><p>'+b.author+'</p><p class="book-description">'+b.note+'</p><div class="book-bottom"><strong>'+b.price+'</strong><button class="add-button" data-index="'+i+'">Add to bag <span>↗</span></button></div></div></article>').join("");
  grid.querySelectorAll(".add-button").forEach(btn=>btn.addEventListener("click",()=>{const b=items[Number(btn.dataset.index)];const bag=JSON.parse(localStorage.getItem("nook-bag")||"{}");bag[b.title]=(bag[b.title]||0)+1;localStorage.setItem("nook-bag",JSON.stringify(bag));btn.textContent="Added ✓";document.querySelector("#category-note").textContent=b.title+" added to your bag.";setTimeout(()=>{btn.innerHTML='Add to bag <span>↗</span>'},1200);}));
 }
 if(empty)empty.hidden=items.length>0;
 const count=document.querySelector("#category-count");if(count)count.textContent=items.length+" curated reads";
 const themeButton=document.querySelector("#theme-toggle");
 if(themeButton){
  if(localStorage.getItem("nook-theme")==="dark")document.documentElement.dataset.theme="dark";
  function sync(){const dark=document.documentElement.dataset.theme==="dark";themeButton.textContent=dark?"☀":"☾";themeButton.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");}
  themeButton.addEventListener("click",()=>{const dark=document.documentElement.dataset.theme!=="dark";if(dark)document.documentElement.dataset.theme="dark";else delete document.documentElement.dataset.theme;localStorage.setItem("nook-theme",dark?"dark":"light");sync();});sync();
 }
 const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".desktop-nav");
 if(menu&&nav){menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close menu":"Open menu");menu.textContent=open?"✕":"☰";});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open menu");menu.textContent="☰";}));}
})();
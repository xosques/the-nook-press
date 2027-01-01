(() => {
 "use strict";
 const WHATSAPP="918766394630";
 const books={
  winter:{title:"The Winter Garden",author:"Clara Thorne",price:16.99},
  woods:{title:"Lost in the Woods",author:"David Sterling",price:18.50},
  light:{title:"A Life of Light",author:"Maya Lin",price:22},
  quiet:{title:"The Quiet Room",author:"Elena Rostova",price:14.95}
 };
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
 let cart=read("nook-bag",{}),wish=read("nook-wishlist",[]);
 const toast=$("#toast"),search=$("#book-search");
 let timer;
 function notify(msg){if(!toast)return;toast.textContent=msg;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2600)}
 function count(){const n=Object.values(cart).reduce((x,y)=>x+y,0);if($("#cart-count"))$("#cart-count").textContent=n;if($("#wish-count"))$("#wish-count").textContent=wish.length}
 function save(){localStorage.setItem("nook-bag",JSON.stringify(cart));localStorage.setItem("nook-wishlist",JSON.stringify(wish));count()}
 function wa(message){window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer")}
 function order(){const items=Object.entries(cart).filter(([,q])=>Number(q)>0);if(!items.length){notify("Your bag is empty. Add a book first.");return}const lines=items.map(([id,q])=>{const b=books[id];return (b?b.title:id)+" — quantity "+q+(b?" — $"+(b.price*q).toFixed(2):" — price to confirm")});const total=items.reduce((n,[id,q])=>n+(books[id]?books[id].price*q:0),0);wa("Hello The Nook Press! I'd like to order:\n\n"+lines.join("\n")+"\n\nKnown subtotal: $"+total.toFixed(2)+" (please confirm final price and availability)\n\nPlease share delivery details.");}
 function setTheme(){const b=$("#theme-toggle");if(!b)return;const dark=document.documentElement.dataset.theme==="dark";b.textContent=dark?"☀":"☾";b.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");b.title=dark?"Switch to light mode":"Switch to dark mode"}
 if(localStorage.getItem("nook-theme")==="dark")document.documentElement.dataset.theme="dark";
 $("#theme-toggle")?.addEventListener("click",()=>{const dark=document.documentElement.dataset.theme!=="dark";if(dark)document.documentElement.dataset.theme="dark";else delete document.documentElement.dataset.theme;localStorage.setItem("nook-theme",dark?"dark":"light");setTheme()});setTheme();
 const nav=$(".desktop-nav"),menu=$(".menu-toggle");
 menu?.addEventListener("click",()=>{const open=nav?.classList.toggle("open")??false;menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close menu":"Open menu");menu.textContent=open?"✕":"☰"});
 nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");if(menu){menu.textContent="☰";menu.setAttribute("aria-label","Open menu")}}));
 function filter(){if(!search)return;const q=search.value.trim().toLowerCase();let shown=0;$$(".book-card[data-genre]").forEach(card=>{const text=card.textContent.toLowerCase()+" "+card.dataset.genre.toLowerCase();card.hidden=!!q&&!text.includes(q);if(!card.hidden)shown++});if($("#empty-state"))$("#empty-state").hidden=shown>0;if($("#result-count"))$("#result-count").textContent=q?shown+" matching reads":"A little something for everyone"}
 $("#search-form")?.addEventListener("submit",e=>{e.preventDefault();filter();$("#featured")?.scrollIntoView({behavior:"smooth"})});search?.addEventListener("input",filter);
 $("#clear-filter")?.addEventListener("click",e=>{e.preventDefault();if(search)search.value="";filter()});
 $$("[data-add]").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.add;if(!books[id])return;cart[id]=(cart[id]||0)+1;save();notify(books[id].title+" added to your bag.");b.textContent="Added ✓";setTimeout(()=>b.innerHTML='Add to bag <span>↗</span>',1200)}));
 $$("[data-wish]").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.wish;if(wish.includes(id)){wish=wish.filter(x=>x!==id);b.classList.remove("is-wished");b.textContent="♡";notify("Removed from wishlist.")}else{wish.push(id);b.classList.add("is-wished");b.textContent="♥";notify("Saved to wishlist.")}save()}));
 $("#wishlist-toggle")?.addEventListener("click",()=>{const titles=wish.map(id=>books[id]?.title).filter(Boolean);notify(titles.length?"Wishlist: "+titles.join(", "):"Your wishlist is empty.")});
 $$(".cart-toggle").forEach(b=>b.addEventListener("click",order));
 $(".search-toggle")?.addEventListener("click",()=>{search?.focus();search?.scrollIntoView({behavior:"smooth",block:"center"})});
 $("#newsletter-form")?.addEventListener("submit",e=>{e.preventDefault();const email=$("#email")?.value.trim();if(!email)return;wa("Hello The Nook Press! Please add me to your newsletter: "+email);if($("#form-message"))$("#form-message").textContent="WhatsApp opened so you can send your subscription request.";e.currentTarget.reset()});
 $$('a[href="#newsletter"]').forEach(link=>{if(/Contact us|Shipping & returns|FAQs|Store locator|Privacy|Terms/i.test(link.textContent)){link.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent("Hello The Nook Press! I have a question about your bookstore.")}});
 count();
})();
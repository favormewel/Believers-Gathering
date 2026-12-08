/* v11: showcase-style 6-tab bar (Home, Discover, Create, Bible, Groups, Profile). Routing still uses data-go + window.show. */
(function(){
var MAP={home:"home",updates:"home",study:"home",studyplan:"home",postview:"home",channels:"home",channel:"home",admintools:"menu",announcements:"menu",broadcast:"menu",members:"menu",schedule:"menu",analytics:"menu",reports:"menu",chmanage:"menu",plansadm:"menu",
messages:"messages",dm:"messages",newdm:"messages",
newpost:"create",
bible:"bible",chapters:"bible",reader:"bible",
menu:"menu",profile:"menu",editprofile:"menu",settings:"menu",appsettings:"menu",myposts:"menu",prayers:"menu",saved:"menu",help:"menu",about:"menu",invite:"menu",
explore:"x",nearby:"x",newevent:"x",groups:"x",chat:"x",info:"x",newgroup:"x",members:"x",pinned:"x",notifications:"x"};
function cur(){var s=document.querySelectorAll("#app section");for(var i=0;i<s.length;i++){if(!s[i].hidden&&MAP[s[i].id])return MAP[s[i].id]}return ""}
var busy=0;

function esc(t){var d=document.createElement("div");d.textContent=t==null?"":t;return d.innerHTML.replace(/"/g,"&quot;").replace(/'/g,"&#39;")}
function ago(s){var m=Math.max(1,Math.round((Date.now()-new Date(s))/60000));if(m<60)return m+"m ago";var h=Math.round(m/60);return h<24?h+"h ago":Math.round(h/24)+"d ago"}
function mkPrayers(){var app=document.getElementById("app"),g=document.querySelector("#groups nav.hx-nav");
if(!app||!g||document.getElementById("prayers"))return;
var s=document.createElement("section");s.id="prayers";s.hidden=true;
s.innerHTML='<div class="hx-screen"><header class="hx-top"><div style="display:flex;align-items:center;gap:4px"><button class="hx-icon" aria-label="Back" data-go="menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><h1 style="font-size:20px">Prayer Requests</h1></div></header><div class="hx-scroll" data-scroll><button type="button" class="pr-new" data-go="newpost" data-pre="prayer">Share a prayer request</button><div id="pr-list"></div></div></div>';
app.appendChild(s);s.firstChild.appendChild(g.cloneNode(true))}
var prAt=0;
function loadPrayers(){var box=document.getElementById("pr-list"),db=window.FL_DBC;if(!box||Date.now()-prAt<20000)return;
if(!db){box.innerHTML='<p class="pr-note">Sign in to see prayer requests.</p>';return}
prAt=Date.now();
db.from("posts").select("*").eq("kind","prayer").order("created_at",{ascending:false}).limit(40).then(function(r){
if(r.error){prAt=0;box.innerHTML='<p class="pr-note">Prayer requests could not load right now.</p>';return}
var rows=(r.data||[]).filter(function(p){return !(window.FLC_BLOCKED&&window.FLC_BLOCKED[p.user_id])});
box.innerHTML=rows.length?rows.map(function(p){var n=p.author_name||"Member";return '<article class="pr-card"><div class="pr-hd"><span class="pr-av">'+esc(n.charAt(0).toUpperCase())+'</span><div><b>'+esc(n)+'</b><small>'+ago(p.created_at)+'</small></div></div><p>'+esc(p.body||"")+'</p></article>'}).join(""):'<p class="pr-note">No prayer requests yet. Be the first to share one.</p>'},function(){prAt=0;box.innerHTML='<p class="pr-note">Prayer requests could not load right now.</p>'})}
function tile(){var g=document.getElementById("mn-grid");if(!g||g.querySelector('[data-go="prayers"]'))return;
var b=document.createElement("button");b.type="button";b.className="mn-t";b.setAttribute("data-go","prayers");
b.innerHTML='<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/></svg></i><span class="lb">Prayer Requests</span>';g.appendChild(b)}
document.addEventListener("click",function(e){var b=e.target.closest("[data-pre]");if(!b)return;
setTimeout(function(){var t=document.querySelector('#np-tpls [data-tpl="'+b.dataset.pre+'"]');if(t)t.click()},150)});

var SAVED={},SOFF=false,SLOAD=0;
function mkScr(id,title,html,back){var app=document.getElementById("app"),g=document.querySelector("#groups nav.hx-nav");
if(!app||!g||document.getElementById(id))return;
var s=document.createElement("section");s.id=id;s.hidden=true;
s.innerHTML='<div class="hx-screen"><header class="hx-top"><div style="display:flex;align-items:center;gap:4px"><button class="hx-icon" aria-label="Back" data-go="'+(back||"menu")+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><h1 style="font-size:20px">'+title+'</h1></div></header><div class="hx-scroll" data-scroll>'+html+'</div></div>';
app.appendChild(s);s.firstChild.appendChild(g.cloneNode(true))}
function mkMore(){
mkScr("saved","Saved Posts",'<div id="sv-list"></div>');
mkScr("help","Help &amp; Support",'<div class="hp"><details open><summary>How do I join a community?</summary><p>Open Communities, tap Nearby to find groups, or ask a leader to invite you.</p></details><details><summary>How do I share a prayer request?</summary><p>Tap the + button or Prayer on Home, write your request, then tap Post.</p></details><details><summary>How do I let someone know I am praying?</summary><p>Tap Praying on their prayer request.</p></details><details><summary>How do I save a post?</summary><p>Tap the bookmark on any post. Find it later under More, Saved Posts.</p></details><details><summary>How do I change my photo or name?</summary><p>Open Profile, then Edit profile.</p></details><details><summary>How do I manage notifications and blocked members?</summary><p>Open More, then Settings.</p></details>'+supportHTML()+'</div>');
mkScr("about","About CHEN NETWORK",'<div class="ab"><div class="ab-logo">CHEN</div><b>NETWORK</b><p>Faith. Fellowship. Connection.</p><p>A new era of Christian connection.</p><ul class="ab-ul"><li><b>Connect</b> with believers in groups and chats</li><li><b>Pray</b> together with shared prayer requests</li><li><b>Grow</b> in the Word with the Bible in your pocket</li></ul><p class="ab-links"><a href="privacy.html">Privacy Policy</a> &middot; <a href="terms.html">Terms of Use</a></p><small>Version 77</small></div>')}
function svTile(id,label,path){var g=document.getElementById("mn-grid");if(!g||g.querySelector('[data-go="'+id+'"]'))return;
var b=document.createElement("button");b.type="button";b.className="mn-t";b.setAttribute("data-go",id);
b.innerHTML='<i><svg viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg></i><span class="lb">'+label+'</span>';g.appendChild(b)}
function loadSaved(cb){var db=window.FL_DBC,u=window.FL_USER;if(!db||!u||SOFF||Date.now()-SLOAD<15000){if(cb)cb();return}
SLOAD=Date.now();db.from("saved_posts").select("post_id").then(function(r){
if(r.error){SOFF=true}else{SAVED={};(r.data||[]).forEach(function(x){SAVED[x.post_id]=1})}if(cb)cb()},function(){SOFF=true;if(cb)cb()})}
var BM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';
function decorate(){if(SOFF)return;document.querySelectorAll(".hx-post").forEach(function(post){
if(post.querySelector(".bm"))return;var a=post.querySelector("[data-like],[data-share]");if(!a||!a.parentElement)return;
var id=a.getAttribute("data-like")||a.getAttribute("data-share");
var b=document.createElement("button");b.type="button";b.className="bm"+(SAVED[id]?" on":"");b.setAttribute("data-save",id);
b.setAttribute("aria-label","Save post");b.setAttribute("aria-pressed",SAVED[id]?"true":"false");b.innerHTML=BM;a.parentElement.appendChild(b)})}
document.addEventListener("click",function(e){var t=e.target.closest("[data-to]");if(t&&window.show){e.preventDefault();window.show(t.getAttribute("data-to"))}});
function toggleSave(b){var db=window.FL_DBC,u=window.FL_USER,id=b.getAttribute("data-save");if(!db||!u)return;
var on=!SAVED[id];if(on)SAVED[id]=1;else delete SAVED[id];
document.querySelectorAll('[data-save="'+id+'"]').forEach(function(x){x.classList.toggle("on",on);x.setAttribute("aria-pressed",on?"true":"false")});
var q=on?db.from("saved_posts").insert({user_id:u.id,post_id:id}):db.from("saved_posts").delete().eq("post_id",id).eq("user_id",u.id);
q.then(function(r){if(r&&r.error){if(on)delete SAVED[id];else SAVED[id]=1;document.querySelectorAll('[data-save="'+id+'"]').forEach(function(x){x.classList.toggle("on",!on)})}else{var c=b.closest(".pr-card");if(c&&!on)c.remove()}},function(){})}
document.addEventListener("click",function(e){var b=e.target.closest("[data-save]");if(b){e.preventDefault();toggleSave(b)}});
var svAt=0;
function showSaved(){var box=document.getElementById("sv-list"),db=window.FL_DBC;if(!box||Date.now()-svAt<8000)return;
if(!db||!window.FL_USER){box.innerHTML='<p class="pr-note">Sign in to see saved posts.</p>';return}
svAt=Date.now();SLOAD=0;loadSaved(function(){
if(SOFF){box.innerHTML='<p class="pr-note">Saved posts are not set up yet. Run the saved posts SQL in Supabase first.</p>';return}
var ids=Object.keys(SAVED);if(!ids.length){box.innerHTML='<p class="pr-note">Nothing saved yet. Tap the bookmark on a post to keep it here.</p>';return}
db.from("posts").select("*").in("id",ids).order("created_at",{ascending:false}).then(function(r){
var rows=(r.data||[]).filter(function(p){return !(window.FLC_BLOCKED&&window.FLC_BLOCKED[p.user_id])});
box.innerHTML=rows.length?rows.map(function(p){var n=p.author_name||"Member";return '<article class="pr-card"><div class="pr-hd"><span class="pr-av">'+esc(n.charAt(0).toUpperCase())+'</span><div style="flex:1"><b>'+esc(n)+'</b><small>'+ago(p.created_at)+'</small></div><button type="button" class="bm on" data-save="'+esc(p.id)+'" aria-pressed="true" aria-label="Remove from saved">'+BM+'</button></div><p>'+esc(p.body||"")+'</p></article>'}).join(""):'<p class="pr-note">Nothing saved yet.</p>'},function(){})})}

/* Social sign-in: turn on after enabling each provider in Supabase (Authentication, Providers). */
/* Support contact shown in Help & Support. Fill these in, for example SUPPORT_EMAIL="help@yourdomain.org" and SUPPORT_WHATSAPP="256700000000" (country code, no plus sign). */
var SUPPORT_EMAIL="",SUPPORT_WHATSAPP="";
var SOCIAL=[]; /* for example ["google","facebook","apple"] */
var SNAME={google:"Google",facebook:"Facebook",apple:"Apple"};
function social(){if(!SOCIAL.length)return;
[["li-btn","login"],["su-btn","signup"]].forEach(function(x){var b=document.getElementById(x[0]);
if(!b||document.getElementById("so-"+x[1]))return;
var d=document.createElement("div");d.id="so-"+x[1];d.className="so-row";
d.innerHTML='<div class="so-or"><span>or</span></div>'+SOCIAL.map(function(k){return '<button type="button" class="so-b so-'+k+'" data-prov="'+k+'">Continue with '+SNAME[k]+'</button>'}).join("");
b.parentNode.insertBefore(d,b.nextSibling)})}
document.addEventListener("click",function(e){var b=e.target.closest("[data-prov]");if(!b||!window.FL_DBC)return;
b.disabled=true;window.FL_DBC.auth.signInWithOAuth({provider:b.getAttribute("data-prov"),options:{redirectTo:location.origin+location.pathname}}).then(function(r){
if(r&&r.error){b.disabled=false;var m=document.getElementById("li-msg")||document.getElementById("su-msg");if(m)m.textContent="Could not sign in with "+SNAME[b.getAttribute("data-prov")]+". Try again."}},function(){b.disabled=false})});

/* ---- Stories: short text stories that disappear after 24 hours ---- */
var STB={purple:"linear-gradient(150deg,#3A12A8,#7A3BFF)",sunset:"linear-gradient(150deg,#c0398b,#ff9a3c)",ocean:"linear-gradient(150deg,#0f4c81,#1f9d8f)",gold:"linear-gradient(150deg,#b8860b,#ffc21a)"};
var STR=[],stAt=0,stBy={};
function renderStories(){var row=document.getElementById("st-row");if(!row)return;
stBy={};var order=[];STR.forEach(function(x){if(window.FLC_BLOCKED&&window.FLC_BLOCKED[x.user_id])return;if(!stBy[x.user_id]){stBy[x.user_id]=[];order.push(x.user_id)}stBy[x.user_id].push(x)});
var h='<button type="button" class="st-b" data-st-add><span class="st-c st-add">+</span><small>Your story</small></button>';
order.forEach(function(id){var n=stBy[id][0].author_name||"Member";h+='<button type="button" class="st-b" data-st-view="'+esc(id)+'" aria-label="View story by '+esc(n)+'"><span class="st-c st-ring">'+esc(n.charAt(0).toUpperCase())+'</span><small>'+esc(n.split(" ")[0])+'</small></button>'});
row.innerHTML=h}
function loadStories(){if(!document.getElementById("st-row"))return;var db=window.FL_DBC;if(!db||!window.FL_USER||Date.now()<stAt)return;
stAt=Date.now()+20000;var since=new Date(Date.now()-864e5).toISOString();
db.from("stories").select("*").gte("created_at",since).order("created_at",{ascending:false}).limit(60).then(function(r){
if(r.error){stAt=Date.now()+240000;return}STR=r.data||[];renderStories()},function(){stAt=Date.now()+240000})}
function closeSt(){document.querySelectorAll(".st-ov,.md-ov").forEach(function(o){o.remove()})}
function openStory(list,i){closeSt();var x=list[i],o=document.createElement("div");o.className="st-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Story");
o.style.background=STB[x.bg]||STB.purple;
o.innerHTML='<div class="st-bars">'+list.map(function(_,k){return '<i class="'+(k<=i?"on":"")+'"></i>'}).join("")+'</div><div class="st-who">'+esc(x.author_name||"Member")+' &middot; '+ago(x.created_at)+'</div><button type="button" class="st-x" aria-label="Close">&times;</button><p>'+esc(x.body)+'</p>';
document.body.appendChild(o);var t=setTimeout(nx,6000);
function nx(){clearTimeout(t);o.remove();if(i+1<list.length)openStory(list,i+1)}
o.addEventListener("click",function(e){if(e.target.closest(".st-x")){clearTimeout(t);o.remove();return}nx()});
o.querySelector(".st-x").focus()}
function openNewStory(){closeSt();var bg="purple",o=document.createElement("div");o.className="st-ov st-new";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","New story");o.style.background=STB.purple;
o.innerHTML='<button type="button" class="st-x" aria-label="Close">&times;</button><textarea id="st-t" maxlength="280" placeholder="Share an encouragement, a verse, or a praise report" aria-label="Story text"></textarea><div class="st-sw">'+Object.keys(STB).map(function(k){return '<button type="button" data-bg="'+k+'" aria-label="'+k+' background" style="background:'+STB[k]+'"></button>'}).join("")+'</div><p id="st-e" role="alert"></p><button type="button" class="st-go">Share story</button>';
document.body.appendChild(o);var ta=o.querySelector("#st-t");ta.focus();
o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
if(b.classList.contains("st-x")){o.remove();return}
if(b.dataset.bg){bg=b.dataset.bg;o.style.background=STB[bg];return}
if(b.classList.contains("st-go")){var v=ta.value.trim(),er=o.querySelector("#st-e"),db=window.FL_DBC,u=window.FL_USER;
if(!v){er.textContent="Write something first.";return}
if(!db||!u){er.textContent="Sign in to share a story.";return}
b.disabled=true;var nm=((document.getElementById("me-name")||{}).textContent||"").trim();
db.from("stories").insert({user_id:u.id,author_name:nm||null,body:v,bg:bg}).then(function(r){
if(r.error){b.disabled=false;er.textContent="Stories are not set up yet.";return}
o.remove();stAt=0;loadStories()},function(){b.disabled=false;er.textContent="Could not share. Try again."})}})}
document.addEventListener("click",function(e){var a=e.target.closest("[data-st-add]");if(a){openNewStory();return}
var v=e.target.closest("[data-st-view]");if(v){var l=(stBy[v.getAttribute("data-st-view")]||[]).slice().reverse();if(l.length)openStory(l,0)}});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeSt()});

function npHead(){var sc=document.querySelector("#newpost [data-scroll]");if(!sc)return;
var nm=((document.getElementById("me-name")||{}).textContent||"").trim()||"Member";
var w=document.getElementById("np-who");
if(!w){w=document.createElement("div");w.id="np-who";w.className="np-who";w.innerHTML='<span class="cmp-av"></span><div><b></b><small>Public</small></div>';sc.insertBefore(w,sc.firstChild)}
w.querySelector("b").textContent=nm;w.querySelector(".cmp-av").textContent=nm.charAt(0).toUpperCase();
var h=document.querySelector("#newpost header h1");if(h&&h.textContent!=="Create Post")h.textContent="Create Post"}

/* ---- Channels: leaders post updates, members follow ---- */
var CHS=[],CFOL={},CCNT={},CUR=null,chAt=0,cpAt=0,compFor=null;
var TRASH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>';
function canPost(c){var u=window.FL_USER;return !!(u&&c&&(window.FL_IS_ADMIN||c.created_by===u.id||LEAD[c.id]))}
function curCh(){for(var i=0;i<CHS.length;i++)if(CHS[i].id===CUR)return CHS[i];return null}
function mkChannels(){
mkScr("channels","Channels",'<button type="button" class="pr-new" id="ch-new" hidden>New channel</button><div id="ch-list"></div>',"home");
mkScr("channel","Channel",'<div id="ch-info"></div><div id="ch-comp"></div><div id="ch-vids"></div><div id="ch-posts"></div>',"channels")}
function loadChannels(force){var db=window.FL_DBC,box=document.getElementById("ch-list");if(!box)return;
if(!db||!window.FL_USER){box.innerHTML='<p class="pr-note">Sign in to see channels.</p>';return}
if(!force&&Date.now()<chAt)return;chAt=Date.now()+15000;
if(!CHS.length){try{CHS=JSON.parse(localStorage.getItem("chen-ch"))||[]}catch(e){CHS=[]}
if(CHS.length)renderChannels();else box.innerHTML='<p class="pr-note">Loading channels...</p>'}
var pend=4,bad=false;function done(){if(--pend===0&&!bad)renderChannels()}
db.from("channels").select("id,name,description,color,created_by").order("created_at",{ascending:true}).then(function(r){
if(r.error){bad=true;chAt=Date.now()+60000;box.innerHTML='<p class="pr-note">Channels are not set up yet. Run the channels SQL in Supabase first.</p>';return}
CHS=r.data||[];try{localStorage.setItem("chen-ch",JSON.stringify(CHS))}catch(e){}done()},function(){bad=true;chAt=Date.now()+60000;if(!CHS.length)box.innerHTML='<p class="pr-note">Could not load channels. Check your connection.</p>'});
db.from("channel_follows").select("channel_id").then(function(f){CFOL={};((f&&f.data)||[]).forEach(function(x){CFOL[x.channel_id]=1});done()},done);
db.rpc("channel_follower_counts").then(function(c){CCNT={};((c&&c.data)||[]).forEach(function(x){CCNT[x.channel_id]=Number(x.n)});done()},done);
db.from("channel_leaders").select("channel_id").eq("user_id",window.FL_USER.id).then(function(l){LEAD={};((l&&l.data)||[]).forEach(function(x){LEAD[x.channel_id]=1});done()},done);
}
function renderChannels(){renderCm();var box=document.getElementById("ch-list");if(!box)return;
var nb=document.getElementById("ch-new");if(nb)nb.hidden=!window.FL_IS_ADMIN;
if(!CHS.length){box.innerHTML='<p class="pr-note">No channels yet.'+(window.FL_IS_ADMIN?' Tap New channel to start one.':' Check back soon.')+'</p>';return}
box.innerHTML=CHS.map(function(c){var f=CFOL[c.id],n=CCNT[c.id];
return '<div class="ch-card"><button type="button" class="ch-main" data-chn="'+esc(c.id)+'"><span class="ch-ic" style="background:'+(STB[c.color]||STB.purple)+'">'+esc((c.name||"C").charAt(0).toUpperCase())+'</span><span class="ch-tx"><b>'+esc(c.name)+'</b><small>'+esc(c.description||"")+'</small>'+(n?'<em>'+n+(n===1?" follower":" followers")+'</em>':"")+'</span></button><button type="button" class="ch-fol'+(f?" on":"")+'" data-chf="'+esc(c.id)+'" aria-pressed="'+(f?"true":"false")+'">'+(f?"Following":"Follow")+'</button></div>'}).join("")}
function renderTop(){var t=document.getElementById("ch-info"),c=curCh();if(!t||!c)return;
var h=document.querySelector("#channel header h1");if(h)h.textContent=c.name;
var f=CFOL[c.id],n=CCNT[c.id];
t.innerHTML='<div class="ch-infoc"><p>'+esc(c.description||"Updates from our leaders.")+'</p><div class="ch-row"><small>'+(n?n+(n===1?" follower":" followers"):"")+'</small><button type="button" class="ch-fol'+(f?" on":"")+'" data-chf="'+esc(c.id)+'" aria-pressed="'+(f?"true":"false")+'">'+(f?"Following":"Follow")+'</button></div>'+(window.FL_IS_ADMIN?'<div class="ch-adm"><button type="button" class="vd-up" id="ch-upvid">Upload video</button></div>':"")+'</div>';
var cp=document.getElementById("ch-comp");
if(cp&&compFor!==CUR){compFor=CUR;cp.innerHTML=canPost(c)?'<div class="ch-compc"><textarea id="ch-t" maxlength="1000" placeholder="Share an update with followers" aria-label="Channel post"></textarea><div id="ch-pv"></div><p id="ch-e" role="alert"></p><div class="ch-cr"><button type="button" class="ch-ph" id="ch-addph">Add photo</button><input type="file" id="ch-pf" accept="image/*" hidden><button type="button" class="pr-new" id="ch-post">Post to channel</button></div></div>':""}}
function openChannel(id){CUR=id;track("channel_open",id);cpAt=0;compFor=null;renderTop();var vb=document.getElementById("ch-vids");if(vb)vb.innerHTML="";var b=document.getElementById("ch-posts");if(b)b.innerHTML="";if(window.show)window.show("channel");loadChannelPosts(true);loadVideos()}
var HASIMG=true;
function loadChannelPosts(force){var box=document.getElementById("ch-posts"),db=window.FL_DBC;if(!box||!CUR||!db)return;
if(!force&&Date.now()-cpAt<20000)return;cpAt=Date.now();var id=CUR;
function q(cols){return db.from("channel_posts").select(cols).eq("channel_id",id).order("created_at",{ascending:false}).limit(30)}
function draw(r){if(id!==CUR)return;
if(r.error){if(HASIMG){HASIMG=false;q("id,user_id,author_name,body,created_at").then(draw,function(){cpAt=0});return}cpAt=0;box.innerHTML='<p class="pr-note">Posts could not load right now.</p>';return}
var rows=(r.data||[]).filter(function(p){return !(window.FLC_BLOCKED&&window.FLC_BLOCKED[p.user_id])});
box.innerHTML=rows.length?rows.map(function(p){var n=p.author_name||"Leader",u=window.FL_USER,
del=(window.FL_IS_ADMIN||(u&&p.user_id===u.id))?'<button type="button" class="bm" data-chdel="'+esc(p.id)+'" data-path="'+esc(p.image_path||"")+'" aria-label="Delete post">'+TRASH+'</button>':"",
iu=p.image_url?safeUrl(p.image_url):"",
im=iu?'<a class="pr-imga" href="'+esc(iu)+'" target="_blank" rel="noopener noreferrer"><img class="pr-img" src="'+esc(iu)+'" alt="Photo shared in this channel" loading="lazy" decoding="async"></a>':"";
return '<article class="pr-card" data-pid="'+esc(p.id)+'"><div class="pr-hd"><span class="pr-av">'+esc(n.charAt(0).toUpperCase())+'</span><div style="flex:1"><b>'+esc(n)+'</b><small>'+ago(p.created_at)+'</small></div>'+WAB+del+'</div>'+(p.body?'<p>'+esc(p.body)+'</p>':"")+im+'</article>'}).join(""):'<p class="pr-note">No posts yet.</p>';focusDeep("cpost")}
q(HASIMG?"id,user_id,author_name,body,created_at,image_url,image_path":"id,user_id,author_name,body,created_at").then(draw,function(){cpAt=0})}
function toggleFollow(id){var db=window.FL_DBC,u=window.FL_USER;if(!db||!u)return;var on=!CFOL[id];
function flip(v){if(v)CFOL[id]=1;else delete CFOL[id];CCNT[id]=Math.max(0,(CCNT[id]||0)+(v?1:-1));renderChannels();renderTop()}
flip(on);
var q=on?db.from("channel_follows").insert({user_id:u.id,channel_id:id}):db.from("channel_follows").delete().eq("user_id",u.id).eq("channel_id",id);
q.then(function(r){if(r&&r.error)flip(!on)},function(){flip(!on)})}
var CHPH=null,CHPU="";
function clearPh(){CHPH=null;if(CHPU){URL.revokeObjectURL(CHPU);CHPU=""}var pv=document.getElementById("ch-pv");if(pv)pv.innerHTML="";var f=document.getElementById("ch-pf");if(f)f.value=""}
function shrink(file,cb){var img=new Image(),u=URL.createObjectURL(file);
img.onload=function(){URL.revokeObjectURL(u);var s=Math.min(1,1280/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement("canvas");
c.width=Math.max(1,Math.round(img.naturalWidth*s));c.height=Math.max(1,Math.round(img.naturalHeight*s));c.getContext("2d").drawImage(img,0,0,c.width,c.height);c.toBlob(function(b){cb(b)},"image/jpeg",.82)};
img.onerror=function(){URL.revokeObjectURL(u);cb(null)};img.src=u}
document.addEventListener("change",function(e){if(e.target.id!=="ch-pf")return;var f=e.target.files[0],er=document.getElementById("ch-e");if(!f)return;
if(f.type.indexOf("image/")!==0){er.textContent="Choose a photo.";return}if(f.size>15728640){er.textContent="That photo is over 15 MB.";return}
er.textContent="";shrink(f,function(b){if(!b){er.textContent="Could not read that photo.";return}clearPh();CHPH=b;CHPU=URL.createObjectURL(b);
var pv=document.getElementById("ch-pv");if(pv)pv.innerHTML='<div class="ch-pvc"><img src="'+CHPU+'" alt="Selected photo"><button type="button" id="ch-rmph" aria-label="Remove photo">&times;</button></div>'})});
document.addEventListener("click",function(e){if(e.target.closest("#ch-addph")){var f=document.getElementById("ch-pf");if(f)f.click();return}if(e.target.closest("#ch-rmph"))clearPh()});
function postChannel(){var t=document.getElementById("ch-t"),er=document.getElementById("ch-e"),db=window.FL_DBC,u=window.FL_USER,b=document.getElementById("ch-post");
if(!t||!db||!u||!CUR)return;var v=t.value.trim();if(!v&&!CHPH){er.textContent="Write something or add a photo.";return}
var nm=((document.getElementById("me-name")||{}).textContent||"").trim();b.disabled=true;er.textContent="";
function save(url,path){var row={channel_id:CUR,user_id:u.id,author_name:nm||null,body:v};if(url){row.image_url=url;row.image_path=path}
db.from("channel_posts").insert(row).then(function(r){b.disabled=false;
if(r.error){if(path)db.storage.from("post-images").remove([path]);er.textContent="Could not post. Only channel leaders can post"+(url?", and the photos SQL must be run.":".");return}
t.value="";clearPh();loadChannelPosts(true)},function(){b.disabled=false;er.textContent="Could not post. Try again."})}
if(CHPH){var path=u.id+"/ch-"+CUR+"-"+Date.now()+".jpg";er.textContent="Uploading photo...";
db.storage.from("post-images").upload(path,CHPH,{contentType:"image/jpeg",upsert:false,cacheControl:"31536000"}).then(function(r){
if(r.error){b.disabled=false;er.textContent="Photo upload failed. Try again.";return}er.textContent="";
save(db.storage.from("post-images").getPublicUrl(path).data.publicUrl,path)},function(){b.disabled=false;er.textContent="Photo upload failed. Try again."})}else save(null,null)}
function openNewChannel(){closeSt();var col="purple",o=document.createElement("div");o.className="md-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","New channel");
o.innerHTML='<div class="md-card"><h2>New channel</h2><label>Name<input id="nc-n" maxlength="40" autocomplete="off"></label><label>Description<input id="nc-d" maxlength="140" autocomplete="off"></label><div class="st-sw">'+Object.keys(STB).map(function(k){return '<button type="button" data-col="'+k+'" aria-label="'+k+' colour" aria-pressed="'+(k==="purple")+'" style="background:'+STB[k]+'"></button>'}).join("")+'</div><p id="nc-e" role="alert"></p><div class="md-row"><button type="button" class="md-x">Cancel</button><button type="button" class="md-go">Create</button></div></div>';
document.body.appendChild(o);o.querySelector("#nc-n").focus();
o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
if(b.classList.contains("md-x")){o.remove();return}
if(b.dataset.col){col=b.dataset.col;o.querySelectorAll("[data-col]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});return}
if(b.classList.contains("md-go")){var n=o.querySelector("#nc-n").value.trim(),d=o.querySelector("#nc-d").value.trim(),er=o.querySelector("#nc-e"),db=window.FL_DBC,u=window.FL_USER;
if(!n){er.textContent="Give the channel a name.";return}if(!db||!u){er.textContent="Sign in first.";return}
b.disabled=true;db.from("channels").insert({name:n,description:d||null,color:col,created_by:u.id}).then(function(r){
if(r.error){b.disabled=false;er.textContent="Could not create. Only admins can create channels.";return}o.remove();loadChannels(true)},function(){b.disabled=false;er.textContent="Could not create. Try again."})}})}
document.addEventListener("click",function(e){var a=e.target.closest("[data-chn]");if(a){openChannel(a.getAttribute("data-chn"));return}
var f=e.target.closest("[data-chf]");if(f){toggleFollow(f.getAttribute("data-chf"));return}
if(e.target.closest("#ch-new,#cm-new")){openNewChannel();return}
if(e.target.closest("#ch-post")){postChannel();return}
var d=e.target.closest("[data-chdel]");if(d&&window.FL_DBC&&confirm("Delete this post?")){var id=d.getAttribute("data-chdel");
var pth=d.getAttribute("data-path");window.FL_DBC.from("channel_posts").delete().eq("id",id).then(function(){if(pth)window.FL_DBC.storage.from("post-images").remove([pth]);loadChannelPosts(true)},function(){})}});

function safeUrl(u){try{var x=new URL(u);return(x.protocol==="https:"||x.protocol==="http:")?x.href:""}catch(e){return""}}
/* ---- Channel videos: admins upload recorded videos, members watch in the app ---- */
var VMAX=20971520;
function loadVideos(){var box=document.getElementById("ch-vids"),db=window.FL_DBC;if(!box||!CUR||!db)return;var id=CUR;
db.from("channel_videos").select("id,title,video_url,storage_path,created_at").eq("channel_id",id).order("created_at",{ascending:false}).limit(10).then(function(r){if(id!==CUR)return;
if(r.error){box.innerHTML="";return}var rows=(r.data||[]).filter(function(v){return safeUrl(v.video_url)});
box.innerHTML=rows.length?'<h3 class="ch-h">Videos</h3>'+rows.map(function(v){
var del=window.FL_IS_ADMIN?'<button type="button" class="bm" data-vdel="'+esc(v.id)+'" data-path="'+esc(v.storage_path||"")+'" aria-label="Delete video">'+TRASH+'</button>':"";
return '<div class="vd-card" data-vid="'+esc(v.id)+'"><video controls playsinline preload="none" src="'+esc(safeUrl(v.video_url))+'"></video><div class="vd-hd"><div style="flex:1;min-width:0"><b>'+esc(v.title)+'</b><small>'+ago(v.created_at)+'</small></div><button type="button" class="bm wa" data-cvwa="'+esc(v.id)+'" aria-label="Share on WhatsApp">'+WAI+'</button>'+del+'</div></div>'}).join(""):"";focusDeep("cvideo")},function(){})}
function openUpload(){closeSt();var o=document.createElement("div");o.className="md-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Upload video");
o.innerHTML='<div class="md-card"><h2>Upload video</h2><p class="md-sub">MP4, MOV or WebM, up to 20 MB. Keep this screen open until it finishes.</p><label>Title<input id="uv-t" maxlength="120" autocomplete="off"></label><label>Video file<input id="uv-f" type="file" accept="video/mp4,video/quicktime,video/webm,video/x-m4v,video/3gpp"></label><p id="uv-e" role="alert"></p><div class="md-row"><button type="button" class="md-x">Cancel</button><button type="button" class="md-go">Upload</button></div></div>';
document.body.appendChild(o);o.querySelector("#uv-t").focus();
o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
if(b.classList.contains("md-x")&&!b.disabled){o.remove();return}
if(!b.classList.contains("md-go"))return;
var t=o.querySelector("#uv-t").value.trim(),f=o.querySelector("#uv-f").files[0],er=o.querySelector("#uv-e"),db=window.FL_DBC,u=window.FL_USER;
if(!t){er.textContent="Add a title.";return}if(!f){er.textContent="Choose a video file.";return}
if(f.type.indexOf("video/")!==0){er.textContent="That file is not a video.";return}if(f.size>VMAX){er.textContent="That video is over 20 MB. Choose a smaller one.";return}
if(!db||!u||!CUR){er.textContent="Sign in first.";return}
var ext=((f.name.split(".").pop()||"mp4").toLowerCase().replace(/[^a-z0-9]/g,"")).slice(0,4)||"mp4",path=u.id+"/ch-"+CUR+"-"+Date.now()+"."+ext;
o.querySelectorAll("button").forEach(function(x){x.disabled=true});er.style.color="inherit";er.textContent="Uploading... please wait.";
function fail(m){o.querySelectorAll("button").forEach(function(x){x.disabled=false});er.style.color="";er.textContent=m}
db.storage.from("post-videos").upload(path,f,{contentType:f.type,cacheControl:"3600",upsert:false}).then(function(r){
if(r.error){fail("Upload failed. Try again.");return}
var url=db.storage.from("post-videos").getPublicUrl(path).data.publicUrl;
db.from("channel_videos").insert({channel_id:CUR,title:t,video_url:url,storage_path:path,uploaded_by:u.id}).then(function(r2){
if(r2.error){db.storage.from("post-videos").remove([path]);fail("Could not save. Only admins can upload videos.");return}
o.remove();loadVideos()},function(){fail("Could not save. Try again.")})},function(){fail("Upload failed. Try again.")})})}
document.addEventListener("click",function(e){if(e.target.closest("#ch-upvid")){openUpload();return}
var d=e.target.closest("[data-vdel]");if(d&&window.FL_DBC&&confirm("Delete this video?")){var db=window.FL_DBC,p=d.getAttribute("data-path");
d.disabled=true;db.from("channel_videos").delete().eq("id",d.getAttribute("data-vdel")).then(function(){if(p)db.storage.from("post-videos").remove([p]);loadVideos()},function(){d.disabled=false})}});

/* ---- Bible Study: reading plans (progress is saved on this phone) ---- */
var RQ=[
["Paul says he is not ashamed of the gospel because it is God’s power to save (1:16). What makes you proud or hesitant to share it?","Verses 18–23 describe people who know God yet turn away. Where do you see that pattern in the world, and in your own heart?","What does this chapter show about our need for God’s grace?"],
["Paul warns against judging others while doing the same things (2:1). Where are you tempted to do this?","God’s kindness is meant to lead us to repentance (2:4). How have you experienced that kindness?","What does real faith look like on the inside, not just the outside (2:28–29)?"],
["Verse 23 says all have sinned. How does this truth level the ground between people?","How does Paul describe being made right with God as a gift (3:24)? Why does it matter that it is not earned?","What would change this week if you lived as someone fully accepted by grace?"],
["Why does Paul point to Abraham as the example of faith (4:3)?","Abraham trusted God’s promise even when it looked impossible (4:18–21). What promise are you holding on to?","What is the difference between working for approval and trusting God’s promise?"],
["What does it mean to have peace with God (5:1)? How does that peace show up in daily life?","Paul says trials build endurance, character, and hope (5:3–5). Where are you in that chain right now?","God showed His love while we were still sinners (5:8). How does that shape how you treat people who let you down?"],
["What does it mean that we have died to sin (6:2)? What would change if you believed it?","Paul says to offer ourselves to God as instruments of righteousness (6:13). What is one area you will offer to Him this week?","Compare what sin earns with what God gives (6:23). What stands out to you?"],
["Paul describes doing what he does not want to do (7:15). When have you felt that struggle?","What does the law show us about our need?","Who does Paul say rescues him (7:24–25)? What would it look like to turn to Christ in your struggle?"],
["There is now no condemnation for those in Christ Jesus (8:1). Which condemning thoughts do you need to bring to this truth?","How does the Spirit help us when we do not know how to pray (8:26–27)?","Nothing can separate us from God’s love (8:35–39). Which fears does this answer for you?"],
["Paul grieves for his own people (9:1–3). Who do you carry that kind of concern for?","This chapter wrestles with God’s choice and mercy. What do you learn about His character?","How can you trust God with what you do not understand?"],
["Paul says the message is near, in our mouth and heart (10:8–9). What does it mean to confess and believe?","How will people hear unless someone tells them (10:14–15)? Who could you tell this week?","Where have you relied on effort instead of the word of faith?"],
["Paul warns against boasting (11:17–21). Where do you need humility?","What do the depths of God’s wisdom (11:33–36) move you to do?","How does this chapter show God’s faithfulness to His promises?"],
["What does it mean to offer your body as a living sacrifice (12:1)? What does that look like on an ordinary day?","Paul says to be transformed by renewing your mind (12:2). Which thought pattern is God renewing in you?","Choose one command from 12:9–21 to practice this week. Which one, and how?"],
["What does Paul say about how Christians relate to governing authorities (13:1–7)? What stands out?","Love fulfills the law (13:8–10). Who is owed your love this week?","Verses 11–14 call us to wake up and live in the light. What needs to change?"],
["Paul talks about disputable matters (14:1–4). How do you treat believers who see them differently?","Why does Paul say we answer to God and not to each other (14:10–12)?","How can you build someone up instead of putting a stumbling block in their way (14:19–21)?"],
["Christ did not please Himself (15:3). Where is God asking you to put others first?","How does Scripture give us hope and endurance (15:4)?","Paul’s heart is for those who have not heard (15:20–21). How can you take part in the mission?"],
["Paul names and thanks many people (16:1–16). Who has served you in the faith, and how can you thank them?","What does this chapter show about the church being a family?","What will you take from the whole letter into your life? Write one commitment."]];
var CQ=[
["Paul prays that the Colossians will know God’s will and live for Him (1:9–12). What would you add to your own prayers?","Verses 15–20 describe who Christ is. Which truth about Him stands out most?","You were once far from God and are now reconciled (1:21–22). What does that mean to you?"],
["Paul says to keep living in Christ, rooted and built up (2:6–7). What helps you stay rooted?","What empty ideas compete for your attention (2:8)?","Christ cancelled the record of debt against us (2:13–14). How does that free you?"],
["Set your mind on things above (3:1–2). What fills your thoughts most?","Paul lists things to put off and put on (3:5–14). Which one will you work on?","Whatever you do, do it for the Lord (3:17, 23). How does that change your ordinary work?"],
["Paul asks for prayer for open doors to share Christ (4:2–4). Who can you pray for?","Speak with grace, seasoned with salt (4:6). How can your words help someone this week?","Paul names co-workers and encouragers (4:7–17). Who encourages you, and who could you encourage?"]];
var RTH=["God’s good news and our need","Made right with God by faith","Peace with God and new life","Struggle and life in the Spirit","God’s mercy and the word of faith","Humility and a living sacrifice","Love, authority, and welcoming others","Christ’s example and the family of faith"];
var CTH=["Christ is supreme","Complete in Christ","Put on the new self","Pray and live wisely"];
var CAN=["Read the chapter slowly. Which word or phrase stands out to you?","What does this chapter teach about Jesus?","What does it say about who we are in Christ?","Look for a command or a promise. Which one do you find?","Choose a verse to memorize today. Which one, and why?","How could you live this chapter out with other people?","Review the week: what changed in your thinking? Pray it back to God."];
function mkRomans(){var w=[];for(var i=0;i<8;i++){var c1=2*i+1,c2=2*i+2,d=[];
for(var k=0;k<7;k++){if(k<3)d.push({ref:"Romans "+c1,q:[RQ[c1-1][k]]});else if(k<6)d.push({ref:"Romans "+c2,q:[RQ[c2-1][k-3]]});
else d.push({ref:"Romans "+c2,q:["Look back over Romans "+c1+" and "+c2+". What was the main message?","Which verse stood out most to you this week?","What is one step you will take because of what you read?"]})}
w.push({theme:RTH[i],days:d})}return w}
function mkCol(){var w=[];for(var i=0;i<4;i++){var d=[];for(var k=0;k<7;k++)d.push({ref:"Colossians "+(i+1),q:k<6?[CAN[k],CQ[i][k%3]]:[CAN[6]]});w.push({theme:CTH[i],days:d})}return w}
var ABIDE=[["Psalm 1","Psalm 1"],["Romans 3:21-28","Romans 3"],["Colossians 3:12-17","Colossians 3"],["Lamentations 3:19-32","Lamentations 3"],["1 John 1:5-2:2","1 John 1"],["John 15:1-8","John 15"],["Job 38:1-11","Job 38"],["Matthew 7:1-8","Matthew 7"],["James 1:19-27","James 1"],["Isaiah 53:1-6","Isaiah 53"],["Isaiah 53:7-12","Isaiah 53"],["Romans 5:1-11","Romans 5"],["Proverbs 3:1-12","Proverbs 3"],["Luke 15:1-10","Luke 15"],["Genesis 1:1-8","Genesis 1"],["John 3:14-21","John 3"],["Acts 20:17-25","Acts 20"],["Psalm 119:97-104","Psalm 119"],["Deuteronomy 17:14-20","Deuteronomy 17"],["2 Corinthians 5:14-21","2 Corinthians 5"],["Revelation 5:9-14","Revelation 5"],["1 Corinthians 1:18-25","1 Corinthians 1"],["Acts 4:8-13","Acts 4"],["Luke 18:1-8","Luke 18"],["Psalm 19:1-6","Psalm 19"],["Psalm 19:7-14","Psalm 19"],["1 Peter 4:10-16","1 Peter 4"],["Hebrews 10:17-25","Hebrews 10"],["Philippians 2:5-11","Philippians 2"],["Revelation 22:16-21","Revelation 22"]];
var AQ=["Pray first. Ask the Holy Spirit to guide your thoughts as you read.","Read the passage through. Read it more than once, and try reading it out loud.","Meditate. What does this passage say about God? What does it say about us? Is there encouragement or instruction? Read what comes before and after to understand the context.","Write the passage out by hand in your Abide Notebook. Leave room around it for notes or drawings."];
function mkAbide(){return ABIDE.map(function(a){return {ref:a[0],open:a[1],q:AQ}})}
var ABIDE_INTRO='<p>Our hope is that after you work through these first 30 passages, you will go on to abide in God’s word in other passages and books of the Bible. May this be the beginning of a life marked by abiding in the Word of God.</p><p><b>Learning to abide.</b> Find a consistent time of day and a quiet, distraction-free space. Each day: <b>Pray</b>, <b>Read</b>, <b>Meditate</b>, then <b>Write</b>.</p>';
var PLANS=[
{id:"abide-challenge",name:"The Abide Challenge",desc:"30 passages. Pray, read, meditate and write.",book:"Abide",c:"gold",list:mkAbide(),intro:ABIDE_INTRO},
{id:"romans-project",name:"The Romans Project",desc:"8 weeks, two chapters a week, with daily reflection questions.",book:"Romans",c:"ocean",weeks:mkRomans()},
{id:"colossian-challenge",name:"The Colossian Challenge",desc:"4 weeks, one chapter a week reread daily, with daily questions.",book:"Colossians",c:"sunset",weeks:mkCol()},
{id:"john",name:"The Gospel of John",desc:"One chapter a day for 21 days.",book:"John",days:21,c:"purple"},
{id:"proverbs",name:"Proverbs for Daily Wisdom",desc:"One chapter a day for 31 days.",book:"Proverbs",days:31,c:"gold"},
{id:"mark",name:"Mark: The Life of Jesus",desc:"One chapter a day for 16 days.",book:"Mark",days:16,c:"sunset"}];
var studyVis=false,spVis=false,selDay=0,SP={id:null,tab:"read"},PROG={},SDOFF=false,SDLOAD=0,FOPEN={},BALL=false;
function noop(){}
function planDays(p){if(p._d)return p._d;var o=[];
if(p.list){o=p.list.slice()}
else if(p.weeks){p.weeks.forEach(function(w,wi){w.days.forEach(function(d,di){o.push({ref:d.ref,q:d.q,wk:wi+1,dw:di+1,theme:w.theme})})})}
else{for(var i=1;i<=p.days;i++)o.push({ref:p.book+" "+i,q:[]})}
p._d=o;return o}
function stGet(){try{return JSON.parse(localStorage.getItem("chen-study"))||{}}catch(e){return{}}}
function stSet(o){try{localStorage.setItem("chen-study",JSON.stringify(o))}catch(e){}}
function dstr(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function streakOf(log){var set={};(log||[]).forEach(function(x){set[x]=1});var d=new Date(),n=0;if(!set[dstr(d)])d.setDate(d.getDate()-1);
while(set[dstr(d)]){n++;d.setDate(d.getDate()-1)}return n}
function planById(id){for(var i=0;i<PLANS.length;i++)if(PLANS[i].id===id)return PLANS[i];return null}
function localDone(id){var S=stGet();return((S.p&&S.p[id]&&S.p[id].done)||[]).slice()}
function doneOf(id){return PROG[id]||(PROG[id]=localDone(id))}
function saveLocal(id){var S=stGet();S.p=S.p||{};S.p[id]=S.p[id]||{start:dstr(new Date())};S.p[id].done=(PROG[id]||[]).slice();stSet(S)}
function planPct(p){return Math.round(doneOf(p.id).length/planDays(p).length*100)}
function clickData(attr,val){var x=document.createElement("button");x.hidden=true;x.setAttribute(attr,val);document.body.appendChild(x);x.click();x.remove()}
function openPassage(p,day){var d=planDays(p)[day-1],r=d&&window.FLB&&window.FLB.parseRef(d.open||d.ref);
if(!r||r.b<0||!r.ch){alert("Could not open this reading. Open the Bible tab and find "+(d?d.ref:p.book)+".");return}
track("study_read",p.id);clickData("data-book",r.b);clickData("data-ch",r.ch)}
function myName(){return((document.getElementById("me-name")||{}).textContent||"").trim()}
/* progress saved to the member's account (this phone is the backup) */
function loadProg(cb){var db=window.FL_DBC,u=window.FL_USER;if(!db||!u||SDOFF||Date.now()-SDLOAD<15000){if(cb)cb();return}SDLOAD=Date.now();
db.from("study_progress").select("plan_id,day,done_at").then(function(r){
if(r.error){SDOFF=true;if(cb)cb();return}
var srv={},log={},rows=[];(r.data||[]).forEach(function(x){(srv[x.plan_id]=srv[x.plan_id]||[]).push(x.day);log[dstr(new Date(x.done_at))]=1});
PLANS.forEach(function(p){var s=srv[p.id]||[];localDone(p.id).forEach(function(d){if(s.indexOf(d)<0){rows.push({user_id:u.id,plan_id:p.id,day:d});s.push(d)}});PROG[p.id]=s.sort(function(a,b){return a-b});saveLocal(p.id)});
if(rows.length)db.from("study_progress").upsert(rows,{onConflict:"user_id,plan_id,day",ignoreDuplicates:true}).then(noop,noop);
var S=stGet(),L=(S.log||[]).concat(Object.keys(log)),seen={};S.log=L.filter(function(x){return seen[x]?false:(seen[x]=1)}).sort().slice(-400);stSet(S);
if(cb)cb()},function(){SDOFF=true;if(cb)cb()})}
function toggleDone(p,day){var d=doneOf(p.id),i=d.indexOf(day),db=window.FL_DBC,u=window.FL_USER,on=!SDOFF&&db&&u;
if(i>-1){d.splice(i,1);if(on)db.from("study_progress").delete().eq("plan_id",p.id).eq("day",day).eq("user_id",u.id).then(noop,noop)}
else{d.push(day);track("study_done",p.id);var S=stGet();S.log=S.log||[];var t=dstr(new Date());if(S.log.indexOf(t)<0)S.log.push(t);stSet(S);selDay=0;
if(on)db.from("study_progress").upsert({user_id:u.id,plan_id:p.id,day:day},{onConflict:"user_id,plan_id,day",ignoreDuplicates:true}).then(noop,noop)}
saveLocal(p.id)}
/* journal */
function nKey(id,day){return "chen-note|"+id+"|"+day}
function loadNote(p,day,cb){var loc="";try{loc=localStorage.getItem(nKey(p.id,day))||""}catch(e){}
var db=window.FL_DBC,u=window.FL_USER;if(!db||!u||SDOFF){cb(loc);return}
db.from("study_notes").select("body").eq("plan_id",p.id).eq("day",day).maybeSingle().then(function(r){cb(r.error?loc:(r.data?r.data.body:loc))},function(){cb(loc)})}
function saveNote(p,day,text,cb){try{localStorage.setItem(nKey(p.id,day),text)}catch(e){}
var db=window.FL_DBC,u=window.FL_USER;if(!db||!u||SDOFF){cb(true);return}
var q=text?db.from("study_notes").upsert({user_id:u.id,plan_id:p.id,day:day,body:text,updated_at:new Date().toISOString()},{onConflict:"user_id,plan_id,day"}):db.from("study_notes").delete().eq("plan_id",p.id).eq("day",day).eq("user_id",u.id);
q.then(function(r){cb(!r.error)},function(){cb(false)})}
/* screens */
function renderStudy(){var box=document.getElementById("study-box");if(!box)return;var S=stGet(),sk=streakOf(S.log),tot=0;PLANS.forEach(function(p){tot+=doneOf(p.id).length});
var h='<div class="sd-today"><small>Your Bible Study</small><h2>'+(sk?sk+"-day streak":"Start your streak today")+'</h2><p>'+tot+' reading'+(tot===1?"":"s")+' finished so far</p><div class="sd-btns"><button type="button" class="sd-go" data-sd-board>See the leaderboard</button></div></div><h3 class="ch-h">Study programs</h3>';
PLANS.forEach(function(p){var n=planDays(p).length,dn=doneOf(p.id).length;
h+='<div class="ch-card"><button type="button" class="ch-main" data-sd-open="'+p.id+'"><span class="ch-ic" style="background:'+(STB[p.c]||STB.purple)+'">'+esc(p.book.charAt(0))+'</span><span class="ch-tx"><b>'+esc(p.name)+'</b><small>'+esc(p.desc)+'</small><em>'+(dn?dn+" of "+n+" days done":n+" days")+'</em></span></button><button type="button" class="ch-fol" data-sd-open="'+p.id+'">'+(dn?"Continue":"Open")+'</button></div>'});
h+='<button type="button" class="pr-new" data-go="groups">Study with a group</button>';box.innerHTML=h}
function openPlan(id,tab){SP.id=id;SP.tab=tab||"read";selDay=0;if(window.show)window.show("studyplan");renderPlan()}
function renderPlan(){var p=planById(SP.id),box=document.getElementById("sp-body");if(!p||!box)return;
var h1=document.querySelector("#studyplan header h1");if(h1)h1.textContent=p.name;
var tabs=[["read","Reading"],["forum","Forum"],["board","Leaderboard"]];
box.innerHTML='<div class="sp-tabs" role="tablist">'+tabs.map(function(t){return '<button type="button" role="tab" aria-selected="'+(SP.tab===t[0])+'" class="'+(SP.tab===t[0]?"on":"")+'" data-sd-tab="'+t[0]+'">'+t[1]+'</button>'}).join("")+'</div><div id="sp-pane"></div>';
if(SP.tab==="forum")renderForum(p);else if(SP.tab==="board")drawBoard(document.getElementById("sp-pane"),p.id,true);else renderRead(p)}
function renderRead(p){var pane=document.getElementById("sp-pane");if(!pane)return;
var ds=planDays(p),n=ds.length,done=doneOf(p.id),next=1;while(next<=n&&done.indexOf(next)>-1)next++;
var v=(selDay>=1&&selDay<=n)?selDay:Math.min(next,n),cur=ds[v-1],isDone=done.indexOf(v)>-1,pct=planPct(p),sk=streakOf(stGet().log),h="";
if(p.intro)h+='<details class="sd-intro"'+(done.length?"":" open")+'><summary>About this challenge</summary>'+p.intro+'</details>';
h+='<div class="sd-today"><small>'+(cur.wk?"Week "+cur.wk+", Day "+cur.dw:"Day "+v+" of "+n)+'</small>'+(cur.theme?'<small>'+esc(cur.theme)+'</small>':"")+'<h2>'+esc(cur.ref)+'</h2>';
if(cur.q&&cur.q.length)h+='<p class="sd-qh">'+(p.list?"Today":"Reflect")+'</p><ol class="sd-q">'+cur.q.map(function(q){return '<li>'+esc(q)+'</li>'}).join("")+'</ol>';
h+='<div class="sd-btns"><button type="button" class="sd-go" data-sd-read="'+v+'">Read now</button><button type="button" class="sd-alt" data-sd-done="'+v+'">'+(isDone?"Done. Tap to undo":"Mark day done")+'</button></div>';
h+='<div class="sd-bar" role="progressbar" aria-label="Plan progress" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+pct+'%"></i></div><small>'+done.length+' of '+n+' days done'+(sk?" \u00b7 "+sk+"-day streak":"")+'</small></div>';
h+='<div class="sd-note"><label for="sp-note">My journal for this day</label><textarea id="sp-note" maxlength="4000" placeholder="What stood out? What did you learn? How will you respond?"></textarea><div class="sd-nr"><button type="button" data-sd-note="'+v+'">Save note</button><small id="sp-ns" role="status"></small></div></div>';
h+='<h3 class="ch-h">All days</h3>';
function dayBtn(d,label,num){var ok=done.indexOf(d)>-1;return '<button type="button" class="sd-d'+(ok?" on":"")+(d===v?" sel":"")+'" data-sd-sel="'+d+'" aria-label="'+label+(ok?", done":"")+'">'+num+'</button>'}
if(p.weeks){var idx=0;p.weeks.forEach(function(w,wi){h+='<div class="sd-wk">Week '+(wi+1)+': '+esc(w.theme)+'</div><div class="sd-days">';w.days.forEach(function(x,di){idx++;h+=dayBtn(idx,"Week "+(wi+1)+", Day "+(di+1),di+1)});h+='</div>'})}
else{h+='<div class="sd-days">';for(var d=1;d<=n;d++)h+=dayBtn(d,"Day "+d,d);h+='</div>'}
h+='<button type="button" class="sd-reset" data-sd-reset>Restart this plan</button>';
pane.innerHTML=h;
loadNote(p,v,function(t){var ta=document.getElementById("sp-note");if(ta&&!ta.value&&SP.id===p.id)ta.value=t})}
/* forum */
function loadForum(p,done){var db=window.FL_DBC,box=document.getElementById("fm-list");if(!db||!box)return;
db.from("study_posts").select("id,user_id,author_name,body,parent_id,created_at").eq("plan_id",p.id).order("created_at",{ascending:false}).limit(150).then(function(r){
if(SP.id!==p.id||!document.getElementById("fm-list"))return;
if(r.error){box.innerHTML='<p class="pr-note">The forum is not set up yet. Run the Bible Study SQL in Supabase first.</p>';return}
var rows=(r.data||[]).filter(function(x){return !(window.FLC_BLOCKED&&window.FLC_BLOCKED[x.user_id])}),tops=[],rep={},u=window.FL_USER;
rows.forEach(function(x){if(x.parent_id)(rep[x.parent_id]=rep[x.parent_id]||[]).push(x);else tops.push(x)});
function who(x){var n=x.author_name||"Member";return '<span class="pr-av">'+esc(n.charAt(0).toUpperCase())+'</span>'}
function del(x){return (u&&(x.user_id===u.id||window.FL_IS_ADMIN))?'<button type="button" class="bm" data-fm-del="'+esc(x.id)+'" aria-label="Delete">'+TRASH+'</button>':""}
box.innerHTML=tops.length?tops.map(function(x){var rs=(rep[x.id]||[]).slice().reverse(),op=FOPEN[x.id];
return '<article class="pr-card fm"><div class="pr-hd">'+who(x)+'<div style="flex:1;min-width:0"><b>'+esc(x.author_name||"Member")+'</b><small>'+ago(x.created_at)+'</small></div>'+del(x)+'</div><p>'+esc(x.body)+'</p><button type="button" class="fm-t" data-fm-open="'+esc(x.id)+'">'+(op?"Hide replies":"Replies ("+rs.length+")")+'</button>'
+(op?'<div class="fm-rs">'+rs.map(function(y){return '<div class="fm-r"><div class="pr-hd">'+who(y)+'<div style="flex:1;min-width:0"><b>'+esc(y.author_name||"Member")+'</b><small>'+ago(y.created_at)+'</small></div>'+del(y)+'</div><p>'+esc(y.body)+'</p></div>'}).join("")+'<div class="fm-rc"><input id="fm-r-'+esc(x.id)+'" maxlength="1500" placeholder="Write a reply" aria-label="Reply"><button type="button" data-fm-reply="'+esc(x.id)+'">Reply</button></div></div>':"")+'</article>'}).join(""):'<p class="pr-note">No posts yet. Start the conversation.</p>';
if(done)done()},function(){})}
function renderForum(p){var pane=document.getElementById("sp-pane");if(!pane)return;
pane.innerHTML='<div class="ch-compc"><textarea id="fm-t" maxlength="1500" placeholder="Share a thought, a question, or what God showed you" aria-label="New post"></textarea><p id="fm-e" role="alert"></p><button type="button" class="pr-new" data-fm-post>Post to the forum</button></div><div id="fm-list"><p class="pr-note">Loading...</p></div>';loadForum(p)}
function forumSend(p,body,parent,btn){var db=window.FL_DBC,u=window.FL_USER,er=document.getElementById("fm-e");if(!db||!u)return;
btn.disabled=true;var row={plan_id:p.id,author_name:myName()||null,body:body};if(parent)row.parent_id=parent;
db.from("study_posts").insert(row).then(function(r){btn.disabled=false;if(r.error){if(er)er.textContent="Could not post. Try again.";return}
if(!parent){var t=document.getElementById("fm-t");if(t)t.value=""}loadForum(p)},function(){btn.disabled=false;if(er)er.textContent="Could not post. Try again."})}
/* leaderboard */
function drawBoard(el,pid,withToggle){var db=window.FL_DBC;if(!el)return;if(!db){el.innerHTML='<p class="pr-note">Sign in to see the leaderboard.</p>';return}
var all=withToggle&&BALL;el.innerHTML=(withToggle?'<div class="bd-tg"><button type="button" class="'+(all?"":"on")+'" data-bd-all="0">This program</button><button type="button" class="'+(all?"on":"")+'" data-bd-all="1">All programs</button></div>':"")+'<p class="ins-sub">A streak counts the days in a row with a finished reading.</p><div class="bd-l"><p class="pr-note">Loading...</p></div>';
db.rpc("study_leaderboard",{p_plan:all?null:pid}).then(function(r){var l=el.querySelector(".bd-l");if(!l)return;
if(r.error){l.innerHTML='<p class="pr-note">The leaderboard is not set up yet. Run the Bible Study SQL in Supabase first.</p>';return}
var rows=r.data||[],u=window.FL_USER;
l.innerHTML=rows.length?rows.map(function(x,i){var mine=u&&x.user_id===u.id;return '<div class="bd-row'+(mine?" me":"")+'"><span class="bd-n">'+(i+1)+'</span><span class="bd-name">'+esc(x.name)+(mine?" (you)":"")+'</span><span class="bd-st"><b>'+x.streak+'</b> '+(x.streak===1?"day":"days")+'</span><small>'+x.days+' done</small></div>'}).join(""):'<p class="pr-note">No one is on the board yet. Finish a reading to start the streak!</p>'},function(){var l=el.querySelector(".bd-l");if(l)l.innerHTML='<p class="pr-note">Could not load. Try again.</p>'})}
function openBoardModal(){closeSt();var o=document.createElement("div");o.className="md-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Streak leaderboard");
o.innerHTML='<div class="md-card"><h2>Streak leaderboard</h2><div id="bd-modal"></div><div class="md-row"><button type="button" class="md-x">Close</button></div></div>';document.body.appendChild(o);
drawBoard(o.querySelector("#bd-modal"),null,false);o.addEventListener("click",function(e){if(e.target.closest(".md-x")||e.target===o)o.remove()})}
/* clicks */
document.addEventListener("click",function(e){var x,p;
if(e.target.closest("[data-sd-board]")){openBoardModal();return}
if((x=e.target.closest("[data-sd-open]"))){openPlan(x.getAttribute("data-sd-open"));return}
if((x=e.target.closest("[data-sd-tab]"))){SP.tab=x.getAttribute("data-sd-tab");renderPlan();return}
if((x=e.target.closest("[data-bd-all]"))){BALL=x.getAttribute("data-bd-all")==="1";renderPlan();return}
p=planById(SP.id);
if((x=e.target.closest("[data-sd-sel]"))&&p){selDay=+x.getAttribute("data-sd-sel");renderRead(p);var sc=document.querySelector("#studyplan [data-scroll]");if(sc)sc.scrollTop=0;return}
if((x=e.target.closest("[data-sd-read]"))&&p){openPassage(p,+x.getAttribute("data-sd-read"));return}
if((x=e.target.closest("[data-sd-done]"))&&p){toggleDone(p,+x.getAttribute("data-sd-done"));renderRead(p);return}
if((x=e.target.closest("[data-sd-note]"))&&p){var ta=document.getElementById("sp-note"),st=document.getElementById("sp-ns");if(!ta)return;st.textContent="Saving...";
saveNote(p,+x.getAttribute("data-sd-note"),ta.value.trim(),function(ok){st.textContent=ok?"Saved":"Saved on this phone only"});return}
if(e.target.closest("[data-sd-reset]")&&p){if(!confirm("Restart this plan from Day 1? Your finished days will be cleared."))return;var db=window.FL_DBC,u=window.FL_USER;
PROG[p.id]=[];saveLocal(p.id);if(db&&u&&!SDOFF)db.from("study_progress").delete().eq("plan_id",p.id).eq("user_id",u.id).then(noop,noop);selDay=0;renderRead(p);return}
if(e.target.closest("[data-fm-post]")&&p){var t=document.getElementById("fm-t"),v=(t&&t.value||"").trim(),er=document.getElementById("fm-e");if(!v){if(er)er.textContent="Write something first.";return}if(er)er.textContent="";forumSend(p,v,null,e.target.closest("[data-fm-post]"));return}
if((x=e.target.closest("[data-fm-open]"))&&p){var id=x.getAttribute("data-fm-open");FOPEN[id]=!FOPEN[id];loadForum(p);return}
if((x=e.target.closest("[data-fm-reply]"))&&p){var pid=x.getAttribute("data-fm-reply"),inp=document.getElementById("fm-r-"+pid),rv=(inp&&inp.value||"").trim();if(!rv)return;forumSend(p,rv,pid,x);return}
if((x=e.target.closest("[data-fm-del]"))&&p&&window.FL_DBC){if(!confirm("Delete this post?"))return;window.FL_DBC.from("study_posts").delete().eq("id",x.getAttribute("data-fm-del")).then(function(){loadForum(p)},noop)}});
document.addEventListener("focusout",function(e){if(e.target.id!=="sp-note")return;var p=planById(SP.id),b=document.querySelector("[data-sd-note]");if(p&&b){saveNote(p,+b.getAttribute("data-sd-note"),e.target.value.trim(),noop)}});
/* ---- Usage tracking (counts only: who opened what feature, never message text) ---- */
var TRK={},TOFF=false,OPENED=false,lastHide=0;
function track(kind,ref){var db=window.FL_DBC,u=window.FL_USER;if(TOFF||!db||!u)return;
var k=kind+"|"+(ref||""),now=Date.now();if(TRK[k]&&now-TRK[k]<30000)return;TRK[k]=now;
db.from("app_events").insert({user_id:u.id,kind:kind,ref:ref?String(ref).slice(0,64):null}).then(function(r){if(r&&r.error)TOFF=true},function(){})}
document.addEventListener("visibilitychange",function(){if(document.hidden){lastHide=Date.now();return}if(lastHide&&Date.now()-lastHide>1800000)track("open")});
document.addEventListener("play",function(e){var v=e.target;if(v&&v.tagName==="VIDEO"&&v.closest&&v.closest("#ch-vids"))track("video_play",CUR)},true);
/* ---- Admin insights panel, placed on top of the Analytics screen ---- */
var INS=null,insAt=0;
function fmtD(s){try{return new Date(s+"T00:00:00").toLocaleDateString([],{day:"numeric",month:"short"})}catch(e){return s}}
function chg(c,p){c=+c||0;p=+p||0;if(!p)return c?"new":"no change";var x=Math.round((c-p)/p*100);return x===0?"same as before":(x>0?"up ":"down ")+Math.abs(x)+"%"}
function dlt(c,p){c=+c||0;p=+p||0;if(!p)return '<em>'+(c?"new":"no change")+'</em>';var x=Math.round((c-p)/p*100);return '<em class="'+(x>0?"up":x<0?"dn":"")+'">'+(x>0?"\u25b2 ":x<0?"\u25bc ":"")+Math.abs(x)+'%</em>'}
function mkIns(){var sc=document.querySelector("#analytics [data-scroll]");if(!sc||document.getElementById("an-ins"))return;
var d=document.createElement("div");d.id="an-ins";sc.insertBefore(d,sc.firstChild)}
function loadIns(force){var db=window.FL_DBC,box=document.getElementById("an-ins");if(!box)return;
if(!window.FL_IS_ADMIN){box.innerHTML="";return}if(!db)return;
if(!force&&Date.now()-insAt<30000)return;insAt=Date.now();
if(!INS)box.innerHTML='<p class="pr-note">Loading insights...</p>';
db.rpc("admin_insights",{p_weeks:8}).then(function(r){
if(r.error){insAt=0;box.innerHTML='<p class="pr-note">'+(/admins only/i.test(r.error.message||"")?"Insights are for admins only.":"Insights are not set up yet. Run the insights SQL in Supabase first.")+'</p>';return}
INS=r.data;renderIns()},function(){insAt=0;box.innerHTML='<p class="pr-note">Could not load insights. Try again.</p>'})}
function summaryText(){var I=INS||{},W=I.weeks||[],cw=W[W.length-1]||{},pw=W[W.length-2]||{},wk=I.wk||{cur:{},prev:{}},c=wk.cur||{},p=wk.prev||{},o=I.opens||{};
var g=(I.top_groups||[])[0],ch=(I.top_channels||[])[0];
var back=pw.active?Math.round(100*(cw.returning||0)/pw.active):0;
return ["CHEN NETWORK weekly summary",
"Active members this week: "+(cw.active||0)+" ("+chg(cw.active,pw.active)+" vs last week)",
"Came back from last week: "+(cw.returning||0)+" ("+back+"%)",
"New members this week: "+(cw.newcomers||0),
"App opens this week: "+(c.opens||0)+" ("+chg(c.opens,p.opens)+")",
"Group messages this week: "+(c.messages||0)+" ("+chg(c.messages,p.messages)+")",
"Channel visits this week: "+(c.channel_opens||0),
"Bible study days completed this week: "+(c.study_done||0),
"App opens in total: "+(o.total||0),
g?"Most active group (30 days): "+g.name+" ("+g.n+" messages)":"",
ch?"Most visited channel (30 days): "+ch.name+" ("+ch.opens+" visits)":""].filter(Boolean).join("\n")}
function barsHTML(list,label,key,cls){var mx=1;list.forEach(function(x){if(x[key]>mx)mx=x[key]});
return '<div class="ins-bars '+(cls||"")+'" role="img" aria-label="'+esc(label)+'">'+list.map(function(x){return '<div class="ins-b"><i style="height:'+Math.max(3,Math.round(100*x[key]/mx))+'%"></i><span>'+esc(x.lab)+'</span></div>'}).join("")+'</div>'}
function listHTML(rows,key,sub){var mx=1;rows.forEach(function(x){if(x[key]>mx)mx=x[key]});
if(!rows.length)return '<p class="pr-note" style="padding:8px">Nothing to show yet.</p>';
return rows.map(function(x){return '<div class="ins-row"><div class="ins-rt"><b>'+esc(x.name)+'</b><small>'+sub(x)+'</small></div><div class="ins-rb"><i style="width:'+Math.max(4,Math.round(100*x[key]/mx))+'%"></i></div></div>'}).join("")}
function renderIns(){var box=document.getElementById("an-ins");if(!box||!INS)return;
var W=INS.weeks||[],cw=W[W.length-1]||{},pw=W[W.length-2]||{},wk=INS.wk||{cur:{},prev:{}},c=wk.cur||{},p=wk.prev||{},o=INS.opens||{},F=INS.features||{};
var back=pw.active?Math.round(100*(cw.returning||0)/pw.active):0,h="";
h+='<div class="ins-card ins-hero"><small>This week</small><h2>'+(cw.active||0)+' active members</h2><p>'+dlt(cw.active,pw.active)+' vs last week. '+(cw.returning||0)+' came back ('+back+'% of last week), '+(cw.newcomers||0)+' are new.</p><div class="ins-kp"><div><b>'+(c.opens||0)+'</b><span>app opens '+dlt(c.opens,p.opens)+'</span></div><div><b>'+(c.messages||0)+'</b><span>group messages '+dlt(c.messages,p.messages)+'</span></div><div><b>'+(c.channel_opens||0)+'</b><span>channel visits '+dlt(c.channel_opens,p.channel_opens)+'</span></div><div><b>'+(c.study_done||0)+'</b><span>study days done '+dlt(c.study_done,p.study_done)+'</span></div></div><button type="button" class="ins-share" data-ins-share>Share weekly summary</button></div>';
h+='<div class="ins-card"><h3>Total app views</h3><div class="ins-big">'+(o.total||0)+'</div><p class="ins-sub">times the app was opened'+(o.since?", counted since "+fmtD(String(o.since).slice(0,10)):"")+'. '+(o.uniq||0)+' different members.</p><p class="ins-sub">Last 7 days: <b>'+(o.last7||0)+'</b> '+dlt(o.last7,o.prev7)+' vs the 7 days before.</p>';
var bd=(o.by_day||[]).map(function(x){return {lab:String(+x.day.slice(8,10)),n:x.n}});
h+=barsHTML(bd,"App opens per day over the last 14 days: "+bd.map(function(x){return x.lab+": "+x.n}).join(", "),"n")+'<p class="ins-sub">App opens per day, last 14 days.</p></div>';
var mx=1;W.forEach(function(x){if(x.active>mx)mx=x.active});
h+='<div class="ins-card"><h3>Members coming back each week</h3><div class="ins-bars ins-stack" role="img" aria-label="Weekly active members: '+esc(W.map(function(x){return fmtD(x.start)+": "+x.active+" active, "+x.returning+" returning, "+x.newcomers+" new"}).join("; "))+'">'+W.map(function(x){
var r=Math.round(100*x.returning/mx),n=Math.round(100*x.newcomers/mx),t=Math.round(100*x.active/mx),oth=Math.max(0,t-r-n);
return '<div class="ins-b"><div class="ins-st" style="height:'+Math.max(3,t)+'%"><i class="o" style="flex:'+oth+'"></i><i class="n" style="flex:'+n+'"></i><i class="r" style="flex:'+r+'"></i></div><span>'+esc(fmtD(x.start))+'</span></div>'}).join("")+'</div><div class="ins-leg"><span><i class="r"></i>Came back</span><span><i class="n"></i>New</span><span><i class="o"></i>Returned after a break</span></div><p class="ins-sub">'+back+'% of last week\u2019s members came back this week.</p></div>';
h+='<div class="ins-card"><h3>Most active groups</h3><p class="ins-sub">Messages in the last 30 days.</p>'+listHTML(INS.top_groups||[],"n",function(x){return x.n+" messages"})+'</div>';
h+='<div class="ins-card"><h3>Most visited channels</h3><p class="ins-sub">Last 30 days.</p>'+listHTML(INS.top_channels||[],"opens",function(x){return x.opens+" visits, "+x.posts+" posts"})+'</div>';
var names=[["channel_open","Channel visits"],["video_play","Video plays"],["study_read","Bible study readings"],["study_done","Study days completed"]];
h+='<div class="ins-card"><h3>New features, last 30 days</h3>'+names.map(function(k){var f=F[k[0]]||{cur:0,prev:0};return '<div class="ins-fr"><span>'+k[1]+'</span><b>'+(f.cur||0)+'</b>'+dlt(f.cur,f.prev)+'</div>'}).join("")+'<p class="ins-sub">Compared with the 30 days before. Counting starts when you run the insights SQL and update the app.</p></div>';
h+='<h3 class="ch-h">Detailed numbers</h3>';
box.innerHTML=h}
document.addEventListener("click",function(e){
if(e.target.closest("#an-refresh")){loadIns(true);return}
var s=e.target.closest("[data-ins-share]");if(!s)return;var t=summaryText();
if(navigator.share){navigator.share({text:t}).catch(function(){})}
else if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){s.textContent="Copied. Paste it in WhatsApp";setTimeout(function(){s.textContent="Share weekly summary"},3000)},function(){alert(t)})}
else alert(t)});

/* ---- Admin dashboard, report review and channel management (admins only) ---- */
var LEAD={},DASH=null,dAt=0,RPS=[],rAt=0;
function gid(i){return document.getElementById(i)}
var IC={ann:'<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1zM16 9a4 4 0 0 1 0 6"/>',sch:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',mem:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c0-3.5 3-5 6-5s6 1.5 6 5M15 14c3 0 6 1 6 4"/>',rep:'<path d="M5 21V4h11l-1.5 4L16 12H5"/>',chn:'<path d="M4 5h16v11H9l-5 4z"/>',ana:'<path d="M5 20V10M12 20V4M19 20v-7"/>',pin:'<path d="M12 17v5M8 3h8l-1 7 3 3H6l3-3z"/>',dl:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',bk:'<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>'};
function tileH(go,ic,t,s,id){return '<button type="button" class="hx-set" '+(go.indexOf("act:")===0?'data-act="'+go.slice(4)+'"':'data-go="'+go+'"')+'><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">'+IC[ic]+'</svg></span><span><b>'+t+'</b><small>'+s+'</small></span>'+(id?'<em class="dk-badge" id="'+id+'" hidden></em>':"")+'<span class="ch">&rsaquo;</span></button>'}
function mkDash(){var s=gid("admintools");if(!s||s.dataset.dash)return;var sc=s.querySelector("[data-scroll]");if(!sc)return;s.dataset.dash="1";
var h=s.querySelector("header h1");if(h)h.textContent="Admin dashboard";
sc.innerHTML='<div class="dash-kp"><div class="dk"><b id="dk-m">-</b><span>Total members</span></div><div class="dk"><b id="dk-n">-</b><span>New this week</span></div><div class="dk"><b id="dk-a">-</b><span>Active this week</span></div><button type="button" class="dk dk-r" data-go="reports"><b id="dk-r">-</b><span>Reports waiting</span></button></div><p class="pr-note" id="dash-note" hidden></p>'
+'<h3 class="ch-h">Look after the community</h3>'+tileH("reports","rep","Review reports","Reported messages waiting for you","tl-rp")+tileH("members","mem","Manage members","Verify leaders, suspend or restore")+tileH("chmanage","chn","Manage channels","Edit, delete and pick channel leaders")+tileH("plansadm","bk","Bible Study plans","Add and edit study programs")+tileH("act:export","dl","Download members list","A spreadsheet file (CSV)")
+'<h3 class="ch-h">Communicate</h3>'+tileH("broadcast","ann","Send an announcement","Notify everyone, a group or leaders")+tileH("schedule","sch","Schedule a post","Write now, publish later")+tileH("act:notice","pin","Pinned announcement","Show a notice at the top of Home")
+'<h3 class="ch-h">Insights</h3>'+tileH("analytics","ana","Analytics","Weekly returns, most active, app views")}
function loadDash(force){var db=window.FL_DBC;if(!db||!window.FL_IS_ADMIN||!gid("dk-m"))return;if(!force&&Date.now()-dAt<20000)return;dAt=Date.now();
db.rpc("admin_dashboard").then(function(r){var n=gid("dash-note");
if(r.error){dAt=0;if(n){n.hidden=false;n.textContent=/admins only/i.test(r.error.message||"")?"Dashboard is for admins only.":"Dashboard numbers are not set up yet. Run the admin dashboard SQL in Supabase first."}return}
DASH=r.data||{};if(n)n.hidden=true;
gid("dk-m").textContent=DASH.members||0;gid("dk-n").textContent=DASH.new_week||0;gid("dk-a").textContent=DASH.active_week||0;gid("dk-r").textContent=DASH.reports_open||0;
var rb=document.querySelector(".dk-r");if(rb)rb.classList.toggle("alert",(DASH.reports_open||0)>0);
var b=gid("tl-rp");if(b){b.hidden=!(DASH.reports_open>0);b.textContent=DASH.reports_open}},function(){dAt=0})}
/* reports */
function loadReports(force){var box=gid("rp-list"),db=window.FL_DBC;if(!box||!db||!window.FL_IS_ADMIN)return;if(!force&&Date.now()-rAt<8000)return;rAt=Date.now();
db.rpc("admin_open_reports").then(function(r){
if(r.error){rAt=0;box.innerHTML='<p class="pr-note">'+(/admins only/i.test(r.error.message||"")?"Reports are for admins only.":"Reports are not set up yet. Run the admin dashboard SQL in Supabase first.")+'</p>';return}
RPS=r.data||[];
box.innerHTML=RPS.length?RPS.map(function(x){var gone=!x.has_message,k=x.kind||"text",txt=gone?"This message no longer exists.":(k==="text"?(x.body||""):"["+k+" message]");
return '<article class="pr-card rp"><div class="pr-hd"><span class="pr-av">!</span><div style="flex:1;min-width:0"><b>'+esc(x.group_name||"A group")+'</b><small>'+ago(x.created_at)+' &middot; '+esc(x.reason||"No reason given")+'</small></div></div><p class="rp-m">'+esc(txt)+'</p>'+(gone?"":'<small class="rp-by">Sent by <b>'+esc(x.author_name||"a member")+'</b>'+(x.author_suspended?" (suspended)":"")+'</small>')
+'<div class="rp-b">'+(gone?"":'<button type="button" class="rp-del" data-rp="remove" data-id="'+esc(x.id)+'">Delete message</button>'+(x.author_suspended?"":'<button type="button" data-rpsus="'+esc(x.author_id)+'" data-id="'+esc(x.id)+'">Suspend member</button>'))+'<button type="button" data-rp="dismiss" data-id="'+esc(x.id)+'">Dismiss</button></div></article>'}).join(""):'<p class="pr-note">No reports waiting. Nice work.</p>'},function(){rAt=0})}
function decide(id,act,after){var db=window.FL_DBC;db.rpc("admin_resolve_report",{p_id:String(id),p_action:act}).then(function(r){if(r.error){alert("Could not update this report.");return}if(after)after();loadReports(true);loadDash(true)},function(){alert("Could not update this report.")})}
document.addEventListener("click",function(e){var x,db=window.FL_DBC;if(!db)return;
if((x=e.target.closest("[data-rp]"))){var a=x.getAttribute("data-rp"),id=x.getAttribute("data-id");
if(a==="remove"&&!confirm("Delete this message for everyone?"))return;decide(id,a);return}
if((x=e.target.closest("[data-rpsus]"))){if(!confirm("Suspend this member? They will not be able to use the app until you restore them."))return;
var uid=x.getAttribute("data-rpsus"),rid=x.getAttribute("data-id");
db.rpc("admin_set_suspended",{p_user:uid,p_on:true}).then(function(r){if(r.error){alert("Could not suspend this member.");return}decide(rid,"resolved")},function(){alert("Could not suspend this member.")})}});
/* manage channels */
function renderCm(){var box=gid("cm-list");if(!box)return;
if(!window.FL_IS_ADMIN){box.innerHTML='<p class="pr-note">Channel tools are for admins only.</p>';return}
if(!CHS.length){box.innerHTML='<p class="pr-note">No channels yet. Tap New channel to start one.</p>';return}
box.innerHTML=CHS.map(function(c){return '<div class="cm-card"><div class="cm-top"><span class="ch-ic" style="background:'+(STB[c.color]||STB.purple)+'">'+esc((c.name||"C").charAt(0).toUpperCase())+'</span><span class="ch-tx"><b>'+esc(c.name)+'</b><small>'+esc(c.description||"No description")+'</small></span></div><div class="cm-b"><button type="button" data-cme="'+esc(c.id)+'">Edit</button><button type="button" data-cml="'+esc(c.id)+'">Leaders</button><button type="button" class="cm-del" data-cmd="'+esc(c.id)+'">Delete</button></div></div>'}).join("")}
function chById(id){for(var i=0;i<CHS.length;i++)if(CHS[i].id===id)return CHS[i];return null}
function openEditChannel(c){closeSt();var col=c.color||"purple",o=document.createElement("div");o.className="md-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Edit channel");
o.innerHTML='<div class="md-card"><h2>Edit channel</h2><label>Name<input id="ec-n" maxlength="40" autocomplete="off"></label><label>Description<input id="ec-d" maxlength="140" autocomplete="off"></label><div class="st-sw">'+Object.keys(STB).map(function(k){return '<button type="button" data-col="'+k+'" aria-label="'+k+' colour" aria-pressed="'+(k===col)+'" style="background:'+STB[k]+'"></button>'}).join("")+'</div><p id="ec-e" role="alert"></p><div class="md-row"><button type="button" class="md-x">Cancel</button><button type="button" class="md-go">Save</button></div></div>';
document.body.appendChild(o);o.querySelector("#ec-n").value=c.name||"";o.querySelector("#ec-d").value=c.description||"";o.querySelector("#ec-n").focus();
o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
if(b.classList.contains("md-x")){o.remove();return}
if(b.dataset.col){col=b.dataset.col;o.querySelectorAll("[data-col]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});return}
if(b.classList.contains("md-go")){var n=o.querySelector("#ec-n").value.trim(),d=o.querySelector("#ec-d").value.trim(),er=o.querySelector("#ec-e");
if(!n){er.textContent="Give the channel a name.";return}b.disabled=true;
window.FL_DBC.from("channels").update({name:n,description:d||null,color:col}).eq("id",c.id).then(function(r){if(r.error){b.disabled=false;er.textContent="Could not save. Only admins can edit channels.";return}o.remove();loadChannels(true)},function(){b.disabled=false;er.textContent="Could not save. Try again."})}})}
function openLeaders(c){closeSt();var o=document.createElement("div");o.className="md-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Channel leaders");
o.innerHTML='<div class="md-card"><h2>Leaders of '+esc(c.name)+'</h2><p class="md-sub">Leaders can post updates and photos in this channel. Admins can always post.</p><div id="ld-cur"></div><label>Add a leader<input id="ld-q" placeholder="Search by name" autocomplete="off"></label><div id="ld-res"></div><p id="ld-e" role="alert"></p><div class="md-row"><button type="button" class="md-x">Close</button></div></div>';
document.body.appendChild(o);var db=window.FL_DBC,cur=[],tm=null;
function showCur(){var b=o.querySelector("#ld-cur");if(!b)return;b.innerHTML=cur.length?cur.map(function(x){return '<div class="ld-row"><span>'+esc(x.full_name||"Member")+'</span><button type="button" data-ldrm="'+esc(x.user_id)+'">Remove</button></div>'}).join(""):'<p class="ins-sub">No leaders yet.</p>'}
function loadCur(){db.rpc("admin_channel_leaders",{p_channel:c.id}).then(function(r){cur=r.error?[]:(r.data||[]);showCur()},function(){})}
loadCur();
o.querySelector("#ld-q").addEventListener("input",function(e){clearTimeout(tm);var q=e.target.value.trim(),res=o.querySelector("#ld-res");if(q.length<2){res.innerHTML="";return}
tm=setTimeout(function(){db.rpc("admin_members",{p_q:q,p_limit:8}).then(function(r){var rows=(r.data||[]).filter(function(m){return !cur.some(function(x){return x.user_id===m.id})});
res.innerHTML=rows.length?rows.map(function(m){return '<div class="ld-row"><span>'+esc(m.full_name||"Member")+'</span><button type="button" data-ldadd="'+esc(m.id)+'">Add</button></div>'}).join(""):'<p class="ins-sub">No members found.</p>'},function(){})},300)});
o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var er=o.querySelector("#ld-e");
if(b.classList.contains("md-x")){o.remove();loadChannels(true);return}
if(b.dataset.ldadd){b.disabled=true;db.from("channel_leaders").insert({channel_id:c.id,user_id:b.dataset.ldadd}).then(function(r){er.textContent=r.error?"Could not add. Run the admin dashboard SQL first.":"";o.querySelector("#ld-q").value="";o.querySelector("#ld-res").innerHTML="";loadCur()},function(){b.disabled=false})}
if(b.dataset.ldrm){b.disabled=true;db.from("channel_leaders").delete().eq("channel_id",c.id).eq("user_id",b.dataset.ldrm).then(function(){loadCur()},function(){b.disabled=false})}})}
document.addEventListener("click",function(e){var x,c;
if((x=e.target.closest("[data-cme]"))){c=chById(x.getAttribute("data-cme"));if(c)openEditChannel(c);return}
if((x=e.target.closest("[data-cml]"))){c=chById(x.getAttribute("data-cml"));if(c)openLeaders(c);return}
if((x=e.target.closest("[data-cmd]"))){c=chById(x.getAttribute("data-cmd"));if(!c)return;
if(!confirm("Delete the channel \u201c"+c.name+"\u201d with all its posts, photos and videos? This cannot be undone."))return;
x.disabled=true;window.FL_DBC.from("channels").delete().eq("id",c.id).then(function(r){if(r.error){x.disabled=false;alert("Could not delete this channel.");return}loadChannels(true)},function(){x.disabled=false})}});

/* ---- Admin tools: Bible Study plan editor, pinned announcement, members list ---- */
var DBP=[],pAt=0,pnAt=0,NOTICE=null,PADM=[];
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lset(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function chapterOf(ref){var m=String(ref).match(/^(.+?)\s+(\d+)(?::.*)?$/);return m?m[1]+" "+m[2]:ref}
function applyDbPlans(rows){PLANS=PLANS.filter(function(p){return !p.db});
rows.forEach(function(r){var days=(r.days||[]).filter(function(d){return d&&d.ref});if(!days.length)return;
PLANS.push({id:r.id,name:r.name,desc:r.description||"",book:r.book||r.name,c:r.color||"purple",db:true,list:days.map(function(d){return {ref:d.ref,open:d.open||chapterOf(d.ref),q:d.q||[]}}),intro:r.intro?'<p>'+esc(r.intro).replace(/\n/g,"<br>")+'</p>':null})});
var s=gid("study");if(s&&!s.hidden)renderStudy()}
function loadDbPlans(force){var db=window.FL_DBC;if(!db||!window.FL_USER)return;
if(!DBP.length&&!pAt){try{var c=JSON.parse(ls("chen-dbplans")||"[]");if(c.length){DBP=c;applyDbPlans(c)}}catch(e){}}
if(!force&&pAt&&Date.now()-pAt<60000)return;pAt=Date.now();
db.from("study_plans").select("id,name,description,color,book,intro,days,position").eq("active",true).order("position",{ascending:true}).order("created_at",{ascending:true}).then(function(r){
if(r.error)return;DBP=r.data||[];lset("chen-dbplans",JSON.stringify(DBP));applyDbPlans(DBP)},function(){pAt=0})}
/* plan list for admins */
function loadPlansAdm(){var box=gid("pa-list"),db=window.FL_DBC;if(!box||!db||!window.FL_IS_ADMIN)return;
db.from("study_plans").select("*").order("created_at",{ascending:false}).then(function(r){
if(r.error){box.innerHTML='<p class="pr-note">Plans are not set up yet. Run the admin tools SQL in Supabase first.</p>';return}
PADM=r.data||[];
box.innerHTML=(PADM.length?PADM.map(function(p){var n=(p.days||[]).length;return '<div class="cm-card"><div class="cm-top"><span class="ch-ic" style="background:'+(STB[p.color]||STB.purple)+'">'+esc((p.name||"P").charAt(0).toUpperCase())+'</span><span class="ch-tx"><b>'+esc(p.name)+'</b><small>'+esc(p.description||"No description")+'</small><em>'+n+' days &middot; '+(p.active?"Showing to members":"Hidden")+'</em></span></div><div class="cm-b"><button type="button" data-pae="'+esc(p.id)+'">Edit</button><button type="button" data-pah="'+esc(p.id)+'">'+(p.active?"Hide":"Show")+'</button><button type="button" class="cm-del" data-pad="'+esc(p.id)+'">Delete</button></div></div>'}).join(""):'<p class="pr-note">No custom plans yet. Tap New study plan to add one.</p>')+'<p class="ins-sub">The built-in plans (Abide, Romans, Colossians, John, Proverbs, Mark) can’t be edited here. Plans you add appear in Bible Study for every member.</p>'},function(){})}
function parseDays(txt){var out=[];txt.split("\n").forEach(function(line){line=line.trim();if(!line)return;var i=line.indexOf("|"),ref=(i<0?line:line.slice(0,i)).trim(),q=i<0?[]:line.slice(i+1).split(";").map(function(s){return s.trim()}).filter(Boolean);if(ref)out.push({ref:ref,q:q})});return out}
function daysText(days){return (days||[]).map(function(d){return d.ref+(d.q&&d.q.length?" | "+d.q.join(" ; "):"")}).join("\n")}
function slugify(n){var s=String(n).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40);return (s||"plan")+"-"+Math.random().toString(36).slice(2,6)}
function openPlanEditor(row){closeSt();var col=(row&&row.color)||"purple",o=document.createElement("div");o.className="md-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Study plan");
o.innerHTML='<div class="md-card md-big"><h2>'+(row?"Edit study plan":"New study plan")+'</h2><label>Name<input id="pe-n" maxlength="80" autocomplete="off"></label><label>Short description<input id="pe-d" maxlength="200" autocomplete="off"></label><label>About this plan (optional)<textarea id="pe-i" rows="3" maxlength="1500"></textarea></label><div class="st-sw">'+Object.keys(STB).map(function(k){return '<button type="button" data-col="'+k+'" aria-label="'+k+' colour" aria-pressed="'+(k===col)+'" style="background:'+STB[k]+'"></button>'}).join("")+'</div><label>Days, one per line<textarea id="pe-days" rows="9" placeholder="John 15:1-8 | What does this say about God? ; How will you respond?&#10;Psalm 1 | What makes a person blessed?"></textarea></label><p class="md-sub">Write the Bible passage first. After a | add reflection questions, separated by ;. Questions are optional. <span id="pe-c"></span></p><p id="pe-e" role="alert"></p><div class="md-row"><button type="button" class="md-x">Cancel</button><button type="button" class="md-go">Save plan</button></div></div>';
document.body.appendChild(o);
o.querySelector("#pe-n").value=row?row.name:"";o.querySelector("#pe-d").value=row?(row.description||""):"";o.querySelector("#pe-i").value=row?(row.intro||""):"";o.querySelector("#pe-days").value=row?daysText(row.days):"";
function count(){var n=parseDays(o.querySelector("#pe-days").value).length;o.querySelector("#pe-c").textContent=n+" day"+(n===1?"":"s")+" so far."}count();
o.querySelector("#pe-days").addEventListener("input",count);o.querySelector("#pe-n").focus();
o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
if(b.classList.contains("md-x")){o.remove();return}
if(b.dataset.col){col=b.dataset.col;o.querySelectorAll("[data-col]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});return}
if(!b.classList.contains("md-go"))return;
var n=o.querySelector("#pe-n").value.trim(),d=o.querySelector("#pe-d").value.trim(),it=o.querySelector("#pe-i").value.trim(),days=parseDays(o.querySelector("#pe-days").value),er=o.querySelector("#pe-e");
if(!n){er.textContent="Give the plan a name.";return}if(!days.length){er.textContent="Add at least one day.";return}if(days.length>400){er.textContent="A plan can have up to 400 days.";return}
var db=window.FL_DBC;if(!db)return;b.disabled=true;
var fields={name:n,description:d||null,intro:it||null,color:col,book:n,days:days,updated_at:new Date().toISOString()};
var q=row?db.from("study_plans").update(fields).eq("id",row.id):db.from("study_plans").insert(Object.assign({id:slugify(n)},fields));
q.then(function(r){if(r.error){b.disabled=false;er.textContent="Could not save. Run the admin tools SQL first, and make sure you are an admin.";return}o.remove();loadPlansAdm();loadDbPlans(true)},function(){b.disabled=false;er.textContent="Could not save. Try again."})})}
document.addEventListener("click",function(e){var x,db=window.FL_DBC,r;
if(e.target.closest("#pa-new")){openPlanEditor(null);return}
if((x=e.target.closest("[data-pae]"))){PADM.forEach(function(p){if(p.id===x.getAttribute("data-pae"))r=p});if(r)openPlanEditor(r);return}
if((x=e.target.closest("[data-pah]"))&&db){PADM.forEach(function(p){if(p.id===x.getAttribute("data-pah"))r=p});if(!r)return;x.disabled=true;db.from("study_plans").update({active:!r.active}).eq("id",r.id).then(function(){loadPlansAdm();loadDbPlans(true)},function(){x.disabled=false});return}
if((x=e.target.closest("[data-pad]"))&&db){PADM.forEach(function(p){if(p.id===x.getAttribute("data-pad"))r=p});if(!r)return;
if(!confirm("Delete the plan “"+r.name+"”? Members’ saved progress for it will no longer show."))return;x.disabled=true;db.from("study_plans").delete().eq("id",r.id).then(function(res){if(res.error){x.disabled=false;alert("Could not delete this plan.");return}loadPlansAdm();loadDbPlans(true)},function(){x.disabled=false});return}
if((x=e.target.closest("[data-act]"))){var a=x.getAttribute("data-act");if(a==="export")exportMembers(x);else if(a==="notice")openNotice()}});
/* members list download (CSV) */
function csvCell(v){var s=v==null?"":String(v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
function exportMembers(btn){var db=window.FL_DBC;if(!db)return;if(btn)btn.disabled=true;
db.rpc("admin_members_export").then(function(r){if(btn)btn.disabled=false;
if(r.error){alert("Could not prepare the list. Run the admin tools SQL in Supabase first.");return}
var rows=r.data||[],lines=[["Name","Email","Joined","Last active","Verified leader","Admin","Suspended"].map(csvCell).join(",")];
rows.forEach(function(m){lines.push([m.name,m.email,(m.joined||"").slice(0,10),m.last_active||"",m.leader?"yes":"no",m.admin?"yes":"no",m.suspended?"yes":"no"].map(csvCell).join(","))});
var blob=new Blob(["\ufeff"+lines.join("\r\n")],{type:"text/csv;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="chen-network-members-"+dstr(new Date())+".csv";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)},function(){if(btn)btn.disabled=false;alert("Could not prepare the list.")})}
/* pinned announcement on Home */
function loadNotice(force){var db=window.FL_DBC;if(!db||!window.FL_USER)return;if(!force&&Date.now()-pnAt<60000)return;pnAt=Date.now();
db.from("home_notice").select("id,title,body,link").eq("active",true).order("created_at",{ascending:false}).limit(1).then(function(r){if(r.error)return;NOTICE=(r.data||[])[0]||null;renderNotice()},function(){pnAt=0})}
function renderNotice(){var el=gid("hm-notice");if(!el)return;if(!NOTICE||ls("chen-notice-x")===NOTICE.id){el.innerHTML="";return}
var l=NOTICE.link?safeUrl(NOTICE.link):"";
el.innerHTML='<div class="nt-card" role="region" aria-label="Announcement"><button type="button" class="nt-x" data-nt-x aria-label="Dismiss announcement">&times;</button><b>'+esc(NOTICE.title)+'</b><p>'+esc(NOTICE.body)+'</p>'+(l?'<a class="nt-a" href="'+esc(l)+'" target="_blank" rel="noopener noreferrer">Learn more</a>':"")+'</div>'}
function openNotice(){closeSt();var db=window.FL_DBC;if(!db)return;var o=document.createElement("div");o.className="md-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Pinned announcement");
o.innerHTML='<div class="md-card"><h2>Pinned announcement</h2><p class="md-sub">Shows at the top of Home for every member until you remove it. Members can close it on their own phone.</p><label>Title<input id="pn-t" maxlength="80" autocomplete="off"></label><label>Message<textarea id="pn-b" rows="4" maxlength="400"></textarea></label><label>Link (optional)<input id="pn-l" type="url" inputmode="url" placeholder="https://..." autocomplete="off"></label><p id="pn-e" role="alert"></p><div class="md-row"><button type="button" class="md-x">Cancel</button><button type="button" class="md-x pn-rm" id="pn-rm" hidden>Remove from Home</button><button type="button" class="md-go">Publish</button></div></div>';
document.body.appendChild(o);
if(NOTICE){o.querySelector("#pn-t").value=NOTICE.title;o.querySelector("#pn-b").value=NOTICE.body;o.querySelector("#pn-l").value=NOTICE.link||"";o.querySelector("#pn-rm").hidden=false}
o.querySelector("#pn-t").focus();
o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var er=o.querySelector("#pn-e");
if(b.id==="pn-rm"){b.disabled=true;db.from("home_notice").update({active:false}).eq("active",true).then(function(){NOTICE=null;renderNotice();o.remove()},function(){b.disabled=false});return}
if(b.classList.contains("md-x")){o.remove();return}
if(!b.classList.contains("md-go"))return;
var t=o.querySelector("#pn-t").value.trim(),m=o.querySelector("#pn-b").value.trim(),l=o.querySelector("#pn-l").value.trim();
if(!t||!m){er.textContent="Add a title and a message.";return}if(l&&!safeUrl(l)){er.textContent="The link must start with https://";return}
b.disabled=true;
db.from("home_notice").update({active:false}).eq("active",true).then(function(){return db.from("home_notice").insert({title:t,body:m,link:l||null,active:true})}).then(function(r){
if(r.error){b.disabled=false;er.textContent="Could not publish. Run the admin tools SQL first, and make sure you are an admin.";return}
lset("chen-notice-x","");o.remove();loadNotice(true)},function(){b.disabled=false;er.textContent="Could not publish. Try again."})})}
document.addEventListener("click",function(e){if(e.target.closest("[data-nt-x]")&&NOTICE){lset("chen-notice-x",NOTICE.id);renderNotice()}});

/* ---- WhatsApp sharing: every share carries the link to that exact item ---- */
var WAI='<svg class="wa-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
var WAB='<button type="button" class="bm wa" data-chwa aria-label="Share on WhatsApp">'+WAI+'</button>';
/* After you set up the share Worker, put its address here, for example "https://chen-share.yourname.workers.dev/" */
var SHARE_BASE="https://chen-share.favormewel.workers.dev/";
window.FL_SHARE_BASE=SHARE_BASE;
var BASE="https://chensocial.online/",DF={};
function mkLink(o){var q=[];Object.keys(o).forEach(function(k){q.push(k+"="+encodeURIComponent(o[k]))});return (SHARE_BASE||BASE)+"?"+q.join("&")}
function waShare(text,link,label){var t=String(text||"").trim();if(t.length>800)t=t.slice(0,797)+"...";
window.open("https://wa.me/?text="+encodeURIComponent((t?t+"\n\n":"")+(label||"Open it on CHEN NETWORK")+": "+(link||BASE)),"_blank","noopener")}
function waSwap(){document.querySelectorAll(".hx-post .shb:not([data-wa])").forEach(function(b){b.setAttribute("data-wa","1");b.innerHTML=WAI;b.setAttribute("aria-label","Share on WhatsApp");b.setAttribute("title","Share on WhatsApp")})}
document.addEventListener("click",function(e){var b=e.target.closest(".hx-post .shb");if(b){
e.preventDefault();e.stopImmediatePropagation();var post=b.closest(".hx-post"),id=b.getAttribute("data-share")||"",nm=((post.querySelector(".hd b")||{}).textContent||"A member").trim(),bd=((post.querySelector(".pb")||{}).textContent||"").replace(/\s*Read more\s*$/i,"").trim(),hasV=false;
try{hasV=!!JSON.parse(post.getAttribute("data-vids")||"[]")[0]}catch(x){}
waShare((bd?bd+"\n\n":"")+"Shared by "+nm+(hasV?" (with video)":""),id?mkLink({post:id}):BASE,hasV?"Watch it on CHEN NETWORK":"Open the post on CHEN NETWORK");return}
var c=e.target.closest("[data-chwa]");if(c){var card=c.closest(".pr-card"),ch=curCh(),n2=((card.querySelector(".pr-hd b")||{}).textContent||"").trim(),p2=((card.querySelector("p")||{}).textContent||"").trim(),pid=card.getAttribute("data-pid")||"";
waShare((ch?ch.name:"CHEN NETWORK")+(n2?" ("+n2+")":"")+(p2?":\n\n"+p2:""),ch?mkLink(pid?{channel:ch.id,cpost:pid}:{channel:ch.id}):BASE,"Open it on CHEN NETWORK");return}
var v=e.target.closest("[data-cvwa]");if(v){var ch2=curCh(),vc=v.closest(".vd-card"),ttl=((vc.querySelector(".vd-hd b")||{}).textContent||"").trim();
waShare((ttl?ttl+"\n":"")+(ch2?"From the "+ch2.name+" channel":""),ch2?mkLink({channel:ch2.id,cvideo:v.getAttribute("data-cvwa")}):BASE,"Watch it on CHEN NETWORK")}},true);
/* opening shared links */
function readDeep(){try{var q=new URLSearchParams(location.search),d={},any=false;["post","channel","cpost","cvideo","verse"].forEach(function(k){var v=q.get(k);if(v){d[k]=v;any=true}});
if(any){sessionStorage.setItem("chen-deep",JSON.stringify(d));if(history.replaceState)history.replaceState(null,"",location.pathname)}}catch(e){}}
function openVerseRef(ref){var r=window.FLB&&window.FLB.parseRef&&window.FLB.parseRef(ref);if(r&&r.b>=0&&r.ch){clickData("data-book",r.b);clickData("data-ch",r.ch)}}
function focusDeep(kind){var id=DF[kind];if(!id)return;var el=document.querySelector(kind==="cpost"?'[data-pid="'+id+'"]':'[data-vid="'+id+'"]');
if(el){DF[kind]=null;setTimeout(function(){try{el.scrollIntoView({block:"center"})}catch(e){}el.classList.add("deep-hl")},120)}}
function deepGo(){if(!window.FL_USER||!BUILT||!window.FL_DBC)return;var sp=document.getElementById("splash");if(sp&&!sp.hidden)return;
var raw=null;try{raw=sessionStorage.getItem("chen-deep")}catch(e){}if(!raw)return;var d=null;try{d=JSON.parse(raw)}catch(e){}try{sessionStorage.removeItem("chen-deep")}catch(e){}if(!d)return;
if(d.post){openPostView(d.post);return}
if(d.verse){openVerseRef(d.verse);return}
if(d.channel){DF={cpost:d.cpost||null,cvideo:d.cvideo||null};loadChannels(true);var n=0,iv=setInterval(function(){n++;if(chById(d.channel)){clearInterval(iv);openChannel(d.channel)}else if(n>20)clearInterval(iv)},400)}}
function openPostView(id){if(window.show)window.show("postview");var box=document.getElementById("pv-body");if(!box)return;box.innerHTML='<p class="pr-note">Loading...</p>';
window.FL_DBC.from("posts").select("*").eq("id",id).maybeSingle().then(function(r){var p=r.data;
if(r.error||!p||(window.FLC_BLOCKED&&window.FLC_BLOCKED[p.user_id])){box.innerHTML='<p class="pr-note">This post is no longer available.</p><button type="button" class="pr-new" data-go="home">Go to Home</button>';return}
var n=p.author_name||"Member",imgs=(p.image_urls||[]).map(safeUrl).filter(Boolean).slice(0,4),vu=safeUrl(p.video_url),po=safeUrl(p.video_poster);
var ih=imgs.length?'<div class="hx-imgs n'+imgs.length+'">'+imgs.map(function(x,i){return '<button type="button" class="ph" data-ph="'+esc(x)+'" aria-label="View photo '+(i+1)+' of '+imgs.length+'"><img src="'+esc(x)+'" alt="Photo shared by '+esc(n)+'" loading="lazy" decoding="async"></button>'}).join("")+'</div>':"";
var vh=vu?'<div class="hx-vid"><video controls playsinline preload="'+(po?"none":"metadata")+'"'+(po?' poster="'+esc(po)+'"':"")+' src="'+esc(vu)+(po?"":"#t=0.1")+'" aria-label="Video shared by '+esc(n)+'"></video></div>':"";
box.innerHTML='<article class="hx-post" data-imgs="'+esc(JSON.stringify(p.image_urls||[]))+'" data-vids="'+esc(JSON.stringify([p.video_url||"",p.video_poster||""]))+'"><span class="av pv-av">'+esc(n.charAt(0).toUpperCase())+'</span><div class="tx"><div class="hd"><b>'+esc(n)+'</b><small>'+esc(ago(p.created_at))+'</small></div>'+(p.body?'<p class="pb">'+esc(p.body)+'</p>':"")+ih+vh+'<div class="pf"><button type="button" class="shb" data-share="'+esc(p.id)+'" data-wa="1" aria-label="Share on WhatsApp">'+WAI+'</button></div></div></article>'},function(){box.innerHTML='<p class="pr-note">Could not load this post. Check your connection.</p>'})}
readDeep();
function sync(){busy=0;
var an=document.getElementById("analytics");if(an&&!an.hidden){mkIns();loadIns()}
var ad=document.getElementById("admintools");if(ad&&!ad.hidden){mkDash();loadDash()}
var pav=document.getElementById("plansadm");if(pav&&!pav.hidden)loadPlansAdm();
if(sdvis||spvis)loadDbPlans();
var rpv=document.getElementById("reports");if(rpv&&!rpv.hidden)loadReports();
var cmv=document.getElementById("chmanage");if(cmv&&!cmv.hidden)loadChannels();
var sdv=document.getElementById("study"),sdvis=!!(sdv&&!sdv.hidden);if(sdvis&&!studyVis){renderStudy();loadProg(function(){var s2=document.getElementById("study");if(s2&&!s2.hidden)renderStudy()})}studyVis=sdvis;
var spv=document.getElementById("studyplan"),spvis=!!(spv&&!spv.hidden);if(spvis&&!spVis){renderPlan();loadProg(function(){var s3=document.getElementById("studyplan"),ae=document.activeElement;if(s3&&!s3.hidden&&!(ae&&ae.tagName==="TEXTAREA"))renderPlan()})}spVis=spvis;
var chs=document.getElementById("channels");if(chs&&!chs.hidden)loadChannels();
var c1=document.getElementById("channel");if(c1&&!c1.hidden)loadChannelPosts();
var sv=document.getElementById("saved");if(sv&&!sv.hidden)showSaved();
var pr=document.getElementById("prayers");if(pr&&!pr.hidden)loadPrayers();
var t=cur();if(!t)return;
var nv=document.querySelector("#app section:not([hidden]) nav.hx-nav");if(!nv)return;
nv.querySelectorAll("button").forEach(function(b){var on=b.dataset.tab===t;if(b.classList.contains("on")!==on){b.classList.toggle("on",on);if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")}})}

var PERS=0,BUILT=false,dq=0;
function feedObs_old(){var f=document.getElementById("hx-feed");if(!f||f.dataset.obs)return;f.dataset.obs="1";
new MutationObserver(function(){if(!dq){dq=1;requestAnimationFrame(function(){dq=0;decorate()})}}).observe(f,{childList:true});decorate()}
function feedObs(){["hx-feed","hx-myposts"].forEach(function(id){var f=document.getElementById(id);if(!f||f.dataset.obs)return;f.dataset.obs="1";
new MutationObserver(function(){if(!dq){dq=1;requestAnimationFrame(function(){dq=0;decorate();waSwap()})}}).observe(f,{childList:true})});decorate();waSwap()}
function tick(){deepGo();var hm=gid("home");if(hm&&!hm.hidden)loadNotice();if(!pAt&&window.FL_USER)loadDbPlans();var c1=document.getElementById("channel");
if(c1&&!c1.hidden)loadChannelPosts();
var chs=document.getElementById("channels");if(chs&&!chs.hidden)loadChannels()}


function supportHTML(){var em=SUPPORT_EMAIL,wa=String(SUPPORT_WHATSAPP||"").replace(/[^0-9]/g,""),b="";
if(em)b+='<a class="sp-b" href="mailto:'+esc(em)+'?subject='+encodeURIComponent("CHEN NETWORK support")+'">Email support</a>';
if(wa)b+='<a class="sp-b sp-wa" href="https://wa.me/'+wa+'?text='+encodeURIComponent("Hello CHEN NETWORK support, ")+'" target="_blank" rel="noopener noreferrer">WhatsApp us</a>';
return '<div class="sp-card"><h3>Contact support</h3><p>'+(b?"Tell us what happened and what you were doing. A screenshot helps.":"Support contact details are coming soon. For now, ask your group leader.")+'</p>'+(b?'<div class="sp-row">'+b+'</div>':"")+'<p class="sp-links"><a href="privacy.html">Privacy Policy</a> &middot; <a href="terms.html">Terms of Use</a></p></div>'}
function linkTile(href,label,path){var g=document.getElementById("mn-grid");if(!g||g.querySelector('[href="'+href+'"]'))return;
var a=document.createElement("a");a.className="mn-t";a.href=href;a.innerHTML='<i><svg viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg></i><span class="lb">'+label+'</span>';g.appendChild(a)}
function legal(){var b=document.getElementById("su-btn");if(!b||document.getElementById("su-legal"))return;
var p=document.createElement("p");p.id="su-legal";p.className="lg-legal";p.innerHTML='By creating an account you agree to the <a href="terms.html">Terms of Use</a> and <a href="privacy.html">Privacy Policy</a>.';b.parentNode.insertBefore(p,b.nextSibling)}
function queue(){if(!busy){busy=1;requestAnimationFrame(sync)}}
new MutationObserver(queue).observe(document.getElementById("app")||document.body,{subtree:true,attributes:true,attributeFilter:["hidden"]});
document.addEventListener("click",function(e){if(e.target.closest("nav.hx-nav"))setTimeout(sync,60)});
function place(){var f=document.getElementById("hx-feed"),c=document.querySelector("#home .hx-cmp");
if(!f||!c||f.dataset.moved)return;var h=f.previousElementSibling;
if(h&&h.classList.contains("hx-sec")){c.after(h);h.after(f)}else c.after(f);f.dataset.moved="1"}
function lab(){var m={groups:"My Communities",myposts:"My Posts",appsettings:"Settings",admintools:"Admin dashboard"};
Object.keys(m).forEach(function(k){var l=document.querySelector('#menu .mn-t[data-go="'+k+'"] .lb');if(l&&l.textContent!==m[k])l.textContent=m[k]})}
function av(){if(!PERS){PERS=1;try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}}if(!OPENED&&window.FL_USER&&window.FL_DBC){OPENED=true;track("open")}npHead();loadStories();if(!BUILT){legal();social();mkPrayers();mkMore();mkChannels();mkScr("plansadm","Bible Study plans",'<button type="button" class="pr-new" id="pa-new">New study plan</button><div id="pa-list"></div>',"admintools");mkScr("reports","Reports",'<div id="rp-list"></div>',"admintools");mkScr("chmanage","Manage channels",'<button type="button" class="pr-new" id="cm-new">New channel</button><div id="cm-list"></div>',"admintools");mkScr("study","Bible Study",'<div id="study-box"></div>',"home");mkScr("studyplan","Bible Study",'<div id="sp-body"></div>',"study");mkScr("postview","Shared post",'<div id="pv-body"></div>',"home");tile();svTile("profile","My Profile",'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>');svTile("channels","Channels",'<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1zM16 9a4 4 0 0 1 0 6"/>');svTile("study","Bible Study",'<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>');svTile("saved","Saved Posts",'<path d="M6 3h12v18l-6-4-6 4z"/>');svTile("help","Help &amp; Support",'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>');linkTile("privacy.html","Privacy Policy",'<path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/>');linkTile("terms.html","Terms of Use",'<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7"/>');svTile("about","About CHEN NETWORK",'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>');if(document.querySelector('#mn-grid [data-go="about"]')&&document.getElementById("study"))BUILT=true}if(!SLOAD)loadSaved(decorate);feedObs();tick();place();lab();var a=document.getElementById("hx-av"),c=document.getElementById("cmp-av");if(a&&c&&a.textContent)c.textContent=a.textContent}
setInterval(av,3000);av();place();sync();
})();

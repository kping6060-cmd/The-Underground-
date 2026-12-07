(() => {
  "use strict";
  const communities = [
    {id:"general",name:"General",symbol:"✳",members:"2.4k",desc:"Everything campus."},
    {id:"medical",name:"Medical Students",symbol:"✚",members:"840",desc:"Rounds, notes and survival."},
    {id:"international",name:"International",symbol:"◎",members:"612",desc:"Far from home, not alone."},
    {id:"confessions",name:"Confessions",symbol:"◉",members:"1.1k",desc:"Say the quiet part."},
    {id:"campus-life",name:"Campus Life",symbol:"⌂",members:"956",desc:"The everyday university."},
    {id:"academics",name:"Academics",symbol:"▤",members:"720",desc:"Study smarter together."},
    {id:"events",name:"Events",symbol:"▦",members:"380",desc:"Things happening around you."},
    {id:"lost-found",name:"Lost & Found",symbol:"⌖",members:"190",desc:"Help things find their way."},
    {id:"housing",name:"Housing",symbol:"⌂",members:"264",desc:"Rooms, roommates and rent."},
    {id:"memes",name:"Memes",symbol:"☻",members:"1.5k",desc:"A little academic damage."}
  ];
  let posts = [
    {id:1,community:"medical",author:"anonymous_482",time:"12 min ago",title:"Does anyone have a good way to revise pharmacology without rereading everything?",body:"I keep highlighting the same pages and somehow remember none of it. Looking for a better system for drug classes, mechanisms and adverse effects. What actually works for you?",votes:42,comments:18,tag:"STUDY HELP"},
    {id:2,community:"international",author:"somewhere_between",time:"38 min ago",title:"The smallest things make a new city feel like home.",body:"Found a tiny café today where the owner remembered my order. It sounds silly, but when you're far away from everyone you know, moments like that hit differently.",votes:31,comments:9},
    {id:3,community:"confessions",author:"quietly_here",time:"1 hr ago",title:"Sometimes I go to the library just so I don't feel alone.",body:"Not even to study. Just being around people doing their own thing makes the day feel a little less heavy. If you do this too, you're not strange.",votes:87,comments:24,tag:"COMMUNITY"},
    {id:4,community:"campus-life",author:"campusobserver",time:"2 hrs ago",title:"What is one thing you wish you knew before your first semester?",body:"Mine: you don't have to say yes to every plan to make friends. The people who are right for you won't disappear because you skipped one night out.",votes:56,comments:32},
    {id:5,community:"housing",author:"room_looking",time:"3 hrs ago",title:"Looking for a flatmate for the next semester",body:"Prefer a quiet, clean shared space close to campus. If anyone knows of a room or is looking to share, leave a comment and we can connect.",votes:13,comments:7},
    {id:6,community:"memes",author:"sleep_deprived",time:"4 hrs ago",title:"Me making a detailed study timetable at 2 AM",body:"The timetable: beautiful. The execution: a mystery for future generations.",votes:104,comments:14}
  ];
  let activePage = "home", activeCommunity = "all", activeFeed = "for-you", searchTerm = "", sortNewest = false;
  let nextId = 7;
  const $ = id => document.getElementById(id);
  const safe = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const community = id => communities.find(c => c.id === id) || communities[0];

  function renderCommunityNav(){
    $("sidebarCommunities").innerHTML = communities.slice(0,6).map(c => `<button class="community-link ${activeCommunity===c.id?"active":""}" data-community="${c.id}"><span class="community-symbol">${c.symbol}</span>${safe(c.name)}<small>↗</small></button>`).join("");
    $("communityFilters").innerHTML = `<button class="filter-chip ${activeCommunity==="all"?"active":""}" data-community="all">All campus</button>` + communities.map(c => `<button class="filter-chip ${activeCommunity===c.id?"active":""}" data-community="${c.id}">${c.symbol} ${safe(c.name)}</button>`).join("");
    $("trendingList").innerHTML = ["medical","confessions","memes","international"].map(id => {const c=community(id);return `<button class="trending-item" data-community="${id}"><span class="trend-icon">${c.symbol}</span><span class="trend-copy"><strong>${safe(c.name)}</strong><small>${safe(c.desc)}</small></span><span class="trend-count">${c.members}</span></button>`}).join("");
    $("postCommunity").innerHTML = communities.map(c=>`<option value="${c.id}">${safe(c.name)}</option>`).join("");
  }

  function visiblePosts(){
    let list = posts.filter(p => activeCommunity==="all" || p.community===activeCommunity);
    if(activePage==="saved") list = list.filter(p=>p.saved);
    if(activePage==="popular" || activeFeed==="following") list = list.filter(p=>p.votes>=30);
    if(searchTerm) list = list.filter(p => [p.title,p.body,p.author,community(p.community).name].join(" ").toLowerCase().includes(searchTerm));
    if(activePage==="latest" || activeFeed==="latest" || sortNewest) list = [...list].reverse();
    return list;
  }

  function renderPosts(){
    const list = visiblePosts();
    $("postList").innerHTML = list.map((p,i) => {
      const c=community(p.community);
      return `<article class="post" style="animation-delay:${Math.min(i*35,180)}ms" data-post="${p.id}">
        <div class="post-meta"><span class="community-dot">${c.symbol}</span><strong>u/${safe(p.author)}</strong><span class="separator">·</span><span>${safe(c.name)}</span><span class="separator">·</span><time>${safe(p.time)}</time><button class="post-menu" data-action="menu" data-id="${p.id}" aria-label="More options">···</button></div>
        <h3>${safe(p.title)}</h3><p class="post-body">${safe(p.body)}</p>
        <div class="post-actions"><div class="vote-group"><button class="action-button ${p.vote===1?"selected":""}" data-action="up" data-id="${p.id}" aria-label="Upvote">↑</button><span class="vote-count">${p.votes}</span><button class="action-button ${p.vote===-1?"selected":""}" data-action="down" data-id="${p.id}" aria-label="Downvote">↓</button></div><button class="post-action" data-action="comments" data-id="${p.id}"><span>▱</span>${p.comments} comments</button><button class="post-action" data-action="share" data-id="${p.id}"><span>↗</span>Share</button><span class="post-spacer"></span><button class="post-action ${p.saved?"selected":""}" data-action="save" data-id="${p.id}"><span>${p.saved?"◆":"◇"}</span>Save</button>${p.tag?`<span class="post-tag">${safe(p.tag)}</span>`:""}</div>
      </article>`;
    }).join("");
    $("emptyState").classList.toggle("hidden",list.length!==0);
    $("postCount").textContent = `${list.length} ${list.length===1?"conversation":"conversations"}`;
  }

  function setPage(page){
    activePage=page; activeCommunity="all"; searchTerm=""; $("searchInput").value="";
    const labels={home:["HOME","Your campus,<br><em>unfiltered.</em>","A place for the conversations that happen between the lectures.","On your campus"],explore:["EXPLORE","Find your<br><em>people.</em>","Discover communities, conversations and corners of campus.","Explore the communities"],popular:["POPULAR","The pulse of<br><em>campus.</em>","The conversations students are showing up for.","Popular right now"],latest:["LATEST","Fresh from<br><em>campus.</em>","The latest conversations, as they happen.","Just posted"],saved:["SAVED","Your corner<br><em>of campus.</em>","Conversations you want to come back to.","Your saved posts"],events:["EVENTS","Make some<br><em>memories.</em>","Find the people and things happening around campus.","Campus events"],campus:["CAMPUS BOARD","The word on<br><em>campus.</em>","Useful updates, notices and things worth knowing.","Campus board"],settings:["SETTINGS","Make it feel<br><em>like yours.</em>","Your space, your boundaries.","Your preferences"]};
    const data=labels[page]||labels.home;
    $("breadcrumbCurrent").textContent=data[0];$("pageTitle").innerHTML=data[1];$("pageSubtitle").textContent=data[2];$("feedHeading").textContent=data[3];
    document.querySelectorAll("[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
    renderCommunityNav();renderPosts();
  }

  function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300)}
  function openModal(){ $("modalBackdrop").classList.remove("hidden");$("postTitle").focus(); }
  function closeModal(){ $("modalBackdrop").classList.add("hidden");$("postForm").reset(); }
  function selectCommunity(id){activeCommunity=id;renderCommunityNav();renderPosts();$("feedHeading").textContent=id==="all"?"On your campus":community(id).name;}

  document.addEventListener("click",e=>{
    const page=e.target.closest("[data-page]"); if(page){e.preventDefault();setPage(page.dataset.page);return;}
    const comm=e.target.closest("[data-community]");if(comm){selectCommunity(comm.dataset.community);return;}
    const feed=e.target.closest("[data-feed]");if(feed){activeFeed=feed.dataset.feed;document.querySelectorAll(".feed-tab").forEach(b=>b.classList.toggle("active",b===feed));renderPosts();return;}
    const action=e.target.closest("[data-action]");if(action){const p=posts.find(x=>x.id===Number(action.dataset.id));if(!p)return;
      switch(action.dataset.action){
        case "up": case "down":{const v=action.dataset.action==="up"?1:-1;p.votes+=(p.vote===v?-v:v);p.vote=p.vote===v?0:v;renderPosts();break;}
        case "save":p.saved=!p.saved;renderPosts();toast(p.saved?"Saved to your collection":"Removed from saved");break;
        case "share":{const url=location.href.split("#")[0]+"#post-"+p.id;if(navigator.clipboard?.writeText){navigator.clipboard.writeText(url).then(()=>toast("Post link copied")).catch(()=>toast(url))}else toast(url);break;}
        case "comments":toast("Comments are a demo interaction until the backend is connected.");break;
        case "menu":toast("More post controls will be available with the community backend.");break;
      }return;
    }
    const talking=e.target.closest("[data-search]");if(talking){$("searchInput").value=talking.dataset.search;searchTerm=talking.dataset.search.toLowerCase();renderPosts();return;}
  });

  $("openComposer").addEventListener("click",openModal);$("openComposer2").addEventListener("click",openModal);$("mobileCreate").addEventListener("click",openModal);$("closeModal").addEventListener("click",closeModal);
  $("modalBackdrop").addEventListener("click",e=>{if(e.target===$("modalBackdrop"))closeModal();});
  $("postForm").addEventListener("submit",e=>{e.preventDefault();const title=$("postTitle").value.trim(),body=$("postBody").value.trim();if(!title||!body)return;posts.unshift({id:nextId++,community:$("postCommunity").value,author:"you_anonymously",time:"just now",title,body,votes:1,comments:0,vote:1});closeModal();setPage("home");toast("Your post has been added to this demo feed.");});
  $("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();renderPosts();});
  $("mobileSearch").addEventListener("click",()=>{$("searchInput").focus();toast("Search is available in the desktop header. Scroll to the top on a wider screen.");});
  $("notificationsBtn").addEventListener("click",()=>toast("You're all caught up."));
  $("addCommunity").addEventListener("click",()=>setPage("explore"));
  $("clearFilters").addEventListener("click",()=>{selectCommunity("all");searchTerm="";$("searchInput").value="";});
  $("sortButton").addEventListener("click",()=>{sortNewest=!sortNewest;$("sortButton").querySelector("span").textContent=sortNewest?"Newest":"Relevant";renderPosts();});
  document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("searchInput").focus();}if(e.key==="Escape")closeModal();});
  renderCommunityNav();setPage("home");
})();
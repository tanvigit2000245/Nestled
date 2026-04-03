import { useState, useEffect, useRef } from "react";

const PRODUCTS = [
  { id:1,  name:"Linen Throw Pillow",      cat:"textiles",  price:1290, oldPrice:1600, badge:"New",     rating:5, desc:"Soft-washed Belgian linen that only gets better with time. Available in 6 earthy tones.", img:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&q=80" },
  { id:2,  name:"Rattan Floor Lamp",        cat:"lighting",  price:4800, oldPrice:null,  badge:null,      rating:4, desc:"Handwoven rattan shade, warm Edison glow. Completely transforms a corner.", img:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80" },
  { id:3,  name:"Speckled Mug Set (4pc)",   cat:"ceramics",  price:1850, oldPrice:2200,  badge:"Sale",    rating:5, desc:"Hand-thrown by a potter in Jaipur. Each one is slightly different — that's the point.", img:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80" },
  { id:4,  name:"Monstera Deliciosa",       cat:"plants",    price:890,  oldPrice:null,  badge:null,      rating:4, desc:"Classic, easy to care for, and genuinely beautiful. What more could you want?", img:"https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500&q=80" },
  { id:5,  name:"Beeswax Candle",           cat:"textiles",  price:640,  oldPrice:null,  badge:null,      rating:5, desc:"Unscented, 40-hour burn. Made by a small beekeeper in Uttarakhand.", img:"https://images.unsplash.com/photo-1603905860552-d3c928f48297?w=500&q=80" },
  { id:6,  name:"Ceramic Vase Duo",         cat:"ceramics",  price:2100, oldPrice:null,  badge:"Popular", rating:4, desc:"Two sizes, reactive glaze — they look different in every light. Love them together.", img:"https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=500&q=80" },
  { id:7,  name:"Handwoven Cotton Rug 4x6", cat:"textiles",  price:6500, oldPrice:8000,  badge:"Sale",    rating:5, desc:"Flatweave cotton, dyed with natural indigo. Zero synthetic dyes, zero compromise.", img:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=80" },
  { id:8,  name:"Copper Wall Sconce",       cat:"lighting",  price:3200, oldPrice:null,  badge:"New",     rating:4, desc:"Adjustable arm, warm-tone bulb included. Wiring is simpler than you think.", img:"https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=500&q=80" },
  { id:9,  name:"Teak Side Table",          cat:"furniture", price:7200, oldPrice:9000,  badge:"Sale",    rating:5, desc:"Solid reclaimed teak. Heavy, honest, and built to outlast everything else you own.", img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80" },
  { id:10, name:"Macramé Wall Hanging",     cat:"textiles",  price:1450, oldPrice:null,  badge:null,      rating:4, desc:"Knotted by hand in Rajasthan. No two are identical — each has its own personality.", img:"https://images.unsplash.com/photo-1567538096621-38d2284b23ff?w=500&q=80" },
  { id:11, name:"Brass Incense Holder",     cat:"ceramics",  price:580,  oldPrice:null,  badge:"New",     rating:5, desc:"Simple, elegant, and wonderfully functional. Holds stick or cone incense.", img:"https://images.unsplash.com/photo-1600857062241-98e5dba7f06a?w=500&q=80" },
  { id:12, name:"Pendant Wicker Light",     cat:"lighting",  price:2800, oldPrice:3400,  badge:"Sale",    rating:4, desc:"Woven wicker pendant, casts the most beautiful shadow patterns at night.", img:"https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=500&q=80" },
  { id:13, name:"Snake Plant",              cat:"plants",    price:650,  oldPrice:null,  badge:null,      rating:5, desc:"Nearly impossible to kill. Air-purifying, architectural, and endlessly photogenic.", img:"https://images.unsplash.com/photo-1572773979759-7a9e0b0c15df?w=500&q=80" },
  { id:14, name:"Linen Curtain Pair",       cat:"textiles",  price:3800, oldPrice:4500,  badge:"Sale",    rating:4, desc:"Heavy linen, 108 inches. Billowy, light-filtering, and honestly quite romantic.", img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80" },
  { id:15, name:"Terracotta Planter Set",   cat:"ceramics",  price:1200, oldPrice:null,  badge:null,      rating:5, desc:"Three sizes, hand-painted geometric pattern. Great on a windowsill together.", img:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&q=80" },
  { id:16, name:"Sheepskin Throw Rug",      cat:"textiles",  price:4200, oldPrice:5000,  badge:"Popular", rating:5, desc:"Real New Zealand sheepskin. Luxuriously soft and surprisingly durable.", img:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&q=80" },
  { id:17, name:"Bamboo Serving Tray",      cat:"furniture", price:920,  oldPrice:null,  badge:null,      rating:4, desc:"Sustainable bamboo, hand-oiled finish. Works on coffee tables and breakfast in bed.", img:"https://images.unsplash.com/photo-1590080875852-9f5f7d21a14e?w=500&q=80" },
  { id:18, name:"Fiddle Leaf Fig",          cat:"plants",    price:1800, oldPrice:null,  badge:"Popular", rating:4, desc:"The statement plant. Tall, dramatic, and worth every bit of attention it asks for.", img:"https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=500&q=80" },
  { id:19, name:"Stone Soap Dish Set",      cat:"ceramics",  price:760,  oldPrice:900,   badge:"Sale",    rating:5, desc:"Carved from natural marble. Cool to touch, beautiful to look at, actually useful.", img:"https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&q=80" },
  { id:20, name:"Velvet Cushion Cover",     cat:"textiles",  price:850,  oldPrice:null,  badge:"New",     rating:4, desc:"Dusty rose velvet, zip closure. Makes any sofa look like it was styled by a pro.", img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80" },
];

const CATEGORIES = ["all","lighting","textiles","ceramics","plants","furniture"];

const S = {
  cream:"#faf8f4", ink:"#1a1814", warm:"#e8e0d4", accent:"#b5693a",
  soft:"#f0ebe3", muted:"#8a7f74", white:"#ffffff", green:"#4a7c59",
  ffHead:"'Playfair Display', serif", ffBody:"'DM Sans', sans-serif",
};

function Stars({n}){
  return <span style={{color:"#d4a84b",fontSize:".75rem"}}>{"★".repeat(n)}{"☆".repeat(5-n)}</span>;
}

function Badge({text}){
  const colors={Sale:"#c0392b",New:S.accent,Popular:S.green};
  return <span style={{position:"absolute",top:12,left:12,background:colors[text]||S.accent,color:"white",fontSize:".6rem",letterSpacing:1,textTransform:"uppercase",padding:".25rem .65rem",borderRadius:20,fontWeight:600,zIndex:2}}>{text}</span>;
}

function Toast({msg}){
  if(!msg)return null;
  return(
    <div style={{position:"fixed",bottom:"2rem",left:"50%",transform:"translateX(-50%)",background:S.ink,color:"white",padding:".7rem 1.75rem",borderRadius:30,fontSize:".82rem",zIndex:400,boxShadow:"0 4px 20px rgba(0,0,0,.2)",whiteSpace:"nowrap",animation:"fadeUp .3s ease"}}>
      {msg}
    </div>
  );
}

function Nav({page,setPage,cartCount,onCartOpen,wishCount}){
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{
    const h=()=>setScrolled(window.scrollY>20);
    window.addEventListener("scroll",h);
    return()=>window.removeEventListener("scroll",h);
  },[]);
  const links=["Home","Shop","Rooms","About","Contact"];
  return(
    <nav style={{background:scrolled?"rgba(255,255,255,0.97)":"rgba(255,255,255,1)",backdropFilter:"blur(12px)",borderBottom:`1px solid ${scrolled?"rgba(232,224,212,0.8)":S.warm}`,padding:"0 2.5rem",display:"flex",alignItems:"center",justifyContent:"space-between",height:64,position:"sticky",top:0,zIndex:100,fontFamily:S.ffBody,transition:"all .3s",boxShadow:scrolled?"0 2px 20px rgba(0,0,0,.06)":"none"}}>
      <div onClick={()=>setPage("Home")} style={{fontFamily:S.ffHead,fontSize:"1.5rem",cursor:"pointer",userSelect:"none"}}>
        nest<span style={{color:S.accent,fontStyle:"italic"}}>led</span>
      </div>
      <ul style={{display:"flex",gap:"1.75rem",listStyle:"none",margin:0,padding:0}}>
        {links.map(l=>(
          <li key={l}>
            <span onClick={()=>setPage(l)} style={{cursor:"pointer",color:page===l?S.ink:S.muted,fontSize:".875rem",fontWeight:page===l?600:400,borderBottom:page===l?`2px solid ${S.accent}`:"2px solid transparent",paddingBottom:2,transition:"all .2s"}}>
              {l}
            </span>
          </li>
        ))}
      </ul>
      <div style={{display:"flex",gap:".75rem",alignItems:"center"}}>
        <button onClick={()=>setPage("Wishlist")} style={{background:"none",border:`1px solid ${S.warm}`,padding:".45rem .9rem",borderRadius:20,cursor:"pointer",fontSize:".8rem",color:S.muted,fontFamily:S.ffBody}}>
          ♡ {wishCount>0&&<span style={{color:S.accent,fontWeight:600}}>{wishCount}</span>}
        </button>
        <button onClick={onCartOpen} style={{background:S.accent,color:"white",border:"none",padding:".5rem 1.3rem",borderRadius:24,fontFamily:S.ffBody,fontSize:".875rem",fontWeight:500,cursor:"pointer"}}>
          Bag {cartCount>0&&<span style={{background:"rgba(255,255,255,.3)",borderRadius:"50%",padding:"1px 6px",fontSize:".7rem",marginLeft:4}}>{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}

// ─── HOME PAGE (REDESIGNED) ──────────────────────────
function HomePage({setPage,products,onAdd,wishlist,toggleWish,showToast}){
  const featured=products.filter(p=>p.badge==="Popular"||p.badge==="New").slice(0,4);
  const saleItems=products.filter(p=>p.badge==="Sale").slice(0,3);

  return(
    <div style={{fontFamily:S.ffBody}}>
      <style>{`
        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes scaleIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}
        .hero-text-1{animation:fadeUp .7s ease .1s both}
        .hero-text-2{animation:fadeUp .7s ease .25s both}
        .hero-text-3{animation:fadeUp .7s ease .4s both}
        .hero-btns{animation:fadeUp .7s ease .55s both}
        .hero-img{animation:scaleIn 1s ease .1s both}
        .trust-bar{animation:fadeIn .8s ease .6s both}
        .card-hover:hover{transform:translateY(-6px)!important;box-shadow:0 16px 48px rgba(0,0,0,.12)!important}
        .card-hover{transition:transform .3s,box-shadow .3s}
        .shop-btn:hover{background:#8a4e2a!important}
        .room-card:hover{transform:scale(1.02)!important}
        .room-card{transition:transform .35s,box-shadow .35s!important}
        .marquee-track{display:flex;animation:marquee 22s linear infinite;width:max-content}
        @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
      `}</style>

      {/* ── HERO ── */}
      <div style={{position:"relative",background:"#1a1814",overflow:"hidden",minHeight:600,display:"grid",gridTemplateColumns:"1fr 1fr"}}>
        {/* Left copy */}
        <div style={{padding:"5rem 3.5rem 5rem 3.5rem",display:"flex",flexDirection:"column",justifyContent:"center",zIndex:2,position:"relative"}}>
          <p className="hero-text-1" style={{fontSize:".7rem",letterSpacing:"3px",textTransform:"uppercase",color:S.accent,marginBottom:"1.25rem",fontWeight:500}}>✦ Spring Collection 2025</p>
          <h1 className="hero-text-2" style={{fontFamily:S.ffHead,fontSize:"3.75rem",lineHeight:1.08,marginBottom:"1.5rem",color:"#faf8f4"}}>
            Your home,<br/><em style={{color:S.accent}}>made warmer.</em>
          </h1>
          <p className="hero-text-3" style={{color:"#a09890",maxWidth:400,marginBottom:"2.25rem",lineHeight:1.75,fontSize:".95rem"}}>
            Honest materials, thoughtful design. Every piece is chosen to last — and to feel like it was always meant to be there.
          </p>
          <div className="hero-btns" style={{display:"flex",gap:"1rem"}}>
            <button onClick={()=>setPage("Shop")} className="shop-btn" style={{background:S.accent,color:"white",padding:".85rem 2.25rem",border:"none",borderRadius:4,fontFamily:S.ffBody,fontSize:".9rem",fontWeight:600,cursor:"pointer",transition:"background .2s",letterSpacing:.3}}>Shop Collection</button>
            <button onClick={()=>setPage("Rooms")} style={{background:"transparent",color:"#faf8f4",padding:".85rem 2.25rem",border:"1px solid rgba(255,255,255,.2)",borderRadius:4,fontFamily:S.ffBody,fontSize:".9rem",cursor:"pointer"}}>View Lookbook</button>
          </div>
          {/* Stats */}
          <div style={{display:"flex",gap:"2.5rem",marginTop:"3rem"}}>
            {[["34+","Artisan makers"],["4.9★","Average rating"],["10k+","Happy homes"]].map(([n,l])=>(
              <div key={l}>
                <div style={{fontFamily:S.ffHead,fontSize:"1.5rem",color:S.accent,marginBottom:".1rem"}}>{n}</div>
                <div style={{fontSize:".72rem",color:"#706860",letterSpacing:.5}}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: mosaic of real photos */}
        <div className="hero-img" style={{position:"relative",overflow:"hidden",display:"grid",gridTemplateColumns:"1fr 1fr",gridTemplateRows:"1fr 1fr",gap:3}}>
          {[
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
            "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
            "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&q=80",
            "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&q=80",
          ].map((src,i)=>(
            <div key={i} style={{overflow:"hidden",position:"relative"}}>
              <img src={src} alt="" style={{width:"100%",height:"100%",objectFit:"cover",display:"block",filter:"brightness(.88)"}}/>
            </div>
          ))}
          {/* Overlay tag */}
          <div style={{position:"absolute",bottom:20,right:20,background:"rgba(26,24,20,.85)",backdropFilter:"blur(8px)",color:"white",padding:".6rem 1.1rem",borderRadius:24,fontSize:".75rem",fontWeight:500,border:"1px solid rgba(255,255,255,.1)"}}>
            ✦ Spring Edit — 20 pieces
          </div>
        </div>
      </div>

      {/* ── MARQUEE STRIP ── */}
      <div style={{background:S.accent,overflow:"hidden",padding:".7rem 0",borderBottom:`3px solid #8a4e2a`}}>
        <div className="marquee-track">
          {Array(2).fill(["Free Shipping Over ₹2,000","Ethically Sourced","Handcrafted in India","30-Day Returns","New Spring Arrivals","Made by Real Artisans","Zero Synthetic Dyes"]).flat().map((t,i)=>(
            <span key={i} style={{color:"white",fontSize:".78rem",letterSpacing:"1.5px",textTransform:"uppercase",fontWeight:500,padding:"0 2.5rem",whiteSpace:"nowrap"}}>
              {t} <span style={{opacity:.5,marginLeft:"-.5rem"}}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── TRUST BAR ── */}
      <div className="trust-bar" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",background:S.cream}}>
        {[["🚚","Free shipping","On orders over ₹2,000"],["↩","30-day returns","No questions asked"],["🤝","Ethically sourced","Every maker paid fairly"]].map(([icon,title,sub],i)=>(
          <div key={title} style={{padding:"1.5rem 2rem",textAlign:"center",borderRight:i<2?`1px solid ${S.warm}`:"none",borderBottom:`1px solid ${S.warm}`}}>
            <div style={{fontSize:"1.4rem",marginBottom:".4rem"}}>{icon}</div>
            <div style={{fontFamily:S.ffHead,fontSize:".9rem",marginBottom:".2rem"}}>{title}</div>
            <div style={{fontSize:".75rem",color:S.muted}}>{sub}</div>
          </div>
        ))}
      </div>

      {/* ── FEATURED PRODUCTS ── */}
      <div style={{padding:"5rem 2.5rem",background:S.cream}}>
        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:"3rem"}}>
          <div>
            <p style={{fontSize:".7rem",letterSpacing:"2.5px",textTransform:"uppercase",color:S.accent,marginBottom:".5rem",fontWeight:500}}>Hand-picked</p>
            <h2 style={{fontFamily:S.ffHead,fontSize:"2.6rem",marginBottom:".4rem",color:S.ink}}>Things we're loving</h2>
            <p style={{color:S.muted,fontSize:".875rem"}}>Curated slowly, restocked carefully.</p>
          </div>
          <button onClick={()=>setPage("Shop")} style={{background:"transparent",color:S.ink,border:`1px solid ${S.ink}`,padding:".65rem 1.5rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".82rem",cursor:"pointer",fontWeight:500,whiteSpace:"nowrap"}}>
            View All →
          </button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"1.5rem"}}>
          {featured.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} wishlist={wishlist} toggleWish={toggleWish}/>)}
        </div>
      </div>

      {/* ── FULL-WIDTH BANNER ── */}
      <div style={{position:"relative",height:480,overflow:"hidden"}}>
        <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400&q=80" alt="living room" style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(.55)"}}/>
        <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",padding:"2rem"}}>
          <p style={{fontSize:".7rem",letterSpacing:"3px",textTransform:"uppercase",color:"rgba(255,255,255,.7)",marginBottom:"1rem",fontWeight:500}}>Indigo Collection</p>
          <h2 style={{fontFamily:S.ffHead,fontSize:"3.2rem",color:"white",marginBottom:"1.25rem",lineHeight:1.15}}>
            Woven with care,<br/>dyed with tradition.
          </h2>
          <p style={{color:"rgba(255,255,255,.7)",maxWidth:440,marginBottom:"2rem",lineHeight:1.7,fontSize:".9rem"}}>
            Our handwoven rugs and textiles are made using centuries-old techniques, with zero synthetic dyes.
          </p>
          <button onClick={()=>setPage("Shop")} style={{background:"white",color:S.ink,border:"none",padding:".85rem 2.25rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem",fontWeight:600,cursor:"pointer"}}>
            Shop Textiles
          </button>
        </div>
      </div>

      {/* ── SALE SHELF ── */}
      <div style={{padding:"5rem 2.5rem",background:S.soft}}>
        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:"2.5rem"}}>
          <div>
            <p style={{fontSize:".7rem",letterSpacing:"2.5px",textTransform:"uppercase",color:"#c0392b",marginBottom:".5rem",fontWeight:600}}>Limited Time</p>
            <h2 style={{fontFamily:S.ffHead,fontSize:"2.4rem",color:S.ink}}>On Sale Now</h2>
          </div>
          <button onClick={()=>setPage("Shop")} style={{background:"transparent",color:"#c0392b",border:"1px solid #c0392b",padding:".65rem 1.5rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".82rem",cursor:"pointer",fontWeight:500}}>
            All Sale Items →
          </button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"1.5rem"}}>
          {saleItems.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} wishlist={wishlist} toggleWish={toggleWish}/>)}
        </div>
      </div>

      {/* ── ROOMS / LOOKBOOK ── */}
      <div style={{padding:"5rem 2.5rem",background:S.cream}}>
        <div style={{textAlign:"center",marginBottom:"3rem"}}>
          <p style={{fontSize:".7rem",letterSpacing:"2.5px",textTransform:"uppercase",color:S.accent,marginBottom:".5rem",fontWeight:500}}>Lookbook</p>
          <h2 style={{fontFamily:S.ffHead,fontSize:"2.6rem",marginBottom:".5rem",color:S.ink}}>Shop by Room</h2>
          <p style={{color:S.muted,fontSize:".875rem"}}>We think about how pieces live together.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr",gridTemplateRows:"280px 280px",gap:"6px"}}>
          {[
            {room:"Living Room",img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",span:"row-span-2",h:"100%"},
            {room:"Bedroom",img:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80"},
            {room:"Kitchen",img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80"},
            {room:"Bathroom",img:"https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80"},
            {room:"Home Office",img:"https://images.unsplash.com/photo-1593476123561-9516f2097158?w=600&q=80"},
          ].map((r,i)=>(
            <div key={r.room} className="room-card" onClick={()=>setPage("Rooms")} style={{position:"relative",overflow:"hidden",borderRadius:8,cursor:"pointer",gridRow:i===0?"span 2":"auto",boxShadow:"0 4px 20px rgba(0,0,0,.08)"}}>
              <img src={r.img} alt={r.room} style={{width:"100%",height:"100%",objectFit:"cover",display:"block",filter:"brightness(.72)",transition:"filter .35s"}}/>
              <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.5) 0%,transparent 50%)",display:"flex",alignItems:"flex-end",padding:"1.25rem"}}>
                <div>
                  <div style={{color:"white",fontFamily:S.ffHead,fontSize:i===0?"1.5rem":"1.1rem",marginBottom:".25rem"}}>{r.room}</div>
                  <div style={{color:"rgba(255,255,255,.7)",fontSize:".72rem",letterSpacing:1,textTransform:"uppercase"}}>Shop the look →</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MAKER STORY ── */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",background:S.ink,overflow:"hidden"}}>
        <div style={{position:"relative",overflow:"hidden",minHeight:480}}>
          <img src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80" alt="artisan" style={{width:"100%",height:"100%",objectFit:"cover",display:"block",filter:"brightness(.8)"}}/>
          <div style={{position:"absolute",bottom:24,left:24,background:"rgba(255,255,255,.12)",backdropFilter:"blur(10px)",borderRadius:12,padding:"1rem 1.4rem",border:"1px solid rgba(255,255,255,.15)"}}>
            <div style={{color:"white",fontFamily:S.ffHead,fontSize:"1rem"}}>Raju Meena</div>
            <div style={{color:"rgba(255,255,255,.65)",fontSize:".75rem"}}>Weaver, Jaipur · 22 years</div>
          </div>
        </div>
        <div style={{padding:"4rem 3.5rem",display:"flex",flexDirection:"column",justifyContent:"center"}}>
          <p style={{fontSize:".7rem",letterSpacing:"2.5px",textTransform:"uppercase",color:S.accent,marginBottom:"1rem",fontWeight:500}}>Our Makers</p>
          <h2 style={{fontFamily:S.ffHead,fontSize:"2.4rem",color:"white",marginBottom:"1.25rem",lineHeight:1.2}}>
            Every piece has<br/>a person behind it.
          </h2>
          <p style={{color:"#a09890",lineHeight:1.8,marginBottom:"1rem",fontSize:".9rem"}}>
            We work with 34 independent makers across India — mostly small workshops and family businesses that have been doing this for generations.
          </p>
          <p style={{color:"#706860",lineHeight:1.8,marginBottom:"2rem",fontSize:".875rem"}}>
            We visit them, we pay them fairly, and we tell their stories. Because your home deserves to know who made it.
          </p>
          <button onClick={()=>setPage("About")} style={{alignSelf:"flex-start",background:"transparent",color:"white",border:"1px solid rgba(255,255,255,.25)",padding:".75rem 1.75rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem",cursor:"pointer"}}>
            Read Our Story →
          </button>
        </div>
      </div>

      {/* ── INSTAGRAM-STYLE STRIP ── */}
      <div style={{padding:"4rem 2.5rem",background:S.cream}}>
        <div style={{textAlign:"center",marginBottom:"2rem"}}>
          <p style={{fontFamily:S.ffHead,fontSize:"1.4rem",color:S.ink,marginBottom:".35rem"}}>As seen in real homes</p>
          <p style={{color:S.muted,fontSize:".8rem"}}>Tag us @nestled.in — we love seeing where our pieces land.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:6}}>
          {[
            "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&q=80",
            "https://images.unsplash.com/photo-1567538096621-38d2284b23ff?w=400&q=80",
            "https://images.unsplash.com/photo-1617104678098-de229db51175?w=400&q=80",
            "https://images.unsplash.com/photo-1525209975474-c72e9927df2e?w=400&q=80",
            "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=400&q=80",
          ].map((src,i)=>(
            <div key={i} style={{aspectRatio:"1",overflow:"hidden",borderRadius:6,cursor:"pointer",position:"relative"}}>
              <img src={src} alt="" style={{width:"100%",height:"100%",objectFit:"cover",display:"block",transition:"transform .4s,filter .4s"}}
                onMouseEnter={e=>{e.target.style.transform="scale(1.07)";e.target.style.filter="brightness(.8)"}}
                onMouseLeave={e=>{e.target.style.transform="scale(1)";e.target.style.filter="brightness(1)"}}/>
            </div>
          ))}
        </div>
      </div>

      {/* ── NEWSLETTER ── */}
      <div style={{background:"#2a2420",color:"white",padding:"5rem 2.5rem",textAlign:"center",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:"-30%",left:"50%",transform:"translateX(-50%)",width:600,height:600,background:`radial-gradient(circle,${S.accent}22 0%,transparent 70%)`,pointerEvents:"none"}}/>
        <p style={{fontSize:".7rem",letterSpacing:"2.5px",textTransform:"uppercase",color:S.accent,marginBottom:"1rem",fontWeight:500,position:"relative"}}>Stay in the loop</p>
        <h2 style={{fontFamily:S.ffHead,fontSize:"2.6rem",marginBottom:"1rem",position:"relative"}}>Notes from our studio</h2>
        <p style={{color:"#a09890",maxWidth:480,margin:"0 auto 2rem",fontSize:".9rem",lineHeight:1.7,position:"relative"}}>
          One email a month — new arrivals, maker stories, and the occasional good read. Worth it, we promise.
        </p>
        <div style={{display:"flex",gap:".5rem",maxWidth:420,margin:"0 auto",position:"relative"}}>
          <input type="email" placeholder="your@email.com" style={{flex:1,padding:".8rem 1.15rem",border:"1px solid #3a3430",background:"#1a1510",color:"white",borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem"}}/>
          <button onClick={()=>showToast("You're in! First email coming soon 🌿")} style={{background:S.accent,color:"white",border:"none",padding:".8rem 1.5rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem",cursor:"pointer",fontWeight:500,whiteSpace:"nowrap"}}>Subscribe</button>
        </div>
      </div>
    </div>
  );
}

// ─── PRODUCT CARD ────────────────────────────────────
function ProductCard({product,onAdd,wishlist,toggleWish}){
  const wished=wishlist.includes(product.id);
  return(
    <div className="card-hover" style={{background:S.white,borderRadius:12,overflow:"hidden",border:`1px solid ${S.warm}`,cursor:"pointer",fontFamily:S.ffBody}}>
      <div style={{height:220,position:"relative",overflow:"hidden",background:S.soft}}>
        {product.badge&&<Badge text={product.badge}/>}
        <button onClick={(e)=>{e.stopPropagation();toggleWish(product.id);}} style={{position:"absolute",top:10,right:10,background:"white",border:`1px solid ${S.warm}`,width:34,height:34,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:".95rem",color:wished?S.accent:S.muted,zIndex:2,boxShadow:"0 2px 8px rgba(0,0,0,.08)"}}>
          {wished?"♥":"♡"}
        </button>
        <img src={product.img} alt={product.name} style={{width:"100%",height:"100%",objectFit:"cover",display:"block",transition:"transform .45s"}}
          onMouseEnter={e=>e.target.style.transform="scale(1.06)"}
          onMouseLeave={e=>e.target.style.transform="scale(1)"}/>
      </div>
      <div style={{padding:"1rem 1.15rem"}}>
        <div style={{fontSize:".67rem",textTransform:"uppercase",letterSpacing:1,color:S.muted,marginBottom:".2rem"}}>{product.cat}</div>
        <Stars n={product.rating}/>
        <div style={{fontFamily:S.ffHead,fontSize:"1rem",margin:".25rem 0",color:S.ink}}>{product.name}</div>
        <div style={{fontSize:".78rem",color:S.muted,marginBottom:".7rem",lineHeight:1.5}}>{product.desc}</div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <span style={{fontWeight:700,fontSize:"1.05rem",color:S.ink}}>₹{product.price.toLocaleString()}</span>
            {product.oldPrice&&<span style={{fontSize:".75rem",color:S.muted,textDecoration:"line-through",marginLeft:".4rem"}}>₹{product.oldPrice.toLocaleString()}</span>}
          </div>
          <button onClick={()=>onAdd(product)} style={{background:S.ink,color:"white",border:"none",padding:".42rem .95rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".75rem",fontWeight:500,cursor:"pointer",transition:"background .2s"}}
            onMouseEnter={e=>e.target.style.background=S.accent}
            onMouseLeave={e=>e.target.style.background=S.ink}>
            Add to bag
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── SHOP PAGE ───────────────────────────────────────
function ShopPage({products,onAdd,wishlist,toggleWish}){
  const [filter,setFilter]=useState("all");
  const [sort,setSort]=useState("default");
  const [search,setSearch]=useState("");
  let filtered=filter==="all"?products:products.filter(p=>p.cat===filter);
  if(search)filtered=filtered.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()));
  if(sort==="low")filtered=[...filtered].sort((a,b)=>a.price-b.price);
  if(sort==="high")filtered=[...filtered].sort((a,b)=>b.price-a.price);
  if(sort==="rating")filtered=[...filtered].sort((a,b)=>b.rating-a.rating);
  return(
    <div style={{padding:"2.5rem",fontFamily:S.ffBody}}>
      <div style={{marginBottom:"2rem"}}>
        <h1 style={{fontFamily:S.ffHead,fontSize:"2.5rem",marginBottom:".35rem"}}>The Full Collection</h1>
        <p style={{color:S.muted,fontSize:".9rem"}}>{filtered.length} pieces available</p>
      </div>
      <div style={{display:"flex",gap:"1rem",marginBottom:"1.75rem",alignItems:"center",flexWrap:"wrap"}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products..." style={{padding:".55rem 1rem",border:`1px solid ${S.warm}`,borderRadius:24,fontFamily:S.ffBody,fontSize:".85rem",width:220,background:S.white}}/>
        <div style={{display:"flex",gap:".4rem",flex:1,flexWrap:"wrap"}}>
          {CATEGORIES.map(c=>(
            <button key={c} onClick={()=>setFilter(c)} style={{padding:".38rem 1rem",borderRadius:24,border:`1px solid ${filter===c?S.ink:S.warm}`,background:filter===c?S.ink:"transparent",color:filter===c?"white":S.muted,fontSize:".78rem",cursor:"pointer",textTransform:"capitalize",fontFamily:S.ffBody}}>
              {c==="all"?"All":c}
            </button>
          ))}
        </div>
        <select value={sort} onChange={e=>setSort(e.target.value)} style={{padding:".5rem .85rem",border:`1px solid ${S.warm}`,borderRadius:4,fontFamily:S.ffBody,fontSize:".82rem",background:S.white,color:S.ink,cursor:"pointer"}}>
          <option value="default">Sort: Default</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:"1.5rem"}}>
        {filtered.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} wishlist={wishlist} toggleWish={toggleWish}/>)}
      </div>
      {filtered.length===0&&<div style={{textAlign:"center",padding:"4rem",color:S.muted}}>No products found. Try a different search.</div>}
    </div>
  );
}

// ─── ROOMS PAGE ──────────────────────────────────────
function RoomsPage({setPage}){
  const rooms=[
    {name:"The Bedroom Edit",sub:"Calm, soft, and deeply restful",desc:"A room that helps you wind down. Linens that breathe, lighting that softens, and small touches that make the difference between a bedroom and a sanctuary.",img:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=700&q=80"},
    {name:"The Bathroom Refresh",sub:"Spa energy, without the price tag",desc:"Stone soap dishes, bamboo organizers, and candles that make a Tuesday evening feel like a mini-retreat. Small upgrades, big impact.",img:"https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=700&q=80"},
    {name:"The Living Room",sub:"Where life actually happens",desc:"Statement plants, conversation-starting rugs, and lighting that makes everyone look good. We've spent a lot of time getting this one right.",img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=80"},
    {name:"The Kitchen Corner",sub:"Functional, but make it beautiful",desc:"Mugs you actually want to reach for, trays that earn their space, and the ceramic pieces that make your morning routine feel like a ritual.",img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=80"},
    {name:"The Home Office",sub:"Work from somewhere you love",desc:"A desk lamp that doesn't strain your eyes. A plant that reminds you to breathe. Small things that make long hours feel a little more humane.",img:"https://images.unsplash.com/photo-1593476123561-9516f2097158?w=700&q=80"},
    {name:"The Night Stand",sub:"End the day intentionally",desc:"A candle, a good book, a glass of water, and nothing else. We've curated exactly what belongs on a bedside table — and nothing that doesn't.",img:"https://images.unsplash.com/photo-1540518614846-7eded433c457?w=700&q=80"},
  ];
  return(
    <div style={{fontFamily:S.ffBody}}>
      <div style={{background:S.soft,padding:"4rem 2.5rem",textAlign:"center",borderBottom:`1px solid ${S.warm}`}}>
        <p style={{fontSize:".7rem",letterSpacing:"2px",textTransform:"uppercase",color:S.accent,marginBottom:".75rem"}}>Lookbook</p>
        <h1 style={{fontFamily:S.ffHead,fontSize:"2.8rem",marginBottom:"1rem"}}>Room by Room</h1>
        <p style={{color:S.muted,maxWidth:500,margin:"0 auto",lineHeight:1.8,fontSize:".9rem"}}>We don't just sell products. We think about how they live together.</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)"}}>
        {rooms.map((r,i)=>(
          <div key={r.name} style={{position:"relative",overflow:"hidden",cursor:"pointer",minHeight:360}}
            onMouseEnter={e=>{e.currentTarget.querySelector("img").style.transform="scale(1.05)";e.currentTarget.querySelector(".overlay").style.background="rgba(0,0,0,.5)"}}
            onMouseLeave={e=>{e.currentTarget.querySelector("img").style.transform="scale(1)";e.currentTarget.querySelector(".overlay").style.background="rgba(0,0,0,.35)"}}>
            <img src={r.img} alt={r.name} style={{width:"100%",height:"100%",objectFit:"cover",display:"block",position:"absolute",inset:0,transition:"transform .5s"}}/>
            <div className="overlay" style={{position:"absolute",inset:0,background:"rgba(0,0,0,.35)",transition:"background .3s"}}/>
            <div style={{position:"relative",zIndex:1,padding:"2.5rem",display:"flex",flexDirection:"column",justifyContent:"flex-end",height:"100%",boxSizing:"border-box"}}>
              <div style={{fontSize:".68rem",letterSpacing:"1.5px",textTransform:"uppercase",color:"rgba(255,255,255,.6)",marginBottom:".4rem"}}>{r.sub}</div>
              <h3 style={{fontFamily:S.ffHead,fontSize:"1.6rem",color:"white",marginBottom:".75rem"}}>{r.name}</h3>
              <p style={{color:"rgba(255,255,255,.75)",fontSize:".83rem",lineHeight:1.75,maxWidth:380,marginBottom:"1.25rem"}}>{r.desc}</p>
              <button onClick={()=>setPage("Shop")} style={{alignSelf:"flex-start",background:"white",color:S.ink,border:"none",padding:".55rem 1.35rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".8rem",cursor:"pointer",fontWeight:500}}>
                Shop this room →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ABOUT PAGE ──────────────────────────────────────
function AboutPage(){
  return(
    <div style={{fontFamily:S.ffBody}}>
      <div style={{position:"relative",height:400,overflow:"hidden"}}>
        <img src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1400&q=80" alt="about" style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(.5)"}}/>
        <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",padding:"2rem"}}>
          <p style={{fontSize:".7rem",letterSpacing:"2px",textTransform:"uppercase",color:S.accent,marginBottom:".75rem"}}>Our Story</p>
          <h1 style={{fontFamily:S.ffHead,fontSize:"3rem",color:"white",marginBottom:"1rem"}}>We just want you to<br/><em style={{color:S.accent}}>love where you live.</em></h1>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4rem",padding:"4rem 2.5rem",maxWidth:1000,margin:"0 auto"}}>
        <div>
          <h2 style={{fontFamily:S.ffHead,fontSize:"1.75rem",marginBottom:"1rem"}}>How we find our products</h2>
          <p style={{color:S.muted,lineHeight:1.85,marginBottom:"1rem",fontSize:".9rem"}}>Every product on Nestled has been touched, tested, and lived with before it goes on the site. We visit makers, we argue about quality, we use things until we know whether they deserve a place in your home.</p>
          <p style={{color:S.muted,lineHeight:1.85,fontSize:".9rem"}}>We currently work with 34 makers across India — mostly small workshops, family businesses, and independent craftspeople who've been doing this for generations.</p>
        </div>
        <div>
          <h2 style={{fontFamily:S.ffHead,fontSize:"1.75rem",marginBottom:"1rem"}}>What we stand for</h2>
          {[["Fair pay, always","We publish what we pay makers. No exceptions."],["No greenwashing","We only say 'sustainable' when we can prove it."],["Slow curation","We'd rather have 100 great things than 1,000 okay ones."],["Real returns","If you don't love it, send it back. No questions."]].map(([t,d])=>(
            <div key={t} style={{marginBottom:"1rem",paddingLeft:"1rem",borderLeft:`3px solid ${S.accent}`}}>
              <div style={{fontWeight:600,fontSize:".9rem",marginBottom:".2rem"}}>{t}</div>
              <div style={{color:S.muted,fontSize:".83rem"}}>{d}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{background:S.ink,color:"white",padding:"4rem 2.5rem",textAlign:"center"}}>
        <h2 style={{fontFamily:S.ffHead,fontSize:"2rem",marginBottom:".75rem"}}>Meet the team</h2>
        <p style={{color:"#aaa",marginBottom:"2.5rem",fontSize:".9rem"}}>Small, opinionated, and genuinely obsessed with good home goods.</p>
        <div style={{display:"flex",gap:"2rem",justifyContent:"center",flexWrap:"wrap"}}>
          {[["Priya K.","Co-founder & Buyer","👩‍💼"],["Arjun M.","Head of Maker Relations","👨‍🎨"],["Sneha R.","Creative Director","👩‍💻"],["Dev T.","Operations","🧑‍🔧"]].map(([name,role,icon])=>(
            <div key={name} style={{textAlign:"center"}}>
              <div style={{width:72,height:72,borderRadius:"50%",background:"#333",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.75rem",margin:"0 auto .75rem"}}>{icon}</div>
              <div style={{fontWeight:500,fontSize:".9rem"}}>{name}</div>
              <div style={{color:"#888",fontSize:".78rem"}}>{role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CONTACT PAGE ────────────────────────────────────
function ContactPage({showToast}){
  const [form,setForm]=useState({name:"",email:"",subject:"",message:""});
  const submit=()=>{
    if(!form.name||!form.email||!form.message){showToast("Please fill in all required fields.");return;}
    showToast("Message sent! We reply within 24 hours. 💬");
    setForm({name:"",email:"",subject:"",message:""});
  };
  return(
    <div style={{fontFamily:S.ffBody}}>
      <div style={{background:S.soft,padding:"3.5rem 2.5rem",textAlign:"center",borderBottom:`1px solid ${S.warm}`}}>
        <p style={{fontSize:".7rem",letterSpacing:"2px",textTransform:"uppercase",color:S.accent,marginBottom:".75rem"}}>Get in touch</p>
        <h1 style={{fontFamily:S.ffHead,fontSize:"2.5rem",marginBottom:".75rem"}}>We're pretty easy to reach</h1>
        <p style={{color:S.muted,maxWidth:460,margin:"0 auto",lineHeight:1.8,fontSize:".9rem"}}>Questions, feedback, wholesale enquiries, or just want to say hi — we read every message ourselves.</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1.4fr",gap:"4rem",padding:"4rem 2.5rem",maxWidth:960,margin:"0 auto"}}>
        <div>
          <h3 style={{fontFamily:S.ffHead,fontSize:"1.25rem",marginBottom:"1.5rem"}}>Other ways to reach us</h3>
          {[["📧","Email","hello@nestled.in"],["📱","WhatsApp","(Available 10am–6pm IST)"],["📍","Studio","Koramangala, Bangalore 560034"],["🕐","Response time","Usually within 24 hours"]].map(([icon,label,val])=>(
            <div key={label} style={{display:"flex",gap:"1rem",marginBottom:"1.25rem",alignItems:"flex-start"}}>
              <span style={{fontSize:"1.25rem"}}>{icon}</span>
              <div>
                <div style={{fontSize:".78rem",textTransform:"uppercase",letterSpacing:1,color:S.muted,marginBottom:".15rem"}}>{label}</div>
                <div style={{fontSize:".9rem",color:S.ink}}>{val}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{background:S.white,borderRadius:12,border:`1px solid ${S.warm}`,padding:"2rem"}}>
          <h3 style={{fontFamily:S.ffHead,fontSize:"1.25rem",marginBottom:"1.5rem"}}>Send us a message</h3>
          {[["Name *","name","text","Your name"],["Email *","email","email","your@email.com"],["Subject","subject","text","What's it about?"]].map(([label,key,type,ph])=>(
            <div key={key} style={{marginBottom:"1rem"}}>
              <label style={{display:"block",fontSize:".78rem",color:S.muted,marginBottom:".35rem",textTransform:"uppercase",letterSpacing:.5}}>{label}</label>
              <input type={type} value={form[key]} onChange={e=>setForm(f=>({...f,[key]:e.target.value}))} placeholder={ph}
                style={{width:"100%",padding:".6rem .9rem",border:`1px solid ${S.warm}`,borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem",background:S.cream,boxSizing:"border-box"}}/>
            </div>
          ))}
          <div style={{marginBottom:"1.25rem"}}>
            <label style={{display:"block",fontSize:".78rem",color:S.muted,marginBottom:".35rem",textTransform:"uppercase",letterSpacing:.5}}>Message *</label>
            <textarea value={form.message} onChange={e=>setForm(f=>({...f,message:e.target.value}))} placeholder="Tell us what's on your mind..." rows={5}
              style={{width:"100%",padding:".6rem .9rem",border:`1px solid ${S.warm}`,borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem",background:S.cream,resize:"vertical",boxSizing:"border-box"}}/>
          </div>
          <button onClick={submit} style={{width:"100%",background:S.ink,color:"white",border:"none",padding:".8rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem",fontWeight:500,cursor:"pointer"}}>
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── WISHLIST PAGE ───────────────────────────────────
function WishlistPage({products,wishlist,toggleWish,onAdd}){
  const wished=products.filter(p=>wishlist.includes(p.id));
  return(
    <div style={{padding:"2.5rem",fontFamily:S.ffBody}}>
      <h1 style={{fontFamily:S.ffHead,fontSize:"2.2rem",marginBottom:".4rem"}}>Your Wishlist</h1>
      <p style={{color:S.muted,marginBottom:"2rem",fontSize:".9rem"}}>{wished.length} {wished.length===1?"item":"items"} saved</p>
      {wished.length===0
        ?<div style={{textAlign:"center",padding:"4rem",color:S.muted}}>
            <div style={{fontSize:"3rem",marginBottom:"1rem"}}>♡</div>
            <p>Nothing saved yet — browse the shop and heart what you love.</p>
          </div>
        :<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:"1.5rem"}}>
            {wished.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} wishlist={wishlist} toggleWish={toggleWish}/>)}
          </div>}
    </div>
  );
}

// ─── CART DRAWER ─────────────────────────────────────
function CartDrawer({cart,isOpen,onClose,onUpdateQty,onRemove,setPage}){
  const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
  return(
    <>
      {isOpen&&<div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.35)",zIndex:150}}/>}
      <div style={{position:"fixed",right:0,top:0,bottom:0,width:360,background:"white",zIndex:200,padding:"1.5rem",transform:isOpen?"translateX(0)":"translateX(100%)",transition:"transform .3s",display:"flex",flexDirection:"column",boxShadow:"-4px 0 24px rgba(0,0,0,.1)",fontFamily:S.ffBody}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.5rem",paddingBottom:"1rem",borderBottom:`1px solid ${S.warm}`}}>
          <h3 style={{fontFamily:S.ffHead,fontSize:"1.3rem"}}>Your Bag ({cart.reduce((s,x)=>s+x.qty,0)})</h3>
          <button onClick={onClose} style={{background:"none",border:"none",fontSize:"1.3rem",cursor:"pointer",color:S.muted}}>✕</button>
        </div>
        <div style={{flex:1,overflowY:"auto"}}>
          {cart.length===0
            ?<p style={{textAlign:"center",color:S.muted,padding:"3rem 0",fontSize:".875rem"}}>Your bag is empty.</p>
            :cart.map(item=>(
              <div key={item.id} style={{display:"flex",gap:"1rem",padding:".85rem 0",borderBottom:`1px solid ${S.soft}`}}>
                <div style={{width:64,height:64,borderRadius:8,overflow:"hidden",flexShrink:0,border:`1px solid ${S.warm}`}}>
                  <img src={item.img} alt={item.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:".87rem",fontWeight:500,marginBottom:".2rem"}}>{item.name}</div>
                  <div style={{fontSize:".82rem",color:S.accent,fontWeight:600,marginBottom:".4rem"}}>₹{item.price.toLocaleString()}</div>
                  <div style={{display:"flex",alignItems:"center",gap:".5rem"}}>
                    <button onClick={()=>onUpdateQty(item.id,item.qty-1)} style={{width:24,height:24,border:`1px solid ${S.warm}`,borderRadius:4,background:"none",cursor:"pointer",fontSize:".85rem",display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
                    <span style={{fontSize:".85rem",minWidth:16,textAlign:"center"}}>{item.qty}</span>
                    <button onClick={()=>onUpdateQty(item.id,item.qty+1)} style={{width:24,height:24,border:`1px solid ${S.warm}`,borderRadius:4,background:"none",cursor:"pointer",fontSize:".85rem",display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
                    <button onClick={()=>onRemove(item.id)} style={{marginLeft:"auto",background:"none",border:"none",color:S.muted,cursor:"pointer",fontSize:".75rem",textDecoration:"underline"}}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
        </div>
        {cart.length>0&&(
          <div style={{paddingTop:"1.25rem",borderTop:`1px solid ${S.warm}`}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:".85rem",color:S.muted,marginBottom:".4rem"}}><span>Subtotal</span><span>₹{total.toLocaleString()}</span></div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:".85rem",color:S.muted,marginBottom:".4rem"}}><span>Shipping</span><span style={{color:S.green}}>{total>=2000?"Free":"₹150"}</span></div>
            <div style={{display:"flex",justifyContent:"space-between",fontWeight:600,fontSize:"1rem",marginBottom:"1.25rem",paddingTop:".6rem",borderTop:`1px solid ${S.warm}`}}><span>Total</span><span>₹{(total+(total<2000?150:0)).toLocaleString()}</span></div>
            <button onClick={()=>{onClose();setPage("Checkout");}} style={{width:"100%",background:S.ink,color:"white",border:"none",padding:".85rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".9rem",fontWeight:500,cursor:"pointer",marginBottom:".6rem"}}>
              Proceed to Checkout →
            </button>
            <button onClick={onClose} style={{width:"100%",background:"transparent",color:S.muted,border:"none",padding:".6rem",fontFamily:S.ffBody,fontSize:".82rem",cursor:"pointer",textDecoration:"underline"}}>Continue Shopping</button>
          </div>
        )}
      </div>
    </>
  );
}

// ─── CHECKOUT PAGE ───────────────────────────────────
function CheckoutPage({cart,onPlaceOrder}){
  const [step,setStep]=useState(1);
  const [info,setInfo]=useState({fname:"",lname:"",email:"",phone:"",address:"",city:"",state:"",pin:"",country:"India"});
  const [payment,setPayment]=useState({method:"card",card:"",expiry:"",cvv:"",upi:""});
  const subtotal=cart.reduce((s,x)=>s+x.price*x.qty,0);
  const shipping=subtotal>=2000?0:150;
  const total=subtotal+shipping;
  const updateInfo=k=>e=>setInfo(f=>({...f,[k]:e.target.value}));
  const updatePay=k=>e=>setPayment(f=>({...f,[k]:e.target.value}));
  const validateStep1=()=>info.fname&&info.email&&info.phone&&info.address&&info.city&&info.pin;
  const validateStep2=()=>{
    if(payment.method==="card")return payment.card.length>=16&&payment.expiry&&payment.cvv.length>=3;
    if(payment.method==="upi")return payment.upi.includes("@");
    return true;
  };
  const inputStyle={width:"100%",padding:".6rem .9rem",border:`1px solid ${S.warm}`,borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem",background:S.cream,boxSizing:"border-box"};
  const labelStyle={display:"block",fontSize:".75rem",color:S.muted,marginBottom:".3rem",textTransform:"uppercase",letterSpacing:.5};

  if(step===4) return(
    <div style={{minHeight:"60vh",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:S.ffBody,padding:"2rem"}}>
      <div style={{textAlign:"center",maxWidth:480}}>
        <div style={{fontSize:"4rem",marginBottom:"1rem"}}>🎉</div>
        <h2 style={{fontFamily:S.ffHead,fontSize:"2rem",marginBottom:"1rem"}}>Order Placed!</h2>
        <p style={{color:S.muted,lineHeight:1.8,marginBottom:".75rem",fontSize:".95rem"}}>
          Thank you for shopping with Nestled. Your order <strong>#{Math.floor(Math.random()*90000+10000)}</strong> has been confirmed.
        </p>
        <p style={{color:S.muted,fontSize:".875rem",marginBottom:"2rem"}}>Estimated delivery: <strong>5–7 business days.</strong></p>
        <div style={{background:S.soft,borderRadius:12,padding:"1.5rem",marginBottom:"2rem",border:`1px solid ${S.warm}`}}>
          {cart.map(item=>(
            <div key={item.id} style={{display:"flex",justifyContent:"space-between",fontSize:".85rem",marginBottom:".5rem",color:S.muted}}>
              <span>{item.name} × {item.qty}</span><span>₹{(item.price*item.qty).toLocaleString()}</span>
            </div>
          ))}
          <div style={{borderTop:`1px solid ${S.warm}`,paddingTop:".75rem",marginTop:".75rem",display:"flex",justifyContent:"space-between",fontWeight:600}}>
            <span>Total Paid</span><span>₹{total.toLocaleString()}</span>
          </div>
        </div>
        <button onClick={onPlaceOrder} style={{background:S.ink,color:"white",border:"none",padding:".8rem 2rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem",fontWeight:500,cursor:"pointer"}}>Back to Shop</button>
      </div>
    </div>
  );

  return(
    <div style={{padding:"2.5rem",fontFamily:S.ffBody,maxWidth:1000,margin:"0 auto"}}>
      <h1 style={{fontFamily:S.ffHead,fontSize:"2rem",marginBottom:"2rem"}}>Checkout</h1>
      <div style={{display:"flex",gap:"0",marginBottom:"2.5rem"}}>
        {["Delivery","Payment","Review"].map((s,i)=>(
          <div key={s} style={{display:"flex",alignItems:"center",flex:1}}>
            <div style={{display:"flex",alignItems:"center",gap:".6rem"}}>
              <div style={{width:28,height:28,borderRadius:"50%",background:step>i+1?S.green:step===i+1?S.ink:S.warm,color:step>=i+1?"white":S.muted,display:"flex",alignItems:"center",justifyContent:"center",fontSize:".78rem",fontWeight:600,flexShrink:0}}>{step>i+1?"✓":i+1}</div>
              <span style={{fontSize:".82rem",fontWeight:step===i+1?600:400,color:step===i+1?S.ink:S.muted}}>{s}</span>
            </div>
            {i<2&&<div style={{flex:1,height:1,background:S.warm,margin:"0 .75rem"}}/>}
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:"2.5rem",alignItems:"start"}}>
        <div style={{background:S.white,borderRadius:12,border:`1px solid ${S.warm}`,padding:"2rem"}}>
          {step===1&&(<>
            <h3 style={{fontFamily:S.ffHead,fontSize:"1.2rem",marginBottom:"1.5rem"}}>Delivery Information</h3>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"}}>
              <div><label style={labelStyle}>First Name *</label><input value={info.fname} onChange={updateInfo("fname")} placeholder="Priya" style={inputStyle}/></div>
              <div><label style={labelStyle}>Last Name</label><input value={info.lname} onChange={updateInfo("lname")} placeholder="Kumar" style={inputStyle}/></div>
            </div>
            <div style={{marginBottom:"1rem"}}><label style={labelStyle}>Email *</label><input type="email" value={info.email} onChange={updateInfo("email")} placeholder="priya@email.com" style={inputStyle}/></div>
            <div style={{marginBottom:"1rem"}}><label style={labelStyle}>Phone *</label><input value={info.phone} onChange={updateInfo("phone")} placeholder="+91 98765 43210" style={inputStyle}/></div>
            <div style={{marginBottom:"1rem"}}><label style={labelStyle}>Address *</label><input value={info.address} onChange={updateInfo("address")} placeholder="Street address, apartment..." style={inputStyle}/></div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"}}>
              <div><label style={labelStyle}>City *</label><input value={info.city} onChange={updateInfo("city")} placeholder="Bangalore" style={inputStyle}/></div>
              <div><label style={labelStyle}>PIN Code *</label><input value={info.pin} onChange={updateInfo("pin")} placeholder="560001" style={inputStyle}/></div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1.5rem"}}>
              <div><label style={labelStyle}>State</label><input value={info.state} onChange={updateInfo("state")} placeholder="Karnataka" style={inputStyle}/></div>
              <div><label style={labelStyle}>Country</label><input value={info.country} onChange={updateInfo("country")} style={inputStyle}/></div>
            </div>
            <button onClick={()=>validateStep1()?setStep(2):alert("Please fill in all required fields")} style={{width:"100%",background:S.ink,color:"white",border:"none",padding:".8rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem",fontWeight:500,cursor:"pointer"}}>Continue to Payment →</button>
          </>)}
          {step===2&&(<>
            <h3 style={{fontFamily:S.ffHead,fontSize:"1.2rem",marginBottom:"1.5rem"}}>Payment Method</h3>
            <div style={{display:"flex",gap:".75rem",marginBottom:"1.5rem"}}>
              {[["card","💳 Card"],["upi","📱 UPI"],["cod","🚚 Cash on Delivery"]].map(([val,label])=>(
                <button key={val} onClick={()=>setPayment(f=>({...f,method:val}))} style={{flex:1,padding:".65rem",border:`2px solid ${payment.method===val?S.ink:S.warm}`,borderRadius:8,background:payment.method===val?S.soft:"white",fontFamily:S.ffBody,fontSize:".8rem",cursor:"pointer",fontWeight:payment.method===val?600:400}}>{label}</button>
              ))}
            </div>
            {payment.method==="card"&&(<>
              <div style={{marginBottom:"1rem"}}><label style={labelStyle}>Card Number</label><input value={payment.card} onChange={updatePay("card")} placeholder="1234 5678 9012 3456" maxLength={16} style={inputStyle}/></div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1.5rem"}}>
                <div><label style={labelStyle}>Expiry (MM/YY)</label><input value={payment.expiry} onChange={updatePay("expiry")} placeholder="12/27" style={inputStyle}/></div>
                <div><label style={labelStyle}>CVV</label><input value={payment.cvv} onChange={updatePay("cvv")} placeholder="•••" maxLength={4} style={inputStyle}/></div>
              </div>
            </>)}
            {payment.method==="upi"&&(<div style={{marginBottom:"1.5rem"}}><label style={labelStyle}>UPI ID</label><input value={payment.upi} onChange={updatePay("upi")} placeholder="yourname@upi" style={inputStyle}/></div>)}
            {payment.method==="cod"&&(<div style={{background:S.soft,borderRadius:8,padding:"1rem",marginBottom:"1.5rem",fontSize:".85rem",color:S.muted,lineHeight:1.7}}>Pay when your order arrives. Our delivery partner will collect ₹{total.toLocaleString()} at the door.</div>)}
            <div style={{display:"flex",gap:"1rem"}}>
              <button onClick={()=>setStep(1)} style={{flex:1,background:"transparent",color:S.muted,border:`1px solid ${S.warm}`,padding:".8rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem",cursor:"pointer"}}>← Back</button>
              <button onClick={()=>validateStep2()?setStep(3):alert("Please complete payment details")} style={{flex:2,background:S.ink,color:"white",border:"none",padding:".8rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem",fontWeight:500,cursor:"pointer"}}>Review Order →</button>
            </div>
          </>)}
          {step===3&&(<>
            <h3 style={{fontFamily:S.ffHead,fontSize:"1.2rem",marginBottom:"1.5rem"}}>Review & Place Order</h3>
            <div style={{background:S.soft,borderRadius:8,padding:"1rem",marginBottom:"1rem",fontSize:".85rem"}}>
              <div style={{fontWeight:600,marginBottom:".5rem",fontSize:".8rem",textTransform:"uppercase",letterSpacing:.5,color:S.muted}}>Delivering to</div>
              <div>{info.fname} {info.lname}</div>
              <div style={{color:S.muted}}>{info.address}, {info.city} {info.pin}</div>
              <div style={{color:S.muted}}>{info.phone} · {info.email}</div>
            </div>
            <div style={{background:S.soft,borderRadius:8,padding:"1rem",marginBottom:"1.5rem",fontSize:".85rem"}}>
              <div style={{fontWeight:600,marginBottom:".5rem",fontSize:".8rem",textTransform:"uppercase",letterSpacing:.5,color:S.muted}}>Payment</div>
              <div>{payment.method==="card"?`Card ending in ${payment.card.slice(-4)}`:payment.method==="upi"?`UPI: ${payment.upi}`:"Cash on Delivery"}</div>
            </div>
            <div style={{display:"flex",gap:"1rem"}}>
              <button onClick={()=>setStep(2)} style={{flex:1,background:"transparent",color:S.muted,border:`1px solid ${S.warm}`,padding:".8rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".875rem",cursor:"pointer"}}>← Back</button>
              <button onClick={()=>setStep(4)} style={{flex:2,background:S.green,color:"white",border:"none",padding:".8rem",borderRadius:4,fontFamily:S.ffBody,fontSize:".9rem",fontWeight:600,cursor:"pointer"}}>✓ Place Order — ₹{total.toLocaleString()}</button>
            </div>
          </>)}
        </div>
        <div style={{background:S.soft,borderRadius:12,border:`1px solid ${S.warm}`,padding:"1.75rem",position:"sticky",top:80}}>
          <h4 style={{fontFamily:S.ffHead,fontSize:"1.1rem",marginBottom:"1.25rem"}}>Order Summary</h4>
          <div style={{maxHeight:280,overflowY:"auto"}}>
            {cart.map(item=>(
              <div key={item.id} style={{display:"flex",gap:".75rem",marginBottom:".85rem",alignItems:"center"}}>
                <div style={{width:48,height:48,borderRadius:8,overflow:"hidden",flexShrink:0,border:`1px solid ${S.warm}`}}>
                  <img src={item.img} alt={item.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:".82rem",fontWeight:500}}>{item.name}</div>
                  <div style={{fontSize:".75rem",color:S.muted}}>Qty: {item.qty}</div>
                </div>
                <div style={{fontSize:".85rem",fontWeight:600}}>₹{(item.price*item.qty).toLocaleString()}</div>
              </div>
            ))}
          </div>
          <div style={{borderTop:`1px solid ${S.warm}`,paddingTop:"1rem",marginTop:".5rem"}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:".83rem",color:S.muted,marginBottom:".4rem"}}><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:".83rem",marginBottom:".4rem"}}><span style={{color:S.muted}}>Shipping</span><span style={{color:shipping===0?S.green:S.ink}}>{shipping===0?"Free":"₹150"}</span></div>
            {shipping>0&&<div style={{fontSize:".72rem",color:S.muted,marginBottom:".4rem"}}>Add ₹{(2000-subtotal).toLocaleString()} more for free shipping</div>}
            <div style={{display:"flex",justifyContent:"space-between",fontWeight:700,fontSize:"1rem",paddingTop:".75rem",borderTop:`1px solid ${S.warm}`,marginTop:".4rem"}}><span>Total</span><span style={{color:S.accent}}>₹{total.toLocaleString()}</span></div>
          </div>
          <div style={{marginTop:"1rem",padding:".75rem",background:S.white,borderRadius:8,border:`1px solid ${S.warm}`,fontSize:".75rem",color:S.muted,lineHeight:1.6}}>
            🔒 Secured by 256-bit SSL encryption. Your payment info is never stored.
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── FOOTER ──────────────────────────────────────────
function Footer({setPage}){
  return(
    <>
      <footer style={{background:S.soft,padding:"3rem 2.5rem",display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:"2rem",borderTop:`1px solid ${S.warm}`,fontFamily:S.ffBody}}>
        <div>
          <div style={{fontFamily:S.ffHead,fontSize:"1.4rem",marginBottom:".75rem",cursor:"pointer"}} onClick={()=>setPage("Home")}>
            nest<span style={{color:S.accent,fontStyle:"italic"}}>led</span>
          </div>
          <p style={{fontSize:".82rem",color:S.muted,maxWidth:220,lineHeight:1.8}}>Home goods that carry a bit of the maker's hands. Found, tested, loved.</p>
          <div style={{display:"flex",gap:".5rem",marginTop:"1rem"}}>
            {["📘","📸","🐦","▶️"].map((icon,i)=>(
              <div key={i} style={{width:32,height:32,background:S.warm,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:".85rem"}}>{icon}</div>
            ))}
          </div>
        </div>
        {[["Shop",["Lighting","Textiles","Ceramics","Botanicals","Furniture","Sale"]],["Company",["Our Story","Sustainability","Press","Careers"]],["Help",["Shipping Info","Returns","FAQ","Contact us"]]].map(([title,links])=>(
          <div key={title}>
            <h5 style={{fontSize:".75rem",textTransform:"uppercase",letterSpacing:"1px",color:S.muted,marginBottom:".85rem"}}>{title}</h5>
            <ul style={{listStyle:"none",padding:0}}>
              {links.map(l=><li key={l} style={{marginBottom:".4rem"}}><span onClick={()=>setPage(title==="Help"&&l==="Contact us"?"Contact":"Shop")} style={{color:S.muted,fontSize:".83rem",cursor:"pointer"}}>{l}</span></li>)}
            </ul>
          </div>
        ))}
      </footer>
      <div style={{background:S.soft,padding:".85rem 2.5rem",borderTop:`1px solid ${S.warm}`,display:"flex",justifyContent:"space-between",fontFamily:S.ffBody,fontSize:".76rem",color:S.muted}}>
        <span>© 2025 Nestled. Made with care.</span>
        <span>Privacy Policy · Terms of Service · Sitemap</span>
      </div>
    </>
  );
}

// ─── APP ─────────────────────────────────────────────
export default function App(){
  const [page,setPage]=useState("Home");
  const [cart,setCart]=useState([]);
  const [cartOpen,setCartOpen]=useState(false);
  const [wishlist,setWishlist]=useState([]);
  const [toast,setToast]=useState("");

  const showToast=msg=>{setToast(msg);setTimeout(()=>setToast(""),2800);};

  const addToCart=product=>{
    setCart(prev=>{
      const exists=prev.find(x=>x.id===product.id);
      return exists?prev.map(x=>x.id===product.id?{...x,qty:x.qty+1}:x):[...prev,{...product,qty:1}];
    });
    showToast(`${product.name} added to your bag ✓`);
  };

  const updateQty=(id,qty)=>{
    if(qty<=0)setCart(prev=>prev.filter(x=>x.id!==id));
    else setCart(prev=>prev.map(x=>x.id===id?{...x,qty}:x));
  };

  const removeFromCart=id=>setCart(prev=>prev.filter(x=>x.id!==id));

  const toggleWish=id=>{
    setWishlist(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
    showToast(wishlist.includes(id)?"Removed from wishlist":"Added to wishlist ♥");
  };

  const cartCount=cart.reduce((s,x)=>s+x.qty,0);

  const renderPage=()=>{
    if(page==="Checkout") return<CheckoutPage cart={cart} onPlaceOrder={()=>{setCart([]);setPage("Shop");}}/>;
    return(
      <>
        {page==="Home"&&<HomePage setPage={setPage} products={PRODUCTS} onAdd={addToCart} wishlist={wishlist} toggleWish={toggleWish} showToast={showToast}/>}
        {page==="Shop"&&<ShopPage products={PRODUCTS} onAdd={addToCart} wishlist={wishlist} toggleWish={toggleWish}/>}
        {page==="Rooms"&&<RoomsPage setPage={setPage}/>}
        {page==="About"&&<AboutPage/>}
        {page==="Contact"&&<ContactPage showToast={showToast}/>}
        {page==="Wishlist"&&<WishlistPage products={PRODUCTS} wishlist={wishlist} toggleWish={toggleWish} onAdd={addToCart}/>}
        <Footer setPage={setPage}/>
      </>
    );
  };

  return(
    <div style={{minHeight:"100vh",fontFamily:S.ffBody,background:S.cream}}>
      {page!=="Checkout"&&<Nav page={page} setPage={setPage} cartCount={cartCount} onCartOpen={()=>setCartOpen(true)} wishCount={wishlist.length}/>}
      {page==="Checkout"&&(
        <nav style={{background:S.white,borderBottom:`1px solid ${S.warm}`,padding:"0 2.5rem",display:"flex",alignItems:"center",height:64,fontFamily:S.ffBody}}>
          <div style={{fontFamily:S.ffHead,fontSize:"1.4rem",cursor:"pointer"}} onClick={()=>setPage("Shop")}>← Back to shop</div>
        </nav>
      )}
      {renderPage()}
      <CartDrawer cart={cart} isOpen={cartOpen} onClose={()=>setCartOpen(false)} onUpdateQty={updateQty} onRemove={removeFromCart} setPage={setPage}/>
      <Toast msg={toast}/>
    </div>
  );
}

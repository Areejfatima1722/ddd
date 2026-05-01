"use client";
import { useState } from "react";

export default function Page(){
  const [page,setPage]=useState("home");

  const img={
    home:"/images/home.jpg",
    shop:"https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da",
    cart:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
    about:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  const Header=()=>(
    <nav className="flex justify-between p-4 bg-black text-white">
      <h1>Shop</h1>
      <div className="flex gap-6">
        {["home","shop","cart","about","contact"].map(p=>(
          <button key={p} onClick={()=>setPage(p)}>{p}</button>
        ))}
      </div>
    </nav>
  );

  const Card=({title,img}:any)=>(
    <div className="bg-white p-4 rounded shadow text-center hover:scale-105 transition">
      <img src={img} className="h-40 w-full object-cover mb-2"/>
      <h3>{title}</h3>
    </div>
  );

  return(
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />

      <div className="flex-1 p-6">
        {page==="home" && (
          <div className="h-[50vh] bg-cover rounded flex items-center justify-center text-black"
            style={{backgroundImage:`url(${img.home})`}}>
            <h1>Welcome Store</h1>
          </div>
        )}

        {page==="shop" && (
          <div className="grid md:grid-cols-3 gap-4">
            <Card title="Shoes" img={img.shop}/>
            <Card title="Watch" img={img.shop}/>
            <Card title="Bag" img={img.shop}/>
          </div>
        )}

        {page==="cart" && <Card title="Your Cart" img={img.cart}/>}
        {page==="about" && <Card title="About Store" img={img.about}/>}
        {page==="contact" && <Card title="Contact" img={img.contact}/>}
      </div>

      <footer className="text-center p-4 bg-black text-white mt-auto">© 2026</footer>
    </div>
  );
}
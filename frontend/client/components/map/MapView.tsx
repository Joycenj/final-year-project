import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import L from "leaflet";

// Fix Leaflet marker icons via CDN (works well with Next.js)
(function fixLeafletIcons(){
  // @ts-ignore
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl:"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
    iconUrl:"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
    shadowUrl:"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  });
})();

const MapContainer = dynamic(()=>import("react-leaflet").then(m=>m.MapContainer), { ssr:false });
const TileLayer    = dynamic(()=>import("react-leaflet").then(m=>m.TileLayer), { ssr:false });
const Marker       = dynamic(()=>import("react-leaflet").then(m=>m.Marker), { ssr:false });
const Popup        = dynamic(()=>import("react-leaflet").then(m=>m.Popup),   { ssr:false });

type Facility={ id:number|string; name:string; latitude:number; longitude:number; address?:string; type?:string; distance_km?:number; };
const API = process.env.NEXT_PUBLIC_API_BASE ?? "http://127.0.0.1:8000";

export default function MapView(){
  const [center,setCenter]=useState<[number,number]>([4.0511, 9.7679]); // Douala default
  const [facilities,setFacilities]=useState<Facility[]>([]);

  useEffect(()=>{ const go=async()=>{
    const fetchNearby=(la:number,ln:number)=>doFetch(la,ln).catch(()=>{});
    if(typeof window==="undefined"||!navigator.geolocation) return fetchNearby(center[0],center[1]);
    navigator.geolocation.getCurrentPosition(
      p=>{ const {latitude,longitude}=p.coords; setCenter([latitude,longitude]); fetchNearby(latitude,longitude); },
      ()=>fetchNearby(center[0],center[1]), { enableHighAccuracy:true, timeout:8000, maximumAge:0 }
    );
  }; go(); // eslint-disable-next-line
  },[]);

  async function doFetch(lat:number,lng:number){
    try{
      const r = await fetch(`${API}/api/facilities/nearby?lat=${lat}&lng=${lng}&radius=5`);
      if(!r.ok) throw new Error("API error");
      const data = await r.json();
      setFacilities(Array.isArray(data)? data : (data.results ?? []));
    }catch{
      // fallback demo pin so map still renders
      setFacilities([{ id:"demo", name:"Demo Pharmacy", latitude:center[0], longitude:center[1], type:"pharmacy" }]);
    }
  }

  return (
    <div className="map-wrap">
      <MapContainer center={center} zoom={13} style={{height:"70vh", width:"100%"}} scrollWheelZoom>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        />
        {facilities.map(f=>(
          <Marker key={String(f.id)} position={[f.latitude,f.longitude]}>
            <Popup><strong>{f.name}</strong><br/>{f.type ?? "facility"}<br/>{f.address ?? ""}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

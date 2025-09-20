import dynamic from "next/dynamic";
const MapView = dynamic(()=>import("../components/map/MapView"), { ssr:false });

export default function MapPage(){
  return (
    <main className="container">
      <h1 className="title">Nearby Healthcare Facilities</h1>
      <MapView/>
    </main>
  );
}

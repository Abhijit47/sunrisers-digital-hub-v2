import { Card } from "@/components/ui/card";
import { Map, MapControls } from "@/components/ui/map";

export default function LocationMap() {
  return (
    <Card className="h-full w-full p-0 overflow-hidden">
      <Map center={[-74.006, 40.7128]} zoom={11} theme="light">
        <MapControls />
      </Map>
    </Card>
  );
}

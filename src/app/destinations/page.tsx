import DestinationCard from "@/components/home/DestinationCard";
import { Destinations } from "@/types";

const DestinationsPage = async () => {
  const res = await fetch("http://localhost:5000/destinations");
  const destinations: Destinations = await res.json();
  return (
    <div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {destinations.map((destination) => (
          <DestinationCard key={destination.name} destination={destination} />
        ))}
      </div>
    </div>
  );
};

export default DestinationsPage;

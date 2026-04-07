//display list of all parking garages

import { useGetParkingDataQuery } from "@/store/api/parkingApi";

// list data = name, isOpen, availableSpaces, address,
// list filters = search, sort by name or amount available spaces

// bonus set favorite (which stays on top of the list)

//parking detail data = name, description, openingHours, website, operator, isLez, type bonus (googleMap)

function Parking() {
	const { data, error, isLoading } = useGetParkingDataQuery(undefined, {
		pollingInterval: 30000,
	});

	console.log({ data });
	if (error) return <div>Something went wrong</div>;

	return <div>Parking</div>;
}

export default Parking;

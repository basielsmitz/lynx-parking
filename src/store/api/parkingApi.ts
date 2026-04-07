import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// list data = name, isOpen, availableSpaces, address,
// list filters = search, sort by name or amount available spaces

// bonus set favorite (which stays on top of the list)

//parking detail data = name, description, openingHours, website, operator, isLez, type bonus (googleMap)

export type ParkingType = {
	id: string;
	name: string;
	isOpen: boolean;
	availableSpaces: number;
	totalSpaces: number;
	description: string;
	hours: string;
	website: string;
	operator: string;
	type: string;
	isLEZ: boolean;
	address?: string;
};

type ResponseType = {
	records: Array<{
		recordid: string;
		fields: {
			name?: string;
			isopennow: boolean;
			availablecapacity: number;
			totalcapacity: number;
			description?: string;
			openingtimesdescription?: string;
			id?: string;
			type: string;
			operatorinformation?: string;
			categorie?: string;
			locationanddimension: string;
			location?: [number, number]; // or whatever the API actually returns
		};
	}>;
};

export const parkingApi = createApi({
	reducerPath: "parkingApi",
	baseQuery: fetchBaseQuery({
		baseUrl: "https://gent.opendatasoft.com/api/records/1.0/search/",
	}),
	endpoints: (builder) => ({
		getParkingData: builder.query({
			query: () => ({
				url: "",
				params: {
					dataset: "bezetting-parkeergarages-real-time",
				},
			}),

			transformResponse: (response: ResponseType): ParkingType[] => {
				return response.records.map((record) => {
					const fields = record.fields;
					const id = record.recordid;
					let { roadName: address } = JSON.parse(fields.locationanddimension);
					if (address === "?") address = undefined;
					const isLEZ = fields.categorie === "parking in LEZ";

					return {
						isOpen: !!fields.isopennow,
						availableSpaces: fields.availablecapacity ?? 0,
						totalSpaces: fields.totalcapacity ?? 0,
						id: id ?? "",
						name: fields.name ?? "",
						type: fields.type ?? "",
						description: fields.description ?? "",
						hours: fields.openingtimesdescription ?? "",
						website: fields.id ?? "",
						operator: fields.operatorinformation ?? "",
						isLEZ: isLEZ ?? false,
						address: address ?? "",
					};
				});
			},
		}),
	}),
});

export const { useGetParkingDataQuery } = parkingApi;

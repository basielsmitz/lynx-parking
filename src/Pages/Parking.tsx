//display list of all parking garages

import {
	Button,
	Card,
	Checkbox,
	CloseButton,
	DataList,
	Dialog,
	Field,
	Input,
	Portal,
} from "@chakra-ui/react";
import { useDebounce } from "@uidotdev/usehooks";
import { useState } from "react";
import { useGetParkingDataQuery } from "@/store/api/parkingApi";

// list data = name, isOpen, availableSpaces, address,
// list filters = search, sort by name or amount available spaces

// bonus set favorite (which stays on top of the list)

//parking detail data = name, description, openingHours, website, operator, isLez, type bonus (googleMap)

function Parking() {
	const { data, error } = useGetParkingDataQuery(undefined, {
		pollingInterval: 30000,
	});
	const [searchTerm, setSearchTerm] = useState("");
	const [isDesc, setIsDesc] = useState(true);
	const [isSortByName, setIsSortByName] = useState(true);

	const debouncedSearchTerm = useDebounce(searchTerm, 300);

	if (error) return <div>Something went wrong</div>;
	if (!data?.length) return <div>No parking</div>;

	let filteredData = data;

	if (debouncedSearchTerm.length) {
		filteredData = data?.filter((element) =>
			element?.name
				?.trim()
				.toLowerCase()
				.includes(debouncedSearchTerm.trim().toLowerCase()),
		);
	}

	const sortedData = filteredData
		? [...filteredData].sort((a, b) => {
				if (isSortByName && a.name && b.name) {
					if (isDesc) return b.name.localeCompare(a.name);
					return a.name.localeCompare(b.name);
				} else {
					if (isDesc) return b.availableSpaces - a.availableSpaces;
					return a.availableSpaces - b.availableSpaces;
				}
			})
		: [];

	return (
		<div className="parkingContainer">
			<div className="optionsContainer">
				<Field.Root>
					<Field.Label>
						Search
						<Field.RequiredIndicator />
					</Field.Label>
					<Input
						name="searchTerm"
						value={searchTerm || ""}
						onChange={(e) => setSearchTerm(e.target.value)}
					/>
				</Field.Root>
				<Checkbox.Root
					checked={isSortByName}
					onCheckedChange={(e) => setIsSortByName(!!e.checked)}
				>
					<Checkbox.HiddenInput />
					<Checkbox.Control />
					<Checkbox.Label>ByName</Checkbox.Label>
				</Checkbox.Root>
				<Checkbox.Root
					checked={!isSortByName}
					onCheckedChange={(e) => setIsSortByName(!e.checked)}
				>
					<Checkbox.HiddenInput />
					<Checkbox.Control />
					<Checkbox.Label>by available</Checkbox.Label>
				</Checkbox.Root>
				<Checkbox.Root
					checked={isDesc}
					onCheckedChange={(e) => setIsDesc(!!e.checked)}
				>
					<Checkbox.HiddenInput />
					<Checkbox.Control />
					<Checkbox.Label>Descending</Checkbox.Label>
				</Checkbox.Root>
				<Checkbox.Root
					checked={!isDesc}
					onCheckedChange={(e) => setIsDesc(!e.checked)}
				>
					<Checkbox.HiddenInput />
					<Checkbox.Control />
					<Checkbox.Label>Ascending</Checkbox.Label>
				</Checkbox.Root>
			</div>
			<div className="dataContainer">
				{sortedData.map((parking) => (
					<Card.Root key={parking.id}>
						<Card.Header>
							{parking.name} - {parking.isOpen ? "Open" : "Gesloten"}
						</Card.Header>
						<Card.Body>
							<DataList.Root orientation="horizontal">
								<DataList.Item>
									<DataList.ItemLabel>Vrije plaatsen:</DataList.ItemLabel>
									<DataList.ItemValue>
										{parking.availableSpaces}
									</DataList.ItemValue>
								</DataList.Item>
								{parking.address && (
									<DataList.Item>
										<DataList.ItemLabel>Address:</DataList.ItemLabel>
										<DataList.ItemValue>{parking.address}</DataList.ItemValue>
									</DataList.Item>
								)}
							</DataList.Root>
						</Card.Body>
						<Card.Footer>
							<Dialog.Root scrollBehavior="inside" size="lg">
								<Dialog.Trigger asChild>
									<Button variant="outline">Details</Button>
								</Dialog.Trigger>
								<Portal>
									<Dialog.Backdrop />
									<Dialog.Positioner>
										<Dialog.Content>
											<Dialog.Header>
												<Dialog.Title>{parking.name}</Dialog.Title>
											</Dialog.Header>
											<Dialog.CloseTrigger asChild>
												<CloseButton size="sm" />
											</Dialog.CloseTrigger>
											<Dialog.Body>
												<DataList.Root>
													{Object.entries(parking).map(([key, value]) => (
														<DataList.Item key={key}>
															<DataList.ItemLabel>{key}</DataList.ItemLabel>
															<DataList.ItemValue>
																{typeof value === "boolean"
																	? value
																		? "ja"
																		: "nee"
																	: value}
															</DataList.ItemValue>
														</DataList.Item>
													))}
												</DataList.Root>
											</Dialog.Body>
										</Dialog.Content>
									</Dialog.Positioner>
								</Portal>
							</Dialog.Root>
						</Card.Footer>
					</Card.Root>
				))}
			</div>
		</div>
	);
}

export default Parking;

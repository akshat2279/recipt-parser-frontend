import React from "react";
import { ILineItem } from "../../interfaces/receiptInterface";

interface ILineItemsTableProps {
	lineItems: ILineItem[];
	onChange: (lineItems: ILineItem[]) => void;
}

const LineItemsTable: React.FC<ILineItemsTableProps> = ({
	lineItems,
	onChange,
}) => {
	const handleItemChange = (
		index: number,
		field: keyof ILineItem,
		value: string | number
	) => {
		const updatedItems = [...lineItems];
		if (field === "amount") {
			updatedItems[index][field] = parseFloat(value as string) || 0;
		} else {
			updatedItems[index][field] = value as string;
		}
		onChange(updatedItems);
	};

	const handleAddItem = () => {
		const newItem: ILineItem = { name: "", amount: 0 };
		onChange([...lineItems, newItem]);
	};

	const handleDeleteItem = (index: number) => {
		const updatedItems = lineItems.filter((_, i) => i !== index);
		onChange(updatedItems);
	};

	return (
		<div>
			<div className="overflow-x-auto">
				<table className="w-full border-collapse">
					<thead>
						<tr className="border-b border-gray-200">
							<th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
								Item Name
							</th>
							<th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
								Amount
							</th>
							<th className="text-right py-3 px-4 text-sm font-semibold text-gray-900">
								Actions
							</th>
						</tr>
					</thead>
					<tbody>
						{lineItems.map((item, index) => (
							<tr key={index} className="border-b border-gray-100">
								<td className="py-3 px-4">
									<input
										type="text"
										value={item.name}
										onChange={(e) =>
											handleItemChange(index, "name", e.target.value)
										}
										placeholder="Item name"
										className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
									/>
								</td>
								<td className="py-3 px-4">
									<input
										type="number"
										value={item.amount}
										onChange={(e) =>
											handleItemChange(index, "amount", e.target.value)
										}
										step="0.01"
										placeholder="0.00"
										className="w-24 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
									/>
								</td>
								<td className="py-3 px-4 text-right">
									<button
										onClick={() => handleDeleteItem(index)}
										className="p-2 text-gray-500 hover:text-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
										disabled={lineItems.length === 1}
										title="Delete item"
									>
										<svg
											className="w-4 h-4"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
											/>
										</svg>
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			<button 
				onClick={handleAddItem} 
				className="mt-4 px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 transition-colors flex items-center gap-2"
			>
				<svg
					className="w-4 h-4"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M12 4v16m8-8H4"
					/>
				</svg>
				Add Item
			</button>
		</div>
	);
};

export default LineItemsTable;

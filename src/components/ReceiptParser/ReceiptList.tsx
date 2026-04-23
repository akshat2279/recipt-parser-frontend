import React, { useEffect, useState } from "react";
import { IReceipt } from "../../interfaces/receiptInterface";
import { getReceipts } from "../../services/receipt";

interface IReceiptListProps {
	refreshKey?: number;
}

const ReceiptList: React.FC<IReceiptListProps> = ({ refreshKey }) => {
	const [receipts, setReceipts] = useState<IReceipt[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetchReceipts();
	}, [refreshKey]);

	const fetchReceipts = async () => {
		try {
			const response = await getReceipts();
			if (response.success) {
				setReceipts(response.data || []);
			} else {
				setReceipts([]);
			}
		} catch (error) {
			setReceipts([]);
		} finally {
			setLoading(false);
		}
	};

	if (loading) {
		return (
			<div className="text-center py-8">
				<div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
			</div>
		);
	}

	if (receipts.length === 0) {
		return null;
	}

	return (
		<div className="space-y-2">
			{receipts.map((receipt, index) => (
				<div
					key={index}
					className="flex items-center justify-between px-4 py-3 bg-gray-50 border border-gray-200 rounded-md hover:bg-gray-100 transition-colors cursor-pointer"
				>
					<div className="flex-1">
						<p className="text-sm font-medium text-gray-900">
							{receipt.merchant}
						</p>
						<p className="text-xs text-gray-500">{receipt.date}</p>
					</div>
					<div className="text-right">
						<p className="text-sm font-semibold text-gray-900">
							${receipt.total.toFixed(2)}
						</p>
						<p className="text-xs text-gray-500">
							{receipt.lineItems.length} items
						</p>
					</div>
				</div>
			))}
		</div>
	);
};

export default ReceiptList;

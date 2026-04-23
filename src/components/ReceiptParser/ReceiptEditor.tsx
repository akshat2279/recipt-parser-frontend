import React from "react";
import { IReceipt, ILineItem } from "../../interfaces/receiptInterface";
import LineItemsTable from "./LineItemsTable";

interface IReceiptEditorProps {
	receipt: IReceipt;
	onChange: (receipt: IReceipt) => void;
	errors?: {
		merchant?: string;
		date?: string;
		total?: string;
		lineItems?: string;
	};
}

const ReceiptEditor: React.FC<IReceiptEditorProps> = ({ receipt, onChange, errors = {} }) => {
	const handleMerchantChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		onChange({ ...receipt, merchant: e.target.value });
	};

	const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		onChange({ ...receipt, date: e.target.value });
	};

	const handleTotalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		onChange({ ...receipt, total: parseFloat(e.target.value) || 0 });
	};

	const handleLineItemsChange = (lineItems: ILineItem[]) => {
		onChange({ ...receipt, lineItems });
	};

	const calculateTotal = () => {
		const total = parseFloat(receipt.lineItems.reduce((sum, item) => sum + item.amount, 0).toFixed(2));
		onChange({ ...receipt, total });
	};

	// Check if total matches sum of line items
	const lineItemsSum = parseFloat(receipt.lineItems.reduce((sum, item) => sum + item.amount, 0).toFixed(2));
	const hasMathDiscrepancy = receipt.total > 0 && lineItemsSum > 0 && Math.abs(receipt.total - lineItemsSum) > 0.01;

	return (
		<div className="border border-gray-200 rounded-lg p-6 bg-white">
			<h2 className="text-lg font-semibold text-gray-900 mb-4">Receipt Details</h2>

			{/* Confidence Score Badge/Banner */}
			{receipt.confidenceScore !== undefined && (
				<div className="mb-4">
					{receipt.confidenceScore > 0.9 ? (
						<div className="flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 rounded-md">
							<svg
								className="w-4 h-4 text-green-600"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
								/>
							</svg>
							<span className="text-sm font-medium text-green-800">
								AI Verified
							</span>
						</div>
					) : receipt.confidenceScore < 0.8 ? (
						<div className="flex items-center gap-2 px-3 py-2 bg-yellow-50 border border-yellow-200 rounded-md">
							<svg
								className="w-4 h-4 text-yellow-600"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
								/>
							</svg>
							<span className="text-sm text-yellow-800">
								The image quality was low. Please audit all fields carefully.
							</span>
						</div>
					) : null}
				</div>
			)}

			<div className="mb-4">
				<label htmlFor="merchant" className="block text-sm font-medium text-gray-700 mb-2">
					Merchant
				</label>
				<input
					id="merchant"
					type="text"
					value={receipt.merchant}
					onChange={handleMerchantChange}
					placeholder="Enter merchant name"
					autoComplete="off"
					spellCheck="false"
					className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
						errors.merchant ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-black"
					}`}
				/>
				{errors.merchant && (
					<p className="mt-1 text-xs text-red-600">{errors.merchant}</p>
				)}
			</div>

			<div className="mb-4">
				<label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
					Date
				</label>
				<input
					id="date"
					type="text"
					value={receipt.date}
					onChange={handleDateChange}
					placeholder="Enter date"
					autoComplete="off"
					spellCheck="false"
					className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
						errors.date ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-black"
					}`}
				/>
				{errors.date && (
					<p className="mt-1 text-xs text-red-600">{errors.date}</p>
				)}
			</div>

			<div className="mb-4">
				<h3 className="text-base font-semibold text-gray-900 mb-3">Line Items</h3>
				<LineItemsTable
					lineItems={receipt.lineItems}
					onChange={handleLineItemsChange}
				/>
				{errors.lineItems && (
					<p className="mt-1 text-xs text-red-600">{errors.lineItems}</p>
				)}
			</div>

			<div className="mb-3">
				<div className="flex items-center gap-3">
					<div className="flex-1">
						<label htmlFor="total" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
							Total
							{hasMathDiscrepancy && (
								<span className="text-yellow-500" title="Total doesn't match sum of line items">
									<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
									</svg>
								</span>
							)}
						</label>
						<input
							id="total"
							type="number"
							value={receipt.total}
							onChange={handleTotalChange}
							step="0.01"
							className={`w-full px-3 py-2 border rounded-md text-lg font-semibold focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
								errors.total ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-black"
							}`}
						/>
						{hasMathDiscrepancy && (
							<p className="mt-1 text-xs text-yellow-600">
								Total (${receipt.total.toFixed(2)}) doesn't match line items sum (${lineItemsSum.toFixed(2)}). Click "Calculate from Items" to fix.
							</p>
						)}
					</div>
					<button
						onClick={calculateTotal}
						className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 transition-colors mt-6"
					>
						Calculate from Items
					</button>
				</div>
			</div>
		</div>
	);
};

export default ReceiptEditor;

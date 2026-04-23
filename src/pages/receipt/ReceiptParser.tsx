import { useState } from "react";
import { IReceipt } from "../../interfaces/receiptInterface";
import { saveReceipt } from "../../services/receipt";
import { validateReceipt, validateMerchant, validateDate, validateTotal, validateLineItems } from "../../utils/validators";
import ReceiptUpload from "../../components/ReceiptParser/ReceiptUpload";
import ReceiptEditor from "../../components/ReceiptParser/ReceiptEditor";
import ReceiptList from "../../components/ReceiptParser/ReceiptList";
import Toast from "../../components/ReceiptParser/Toast";

const ReceiptParser = () => {
	const [receipt, setReceipt] = useState<IReceipt>({
		merchant: "",
		date: "",
		lineItems: [],
		total: 0,
		confidenceScore: undefined,
	});

	const [showForm, setShowForm] = useState(false);
	const [toast, setToast] = useState<{
		message: string;
		type: "success" | "error" | "info";
	} | null>(null);
	const [isSaving, setIsSaving] = useState(false);
	const [refreshKey, setRefreshKey] = useState(0);
	const [errors, setErrors] = useState<{
		merchant?: string;
		date?: string;
		total?: string;
		lineItems?: string;
	}>({});

	const showToast = (message: string, type: "success" | "error" | "info") => {
		setToast({ message, type });
	};

	const handleChange = (updatedReceipt: IReceipt) => {
		setReceipt(updatedReceipt);

		const merchantValidation = validateMerchant(updatedReceipt.merchant);
		setErrors(prev => ({
			...prev,
			merchant: merchantValidation.isValid ? undefined : merchantValidation.error
		}));

		const dateValidation = validateDate(updatedReceipt.date);
		setErrors(prev => ({
			...prev,
			date: dateValidation.isValid ? undefined : dateValidation.error
		}));

		const totalValidation = validateTotal(updatedReceipt.total);
		setErrors(prev => ({
			...prev,
			total: totalValidation.isValid ? undefined : totalValidation.error
		}));

	
		const lineItemsValidation = validateLineItems(updatedReceipt.lineItems);
		setErrors(prev => ({
			...prev,
			lineItems: lineItemsValidation.isValid ? undefined : lineItemsValidation.error
		}));
	};

	const handleReceiptData = (data: IReceipt) => {
		const calculatedTotal = data.lineItems.reduce((sum, item) => sum + item.amount, 0);
		const totalToUse = data.total > 0 ? data.total : parseFloat(calculatedTotal.toFixed(2));

		setReceipt({
			...data,
			total: totalToUse
		});
		setShowForm(true);
		showToast("Receipt uploaded successfully!", "success");
	};

	const handleError = (error: string) => {
		showToast(error, "error");
	};

	const handleShowForm = () => {
		setShowForm(true);
	};

	const handleBackToUpload = () => {
		setReceipt({
			merchant: "",
			date: "",
			lineItems: [],
			total: 0,
			confidenceScore: undefined,
		});
		setShowForm(false);
	};

	const handleSave = async () => {
		const validation = validateReceipt(receipt);
		if (!validation.isValid) {
			showToast(validation.error || "Validation failed", "error");
			return;
		}

		setIsSaving(true);
		try {
			const response = await saveReceipt(receipt);
			if (response.success) {
				showToast("Receipt saved successfully!", "success");
				setRefreshKey(prev => prev + 1);
				setTimeout(() => {
					setShowForm(false);
					setReceipt({
						merchant: "",
						date: "",
						lineItems: [],
						total: 0,
						confidenceScore: undefined,
					});
				}, 1500);
			} else {
				showToast(response.message || "Something went wrong", "error");
			}
		} catch (error: any) {
			showToast("Something went wrong", "error");
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<div className="min-h-screen bg-white relative overflow-hidden">
			{/* Main Upload Section */}
			<div className="flex items-center justify-center min-h-screen px-4 pb-80">
				<div className="w-full max-w-sm">
					<div className="text-center mb-8">
						<h1 className="text-2xl font-semibold text-gray-900 mb-2">
							Receipt Parser
						</h1>
						<p className="text-sm text-gray-500">
							Upload your receipt
						</p>
					</div>

					<ReceiptUpload
						onReceiptData={handleReceiptData}
						onError={handleError}
						onShowForm={handleShowForm}
					/>
				</div>
			</div>

			{/* Receipt List at Bottom */}
			<div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
				<div className="max-w-sm mx-auto px-4 py-3">
					<h3 className="text-sm font-semibold text-gray-900 mb-2">
						Recent Receipts
					</h3>
					<div className="max-h-48 overflow-y-auto">
						<ReceiptList refreshKey={refreshKey} />
					</div>
				</div>
			</div>

			{/* Slide-in Form Panel */}
			<div
				className={`fixed top-0 right-0 h-full w-full md:w-[500px] bg-white shadow-2xl transform transition-transform duration-500 ease-in-out z-50 ${
					showForm ? "translate-x-0" : "translate-x-full"
				}`}
			>
				<div className="h-full flex flex-col">
					{/* Header */}
					<div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
						<h2 className="text-lg font-semibold text-gray-900">
							Edit Receipt
						</h2>
						<button
							onClick={handleBackToUpload}
							className="p-2 text-gray-500 hover:text-gray-900 transition-colors"
						>
							<svg
								className="w-5 h-5"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M6 18L18 6M6 6l12 12"
								/>
							</svg>
						</button>
					</div>

					{/* Content */}
					<div className="flex-1 overflow-y-auto px-6 py-6">
						<ReceiptEditor receipt={receipt} onChange={handleChange} errors={errors} />
					</div>

					{/* Footer */}
					<div className="px-6 py-4 border-t border-gray-200">
						<button
							onClick={handleSave}
							className="w-full px-4 py-2.5 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
							disabled={isSaving}
						>
							{isSaving ? "Saving..." : "Save Receipt"}
						</button>
					</div>
				</div>
			</div>

			{/* Overlay */}
			{showForm && (
				<div
					className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
					onClick={handleBackToUpload}
				/>
			)}

			{toast && (
				<Toast
					message={toast.message}
					type={toast.type}
					onClose={() => setToast(null)}
				/>
			)}
		</div>
	);
};

export default ReceiptParser;

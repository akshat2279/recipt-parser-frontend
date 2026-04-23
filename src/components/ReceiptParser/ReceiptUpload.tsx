import React, { useState } from "react";
import { IReceipt } from "../../interfaces/receiptInterface";
import { uploadReceipt } from "../../services/receipt";

interface IReceiptUploadProps {
	onReceiptData: (data: IReceipt) => void;
	onError: (error: string) => void;
	onShowForm: () => void;
}

const ReceiptUpload: React.FC<IReceiptUploadProps> = ({
	onReceiptData,
	onError,
	onShowForm,
}) => {
	const [isLoading, setIsLoading] = useState(false);
	const [fileName, setFileName] = useState<string>("");
	const [selectedFile, setSelectedFile] = useState<File | null>(null);

	const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (file) {
			// Check file size (max 5MB)
			const maxSize = 5 * 1024 * 1024; // 5MB in bytes
			if (file.size > maxSize) {
				onError("File size must be less than 5MB");
				setSelectedFile(null);
				setFileName("");
				event.target.value = ""; // Clear input
				return;
			}

			setSelectedFile(file);
			setFileName(file.name);
		}
	};

	const handleSubmit = async () => {
		if (!selectedFile) {
			onError("Please select a file first");
			return;
		}

		setIsLoading(true);
		try {
			const response = await uploadReceipt(selectedFile);
			if (response.success) {
				onReceiptData(response.data as IReceipt);
			} else {
				onError(response.message || "Something went wrong");
				onShowForm();
			}
		} catch (error: any) {
			onError("Something went wrong");
			onShowForm();
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div>
			{/* Upload Box */}
			<div className="relative">
				<input
					type="file"
					accept="image/*"
					onChange={handleFileSelect}
					disabled={isLoading}
					className="sr-only"
					id="file-upload"
				/>
				<label
					htmlFor="file-upload"
					className={`flex flex-col items-center justify-center w-full h-32 border border-dashed rounded-lg cursor-pointer transition-all ${
						isLoading
							? "border-gray-300 bg-gray-50 opacity-60"
							: "border-gray-300 bg-white hover:border-gray-400 hover:bg-gray-50"
					}`}
				>
					{isLoading ? (
						<div className="flex flex-col items-center">
							<div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
							<p className="mt-2 text-xs text-gray-600">
								Processing...
							</p>
						</div>
					) : (
						<div className="flex flex-col items-center">
							<svg
								className="w-6 h-6 text-gray-400 mb-2"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
								/>
							</svg>
							<div className="text-center">
								<p className="text-xs text-gray-600">
									<span className="font-medium text-black">
										Click to upload
									</span>
								</p>
							</div>
						</div>
					)}
				</label>
			</div>

			{/* File Info */}
			{fileName && !isLoading && (
				<div className="mt-3 flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-md">
					<svg
						className="w-4 h-4 text-gray-600"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
						/>
					</svg>
					<p className="text-xs text-gray-700 truncate">{fileName}</p>
				</div>
			)}

			{/* Submit Button */}
			{selectedFile && !isLoading && (
				<button
					onClick={handleSubmit}
					className="mt-3 w-full px-4 py-2 bg-black text-white text-xs font-medium rounded-md hover:bg-gray-800 transition-colors"
				>
					Upload
				</button>
			)}
		</div>
	);
};

export default ReceiptUpload;

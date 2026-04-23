/**
 * Interface for line item in receipt
 */
export interface ILineItem {
	name: string;
	amount: number;
}

/**
 * Interface for receipt data
 */
export interface IReceipt {
	merchant: string;
	date: string;
	lineItems: ILineItem[];
	total: number;
	confidenceScore?: number;
}

/**
 * Interface for saved receipt
 */
export interface ISavedReceipt {
	id: string;
	merchant: string;
	date: string;
	total: number;
	data: string; // JSON string of full receipt
}

/**
 * Interface for receipt upload form
 */
export interface IReceiptUpload {
	file: File;
}

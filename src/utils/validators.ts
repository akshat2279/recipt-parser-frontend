import { IReceipt, ILineItem } from "../interfaces/receiptInterface";

// Validation result interface
interface IValidationResult {
	isValid: boolean;
	error?: string;
}

// Date validation - checks for YYYY-MM-DD format and reasonable date range
export const validateDate = (date: string): IValidationResult => {
	if (!date || !date.trim()) {
		return { isValid: false, error: "Date is required" };
	}

	// Check format YYYY-MM-DD
	const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
	if (!dateRegex.test(date)) {
		return { isValid: false, error: "Date must be in YYYY-MM-DD format" };
	}

	// Check if it's a valid date
	const parsedDate = new Date(date);
	if (isNaN(parsedDate.getTime())) {
		return { isValid: false, error: "Invalid date" };
	}

	// Check min date (not before year 2000)
	const minDate = new Date("2000-01-01");
	if (parsedDate < minDate) {
		return { isValid: false, error: "Date cannot be before year 2000" };
	}

	// Check max date (not in the future)
	const maxDate = new Date();
	maxDate.setMonth(maxDate.getMonth() + 1); // Allow 1 month in the future
	if (parsedDate > maxDate) {
		return { isValid: false, error: "Date cannot be more than 1 month in the future" };
	}

	return { isValid: true };
};

// Merchant validation
export const validateMerchant = (merchant: string): IValidationResult => {
	if (!merchant || !merchant.trim()) {
		return { isValid: false, error: "Merchant name is required" };
	}

	const trimmed = merchant.trim();

	// Min length: 2 characters
	if (trimmed.length < 2) {
		return { isValid: false, error: "Merchant name must be at least 2 characters" };
	}

	// Max length: 100 characters
	if (trimmed.length > 100) {
		return { isValid: false, error: "Merchant name cannot exceed 100 characters" };
	}

	return { isValid: true };
};

// Total validation
export const validateTotal = (total: number): IValidationResult => {
	if (total === undefined || total === null) {
		return { isValid: false, error: "Total is required" };
	}

	// Min: 0.01
	if (total <= 0) {
		return { isValid: false, error: "Total must be greater than 0" };
	}

	// Max: 1,000,000
	if (total > 1000000) {
		return { isValid: false, error: "Total cannot exceed 1,000,000" };
	}

	return { isValid: true };
};

// Line item validation
export const validateLineItem = (item: ILineItem): IValidationResult => {
	// Name validation
	if (!item.name || !item.name.trim()) {
		return { isValid: false, error: "Item name is required" };
	}

	const trimmedName = item.name.trim();

	// Min name length: 1 character
	if (trimmedName.length < 1) {
		return { isValid: false, error: "Item name must be at least 1 character" };
	}

	// Max name length: 100 characters
	if (trimmedName.length > 100) {
		return { isValid: false, error: "Item name cannot exceed 100 characters" };
	}

	// Amount validation
	if (item.amount === undefined || item.amount === null) {
		return { isValid: false, error: "Item amount is required" };
	}

	// Min amount: 0
	if (item.amount < 0) {
		return { isValid: false, error: "Item amount cannot be negative" };
	}

	// Max amount: 100,000
	if (item.amount > 100000) {
		return { isValid: false, error: "Item amount cannot exceed 100,000" };
	}

	return { isValid: true };
};

// Line items array validation
export const validateLineItems = (lineItems: ILineItem[]): IValidationResult => {
	if (!lineItems || !Array.isArray(lineItems)) {
		return { isValid: false, error: "Line items are required" };
	}

	// Min: 0 items (empty array is allowed)
	// Max: 100 items
	if (lineItems.length > 100) {
		return { isValid: false, error: "Cannot have more than 100 line items" };
	}

	// Validate each item
	for (let i = 0; i < lineItems.length; i++) {
		const validation = validateLineItem(lineItems[i]);
		if (!validation.isValid) {
			return { isValid: false, error: `Item ${i + 1}: ${validation.error}` };
		}
	}

	return { isValid: true };
};

// Complete receipt validation
export const validateReceipt = (receipt: IReceipt): IValidationResult => {
	// Validate merchant
	const merchantValidation = validateMerchant(receipt.merchant);
	if (!merchantValidation.isValid) {
		return merchantValidation;
	}

	// Validate date
	const dateValidation = validateDate(receipt.date);
	if (!dateValidation.isValid) {
		return dateValidation;
	}

	// Validate total
	const totalValidation = validateTotal(receipt.total);
	if (!totalValidation.isValid) {
		return totalValidation;
	}

	// Validate line items
	const lineItemsValidation = validateLineItems(receipt.lineItems);
	if (!lineItemsValidation.isValid) {
		return lineItemsValidation;
	}

	return { isValid: true };
};

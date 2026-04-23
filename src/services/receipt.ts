import config from "../config/config";

const API_BASE_URL = config.baseUrl || "http://localhost:3000";

export const uploadReceipt = async (file: File): Promise<any> => {
	try {
		const formData = new FormData();
		formData.append("receipt", file);

		const response = await fetch(`${API_BASE_URL}/api/receipts/upload`, {
			method: "POST",
			body: formData,
		});

		if (!response.ok) {
			return { success: false, message: "Something went wrong. Please Fill the form." };
		}

		const data = await response.json();

		if (!data.success) {
			return { success: false, message: data.message || "Something went wrong. Please Fill the form." };
		}

		return { success: true, data: data.data };
	} catch (error) {
		return { success: false, message: "Something went wrong" };
	}
};

export const saveReceipt = async (receipt: any): Promise<any> => {
	try {
		const response = await fetch(`${API_BASE_URL}/api/receipts/save`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(receipt),
		});

		if (!response.ok) {
			return { success: false, message: "Something went wrong" };
		}

		const data = await response.json();

		if (!data.success) {
			return { success: false, message: data.message || "Something went wrong" };
		}

		return { success: true, data };
	} catch (error) {
		return { success: false, message: "Something went wrong" };
	}
};



export const getReceipts = async (): Promise<any> => {
	try {
		const response = await fetch(`${API_BASE_URL}/api/receipts/`, {
			method: "GET",
		});

		if (!response.ok) {
			return { success: false, message: "Something went wrong", data: [] };
		}

		const data = await response.json();

		if (data.success === false) {
			return { success: false, message: data.message || "Something went wrong", data: [] };
		}

		return { success: true, data: data.data || data };
	} catch (error) {
		return { success: false, message: "Something went wrong", data: [] };
	}
};

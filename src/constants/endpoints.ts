import envConfig from "../config/config";

const URL = envConfig.baseUrl;

export default {
	
	receipt: {
		UPLOAD: `${URL}/receipts/upload`,
		SAVE: `${URL}/receipts`,
		GET_ALL: `${URL}/receipts`,
	},
};

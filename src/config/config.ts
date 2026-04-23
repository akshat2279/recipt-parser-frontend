interface IConfig {
	baseUrl: string;

}

const config: IConfig = {
	baseUrl: import.meta.env.VITE_APP_BASE_URL,
	
};

export default config;

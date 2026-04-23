import React, { useEffect, useState } from "react";

interface IToastProps {
	message: string;
	type: "success" | "error" | "info";
	duration?: number;
	onClose?: () => void;
}

const Toast: React.FC<IToastProps> = ({
	message,
	type,
	duration = 3000,
	onClose,
}) => {
	const [isVisible, setIsVisible] = useState(true);

	useEffect(() => {
		if (duration > 0) {
			const timer = setTimeout(() => {
				setIsVisible(false);
				setTimeout(() => {
					onClose?.();
				}, 300); // Wait for exit animation
			}, duration);

			return () => clearTimeout(timer);
		}
	}, [duration, onClose]);

	const handleClose = () => {
		setIsVisible(false);
		setTimeout(() => {
			onClose?.();
		}, 300);
	};

	const getAlertClass = () => {
		switch (type) {
			case "success":
				return "bg-green-50 border-green-200 text-green-900";
			case "error":
				return "bg-red-50 border-red-200 text-red-900";
			case "info":
				return "bg-blue-50 border-blue-200 text-blue-900";
			default:
				return "bg-gray-50 border-gray-200 text-gray-900";
		}
	};

	const getIcon = () => {
		switch (type) {
			case "success":
				return (
					<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
					</svg>
				);
			case "error":
				return (
					<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
					</svg>
				);
			case "info":
				return (
					<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
				);
			default:
				return (
					<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
				);
		}
	};

	return (
		<div className="fixed top-4 right-4 p-4 z-50">
			<div
				className={`flex items-center gap-3 px-4 py-3 border rounded-lg shadow-lg ${getAlertClass()} transition-opacity duration-300`}
				style={{ opacity: isVisible ? 1 : 0 }}
				role="alert"
			>
				{getIcon()}
				<div className="flex-1 text-sm font-medium">{message}</div>
				<button
					onClick={handleClose}
					className="ml-2 text-gray-500 hover:text-gray-700 transition-colors"
					aria-label="Close"
				>
					<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
					</svg>
				</button>
			</div>
		</div>
	);
};

export default Toast;

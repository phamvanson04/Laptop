import React from "react";
import styled from "@emotion/styled";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiCheck, FiAlertCircle, FiInfo } from "react-icons/fi";

type ToastType = "success" | "error" | "warning" | "info";

interface ToastProps {
	message: string;
	type?: ToastType;
	onClose: () => void;
}

const ToastWrapper = styled(motion.div)<{ type: ToastType }>`
	display: flex;
	align-items: center;
	gap: 0.75rem;
	padding: 1rem 1.5rem;
	background: white;
	border-radius: var(--radius-lg);
	box-shadow: var(--shadow-xl);
	min-width: 300px;
	max-width: 500px;
	border-left: 4px solid
		${(props) => {
			switch (props.type) {
				case "success":
					return "var(--success)";
				case "error":
					return "var(--error)";
				case "warning":
					return "var(--warning)";
				case "info":
					return "var(--info)";
				default:
					return "var(--primary-main)";
			}
		}};
`;

const IconWrapper = styled.div<{ type: ToastType }>`
	width: 32px;
	height: 32px;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
	background: ${(props) => {
		switch (props.type) {
			case "success":
				return "rgba(16, 185, 129, 0.1)";
			case "error":
				return "rgba(239, 68, 68, 0.1)";
			case "warning":
				return "rgba(245, 158, 11, 0.1)";
			case "info":
				return "rgba(59, 130, 246, 0.1)";
			default:
				return "rgba(37, 99, 235, 0.1)";
		}
	}};
	color: ${(props) => {
		switch (props.type) {
			case "success":
				return "var(--success)";
			case "error":
				return "var(--error)";
			case "warning":
				return "var(--warning)";
			case "info":
				return "var(--info)";
			default:
				return "var(--primary-main)";
		}
	}};
`;

const Message = styled.p`
	flex: 1;
	margin: 0;
	color: var(--text-primary);
	font-weight: 500;
	font-size: 0.875rem;
`;

const CloseButton = styled.button`
	background: transparent;
	border: none;
	color: var(--text-secondary);
	cursor: pointer;
	padding: 0.25rem;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: var(--radius-sm);
	transition: all var(--transition-fast);

	&:hover {
		background: var(--surface);
		color: var(--text-primary);
	}
`;

const getIcon = (type: ToastType) => {
	switch (type) {
		case "success":
			return <FiCheck size={18} />;
		case "error":
			return <FiX size={18} />;
		case "warning":
			return <FiAlertCircle size={18} />;
		case "info":
			return <FiInfo size={18} />;
		default:
			return <FiInfo size={18} />;
	}
};

export const Toast: React.FC<ToastProps> = ({ message, type = "info", onClose }) => {
	return (
		<ToastWrapper
			type={type}
			initial={{ opacity: 0, y: -50, scale: 0.9 }}
			animate={{ opacity: 1, y: 0, scale: 1 }}
			exit={{ opacity: 0, scale: 0.8 }}
			transition={{ duration: 0.2 }}
		>
			<IconWrapper type={type}>{getIcon(type)}</IconWrapper>
			<Message>{message}</Message>
			<CloseButton onClick={onClose}>
				<FiX size={18} />
			</CloseButton>
		</ToastWrapper>
	);
};

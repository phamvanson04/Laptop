import React from "react";
import { motion } from "framer-motion";
import styled from "@emotion/styled";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "secondary" | "outline" | "ghost";
	size?: "sm" | "md" | "lg";
	fullWidth?: boolean;
	loading?: boolean;
	children: React.ReactNode;
}

const StyledButton = styled(motion.button)<ButtonProps>`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 0.5rem;
	font-weight: 600;
	border-radius: var(--radius-lg);
	transition: all var(--transition-normal);
	cursor: pointer;
	border: none;
	outline: none;
	position: relative;
	overflow: hidden;

	/* Size variants */
	${(props) => {
		switch (props.size) {
			case "sm":
				return `
          padding: 0.5rem 1rem;
          font-size: 0.875rem;
        `;
			case "lg":
				return `
          padding: 1rem 2rem;
          font-size: 1.125rem;
        `;
			default:
				return `
          padding: 0.75rem 1.5rem;
          font-size: 1rem;
        `;
		}
	}}

	/* Color variants */
  ${(props) => {
		switch (props.variant) {
			case "secondary":
				return `
          background: var(--secondary-main);
          color: white;
          &:hover:not(:disabled) {
            background: var(--secondary-dark);
            transform: translateY(-2px);
            box-shadow: var(--shadow-lg);
          }
        `;
			case "outline":
				return `
          background: transparent;
          color: var(--primary-main);
          border: 2px solid var(--primary-main);
          &:hover:not(:disabled) {
            background: var(--primary-main);
            color: white;
            transform: translateY(-2px);
          }
        `;
			case "ghost":
				return `
          background: transparent;
          color: var(--text-primary);
          &:hover:not(:disabled) {
            background: var(--surface);
          }
        `;
			default:
				return `
          background: var(--primary-main);
          color: white;
          &:hover:not(:disabled) {
            background: var(--primary-dark);
            transform: translateY(-2px);
            box-shadow: var(--shadow-lg);
          }
        `;
		}
	}}
  
  ${(props) => props.fullWidth && `width: 100%;`}
  
  &:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	&:active:not(:disabled) {
		transform: translateY(0);
	}
`;

const Spinner = styled.div`
	border: 2px solid rgba(255, 255, 255, 0.3);
	border-top-color: white;
	border-radius: 50%;
	width: 16px;
	height: 16px;
	animation: spin 0.6s linear infinite;

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
`;

export const Button: React.FC<ButtonProps> = ({
	variant = "primary",
	size = "md",
	fullWidth = false,
	loading = false,
	disabled = false,
	children,
	...props
}) => {
	return (
		<StyledButton
			variant={variant}
			size={size}
			fullWidth={fullWidth}
			disabled={disabled || loading}
			whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
			whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
			{...props}
		>
			{loading && <Spinner />}
			{children}
		</StyledButton>
	);
};

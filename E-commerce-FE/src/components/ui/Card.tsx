import React from "react";
import { motion } from "framer-motion";
import styled from "@emotion/styled";

interface CardProps {
	children: React.ReactNode;
	hover?: boolean;
	padding?: string;
	className?: string;
	onClick?: () => void;
}

const StyledCard = styled(motion.div)<{ padding?: string }>`
	background: white;
	border-radius: var(--radius-xl);
	box-shadow: var(--shadow-md);
	padding: ${(props) => props.padding || "1.5rem"};
	transition: all var(--transition-normal);
	border: 1px solid var(--border);
`;

export const Card: React.FC<CardProps> = ({ children, hover = false, padding, className, onClick }) => {
	return (
		<StyledCard
			padding={padding}
			className={className}
			onClick={onClick}
			whileHover={
				hover
					? {
							y: -8,
							boxShadow: "var(--shadow-xl)",
					  }
					: {}
			}
			transition={{ duration: 0.3 }}
		>
			{children}
		</StyledCard>
	);
};

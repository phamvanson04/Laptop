import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import { IconType } from "react-icons";

interface StatCardProps {
	title: string;
	value: string | number;
	icon: IconType;
	trend?: {
		value: number;
		isPositive: boolean;
	};
	color?: string;
}

const CardWrapper = styled(motion.div)<{ color?: string }>`
	background: white;
	border-radius: 1.5rem;
	padding: 1.5rem;
	box-shadow: var(--shadow-lg);
	border: 1px solid var(--border);
	position: relative;
	overflow: hidden;

	&::before {
		content: "";
		position: absolute;
		top: 0;
		right: 0;
		width: 100px;
		height: 100px;
		background: ${(props) => props.color || "var(--primary-gradient)"};
		opacity: 0.1;
		border-radius: 50%;
		transform: translate(30%, -30%);
	}
`;

const IconWrapper = styled.div<{ color?: string }>`
	width: 60px;
	height: 60px;
	border-radius: 1rem;
	background: ${(props) => props.color || "var(--primary-gradient)"};
	display: flex;
	align-items: center;
	justify-content: center;
	color: white;
	font-size: 1.5rem;
	margin-bottom: 1rem;
	box-shadow: var(--shadow-md);
`;

const Title = styled.p`
	font-size: 0.875rem;
	color: var(--text-secondary);
	margin: 0 0 0.5rem 0;
	font-weight: 500;
`;

const Value = styled.h2`
	font-size: 2rem;
	font-weight: 700;
	margin: 0;
	color: var(--text-primary);
`;

const TrendWrapper = styled.div<{ isPositive: boolean }>`
	display: inline-flex;
	align-items: center;
	gap: 0.25rem;
	margin-top: 0.75rem;
	padding: 0.25rem 0.75rem;
	border-radius: var(--radius-full);
	font-size: 0.875rem;
	font-weight: 600;
	background: ${(props) => (props.isPositive ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)")};
	color: ${(props) => (props.isPositive ? "var(--success)" : "var(--error)")};
`;

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, trend, color }) => {
	return (
		<CardWrapper
			color={color}
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}
			whileHover={{ y: -5, boxShadow: "var(--shadow-xl)" }}
		>
			<IconWrapper color={color}>
				<Icon />
			</IconWrapper>
			<Title>{title}</Title>
			<Value>{value}</Value>
			{trend && (
				<TrendWrapper isPositive={trend.isPositive}>
					{trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
				</TrendWrapper>
			)}
		</CardWrapper>
	);
};

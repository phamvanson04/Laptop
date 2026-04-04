import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";

interface LoadingProps {
	fullscreen?: boolean;
	size?: "sm" | "md" | "lg";
	text?: string;
}

const LoadingWrapper = styled.div<{ fullscreen?: boolean }>`
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 1rem;
	${(props) =>
		props.fullscreen &&
		`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(8px);
    z-index: 9999;
  `}
`;

const SpinnerContainer = styled.div<{ size: "sm" | "md" | "lg" }>`
	position: relative;
	${(props) => {
		switch (props.size) {
			case "sm":
				return "width: 32px; height: 32px;";
			case "lg":
				return "width: 64px; height: 64px;";
			default:
				return "width: 48px; height: 48px;";
		}
	}}
`;

const Spinner = styled(motion.div)`
	position: absolute;
	width: 100%;
	height: 100%;
	border-radius: 50%;
	border: 3px solid transparent;
	border-top-color: #667eea;
	border-right-color: #764ba2;
`;

const LoadingText = styled.p`
	margin: 0;
	color: var(--text-secondary);
	font-weight: 500;
	font-size: 0.875rem;
`;

export const Loading: React.FC<LoadingProps> = ({ fullscreen = false, size = "md", text = "Đang tải..." }) => {
	return (
		<LoadingWrapper fullscreen={fullscreen}>
			<SpinnerContainer size={size}>
				<Spinner
					animate={{ rotate: 360 }}
					transition={{
						duration: 1,
						repeat: Infinity,
						ease: "linear",
					}}
				/>
			</SpinnerContainer>
			{text && <LoadingText>{text}</LoadingText>}
		</LoadingWrapper>
	);
};

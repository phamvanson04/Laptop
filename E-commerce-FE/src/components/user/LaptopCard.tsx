import React from "react";
import { Card, Tag, Rate, Button, Space, Typography } from "antd";
import { ShoppingCartOutlined, HeartOutlined, EyeOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";
import { FiShoppingCart, FiHeart, FiEye } from "react-icons/fi";
import { Product } from "../../types";
import { useCart } from "../../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import styled from "@emotion/styled";

const { Text } = Typography;
const { Meta } = Card;

const StyledCard = styled(motion.div)`
	height: 100%;
	border-radius: 20px;
	overflow: hidden;
	background: linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%);
	box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
	border: 1px solid rgba(255, 255, 255, 0.8);
	transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	cursor: pointer;

	&:hover {
		box-shadow: 0 16px 48px rgba(102, 126, 234, 0.2);
		border-color: rgba(102, 126, 234, 0.3);
	}
`;

const ImageWrapper = styled.div`
	position: relative;
	height: 240px;
	background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
	overflow: hidden;

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
	}

	&:hover img {
		transform: scale(1.1);
	}
`;

const ActionButton = styled(motion.button)`
	background: rgba(255, 255, 255, 0.95);
	backdrop-filter: blur(10px);
	border: none;
	border-radius: 12px;
	width: 44px;
	height: 44px;
	display: flex;
	align-items: center;
	justify-content: center;
	cursor: pointer;
	transition: all 0.3s ease;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

	&:hover {
		transform: translateY(-2px);
		box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
	}

	&:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
`;

const PrimaryButton = styled(motion.button)`
	background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	color: white;
	border: none;
	border-radius: 12px;
	padding: 14px 28px;
	font-size: 15px;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.3s ease;
	box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
	display: flex;
	align-items: center;
	gap: 8px;
	width: 100%;
	justify-content: center;

	&:hover {
		transform: translateY(-2px);
		box-shadow: 0 8px 28px rgba(102, 126, 234, 0.4);
	}

	&:disabled {
		background: linear-gradient(135deg, #d9d9d9 0%, #bfbfbf 100%);
		cursor: not-allowed;
		box-shadow: none;
	}
`;

interface LaptopCardProps {
	laptop: Product;
	onViewDetail?: (laptop: Product) => void;
}

const LaptopCard: React.FC<LaptopCardProps> = ({ laptop, onViewDetail }) => {
	const { addToCart } = useCart();
	const navigate = useNavigate();

	const formatPrice = (price: string | number) => {
		const numPrice = typeof price === "string" ? parseFloat(price) : price;
		return new Intl.NumberFormat("vi-VN", {
			style: "currency",
			currency: "VND",
		}).format(numPrice);
	};

	const handleAddToCart = async (e: React.MouseEvent) => {
		e.stopPropagation();
		await addToCart(laptop.id, 1);
	};

	const handleViewDetail = () => {
		if (onViewDetail) {
			onViewDetail(laptop);
		} else {
			navigate(`/products/${laptop.id}`);
		}
	};

	const originalPrice = laptop.price ? parseFloat(laptop.price) : 0;
	const discountPrice = laptop.discountPrice ? parseFloat(laptop.discountPrice) : 0;
	const discountPercentage =
		laptop.discountPrice && originalPrice > discountPrice
			? Math.round(((originalPrice - discountPrice) / originalPrice) * 100)
			: 0;

	return (
		<StyledCard whileHover={{ y: -4 }} transition={{ duration: 0.3 }} onClick={handleViewDetail}>
			{/* Image Section */}
			<ImageWrapper>
				<img alt={laptop.name} src={laptop.thumbnailImage || "/images/laptop-placeholder.jpg"} />

				{/* Badges */}
				{discountPercentage > 0 && (
					<motion.div
						initial={{ scale: 0 }}
						animate={{ scale: 1 }}
						style={{
							position: "absolute",
							top: "16px",
							left: "16px",
						}}
					>
						<Tag
							style={{
								fontSize: "13px",
								fontWeight: "700",
								borderRadius: "12px",
								border: "none",
								background: "linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%)",
								color: "#fff",
								padding: "6px 14px",
								boxShadow: "0 4px 16px rgba(255, 77, 79, 0.3)",
							}}
						>
							-{discountPercentage}%
						</Tag>
					</motion.div>
				)}

				{laptop.stock > 0 && laptop.stock <= 5 && (
					<Tag
						style={{
							position: "absolute",
							top: "16px",
							right: "16px",
							fontSize: "12px",
							fontWeight: "600",
							borderRadius: "12px",
							border: "none",
							background: "linear-gradient(135deg, #fa8c16 0%, #ffa940 100%)",
							color: "#fff",
							padding: "6px 12px",
							boxShadow: "0 4px 16px rgba(250, 140, 22, 0.3)",
						}}
					>
						Còn {laptop.stock}
					</Tag>
				)}

				{/* Quick Actions */}
				<div
					style={{
						position: "absolute",
						top: "16px",
						right: "16px",
						display: "flex",
						gap: "8px",
						opacity: 0,
						transition: "opacity 0.3s ease",
					}}
					className="quick-actions"
				>
					<ActionButton
						whileHover={{ scale: 1.1 }}
						whileTap={{ scale: 0.95 }}
						onClick={(e) => {
							e.stopPropagation();
						}}
						style={{ color: "#ff4d4f" }}
					>
						<FiHeart size={20} />
					</ActionButton>
					<ActionButton
						whileHover={{ scale: 1.1 }}
						whileTap={{ scale: 0.95 }}
						onClick={(e) => {
							e.stopPropagation();
							handleViewDetail();
						}}
						style={{ color: "#1890ff" }}
					>
						<FiEye size={20} />
					</ActionButton>
				</div>
			</ImageWrapper>

			{/* Content Section */}
			<div style={{ padding: "20px" }}>
				{/* Title */}
				<Text
					strong
					style={{
						fontSize: "17px",
						color: "#262626",
						display: "block",
						marginBottom: "10px",
						overflow: "hidden",
						textOverflow: "ellipsis",
						whiteSpace: "nowrap",
						fontWeight: "600",
					}}
				>
					{laptop.name}
				</Text>

				{/* Tags */}
				<div style={{ marginBottom: "14px", display: "flex", gap: "6px", flexWrap: "wrap" }}>
					<Tag
						style={{
							margin: 0,
							fontSize: "11px",
							fontWeight: "600",
							borderRadius: "8px",
							background: "linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)",
							color: "#fff",
							border: "none",
							padding: "4px 10px",
						}}
					>
						{laptop.brand.name}
					</Tag>
					<Tag
						style={{
							margin: 0,
							fontSize: "11px",
							fontWeight: "600",
							borderRadius: "8px",
							background: "linear-gradient(135deg, #722ed1 0%, #9254de 100%)",
							color: "#fff",
							border: "none",
							padding: "4px 10px",
						}}
					>
						{laptop.category.name}
					</Tag>
				</div>

				{/* Rating */}
				<div
					style={{
						display: "flex",
						alignItems: "center",
						marginBottom: "14px",
					}}
				>
					<Rate disabled defaultValue={parseFloat(laptop.rating)} style={{ fontSize: "15px" }} />
					<Text
						style={{
							marginLeft: "10px",
							fontSize: "13px",
							color: "#8c8c8c",
							fontWeight: "500",
						}}
					>
						({laptop.reviewCount})
					</Text>
				</div>

				{/* Price */}
				<div style={{ marginBottom: "18px" }}>
					{laptop.discountPrice ? (
						<Space direction="vertical" size={4}>
							<Text
								style={{
									fontSize: "22px",
									fontWeight: "700",
									background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
									WebkitBackgroundClip: "text",
									WebkitTextFillColor: "transparent",
									backgroundClip: "text",
								}}
							>
								{formatPrice(laptop.discountPrice)}
							</Text>
							<Text delete style={{ fontSize: "14px", color: "#8c8c8c" }}>
								{formatPrice(laptop.price)}
							</Text>
						</Space>
					) : (
						<Text
							style={{
								fontSize: "22px",
								fontWeight: "700",
								background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
								WebkitBackgroundClip: "text",
								WebkitTextFillColor: "transparent",
								backgroundClip: "text",
							}}
						>
							{formatPrice(laptop.price)}
						</Text>
					)}
				</div>

				{/* Action Button */}
				<PrimaryButton
					whileHover={{ scale: 1.02 }}
					whileTap={{ scale: 0.98 }}
					onClick={handleAddToCart}
					disabled={laptop.stock === 0}
				>
					<FiShoppingCart size={18} />
					{laptop.stock === 0 ? "Hết hàng" : "Thêm vào giỏ"}
				</PrimaryButton>
			</div>

			<style>
				{`
					.quick-actions {
						opacity: 0;
					}
					
					${StyledCard}:hover .quick-actions {
						opacity: 1;
					}
				`}
			</style>
		</StyledCard>
	);
};

export default LaptopCard;

import React from "react";
import { Carousel, Spin, Typography } from "antd";
import { motion } from "framer-motion";
import { useActiveBanners } from "../../hooks/useBanners";
import styled from "@emotion/styled";

const { Title, Text } = Typography;

const BannerOverlay = styled.div`
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: linear-gradient(
		135deg,
		rgba(99, 102, 241, 0.75) 0%,
		rgba(139, 92, 246, 0.7) 50%,
		rgba(217, 70, 239, 0.65) 100%
	);
	display: flex;
	align-items: center;
	justify-content: center;
	backdrop-filter: blur(1px);
`;

const BannerCarousel: React.FC = () => {
	const { banners, loading, error } = useActiveBanners();

	// Debug logging
	console.log("BannerCarousel - banners:", banners);
	console.log("BannerCarousel - loading:", loading);
	console.log("BannerCarousel - error:", error);

	if (loading) {
		return (
			<div
				style={{
					height: "500px",
					background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					position: "relative",
					overflow: "hidden",
				}}
			>
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					style={{ textAlign: "center", zIndex: 1 }}
				>
					<Spin size="large" />
					<div style={{ marginTop: "24px", color: "#fff", fontSize: "16px", fontWeight: "500" }}>
						Đang tải banner...
					</div>
				</motion.div>
			</div>
		);
	}

	if (error || banners.length === 0) {
		return (
			<div
				style={{
					height: "480px",
					background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%)",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					color: "#fff",
					textAlign: "center",
					position: "relative",
					overflow: "hidden",
				}}
			>
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					style={{ zIndex: 1, padding: "0 32px", maxWidth: "1200px" }}
				>
					<motion.div
						animate={{
							scale: [1, 1.05, 1],
						}}
						transition={{
							duration: 4,
							repeat: Infinity,
							ease: "easeInOut",
						}}
						style={{ fontSize: "72px", marginBottom: "28px" }}
					>
						💻
					</motion.div>
					<Title
						level={1}
						style={{
							color: "#fff",
							marginBottom: "20px",
							fontSize: "3.2rem",
							fontWeight: "800",
							textShadow: "0 4px 24px rgba(0,0,0,0.25)",
							letterSpacing: "-0.02em",
						}}
					>
						TechStore Premium
					</Title>
					<Text
						style={{
							color: "rgba(255,255,255,0.92)",
							fontSize: "18px",
							fontWeight: "400",
							display: "block",
							maxWidth: "560px",
							margin: "0 auto 32px",
							lineHeight: "1.7",
						}}
					>
						Khám phá bộ sưu tập laptop cao cấp với công nghệ tiên tiến nhất
					</Text>
					<motion.a
						href="#products"
						whileHover={{ scale: 1.05, y: -2 }}
						whileTap={{ scale: 0.98 }}
						style={{
							display: "inline-flex",
							alignItems: "center",
							gap: "10px",
							padding: "14px 36px",
							background: "rgba(255, 255, 255, 0.97)",
							color: "#6366f1",
							borderRadius: "12px",
							fontSize: "16px",
							fontWeight: "600",
							textDecoration: "none",
							boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
							transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
						}}
					>
						Khám phá ngay
						<span style={{ fontSize: "18px", marginTop: "2px" }}>→</span>
					</motion.a>
				</motion.div>

				{/* Decorative Elements */}
				<motion.div
					animate={{
						x: [0, 30, 0],
						y: [0, -20, 0],
					}}
					transition={{
						duration: 8,
						repeat: Infinity,
						ease: "easeInOut",
					}}
					style={{
						position: "absolute",
						top: "-20%",
						right: "-5%",
						width: "500px",
						height: "500px",
						borderRadius: "50%",
						background: "rgba(255,255,255,0.12)",
						filter: "blur(60px)",
					}}
				/>
				<motion.div
					animate={{
						x: [0, -30, 0],
						y: [0, 20, 0],
					}}
					transition={{
						duration: 10,
						repeat: Infinity,
						ease: "easeInOut",
					}}
					style={{
						position: "absolute",
						bottom: "-20%",
						left: "-5%",
						width: "450px",
						height: "450px",
						borderRadius: "50%",
						background: "rgba(255,255,255,0.1)",
						filter: "blur(60px)",
					}}
				/>
			</div>
		);
	}

	// Sort banners by sortOrder
	const sortedBanners = [...banners].sort((a, b) => a.sortOrder - b.sortOrder);

	return (
		<div style={{ position: "relative", height: "480px", overflow: "hidden" }}>
			<Carousel
				autoplay
				autoplaySpeed={5000}
				dots={true}
				effect="fade"
				style={{ height: "100%" }}
				dotPosition="bottom"
			>
				{sortedBanners.map((banner, index) => (
					<div key={banner.id}>
						<div
							style={{
								height: "480px",
								position: "relative",
								overflow: "hidden",
							}}
						>
							{/* Background Image */}
							<div
								style={{
									position: "absolute",
									top: 0,
									left: 0,
									right: 0,
									bottom: 0,
									backgroundImage: `url(${banner.imageUrl})`,
									backgroundSize: "cover",
									backgroundPosition: "center",
									transform: "scale(1.1)",
									animation: "zoomEffect 10s ease-in-out infinite",
								}}
							/>

							{/* Gradient Overlay */}
							<BannerOverlay>
								<motion.div
									initial={{ opacity: 0, y: 50 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.8, delay: 0.2 }}
									style={{
										maxWidth: "900px",
										padding: "0 32px",
										zIndex: 2,
										textAlign: "center",
									}}
								>
									<motion.div
										initial={{ scale: 0.8 }}
										animate={{ scale: 1 }}
										transition={{
											duration: 1,
											delay: 0.4,
											type: "spring",
											stiffness: 100,
										}}
									>
										<Title
											level={1}
											style={{
												color: "#fff",
												fontSize: "3.5rem",
												fontWeight: "800",
												textShadow: "0 4px 24px rgba(0,0,0,0.3)",
												marginBottom: "28px",
												lineHeight: "1.15",
												letterSpacing: "-0.02em",
											}}
										>
											{banner.title}
										</Title>
									</motion.div>

									<motion.a
										href="#products"
										initial={{ opacity: 0, y: 10 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.6, delay: 0.6 }}
										whileHover={{ scale: 1.05, y: -2 }}
										whileTap={{ scale: 0.98 }}
										style={{
											display: "inline-flex",
											alignItems: "center",
											gap: "10px",
											padding: "14px 36px",
											marginTop: "8px",
											background: "rgba(255, 255, 255, 0.97)",
											color: "#6366f1",
											borderRadius: "12px",
											fontSize: "16px",
											fontWeight: "600",
											textDecoration: "none",
											boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
											transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
										}}
									>
										Khám phá ngay
										<span style={{ fontSize: "18px", marginTop: "2px" }}>→</span>
									</motion.a>
								</motion.div>
							</BannerOverlay>

							{/* Decorative gradient bottom */}
							<div
								style={{
									position: "absolute",
									bottom: 0,
									left: 0,
									right: 0,
									height: "150px",
									background:
										"linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 100%)",
									pointerEvents: "none",
								}}
							/>
						</div>
					</div>
				))}
			</Carousel>

			<style>
				{`
					@keyframes zoomEffect {
						0%, 100% {
							transform: scale(1.1);
						}
						50% {
							transform: scale(1.2);
						}
					}
					
					.ant-carousel .slick-dots {
						bottom: 30px;
					}
					
					.ant-carousel .slick-dots li button {
						background: rgba(255, 255, 255, 0.5);
						height: 4px;
						border-radius: 2px;
					}
					
					.ant-carousel .slick-dots li.slick-active button {
						background: #fff;
						width: 32px;
					}
				`}
			</style>
		</div>
	);
};

export default BannerCarousel;

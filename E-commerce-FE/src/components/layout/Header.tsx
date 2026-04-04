import React, { useState } from "react";
import { Layout, Button, Badge, Dropdown, Input, Space, Typography, Avatar, Divider, Row, Col } from "antd";
import {
	SearchOutlined,
	ShoppingCartOutlined,
	UserOutlined,
	LogoutOutlined,
	HomeOutlined,
	BellOutlined,
	SettingOutlined,
	HeartOutlined,
	ShoppingOutlined,
	StarOutlined,
} from "@ant-design/icons";
import { useAuth } from "../../contexts/AuthContext";
import { useCart } from "../../contexts/CartContext";
import { useNavigate } from "react-router-dom";

const { Header: AntHeader } = Layout;

interface HeaderProps {
	onMenuToggle?: () => void;
	showMenuButton?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle, showMenuButton }) => {
	const { user, logout } = useAuth();
	const { getTotalItems } = useCart();
	const navigate = useNavigate();
	const [searchFocused, setSearchFocused] = useState(false);

	const handleLogoClick = () => {
		navigate("/");
	};

	const handleSearch = (value: string) => {
		if (value.trim()) {
			navigate(`/products?search=${encodeURIComponent(value)}`);
		}
	};

	const handleLogout = () => {
		logout();
		navigate("/");
	};

	const userMenuItems = user
		? [
				{
					key: "profile",
					icon: <UserOutlined />,
					label: (
						<div style={{ padding: "4px 0" }}>
							<div style={{ fontWeight: "500" }}>Hồ sơ cá nhân</div>
							<div style={{ fontSize: "12px", color: "#666" }}>Quản lý thông tin</div>
						</div>
					),
					onClick: () => navigate("/profile"),
				},
				{
					key: "orders",
					icon: <ShoppingCartOutlined />,
					label: (
						<div style={{ padding: "4px 0" }}>
							<div style={{ fontWeight: "500" }}>Đơn hàng của tôi</div>
							<div style={{ fontSize: "12px", color: "#666" }}>Theo dõi đơn hàng</div>
						</div>
					),
					onClick: () => navigate("/orders"),
				},
				{
					key: "reviews",
					icon: <StarOutlined />,
					label: (
						<div style={{ padding: "4px 0" }}>
							<div style={{ fontWeight: "500" }}>Đánh giá của tôi</div>
							<div style={{ fontSize: "12px", color: "#666" }}>Quản lý đánh giá</div>
						</div>
					),
					onClick: () => navigate("/my-reviews"),
				},
				...(user.role === "admin"
					? [
							{
								key: "admin",
								icon: <SettingOutlined />,
								label: (
									<div style={{ padding: "4px 0" }}>
										<div style={{ fontWeight: "500", color: "#722ed1" }}>
											Quản trị viên
										</div>
										<div style={{ fontSize: "12px", color: "#666" }}>Bảng điều khiển</div>
									</div>
								),
								onClick: () => navigate("/admin"),
							},
					  ]
					: []),
				{
					type: "divider" as const,
				},
				{
					key: "logout",
					icon: <LogoutOutlined />,
					label: "Đăng xuất",
					onClick: handleLogout,
					style: { color: "#ff4d4f" },
				},
		  ]
		: [];

	return (
		<>
			<AntHeader
				style={{
					position: "fixed",
					top: 0,
					left: 0,
					right: 0,
					height: "64px",
					zIndex: 1000,
					background: "#ffffff",
					boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
					display: "flex",
					alignItems: "center",
					padding: "0 24px",
					borderBottom: "1px solid #e8e8e8",
					lineHeight: "normal",
				}}
			>
				<div
					style={{
						width: "100%",
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: "20px",
					}}
				>
					{/* Logo */}
					<div
						onClick={handleLogoClick}
						style={{
							display: "flex",
							alignItems: "center",
							cursor: "pointer",
							transition: "all 0.3s ease",
							flexShrink: 0,
						}}
					>
						<div
							style={{
								fontSize: "28px",
								marginRight: "12px",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								width: "40px",
								height: "40px",
								background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
								borderRadius: "10px",
								boxShadow: "0 4px 12px rgba(99, 102, 241, 0.25)",
							}}
						>
							<ShoppingOutlined style={{ fontSize: "22px", color: "#ffffff" }} />
						</div>
						<div className="logo-text">
							<div
								style={{
									color: "#1a202c",
									fontSize: "22px",
									fontWeight: 700,
									lineHeight: "1.2",
									letterSpacing: "-0.5px",
									background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
									WebkitBackgroundClip: "text",
									WebkitTextFillColor: "transparent",
								}}
							>
								TechStore
							</div>
							<div
								style={{
									color: "#718096",
									fontSize: "10px",
									fontWeight: 500,
									letterSpacing: "0.5px",
									textTransform: "uppercase",
									marginTop: "1px",
								}}
							>
								Premium Laptops
							</div>
						</div>
					</div>

					{/* Navigation - Hidden on mobile */}
					<div
						className="desktop-nav"
						style={{ display: "flex", alignItems: "center", marginLeft: "8px" }}
					>
						<Space size="small">
							<Button
								type="text"
								icon={<HomeOutlined />}
								onClick={() => navigate("/")}
								style={{
									color: "#4a5568",
									height: "36px",
									borderRadius: "8px",
									padding: "0 14px",
									fontWeight: 500,
									fontSize: "14px",
									display: "flex",
									alignItems: "center",
								}}
							>
								Trang chủ
							</Button>
							<Button
								type="text"
								icon={<ShoppingOutlined />}
								onClick={() => navigate("/products")}
								style={{
									color: "#4a5568",
									height: "36px",
									borderRadius: "8px",
									padding: "0 14px",
									fontWeight: 500,
									fontSize: "14px",
									display: "flex",
									alignItems: "center",
								}}
							>
								Sản phẩm
							</Button>
						</Space>
					</div>

					{/* Search */}
					<div style={{ flex: "1 1 auto", minWidth: 0, maxWidth: "500px", marginLeft: "16px" }}>
						<Input.Search
							placeholder="Tìm kiếm laptop, thương hiệu, cấu hình..."
							allowClear
							enterButton={
								<Button
									type="primary"
									icon={<SearchOutlined />}
									style={{
										background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
										border: "none",
										height: "40px",
									}}
								/>
							}
							size="large"
							onSearch={handleSearch}
							onFocus={() => setSearchFocused(true)}
							onBlur={() => setSearchFocused(false)}
							style={{ height: "40px" }}
						/>
					</div>

					{/* Actions */}
					<div
						style={{
							display: "flex",
							alignItems: "center",
							gap: "8px",
							marginLeft: "16px",
							flexShrink: 0,
						}}
					>
						<Space size="small">
							{/* Wishlist - Hidden on mobile */}
							<Button
								type="text"
								icon={<HeartOutlined style={{ fontSize: "18px" }} />}
								onClick={() => navigate("/wishlist")}
								className="hide-on-mobile"
								style={{
									height: "40px",
									width: "40px",
									borderRadius: "10px",
									background: "#f7fafc",
									border: "1px solid #e2e8f0",
									color: "#4a5568",
								}}
							/>

							{/* Notifications - Hidden on mobile */}
							<Badge count={0} size="small" offset={[-4, 4]} className="hide-on-mobile">
								<Button
									type="text"
									icon={<BellOutlined style={{ fontSize: "18px" }} />}
									style={{
										height: "40px",
										width: "40px",
										borderRadius: "10px",
										background: "#f7fafc",
										border: "1px solid #e2e8f0",
										color: "#4a5568",
									}}
								/>
							</Badge>

							{/* Shopping Cart */}
							<Badge count={getTotalItems()} size="small" offset={[-4, 4]}>
								<Button
									type="text"
									icon={<ShoppingCartOutlined style={{ fontSize: "20px" }} />}
									onClick={() => navigate("/cart")}
									style={{
										height: "40px",
										width: "40px",
										borderRadius: "10px",
										background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
										border: "none",
										color: "#ffffff",
									}}
								/>
							</Badge>

							<Divider type="vertical" style={{ borderColor: "#e2e8f0", height: "28px" }} />

							{/* User Section */}
							{user ? (
								<Dropdown
									menu={{ items: userMenuItems }}
									placement="bottomRight"
									trigger={["click"]}
									dropdownRender={(menu) => (
										<div
											style={{
												background: "#fff",
												borderRadius: "16px",
												boxShadow: "0 12px 40px rgba(0, 0, 0, 0.12)",
												padding: "8px 0",
												minWidth: "240px",
												overflow: "hidden",
											}}
										>
											<div
												style={{
													padding: "16px 20px",
													borderBottom: "1px solid #f0f0f0",
													marginBottom: "8px",
													display: "flex",
													alignItems: "center",
													gap: "12px",
												}}
											>
												<Avatar
													size={48}
													icon={<UserOutlined />}
													style={{
														background:
															"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
														boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
													}}
												/>
												<div style={{ flex: 1 }}>
													<div
														style={{
															fontWeight: 600,
															fontSize: "15px",
															color: "#1a202c",
														}}
													>
														{user.email.split("@")[0]}
													</div>
													<div
														style={{
															fontSize: "13px",
															color: "#718096",
															marginTop: "2px",
														}}
													>
														{user.email}
													</div>
													{user.role === "admin" && (
														<div
															style={{
																fontSize: "11px",
																color: "#667eea",
																fontWeight: 700,
																textTransform: "uppercase",
																marginTop: "4px",
																letterSpacing: "0.5px",
															}}
														>
															Quản trị viên
														</div>
													)}
												</div>
											</div>
											{menu}
										</div>
									)}
								>
									<Button
										type="text"
										style={{
											height: "40px",
											borderRadius: "10px",
											padding: "0 14px",
											background: "#f7fafc",
											border: "1px solid #e2e8f0",
											display: "flex",
											alignItems: "center",
											gap: "9px",
											maxWidth: "180px",
										}}
									>
										<Avatar
											size={32}
											icon={<UserOutlined />}
											style={{
												background:
													"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
												boxShadow: "0 2px 8px rgba(102, 126, 234, 0.3)",
											}}
										/>
										<span
											style={{
												color: "#2d3748",
												fontWeight: 500,
												fontSize: "14px",
												maxWidth: "100px",
												overflow: "hidden",
												textOverflow: "ellipsis",
											}}
											className="user-name"
										>
											{user.email.split("@")[0]}
										</span>
									</Button>
								</Dropdown>
							) : (
								<Space size="small">
									<Button
										type="text"
										onClick={() => navigate("/login")}
										style={{
											height: "36px",
											borderRadius: "8px",
											padding: "0 18px",
											border: "1.5px solid #e2e8f0",
											color: "#4a5568",
											fontWeight: 600,
											fontSize: "14px",
											display: "flex",
											alignItems: "center",
										}}
									>
										Đăng nhập
									</Button>
									<Button
										type="primary"
										onClick={() => navigate("/register")}
										style={{
											height: "36px",
											borderRadius: "8px",
											padding: "0 18px",
											background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
											border: "none",
											fontWeight: 600,
											fontSize: "14px",
											boxShadow: "0 4px 12px rgba(99, 102, 241, 0.25)",
											display: "flex",
											alignItems: "center",
										}}
									>
										Đăng ký
									</Button>
								</Space>
							)}
						</Space>
					</div>
				</div>
			</AntHeader>

			<style>{`
				.logo-text {
					display: none;
				}
				@media (min-width: 576px) {
					.logo-text {
						display: block;
					}
				}
				.desktop-nav {
					display: none !important;
				}
				@media (min-width: 992px) {
					.desktop-nav {
						display: block !important;
					}
				}
				.hide-on-mobile {
					display: none !important;
				}
				@media (min-width: 576px) {
					.hide-on-mobile {
						display: flex !important;
					}
				}
				.user-name {
					display: none !important;
				}
				@media (min-width: 576px) {
					.user-name {
						display: inline !important;
					}
				}
			`}</style>
		</>
	);
};

export default Header;

import React, { useState } from "react";
import { Layout, Menu, Button, Dropdown, Avatar, Typography } from "antd";
import {
	DashboardOutlined,
	LaptopOutlined,
	ShoppingOutlined,
	PictureOutlined,
	MenuFoldOutlined,
	MenuUnfoldOutlined,
	UserOutlined,
	LogoutOutlined,
	SettingOutlined,
	TeamOutlined,
	TagsOutlined,
	BankOutlined,
	ShopOutlined,
	GiftOutlined,
	StarOutlined,
} from "@ant-design/icons";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const { Sider, Content } = Layout;
const { Text } = Typography;

interface AdminLayoutProps {
	children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
	const [collapsed, setCollapsed] = useState(false);
	const location = useLocation();
	const navigate = useNavigate();
	const { user, logout } = useAuth();

	const handleLogout = () => {
		logout();
		navigate("/login");
	};

	const userMenuItems = [
		{
			key: "profile",
			icon: <UserOutlined />,
			label: "Hồ sơ cá nhân",
			onClick: () => navigate("/profile"),
		},
		{
			key: "settings",
			icon: <SettingOutlined />,
			label: "Cài đặt",
		},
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
	];

	const menuItems = [
		{
			key: "/admin",
			icon: <DashboardOutlined />,
			label: <Link to="/admin">Dashboard</Link>,
		},
		{
			key: "/admin/users",
			icon: <TeamOutlined />,
			label: <Link to="/admin/users">Quản lý người dùng</Link>,
		},
		{
			key: "/admin/laptops",
			icon: <LaptopOutlined />,
			label: <Link to="/admin/laptops">Quản lý Laptop</Link>,
		},
		{
			key: "/admin/orders",
			icon: <ShoppingOutlined />,
			label: <Link to="/admin/orders">Quản lý Đơn hàng</Link>,
		},
		{
			key: "/admin/reviews",
			icon: <StarOutlined />,
			label: <Link to="/admin/reviews">Quản lý Đánh giá</Link>,
		},
		{
			key: "/admin/banners",
			icon: <PictureOutlined />,
			label: <Link to="/admin/banners">Quản lý Banner</Link>,
		},
		{
			key: "/admin/categories",
			icon: <TagsOutlined />,
			label: <Link to="/admin/categories">Quản lý Danh mục</Link>,
		},
		{
			key: "/admin/brands",
			icon: <BankOutlined />,
			label: <Link to="/admin/brands">Quản lý Thương hiệu</Link>,
		},
		{
			key: "/admin/coupons",
			icon: <GiftOutlined />,
			label: <Link to="/admin/coupons">Quản lý Coupon</Link>,
		},
		{
			key: "/admin/store-locations",
			icon: <ShopOutlined />,
			label: <Link to="/admin/store-locations">Địa chỉ Cửa hàng</Link>,
		},
	];

	return (
		<Layout style={{ minHeight: "100vh" }}>
			<Layout>
				<Sider
					trigger={null}
					collapsible
					collapsed={collapsed}
					style={{
						background: "#fff",
						boxShadow: "2px 0 8px rgba(0,0,0,0.1)",
						marginTop: "64px", // Header height
						height: "calc(100vh - 64px)",
						position: "fixed",
						left: 0,
						top: 0,
						zIndex: 100,
					}}
					width={250}
				>
					<div
						style={{
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							padding: "16px",
							borderBottom: "1px solid #f0f0f0",
						}}
					>
						{!collapsed && user && (
							<div style={{ display: "flex", alignItems: "center", flex: 1 }}>
								<Avatar
									size={32}
									icon={<UserOutlined />}
									style={{
										background: "linear-gradient(45deg, #667eea, #764ba2)",
										marginRight: "8px",
									}}
								/>
								<div style={{ overflow: "hidden" }}>
									<Text
										strong
										style={{
											fontSize: "14px",
											display: "block",
											whiteSpace: "nowrap",
											overflow: "hidden",
											textOverflow: "ellipsis",
										}}
									>
										{user.email.split("@")[0]}
									</Text>
									<Text
										type="secondary"
										style={{
											fontSize: "12px",
											display: "block",
											whiteSpace: "nowrap",
											overflow: "hidden",
											textOverflow: "ellipsis",
										}}
									>
										Admin
									</Text>
								</div>
							</div>
						)}

						<Dropdown menu={{ items: userMenuItems }} placement="bottomRight" trigger={["click"]}>
							<Button
								type="text"
								icon={collapsed ? <UserOutlined /> : <SettingOutlined />}
								style={{
									border: "none",
									background: "transparent",
								}}
							/>
						</Dropdown>
					</div>

					<Button
						type="text"
						icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
						onClick={() => setCollapsed(!collapsed)}
						style={{
							fontSize: "16px",
							width: "100%",
							height: 48,
							border: "none",
							borderBottom: "1px solid #f0f0f0",
						}}
					/>

					<Menu
						mode="inline"
						selectedKeys={[location.pathname]}
						items={menuItems}
						style={{
							border: "none",
							background: "#fff",
						}}
					/>
				</Sider>

				<Layout
					style={{
						marginLeft: collapsed ? 80 : 250,
						transition: "margin-left 0.3s",
					}}
				>
					<Content
						style={{
							minHeight: "100vh",
							background: "#f5f5f5",
						}}
					>
						{children}
					</Content>
				</Layout>
			</Layout>
		</Layout>
	);
};

export default AdminLayout;

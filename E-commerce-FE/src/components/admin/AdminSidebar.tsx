import React from "react";
import {
	Drawer,
	List,
	ListItem,
	ListItemButton,
	ListItemIcon,
	ListItemText,
	Divider,
	Typography,
	Box,
} from "@mui/material";
import {
	Dashboard,
	Laptop,
	ShoppingCart,
	People,
	BarChart,
	Settings,
	Category,
	Business,
	Image,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";

const drawerWidth = 240;

interface AdminSidebarProps {
	open: boolean;
	onClose: () => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ open, onClose }) => {
	const location = useLocation();
	const navigate = useNavigate();

	const menuItems = [
		{ text: "Dashboard", icon: <Dashboard />, path: "/admin" },
		{ text: "Laptop", icon: <Laptop />, path: "/admin/laptops" },
		{ text: "Sản phẩm", icon: <Laptop />, path: "/admin/products" },
		{ text: "Đơn hàng", icon: <ShoppingCart />, path: "/admin/orders" },
		{ text: "Banner", icon: <Image />, path: "/admin/banners" },
		{ text: "Khách hàng", icon: <People />, path: "/admin/customers" },
		{ text: "Danh mục", icon: <Category />, path: "/admin/categories" },
		{ text: "Thương hiệu", icon: <Business />, path: "/admin/brands" },
		{ text: "Thống kê", icon: <BarChart />, path: "/admin/analytics" },
		{ text: "Cài đặt", icon: <Settings />, path: "/admin/settings" },
	];

	const handleNavigation = (path: string) => {
		navigate(path);
		onClose();
	};

	const drawer = (
		<div>
			<Box sx={{ p: 2, textAlign: "center" }}>
				<Typography variant="h6" component="div">
					Admin Panel
				</Typography>
			</Box>
			<Divider />
			<List>
				{menuItems.map((item) => (
					<ListItem key={item.text} disablePadding>
						<ListItemButton
							selected={location.pathname === item.path}
							onClick={() => handleNavigation(item.path)}
						>
							<ListItemIcon>{item.icon}</ListItemIcon>
							<ListItemText primary={item.text} />
						</ListItemButton>
					</ListItem>
				))}
			</List>
		</div>
	);

	return (
		<>
			{/* Desktop Drawer */}
			<Drawer
				variant="permanent"
				sx={{
					display: { xs: "none", sm: "block" },
					"& .MuiDrawer-paper": {
						boxSizing: "border-box",
						width: drawerWidth,
					},
				}}
				open
			>
				{drawer}
			</Drawer>

			{/* Mobile Drawer */}
			<Drawer
				variant="temporary"
				open={open}
				onClose={onClose}
				ModalProps={{
					keepMounted: true, // Better open performance on mobile.
				}}
				sx={{
					display: { xs: "block", sm: "none" },
					"& .MuiDrawer-paper": {
						boxSizing: "border-box",
						width: drawerWidth,
					},
				}}
			>
				{drawer}
			</Drawer>
		</>
	);
};

export default AdminSidebar;

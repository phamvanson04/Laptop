import React from "react";
import { Box, Typography } from "@mui/material";
import BannerTable from "../../components/admin/BannerTable";
import AdminLayout from "../../components/admin/AdminLayout";

const AdminBannersPage: React.FC = () => {
	return (
		<AdminLayout>
			<Box sx={{ p: 3 }}>
				<Typography
					variant="h4"
					component="h1"
					sx={{
						mb: 3,
						fontWeight: 600,
						color: "#1976d2",
					}}
				>
					🎯 Quản lý Banner
				</Typography>
				<BannerTable />
			</Box>
		</AdminLayout>
	);
};

export default AdminBannersPage;

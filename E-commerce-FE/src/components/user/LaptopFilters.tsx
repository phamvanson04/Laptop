import React from "react";
import { Paper, Typography, TextField, MenuItem, FormControl, InputLabel, Select, Box, Divider } from "@mui/material";

interface LaptopFiltersProps {
	filters: {
		search: string;
		categoryId: string;
		brandId: string;
		sortBy: string;
		sortOrder: string;
	};
	onFiltersChange: (filters: any) => void;
}

const LaptopFilters: React.FC<LaptopFiltersProps> = ({ filters, onFiltersChange }) => {
	const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		onFiltersChange({
			...filters,
			search: event.target.value,
		});
	};

	const handleSortChange = (field: string, value: string) => {
		onFiltersChange({
			...filters,
			[field]: value,
		});
	};

	return (
		<Paper sx={{ p: 3, mb: 3 }}>
			<Typography variant="h6" gutterBottom>
				Bộ lọc tìm kiếm
			</Typography>

			{/* Search */}
			<TextField
				fullWidth
				label="Tìm kiếm laptop"
				value={filters.search}
				onChange={handleSearchChange}
				variant="outlined"
				sx={{ mb: 3 }}
				placeholder="Nhập tên laptop, thương hiệu..."
			/>

			<Divider sx={{ my: 2 }} />

			{/* Sort Options */}
			<Typography variant="subtitle1" gutterBottom>
				Sắp xếp theo
			</Typography>
			<Box sx={{ display: "flex", gap: 2, mb: 2 }}>
				<FormControl size="small" sx={{ minWidth: 120 }}>
					<InputLabel>Tiêu chí</InputLabel>
					<Select
						value={filters.sortBy}
						onChange={(e) => handleSortChange("sortBy", e.target.value)}
						label="Tiêu chí"
					>
						<MenuItem value="createdAt">Mới nhất</MenuItem>
						<MenuItem value="price">Giá</MenuItem>
						<MenuItem value="name">Tên</MenuItem>
						<MenuItem value="rating">Đánh giá</MenuItem>
					</Select>
				</FormControl>

				<FormControl size="small" sx={{ minWidth: 100 }}>
					<InputLabel>Thứ tự</InputLabel>
					<Select
						value={filters.sortOrder}
						onChange={(e) => handleSortChange("sortOrder", e.target.value)}
						label="Thứ tự"
					>
						<MenuItem value="ASC">Tăng dần</MenuItem>
						<MenuItem value="DESC">Giảm dần</MenuItem>
					</Select>
				</FormControl>
			</Box>

			{/* Categories - Temporarily simplified */}
			<Typography variant="body2" color="text.secondary">
				Lọc theo danh mục và thương hiệu sẽ được bổ sung sau
			</Typography>
		</Paper>
	);
};

export default LaptopFilters;

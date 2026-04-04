import React, { useState, useEffect } from "react";
import {
	Box,
	TextField,
	Button,
	Grid,
	FormControl,
	InputLabel,
	Select,
	MenuItem,
	Typography,
	CircularProgress,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { Laptop } from "../../types";
import { laptopService } from "../../services/laptopService";
import toast from "react-hot-toast";

interface LaptopFormProps {
	laptop?: Laptop | null;
	onSubmit: () => void;
	onCancel: () => void;
}

interface LaptopFormData {
	name: string;
	sku: string;
	slug: string;
	description: string;
	price: number;
	stock: number;
	categoryId: string;
	brandId: string;
	status: "ACTIVE" | "INACTIVE";
	images: FileList | null;
}

const LaptopForm: React.FC<LaptopFormProps> = ({ laptop, onSubmit, onCancel }) => {
	const [loading, setLoading] = useState(false);

	// Hardcode để test trước - sẽ thay bằng API sau
	const hardcodedCategories = [
		{ id: "cat1", name: "Gaming Laptop" },
		{ id: "cat2", name: "Business Laptop" },
		{ id: "cat3", name: "Ultrabook" },
	];

	const hardcodedBrands = [
		{ id: "brand1", name: "Dell" },
		{ id: "brand2", name: "HP" },
		{ id: "brand3", name: "Asus" },
		{ id: "brand4", name: "Lenovo" },
	];
	const {
		control,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<LaptopFormData>({
		defaultValues: {
			status: "ACTIVE",
		},
	});

	// Auto-generate slug from name
	const generateSlug = (name: string) => {
		return name
			.toLowerCase()
			.replace(/[^a-z0-9\s-]/g, "") // Remove special characters
			.replace(/\s+/g, "-") // Replace spaces with hyphens
			.replace(/-+/g, "-") // Replace multiple hyphens with single hyphen
			.trim();
	};

	useEffect(() => {
		// Không cần fetch data nữa - dùng hardcode
		console.log("LaptopForm loaded with hardcoded data");
	}, []);

	useEffect(() => {
		if (laptop) {
			reset({
				name: laptop.name,
				sku: laptop.sku || "",
				slug: laptop.slug || "",
				description: laptop.description,
				price: Number(laptop.price) || 0,
				stock: laptop.stock,
				categoryId: laptop.category?.id || "",
				brandId: laptop.brand?.id || "",
				status: "ACTIVE",
				images: null,
			});
		}
	}, [laptop, reset]);

	const onFormSubmit = async (data: LaptopFormData) => {
		try {
			setLoading(true);

			// Create FormData for multipart upload
			const formData = new FormData();
			formData.append("name", data.name);
			formData.append("sku", data.sku);
			formData.append("slug", data.slug || generateSlug(data.name));
			formData.append("description", data.description);
			formData.append("price", data.price.toString());
			formData.append("stock", data.stock.toString());
			formData.append("categoryId", data.categoryId);
			formData.append("brandId", data.brandId);
			formData.append("status", data.status);

			// Add images if selected
			if (data.images && data.images.length > 0) {
				Array.from(data.images).forEach((file) => {
					formData.append("images", file);
				});
			}

			if (laptop) {
				await laptopService.updateLaptop(laptop.id, formData);
				toast.success("Cập nhật sản phẩm thành công");
			} else {
				await laptopService.createLaptop(formData);
				toast.success("Thêm sản phẩm thành công");
			}

			onSubmit();
		} catch (error: any) {
			const errorMessage = error.response?.data?.message || "Có lỗi xảy ra";
			toast.error(errorMessage);
			console.error("Error saving product:", error);
		} finally {
			setLoading(false);
		}
	};

	return (
		<Box component="form" onSubmit={handleSubmit(onFormSubmit)}>
			<Grid container spacing={3}>
				{/* Basic Information */}
				<Grid item xs={12}>
					<Typography variant="h6" gutterBottom>
						Thông tin cơ bản
					</Typography>
				</Grid>

				<Grid item xs={12} md={6}>
					<Controller
						name="name"
						control={control}
						rules={{ required: "Tên sản phẩm là bắt buộc" }}
						render={({ field }) => (
							<TextField
								{...field}
								label="Tên sản phẩm"
								fullWidth
								error={!!errors.name}
								helperText={errors.name?.message}
								onChange={(e) => {
									field.onChange(e);
								}}
							/>
						)}
					/>
				</Grid>

				<Grid item xs={12} md={6}>
					<Controller
						name="sku"
						control={control}
						rules={{ required: "SKU là bắt buộc" }}
						render={({ field }) => (
							<TextField
								{...field}
								label="Mã SKU"
								fullWidth
								error={!!errors.sku}
								helperText={errors.sku?.message}
							/>
						)}
					/>
				</Grid>

				<Grid item xs={12}>
					<Controller
						name="slug"
						control={control}
						rules={{ required: "Slug là bắt buộc" }}
						render={({ field }) => (
							<TextField
								{...field}
								label="Slug URL"
								fullWidth
								error={!!errors.slug}
								helperText={errors.slug?.message}
							/>
						)}
					/>
				</Grid>

				<Grid item xs={12}>
					<Controller
						name="description"
						control={control}
						rules={{ required: "Mô tả là bắt buộc" }}
						render={({ field }) => (
							<TextField
								{...field}
								label="Mô tả sản phẩm"
								fullWidth
								multiline
								rows={4}
								error={!!errors.description}
								helperText={errors.description?.message}
							/>
						)}
					/>
				</Grid>

				<Grid item xs={12} md={4}>
					<Controller
						name="price"
						control={control}
						rules={{
							required: "Giá là bắt buộc",
							min: { value: 0, message: "Giá phải lớn hơn 0" },
						}}
						render={({ field }) => (
							<TextField
								{...field}
								label="Giá (VND)"
								type="number"
								fullWidth
								error={!!errors.price}
								helperText={errors.price?.message}
							/>
						)}
					/>
				</Grid>

				<Grid item xs={12} md={4}>
					<Controller
						name="stock"
						control={control}
						rules={{
							required: "Số lượng tồn kho là bắt buộc",
							min: { value: 0, message: "Số lượng phải lớn hơn hoặc bằng 0" },
						}}
						render={({ field }) => (
							<TextField
								{...field}
								label="Số lượng tồn kho"
								type="number"
								fullWidth
								error={!!errors.stock}
								helperText={errors.stock?.message}
							/>
						)}
					/>
				</Grid>

				<Grid item xs={12} md={4}>
					<Controller
						name="status"
						control={control}
						rules={{ required: "Trạng thái là bắt buộc" }}
						render={({ field }) => (
							<FormControl fullWidth error={!!errors.status}>
								<InputLabel>Trạng thái</InputLabel>
								<Select {...field} label="Trạng thái">
									<MenuItem value="ACTIVE">Hoạt động</MenuItem>
									<MenuItem value="INACTIVE">Không hoạt động</MenuItem>
								</Select>
							</FormControl>
						)}
					/>
				</Grid>

				<Grid item xs={12} md={6}>
					<Controller
						name="categoryId"
						control={control}
						rules={{ required: "Danh mục là bắt buộc" }}
						render={({ field }) => (
							<FormControl fullWidth error={!!errors.categoryId}>
								<InputLabel>Danh mục</InputLabel>
								<Select {...field} label="Danh mục">
									{hardcodedCategories.map((category) => (
										<MenuItem key={category.id} value={category.id}>
											{category.name}
										</MenuItem>
									))}
								</Select>
							</FormControl>
						)}
					/>
				</Grid>

				<Grid item xs={12} md={6}>
					<Controller
						name="brandId"
						control={control}
						rules={{ required: "Thương hiệu là bắt buộc" }}
						render={({ field }) => (
							<FormControl fullWidth error={!!errors.brandId}>
								<InputLabel>Thương hiệu</InputLabel>
								<Select {...field} label="Thương hiệu">
									{hardcodedBrands.map((brand) => (
										<MenuItem key={brand.id} value={brand.id}>
											{brand.name}
										</MenuItem>
									))}
								</Select>
							</FormControl>
						)}
					/>
				</Grid>

				<Grid item xs={12}>
					<Controller
						name="images"
						control={control}
						render={({ field: { onChange } }) => (
							<div>
								<Typography variant="subtitle2" gutterBottom>
									Hình ảnh sản phẩm
								</Typography>
								<input
									type="file"
									multiple
									accept="image/*"
									onChange={(e) => onChange(e.target.files)}
									style={{
										width: "100%",
										padding: "12px",
										border: "2px dashed #ccc",
										borderRadius: "4px",
										backgroundColor: "#fafafa",
									}}
								/>
							</div>
						)}
					/>
				</Grid>

				{/* Form Actions */}
				<Grid item xs={12}>
					<Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
						<Button type="button" variant="outlined" onClick={onCancel} disabled={loading}>
							Hủy
						</Button>
						<Button
							type="submit"
							variant="contained"
							disabled={loading}
							startIcon={loading && <CircularProgress size={20} />}
						>
							{loading ? "Đang lưu..." : laptop ? "Cập nhật" : "Thêm mới"}
						</Button>
					</Box>
				</Grid>
			</Grid>
		</Box>
	);
};

export default LaptopForm;

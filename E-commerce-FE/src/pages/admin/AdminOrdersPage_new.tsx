import React, { useState, useEffect, useCallback } from "react";
import {
	Box,
	Typography,
	Card,
	CardContent,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Paper,
	IconButton,
	Chip,
	CircularProgress,
	Alert,
	TextField,
	FormControl,
	InputLabel,
	Select,
	MenuItem,
	Button,
	Grid,
	Pagination,
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions,
} from "@mui/material";
import {
	Visibility as VisibilityIcon,
	Edit as EditIcon,
	Refresh as RefreshIcon,
	ShoppingCart as ShoppingCartIcon,
	FilterList as FilterListIcon,
} from "@mui/icons-material";
import AdminLayout from "../../components/admin/AdminLayout";
import { orderService } from "../../services/orderService";
import { Order } from "../../types";

const AdminOrdersPage: React.FC = () => {
	const [orders, setOrders] = useState<Order[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState<string | null>(null);
	const [pagination, setPagination] = useState({
		page: 1,
		limit: 10,
		total: 0,
		pages: 0,
	});
	const [filters, setFilters] = useState({
		status: "",
		search: "",
	});
	const [statusDialogOpen, setStatusDialogOpen] = useState(false);
	const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
	const [newStatus, setNewStatus] = useState("");

	const fetchOrders = useCallback(async () => {
		try {
			setLoading(true);
			setError(null);

			const params: any = {
				page: pagination.page,
				limit: pagination.limit,
			};

			if (filters.status) {
				params.status = filters.status;
			}

			console.log("Fetching orders with params:", params);
			const response = await orderService.getAllOrders(params);
			console.log("Orders response:", response);

			setOrders(response.orders || []);
			setPagination((prev) => ({
				...prev,
				total: response.pagination?.total || 0,
				pages: response.pagination?.totalPages || 0,
			}));
		} catch (error: any) {
			console.error("Error fetching orders:", error);
			const errorMessage = error.response?.data?.message || "Không thể tải danh sách đơn hàng";
			setError(errorMessage);
			setOrders([]);
		} finally {
			setLoading(false);
		}
	}, [pagination.page, pagination.limit, filters]);

	useEffect(() => {
		fetchOrders();
	}, [fetchOrders]);

	const handlePageChange = (_event: React.ChangeEvent<unknown>, newPage: number) => {
		setPagination((prev) => ({ ...prev, page: newPage }));
	};

	const handleStatusFilter = (status: string) => {
		setFilters((prev) => ({ ...prev, status }));
		setPagination((prev) => ({ ...prev, page: 1 }));
	};

	const handleUpdateStatus = async () => {
		if (!selectedOrder || !newStatus) return;

		try {
			setLoading(true);
			await orderService.updateOrderStatus(selectedOrder.id, newStatus);
			setSuccess("Cập nhật trạng thái đơn hàng thành công");
			setStatusDialogOpen(false);
			setSelectedOrder(null);
			setNewStatus("");
			await fetchOrders();
		} catch (error: any) {
			console.error("Error updating order status:", error);
			setError(error.response?.data?.message || "Không thể cập nhật trạng thái đơn hàng");
		} finally {
			setLoading(false);
		}
	};

	const openStatusDialog = (order: Order) => {
		setSelectedOrder(order);
		setNewStatus(order.status);
		setStatusDialogOpen(true);
	};

	const formatPrice = (price: number) => {
		return new Intl.NumberFormat("vi-VN", {
			style: "currency",
			currency: "VND",
		}).format(price);
	};

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString("vi-VN");
	};

	const getStatusColor = (status: string) => {
		const normalizedStatus = status.toLowerCase();
		const statusColors: {
			[key: string]: "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning";
		} = {
			pending: "warning",
			confirmed: "info",
			processing: "primary",
			shipped: "primary",
			delivered: "success",
			cancelled: "error",
			completed: "success",
		};
		return statusColors[normalizedStatus] || "default";
	};

	const getStatusLabel = (status: string) => {
		const normalizedStatus = status.toLowerCase();
		const statusLabels: { [key: string]: string } = {
			pending: "Chờ xác nhận",
			confirmed: "Đã xác nhận",
			processing: "Đang xử lý",
			shipped: "Đã gửi hàng",
			delivered: "Đã giao hàng",
			cancelled: "Đã hủy",
			completed: "Hoàn thành",
		};
		return statusLabels[normalizedStatus] || status;
	};

	if (loading && orders.length === 0) {
		return (
			<AdminLayout>
				<Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "50vh" }}>
					<CircularProgress size={60} />
				</Box>
			</AdminLayout>
		);
	}

	return (
		<AdminLayout>
			<Box sx={{ p: 3 }}>
				{/* Header */}
				<Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
					<Typography
						variant="h4"
						component="h1"
						sx={{ fontWeight: 600, display: "flex", alignItems: "center", gap: 1 }}
					>
						<ShoppingCartIcon sx={{ color: "#1976d2" }} />
						Quản lý Đơn hàng
					</Typography>
					<Button
						variant="outlined"
						onClick={fetchOrders}
						startIcon={<RefreshIcon />}
						disabled={loading}
					>
						Làm mới
					</Button>
				</Box>

				{/* Success/Error Messages */}
				{success && (
					<Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess(null)}>
						{success}
					</Alert>
				)}
				{error && (
					<Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
						{error}
					</Alert>
				)}

				{/* Filters */}
				<Card elevation={1} sx={{ mb: 3 }}>
					<CardContent>
						<Grid container spacing={2} alignItems="center">
							<Grid item>
								<FilterListIcon color="action" />
							</Grid>
							<Grid item xs={12} sm={6} md={3}>
								<FormControl fullWidth size="small">
									<InputLabel>Trạng thái</InputLabel>
									<Select
										value={filters.status}
										label="Trạng thái"
										onChange={(e) => handleStatusFilter(e.target.value)}
									>
										<MenuItem value="">Tất cả</MenuItem>
										<MenuItem value="PENDING">Chờ xác nhận</MenuItem>
										<MenuItem value="CONFIRMED">Đã xác nhận</MenuItem>
										<MenuItem value="PROCESSING">Đang xử lý</MenuItem>
										<MenuItem value="SHIPPED">Đã gửi hàng</MenuItem>
										<MenuItem value="DELIVERED">Đã giao hàng</MenuItem>
										<MenuItem value="COMPLETED">Hoàn thành</MenuItem>
										<MenuItem value="CANCELLED">Đã hủy</MenuItem>
									</Select>
								</FormControl>
							</Grid>
							<Grid item xs={12} sm={6} md={4}>
								<TextField
									fullWidth
									size="small"
									label="Tìm kiếm theo mã đơn hàng"
									value={filters.search}
									onChange={(e) =>
										setFilters((prev) => ({ ...prev, search: e.target.value }))
									}
									placeholder="Nhập mã đơn hàng..."
								/>
							</Grid>
						</Grid>
					</CardContent>
				</Card>

				{/* Orders Table */}
				<Card elevation={3}>
					<CardContent sx={{ p: 0 }}>
						<TableContainer component={Paper}>
							<Table>
								<TableHead>
									<TableRow>
										<TableCell>Mã đơn hàng</TableCell>
										<TableCell>Khách hàng</TableCell>
										<TableCell>Sản phẩm</TableCell>
										<TableCell>Số lượng</TableCell>
										<TableCell>Tổng tiền</TableCell>
										<TableCell>Trạng thái thanh toán</TableCell>
										<TableCell>Trạng thái đơn hàng</TableCell>
										<TableCell>Phương thức</TableCell>
										<TableCell>Ngày tạo</TableCell>
										<TableCell>Hành động</TableCell>
									</TableRow>
								</TableHead>
								<TableBody>
									{orders.map((order) => (
										<TableRow key={order.id} hover>
											<TableCell>
												<Box>
													<Typography
														variant="subtitle2"
														sx={{ fontWeight: 600 }}
													>
														#{order.orderNumber || order.id}
													</Typography>
													<Typography variant="caption" color="text.secondary">
														{new Date(order.createdAt).toLocaleString(
															"vi-VN",
														)}
													</Typography>
												</Box>
											</TableCell>
											<TableCell>
												<Box>
													<Typography variant="body2" sx={{ fontWeight: 500 }}>
														{order.customerName || "N/A"}
													</Typography>
													<Typography variant="caption" color="text.secondary">
														{order.shippingPhone || "N/A"}
													</Typography>
													{order.customerEmail && (
														<Typography
															variant="caption"
															color="text.secondary"
															display="block"
														>
															{order.customerEmail}
														</Typography>
													)}
												</Box>
											</TableCell>
											<TableCell>
												<Box sx={{ maxWidth: 200 }}>
													{order.items && order.items.length > 0 ? (
														<>
															{order.items.map((item, index) => (
																<Box
																	key={item.id}
																	sx={{
																		mb:
																			index <
																			order.items!.length - 1
																				? 1
																				: 0,
																	}}
																>
																	<Box
																		sx={{
																			display: "flex",
																			alignItems: "center",
																			gap: 1,
																		}}
																	>
																		{item.productImage && (
																			<Box
																				component="img"
																				src={
																					item.productImage
																				}
																				alt={
																					item.productName
																				}
																				sx={{
																					width: 40,
																					height: 40,
																					borderRadius: 1,
																					objectFit:
																						"cover",
																				}}
																			/>
																		)}
																		<Box>
																			<Typography
																				variant="body2"
																				sx={{
																					fontWeight: 500,
																				}}
																			>
																				{item.productName}
																			</Typography>
																			<Typography
																				variant="caption"
																				color="text.secondary"
																			>
																				SKU:{" "}
																				{item.productSku}
																			</Typography>
																		</Box>
																	</Box>
																</Box>
															))}
														</>
													) : (
														<Typography
															variant="body2"
															color="text.secondary"
														>
															Không có sản phẩm
														</Typography>
													)}
												</Box>
											</TableCell>
											<TableCell>
												<Typography variant="body2" sx={{ fontWeight: 500 }}>
													{order.totalItems || 0} sản phẩm
												</Typography>
											</TableCell>
											<TableCell>
												<Box>
													<Typography
														variant="body2"
														sx={{ fontWeight: 600, color: "success.main" }}
													>
														{formatPrice(order.totalAmount || 0)}
													</Typography>
													<Typography
														variant="caption"
														color="text.secondary"
														display="block"
													>
														Phí ship: {formatPrice(order.shippingFee || 0)}
													</Typography>
													<Typography
														variant="caption"
														color="text.secondary"
														display="block"
													>
														Thuế: {formatPrice(order.taxAmount || 0)}
													</Typography>
												</Box>
											</TableCell>
											<TableCell>
												<Chip
													label={
														order.paymentStatus === "completed"
															? "Đã thanh toán"
															: order.paymentStatus === "pending"
															? "Chờ thanh toán"
															: order.paymentStatus
													}
													color={
														order.paymentStatus === "completed"
															? "success"
															: "warning"
													}
													size="small"
												/>
												{order.paymentTransactionId && (
													<Typography
														variant="caption"
														color="text.secondary"
														display="block"
													>
														ID: {order.paymentTransactionId}
													</Typography>
												)}
											</TableCell>
											<TableCell>
												<Chip
													label={getStatusLabel(order.status)}
													color={getStatusColor(order.status)}
													size="small"
												/>
												{order.confirmedAt && (
													<Typography
														variant="caption"
														color="text.secondary"
														display="block"
													>
														Xác nhận:{" "}
														{new Date(order.confirmedAt).toLocaleDateString(
															"vi-VN",
														)}
													</Typography>
												)}
											</TableCell>
											<TableCell>
												<Chip
													label={
														order.paymentMethod === "COD"
															? "Thu hộ"
															: order.paymentMethod === "MOMO"
															? "MoMo"
															: order.paymentMethod
													}
													variant="outlined"
													size="small"
												/>
											</TableCell>
											<TableCell>
												<Typography variant="body2" color="text.secondary">
													{formatDate(order.createdAt)}
												</Typography>
											</TableCell>
											<TableCell>
												<Box sx={{ display: "flex", gap: 1 }}>
													<IconButton size="small" color="primary">
														<VisibilityIcon />
													</IconButton>
													<IconButton
														size="small"
														color="success"
														onClick={() => openStatusDialog(order)}
														disabled={loading}
													>
														<EditIcon />
													</IconButton>
												</Box>
											</TableCell>
										</TableRow>
									))}
									{orders.length === 0 && (
										<TableRow>
											<TableCell colSpan={10} align="center" sx={{ py: 4 }}>
												<Typography variant="body1" color="text.secondary">
													{loading ? "Đang tải..." : "Chưa có đơn hàng nào"}
												</Typography>
											</TableCell>
										</TableRow>
									)}
								</TableBody>
							</Table>
						</TableContainer>

						{/* Pagination */}
						{pagination.pages > 1 && (
							<Box sx={{ display: "flex", justifyContent: "center", p: 2 }}>
								<Pagination
									count={pagination.pages}
									page={pagination.page}
									onChange={handlePageChange}
									color="primary"
									size="large"
								/>
							</Box>
						)}
					</CardContent>
				</Card>

				{/* Update Status Dialog */}
				<Dialog open={statusDialogOpen} onClose={() => setStatusDialogOpen(false)} maxWidth="sm" fullWidth>
					<DialogTitle>
						Cập nhật trạng thái đơn hàng #{selectedOrder?.orderNumber || selectedOrder?.id}
					</DialogTitle>
					<DialogContent>
						<Box sx={{ mt: 2 }}>
							<FormControl fullWidth>
								<InputLabel>Trạng thái mới</InputLabel>
								<Select
									value={newStatus}
									label="Trạng thái mới"
									onChange={(e) => setNewStatus(e.target.value)}
								>
									<MenuItem value="PENDING">Chờ xác nhận</MenuItem>
									<MenuItem value="CONFIRMED">Đã xác nhận</MenuItem>
									<MenuItem value="PROCESSING">Đang xử lý</MenuItem>
									<MenuItem value="SHIPPED">Đã gửi hàng</MenuItem>
									<MenuItem value="DELIVERED">Đã giao hàng</MenuItem>
									<MenuItem value="COMPLETED">Hoàn thành</MenuItem>
									<MenuItem value="CANCELLED">Đã hủy</MenuItem>
								</Select>
							</FormControl>
						</Box>
					</DialogContent>
					<DialogActions>
						<Button onClick={() => setStatusDialogOpen(false)}>Hủy</Button>
						<Button
							onClick={handleUpdateStatus}
							variant="contained"
							disabled={!newStatus || newStatus === selectedOrder?.status || loading}
						>
							{loading ? <CircularProgress size={20} /> : "Cập nhật"}
						</Button>
					</DialogActions>
				</Dialog>
			</Box>
		</AdminLayout>
	);
};

export default AdminOrdersPage;

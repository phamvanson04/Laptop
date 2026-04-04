import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Typography, Box, Card, CardContent, Button, Alert, CircularProgress, Divider } from "@mui/material";
import { CheckCircle, ShoppingBag, Home } from "@mui/icons-material";
import Layout from "../../components/layout/Layout";

const OrderSuccessPage: React.FC = () => {
	const { orderNumber } = useParams<{ orderNumber: string }>();
	const navigate = useNavigate();
	const [orderDetails, setOrderDetails] = useState<any>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchOrderDetails = async () => {
			try {
				if (orderNumber) {
					// Fetch order details by order number
					const response = await fetch(`http://localhost:3052/api/orders/number/${orderNumber}`, {
						credentials: "include",
					});
					const result = await response.json();

					if (result.success) {
						setOrderDetails(result.data);
					}
				}
			} catch (error) {
				console.error("Error fetching order details:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchOrderDetails();
	}, [orderNumber]);

	if (loading) {
		return (
			<Layout>
				<Container maxWidth="sm" sx={{ mt: 4, textAlign: "center" }}>
					<CircularProgress />
					<Typography variant="h6" sx={{ mt: 2 }}>
						Đang tải thông tin đơn hàng...
					</Typography>
				</Container>
			</Layout>
		);
	}

	return (
		<Layout>
			<Container maxWidth="md" sx={{ py: 4 }}>
				<Card sx={{ textAlign: "center", mb: 4 }}>
					<CardContent sx={{ py: 4 }}>
						<CheckCircle sx={{ fontSize: 64, color: "success.main", mb: 2 }} />
						<Typography variant="h4" gutterBottom color="success.main">
							🎉 Thanh toán thành công!
						</Typography>
						<Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
							Cảm ơn bạn đã tin tưởng và mua hàng tại cửa hàng
						</Typography>

						<Alert severity="success" sx={{ mb: 3 }}>
							Đơn hàng của bạn đã được xác nhận và đang được chuẩn bị giao hàng
						</Alert>
					</CardContent>
				</Card>

				{orderDetails && (
					<Card sx={{ mb: 4 }}>
						<CardContent>
							<Typography variant="h6" gutterBottom>
								Chi tiết đơn hàng
							</Typography>
							<Divider sx={{ mb: 2 }} />

							<Box sx={{ mb: 2 }}>
								<Typography>
									<strong>Mã đơn hàng:</strong> {orderDetails.orderNumber}
								</Typography>
								<Typography>
									<strong>Trạng thái:</strong>
									<span style={{ color: "green", marginLeft: 8 }}>
										{orderDetails.status === "CONFIRMED"
											? "Đã xác nhận"
											: orderDetails.status}
									</span>
								</Typography>
								<Typography>
									<strong>Phương thức thanh toán:</strong> {orderDetails.paymentMethod}
								</Typography>
								<Typography>
									<strong>Trạng thái thanh toán:</strong>
									<span style={{ color: "green", marginLeft: 8 }}>
										{orderDetails.paymentStatus === "COMPLETED"
											? "Đã thanh toán"
											: orderDetails.paymentStatus}
									</span>
								</Typography>
								<Typography>
									<strong>Tổng tiền:</strong> {orderDetails.totalAmount?.toLocaleString()}{" "}
									VND
								</Typography>
								<Typography>
									<strong>Địa chỉ giao hàng:</strong> {orderDetails.shippingAddress}
								</Typography>
								<Typography>
									<strong>Số điện thoại:</strong> {orderDetails.shippingPhone}
								</Typography>
							</Box>
						</CardContent>
					</Card>
				)}

				<Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
					<Button
						variant="contained"
						startIcon={<ShoppingBag />}
						onClick={() => navigate("/orders")}
						size="large"
					>
						Xem đơn hàng của tôi
					</Button>
					<Button variant="outlined" startIcon={<Home />} onClick={() => navigate("/")} size="large">
						Về trang chủ
					</Button>
				</Box>
			</Container>
		</Layout>
	);
};

export default OrderSuccessPage;

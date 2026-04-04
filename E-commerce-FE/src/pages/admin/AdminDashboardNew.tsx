import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import { FiShoppingBag, FiUsers, FiDollarSign, FiTrendingUp, FiPackage, FiShoppingCart } from "react-icons/fi";
import { StatCard } from "../../components/admin/StatCard";

const DashboardWrapper = styled.div`
	max-width: 1400px;
	margin: 0 auto;
`;

const WelcomeSection = styled(motion.div)`
	background: var(--primary-gradient);
	border-radius: 1.5rem;
	padding: 3rem 2rem;
	margin-bottom: 2rem;
	color: white;
	position: relative;
	overflow: hidden;

	&::before {
		content: "";
		position: absolute;
		top: -50%;
		right: -10%;
		width: 300px;
		height: 300px;
		background: rgba(255, 255, 255, 0.1);
		border-radius: 50%;
	}

	h1 {
		margin: 0 0 0.5rem 0;
		font-size: 2.5rem;
		font-weight: 700;
	}

	p {
		margin: 0;
		font-size: 1.125rem;
		opacity: 0.9;
	}
`;

const StatsGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
	gap: 1.5rem;
	margin-bottom: 2rem;
`;

const ChartsSection = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
	gap: 1.5rem;
	margin-bottom: 2rem;
`;

const ChartCard = styled(motion.div)`
	background: white;
	border-radius: 1.5rem;
	padding: 2rem;
	box-shadow: var(--shadow-lg);
	border: 1px solid var(--border);
`;

const RecentOrders = styled(motion.div)`
	background: white;
	border-radius: 1.5rem;
	padding: 2rem;
	box-shadow: var(--shadow-lg);
	border: 1px solid var(--border);

	h2 {
		margin: 0 0 1.5rem 0;
		font-size: 1.5rem;
		font-weight: 600;
	}
`;

const OrderItem = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 1rem;
	border-radius: var(--radius-lg);
	margin-bottom: 0.75rem;
	transition: all var(--transition-fast);
	border: 1px solid var(--border);

	&:hover {
		background: var(--surface);
		transform: translateX(4px);
	}
`;

const AdminDashboardNew: React.FC = () => {
	return (
		<DashboardWrapper>
			<WelcomeSection
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
			>
				<h1>👋 Chào mừng trở lại, Admin!</h1>
				<p>Đây là tổng quan về hoạt động kinh doanh của bạn</p>
			</WelcomeSection>

			<StatsGrid>
				<StatCard
					title="Tổng doanh thu"
					value="₫125,6M"
					icon={FiDollarSign}
					trend={{ value: 12.5, isPositive: true }}
					color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
				/>
				<StatCard
					title="Đơn hàng mới"
					value="324"
					icon={FiShoppingBag}
					trend={{ value: 8.2, isPositive: true }}
					color="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
				/>
				<StatCard
					title="Khách hàng"
					value="1,245"
					icon={FiUsers}
					trend={{ value: 3.1, isPositive: false }}
					color="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
				/>
				<StatCard
					title="Sản phẩm"
					value="89"
					icon={FiPackage}
					trend={{ value: 5.4, isPositive: true }}
					color="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
				/>
			</StatsGrid>

			<ChartsSection>
				<ChartCard
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.2 }}
				>
					<h2 style={{ marginTop: 0 }}>📊 Doanh thu theo tháng</h2>
					<div
						style={{
							height: "300px",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							background: "var(--surface)",
							borderRadius: "var(--radius-lg)",
						}}
					>
						<p style={{ color: "var(--text-secondary)" }}>
							Chart placeholder - Có thể tích hợp Recharts hoặc Chart.js
						</p>
					</div>
				</ChartCard>

				<ChartCard
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.3 }}
				>
					<h2 style={{ marginTop: 0 }}>🎯 Top sản phẩm bán chạy</h2>
					<div
						style={{
							height: "300px",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							background: "var(--surface)",
							borderRadius: "var(--radius-lg)",
						}}
					>
						<p style={{ color: "var(--text-secondary)" }}>Chart placeholder - Top products</p>
					</div>
				</ChartCard>
			</ChartsSection>

			<RecentOrders initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
				<h2>📦 Đơn hàng gần đây</h2>
				{[1, 2, 3, 4, 5].map((item) => (
					<OrderItem key={item}>
						<div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
							<div
								style={{
									width: "40px",
									height: "40px",
									borderRadius: "var(--radius-md)",
									background: "var(--primary-gradient)",
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									color: "white",
								}}
							>
								<FiShoppingCart />
							</div>
							<div>
								<div style={{ fontWeight: 600 }}>ORD-{20241201 - item}</div>
								<div style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>
									Nguyễn Văn A
								</div>
							</div>
						</div>
						<div style={{ textAlign: "right" }}>
							<div style={{ fontWeight: 600, color: "var(--primary-main)" }}>
								₫{(Math.random() * 50000000).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
							</div>
							<div style={{ fontSize: "0.875rem", color: "var(--success)" }}>Đã thanh toán</div>
						</div>
					</OrderItem>
				))}
			</RecentOrders>
		</DashboardWrapper>
	);
};

export default AdminDashboardNew;

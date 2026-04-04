import React, { useState } from "react";
import { Row, Col, Pagination, Card, Spin, Alert, Typography, Button, Divider } from "antd";
import { motion, AnimatePresence } from "framer-motion";
import { FiTrendingUp, FiShield, FiZap, FiAward, FiGrid, FiList, FiFilter } from "react-icons/fi";
import Layout from "../../components/layout/Layout";
import LaptopCard from "../../components/user/LaptopCard";
import LaptopFilters from "../../components/user/LaptopFilters";
import BannerCarousel from "../../components/user/BannerCarousel";
import { useLaptops } from "../../hooks/useLaptops";
import { useSearchParams } from "react-router-dom";
import styled from "@emotion/styled";

const { Title, Text } = Typography;

const PageWrapper = styled.div`
	background: #f8fafc;
	min-height: 100vh;
`;

const HeroSection = styled.div`
	position: relative;
	overflow: hidden;

	&::after {
		content: "";
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 150px;
		background: linear-gradient(to top, #f8fafc 0%, transparent 100%);
		pointer-events: none;
		z-index: 1;
	}
`;

const FeatureSection = styled.section`
	padding: 100px 0;
	background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
	position: relative;
`;

const FeatureCard = styled(motion.div)`
	background: white;
	border-radius: 24px;
	padding: 40px 28px;
	box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
	border: 1px solid rgba(102, 126, 234, 0.1);
	text-align: center;
	height: 100%;
	transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

	&:hover {
		transform: translateY(-12px);
		box-shadow: 0 20px 60px rgba(102, 126, 234, 0.15);
		border-color: rgba(102, 126, 234, 0.3);
	}
`;

const IconWrapper = styled.div<{ gradient: string }>`
	width: 80px;
	height: 80px;
	margin: 0 auto 28px;
	background: ${(props) => props.gradient};
	border-radius: 24px;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 12px 32px rgba(102, 126, 234, 0.25);
	transition: all 0.3s ease;

	&:hover {
		transform: rotate(10deg) scale(1.1);
	}
`;

const ProductsSection = styled.section`
	background: white;
	padding: 80px 0 100px;
`;

const SectionHeader = styled.div`
	text-align: center;
	margin-bottom: 70px;
	position: relative;
`;

const FilterSidebar = styled(motion.div)`
	background: white;
	border-radius: 24px;
	box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
	border: 1px solid rgba(0, 0, 0, 0.05);
	overflow: hidden;
	position: sticky;
	top: 100px;
`;

const FilterHeader = styled.div`
	background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	padding: 32px 28px;
	color: white;
`;

const ProductsHeader = styled(motion.div)`
	background: white;
	border-radius: 20px;
	padding: 24px 32px;
	margin-bottom: 32px;
	box-shadow: 0 2px 16px rgba(0, 0, 0, 0.04);
	border: 1px solid rgba(0, 0, 0, 0.05);
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: wrap;
	gap: 16px;
`;

const ViewToggle = styled.div`
	display: flex;
	gap: 8px;
	background: #f8fafc;
	padding: 4px;
	border-radius: 12px;
`;

const ViewButton = styled.button<{ active?: boolean }>`
	background: ${(props) => (props.active ? "white" : "transparent")};
	border: none;
	border-radius: 8px;
	padding: 10px 14px;
	cursor: pointer;
	transition: all 0.3s ease;
	display: flex;
	align-items: center;
	justify-content: center;
	color: ${(props) => (props.active ? "#667eea" : "#8c8c8c")};
	box-shadow: ${(props) => (props.active ? "0 2px 8px rgba(0, 0, 0, 0.08)" : "none")};

	&:hover {
		background: white;
		color: #667eea;
	}
`;

const StatsInfo = styled.div`
	display: flex;
	align-items: center;
	gap: 16px;
	color: #262626;
	font-weight: 500;
`;

const PaginationWrapper = styled(motion.div)`
	display: flex;
	justify-content: center;
	margin-top: 80px;

	.ant-pagination {
		background: white;
		padding: 16px 32px;
		border-radius: 50px;
		box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
	}
`;

const HomePage: React.FC = () => {
	console.log("HomePage component loaded - App is starting at home page");
	const [searchParams, setSearchParams] = useSearchParams();
	const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
	const [showFilters, setShowFilters] = useState(true);
	const [filters, setFilters] = useState({
		page: 1,
		limit: 12,
		categoryId: searchParams.get("category") || "",
		brandId: searchParams.get("brand") || "",
		search: searchParams.get("search") || "",
		sortBy: searchParams.get("sortBy") || "createdAt",
		sortOrder: searchParams.get("sortOrder") || "DESC",
		minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
		maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
	});

	const { laptops, loading, error, totalPages } = useLaptops(filters);

	const handleFiltersChange = (newFilters: any) => {
		const updatedFilters = { ...filters, ...newFilters, page: 1 };
		setFilters(updatedFilters);

		// Update URL params
		const params = new URLSearchParams();
		Object.entries(updatedFilters).forEach(([key, value]) => {
			if (value && key !== "page" && key !== "limit") {
				params.set(key, String(value));
			}
		});
		setSearchParams(params);
	};

	const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
		setFilters({ ...filters, page });
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	if (error) {
		return (
			<Layout>
				<div style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
					<Alert message={error} type="error" showIcon />
				</div>
			</Layout>
		);
	}

	return (
		<Layout>
			<PageWrapper>
				{/* Hero Banner */}
				<HeroSection>
					<BannerCarousel />
				</HeroSection>

				{/* Features Section */}
				<FeatureSection>
					<div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px" }}>
						<SectionHeader>
							<motion.div
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6 }}
							>
								<Title
									level={2}
									style={{
										fontSize: "3rem",
										fontWeight: "800",
										background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
										WebkitBackgroundClip: "text",
										WebkitTextFillColor: "transparent",
										marginBottom: "16px",
										letterSpacing: "-0.5px",
									}}
								>
									Tại Sao Chọn Chúng Tôi?
								</Title>
								<Text style={{ fontSize: "18px", color: "#666", display: "block" }}>
									Trải nghiệm mua sắm laptop đỉnh cao với dịch vụ hoàn hảo
								</Text>
							</motion.div>
						</SectionHeader>

						<Row gutter={[32, 32]}>
							{[
								{
									icon: FiTrendingUp,
									gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
									title: "Sản Phẩm Chính Hãng",
									desc: "100% sản phẩm chính hãng từ các thương hiệu uy tín hàng đầu",
									delay: 0.1,
								},
								{
									icon: FiShield,
									gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
									title: "Bảo Hành Tận Tâm",
									desc: "Bảo hành chính hãng, hỗ trợ đổi trả trong 30 ngày đầu",
									delay: 0.2,
								},
								{
									icon: FiZap,
									gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
									title: "Giao Hàng Nhanh",
									desc: "Giao hàng siêu tốc trong 24h, miễn phí toàn quốc",
									delay: 0.3,
								},
								{
									icon: FiAward,
									gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
									title: "Giá Tốt Nhất",
									desc: "Cam kết giá cạnh tranh, nhiều ưu đãi hấp dẫn",
									delay: 0.4,
								},
							].map((feature, index) => (
								<Col xs={24} sm={12} lg={6} key={index}>
									<FeatureCard
										initial={{ opacity: 0, y: 40 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.5, delay: feature.delay }}
									>
										<IconWrapper gradient={feature.gradient}>
											<feature.icon size={36} color="#fff" />
										</IconWrapper>
										<Title
											level={4}
											style={{
												marginBottom: "14px",
												fontSize: "19px",
												fontWeight: "700",
											}}
										>
											{feature.title}
										</Title>
										<Text style={{ color: "#666", fontSize: "15px", lineHeight: "1.7" }}>
											{feature.desc}
										</Text>
									</FeatureCard>
								</Col>
							))}
						</Row>
					</div>
				</FeatureSection>

				{/* Products Section */}
				<ProductsSection>
					<div style={{ maxWidth: "1600px", margin: "0 auto", padding: "0 24px" }}>
						<SectionHeader>
							<motion.div
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6 }}
							>
								<Title
									level={2}
									style={{
										fontSize: "3rem",
										fontWeight: "800",
										background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
										WebkitBackgroundClip: "text",
										WebkitTextFillColor: "transparent",
										marginBottom: "16px",
										letterSpacing: "-0.5px",
									}}
								>
									Khám Phá Sản Phẩm
								</Title>
								<Text style={{ fontSize: "18px", color: "#666", display: "block" }}>
									Tuyển chọn những laptop cao cấp với cấu hình mạnh mẽ nhất
								</Text>
							</motion.div>
						</SectionHeader>

						<Row gutter={[40, 40]}>
							{/* Filters Sidebar */}
							<AnimatePresence>
								{showFilters && (
									<Col xs={24} lg={6} xl={5}>
										<FilterSidebar
											initial={{ opacity: 0, x: -40 }}
											animate={{ opacity: 1, x: 0 }}
											exit={{ opacity: 0, x: -40 }}
											transition={{ duration: 0.4 }}
										>
											<FilterHeader>
												<Title
													level={4}
													style={{
														color: "#fff",
														margin: 0,
														fontSize: "20px",
														fontWeight: "700",
														display: "flex",
														alignItems: "center",
														gap: "12px",
													}}
												>
													<FiFilter size={22} />
													Bộ Lọc
												</Title>
											</FilterHeader>
											<div style={{ padding: "32px 24px" }}>
												<LaptopFilters
													filters={filters}
													onFiltersChange={handleFiltersChange}
												/>
											</div>
										</FilterSidebar>
									</Col>
								)}
							</AnimatePresence>

							{/* Main Content */}
							<Col xs={24} lg={showFilters ? 18 : 24} xl={showFilters ? 19 : 24}>
								<motion.div layout transition={{ duration: 0.4 }}>
									{loading ? (
										<motion.div
											initial={{ opacity: 0 }}
											animate={{ opacity: 1 }}
											style={{
												display: "flex",
												flexDirection: "column",
												justifyContent: "center",
												alignItems: "center",
												minHeight: "600px",
												background: "white",
												borderRadius: "24px",
												boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
											}}
										>
											<Spin size="large" />
											<Text
												style={{
													marginTop: "24px",
													fontSize: "17px",
													color: "#666",
													fontWeight: "500",
												}}
											>
												Đang tải sản phẩm...
											</Text>
										</motion.div>
									) : laptops.length === 0 ? (
										<motion.div
											initial={{ opacity: 0, scale: 0.95 }}
											animate={{ opacity: 1, scale: 1 }}
											transition={{ duration: 0.4 }}
										>
											<Card
												style={{
													textAlign: "center",
													padding: "120px 40px",
													borderRadius: "24px",
													boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
													border: "none",
													background: "white",
												}}
											>
												<div style={{ fontSize: "96px", marginBottom: "32px" }}>
													🔍
												</div>
												<Title
													level={3}
													style={{
														color: "#262626",
														marginBottom: "16px",
														fontWeight: "700",
													}}
												>
													Không tìm thấy sản phẩm
												</Title>
												<Text
													style={{
														color: "#8c8c8c",
														fontSize: "16px",
														display: "block",
													}}
												>
													Vui lòng thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
												</Text>
											</Card>
										</motion.div>
									) : (
										<>
											{/* Products Header */}
											<ProductsHeader
												initial={{ opacity: 0, y: 20 }}
												animate={{ opacity: 1, y: 0 }}
												transition={{ duration: 0.5 }}
											>
												<StatsInfo>
													<Button
														icon={<FiFilter />}
														onClick={() => setShowFilters(!showFilters)}
														style={{
															borderRadius: "12px",
															height: "44px",
															padding: "0 20px",
															display: "flex",
															alignItems: "center",
															gap: "8px",
															border: "1px solid #e8e8e8",
															fontWeight: "500",
														}}
													>
														{showFilters ? "Ẩn bộ lọc" : "Hiện bộ lọc"}
													</Button>
													<Divider
														type="vertical"
														style={{ height: "32px", borderColor: "#e8e8e8" }}
													/>
													<div>
														<Text
															strong
															style={{
																fontSize: "16px",
																color: "#262626",
															}}
														>
															{laptops.length} sản phẩm
														</Text>
														<Text
															style={{
																color: "#8c8c8c",
																fontSize: "14px",
																marginLeft: "8px",
															}}
														>
															• Trang {filters.page}/{totalPages}
														</Text>
													</div>
												</StatsInfo>

												<ViewToggle>
													<ViewButton
														active={viewMode === "grid"}
														onClick={() => setViewMode("grid")}
														title="Xem dạng lưới"
													>
														<FiGrid size={20} />
													</ViewButton>
													<ViewButton
														active={viewMode === "list"}
														onClick={() => setViewMode("list")}
														title="Xem dạng danh sách"
													>
														<FiList size={20} />
													</ViewButton>
												</ViewToggle>
											</ProductsHeader>

											{/* Products Grid */}
											<Row gutter={[24, 28]}>
												{laptops.map((laptop, index) => (
													<Col
														xs={24}
														sm={viewMode === "grid" ? 12 : 24}
														md={viewMode === "grid" ? 12 : 24}
														lg={
															viewMode === "grid"
																? showFilters
																	? 12
																	: 8
																: 24
														}
														xl={
															viewMode === "grid"
																? showFilters
																	? 8
																	: 6
																: 24
														}
														key={laptop.id}
													>
														<motion.div
															initial={{ opacity: 0, y: 30 }}
															animate={{ opacity: 1, y: 0 }}
															transition={{
																duration: 0.4,
																delay: Math.min(index * 0.03, 0.5),
															}}
															style={{ height: "100%" }}
														>
															<LaptopCard laptop={laptop} />
														</motion.div>
													</Col>
												))}
											</Row>

											{/* Pagination */}
											{totalPages > 1 && (
												<PaginationWrapper
													initial={{ opacity: 0, y: 20 }}
													animate={{ opacity: 1, y: 0 }}
													transition={{ duration: 0.5, delay: 0.2 }}
												>
													<Pagination
														current={filters.page}
														total={totalPages * filters.limit}
														pageSize={filters.limit}
														onChange={(page) =>
															handlePageChange({} as any, page)
														}
														showSizeChanger={false}
														showQuickJumper
														showTotal={(total, range) =>
															`${range[0]}-${range[1]} trên ${total} sản phẩm`
														}
													/>
												</PaginationWrapper>
											)}
										</>
									)}
								</motion.div>
							</Col>
						</Row>
					</div>
				</ProductsSection>
			</PageWrapper>
		</Layout>
	);
};

export default HomePage;

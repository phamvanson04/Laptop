import React, { useState, useRef } from "react";
import {
	Card,
	Typography,
	Input,
	Button,
	Row,
	Col,
	Avatar,
	Modal,
	List,
	Dropdown,
	Upload,
	Space,
	Divider,
	Badge,
	Skeleton,
	Tag,
} from "antd";
import {
	EyeOutlined,
	CameraOutlined,
	EditOutlined,
	HomeOutlined,
	LockOutlined,
	UserOutlined,
	MailOutlined,
	PhoneOutlined,
	CalendarOutlined,
	ManOutlined,
	WomanOutlined,
	SettingOutlined,
	StarOutlined,
} from "@ant-design/icons";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/layout/Layout";
import { avatarService, AvatarHistory } from "../../services/avatarService";
import toast from "react-hot-toast";

const { Title, Text, Paragraph } = Typography;

const ProfilePage: React.FC = () => {
	const { user } = useAuth();
	const navigate = useNavigate();
	const [avatarHistory, setAvatarHistory] = useState<AvatarHistory[]>([]);
	const [historyModalOpen, setHistoryModalOpen] = useState(false);
	const [loading, setLoading] = useState(false);
	const fileInputRef = useRef<HTMLInputElement>(null);

	const handleAvatarUpload = () => {
		fileInputRef.current?.click();
	};

	const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (!file) return;

		setLoading(true);
		try {
			await avatarService.uploadAvatar(file);
			toast.success("Tải ảnh đại diện thành công!");
		} catch (error: any) {
			toast.error(error.message || "Lỗi khi tải ảnh đại diện");
		} finally {
			setLoading(false);
		}
	};

	const handleShowAvatarHistory = async () => {
		setLoading(true);
		try {
			const history = await avatarService.getAvatarHistory();
			setAvatarHistory(history);
			setHistoryModalOpen(true);
		} catch (error: any) {
			toast.error(error.message || "Lỗi khi tải lịch sử ảnh đại diện");
		} finally {
			setLoading(false);
		}
	};

	const avatarMenuItems = [
		{
			key: "view",
			icon: <EyeOutlined />,
			label: "Xem ảnh đại diện",
			onClick: handleShowAvatarHistory,
		},
		{
			key: "upload",
			icon: <CameraOutlined />,
			label: "Chọn ảnh đại diện",
			onClick: handleAvatarUpload,
		},
	];

	if (!user) {
		return (
			<Layout>
				<div
					style={{
						maxWidth: "1200px",
						margin: "0 auto",
						padding: "120px 40px 40px",
						minHeight: "100vh",
						background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
					}}
				>
					<Card
						style={{
							textAlign: "center",
							borderRadius: "24px",
							padding: "40px",
							boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
						}}
					>
						<Title level={3}>Bạn cần đăng nhập để xem trang này</Title>
					</Card>
				</div>
			</Layout>
		);
	}

	const getRoleTag = (role: string) => {
		switch (role) {
			case "admin":
				return <Tag color="purple">Quản trị viên</Tag>;
			case "user":
				return <Tag color="blue">Khách hàng</Tag>;
			default:
				return <Tag color="default">Chưa xác định</Tag>;
		}
	};

	const getGenderIcon = (gender: string) => {
		switch (gender) {
			case "MALE":
				return <ManOutlined style={{ color: "#1890ff" }} />;
			case "FEMALE":
				return <WomanOutlined style={{ color: "#eb2f96" }} />;
			default:
				return <UserOutlined style={{ color: "#8c8c8c" }} />;
		}
	};

	return (
		<Layout>
			<div
				style={{
					background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
					minHeight: "100vh",
					padding: "120px 40px 40px",
					position: "relative",
					overflow: "hidden",
				}}
			>
				{/* Background Elements */}
				<div
					style={{
						position: "absolute",
						top: 0,
						left: 0,
						right: 0,
						bottom: 0,
						background: `
							radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
							radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 0%, transparent 50%),
							radial-gradient(circle at 40% 40%, rgba(255,255,255,0.05) 0%, transparent 50%)
						`,
					}}
				/>

				<div style={{ maxWidth: "1400px", margin: "0 auto", position: "relative", zIndex: 1 }}>
					{/* Header Section */}
					<Card
						style={{
							borderRadius: "24px",
							marginBottom: "32px",
							padding: "40px",
							background: "rgba(255,255,255,0.95)",
							backdropFilter: "blur(20px)",
							boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
							border: "1px solid rgba(255,255,255,0.2)",
						}}
					>
						<Row gutter={[32, 32]} align="middle">
							<Col xs={24} lg={8}>
								<div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
									<Dropdown
										menu={{ items: avatarMenuItems }}
										placement="bottomCenter"
										trigger={["click"]}
									>
										<Badge
											count={
												<Button
													type="primary"
													shape="circle"
													size="small"
													icon={<CameraOutlined />}
													style={{
														background:
															"linear-gradient(45deg, #722ed1, #1890ff)",
														border: "none",
														boxShadow: "0 4px 12px rgba(114,46,209,0.4)",
													}}
												/>
											}
											offset={[-15, 15]}
										>
											<Avatar
												size={120}
												src={user.avatar}
												icon={<UserOutlined />}
												style={{
													cursor: "pointer",
													border: "6px solid rgba(255,255,255,0.8)",
													boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
													background: "linear-gradient(45deg, #667eea, #764ba2)",
													opacity: loading ? 0.6 : 1,
													transition: "all 0.3s ease",
												}}
											/>
										</Badge>
									</Dropdown>

									<input
										type="file"
										accept="image/*"
										style={{ display: "none" }}
										ref={fileInputRef}
										onChange={handleFileChange}
									/>

									<Space
										direction="vertical"
										size="small"
										style={{ textAlign: "center", marginTop: "20px" }}
									>
										<Title level={3} style={{ margin: 0, color: "#1f2937" }}>
											{user.fullName || "Chưa cập nhật"}
										</Title>
										<Text style={{ color: "#6b7280", fontSize: "16px" }}>
											{user.email}
										</Text>
										{getRoleTag(user.role)}
									</Space>
								</div>
							</Col>

							<Col xs={24} lg={16}>
								<Card
									style={{
										background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
										color: "#fff",
										borderRadius: "20px",
										border: "none",
									}}
								>
									<Row gutter={[24, 24]}>
										<Col xs={24} sm={12}>
											<div style={{ textAlign: "center", padding: "20px" }}>
												<StarOutlined
													style={{ fontSize: "32px", marginBottom: "12px" }}
												/>
												<div style={{ fontSize: "24px", fontWeight: "bold" }}>
													VIP
												</div>
												<div style={{ fontSize: "14px", opacity: 0.9 }}>
													Khách hàng thân thiết
												</div>
											</div>
										</Col>
										<Col xs={24} sm={12}>
											<div style={{ textAlign: "center", padding: "20px" }}>
												<SettingOutlined
													style={{ fontSize: "32px", marginBottom: "12px" }}
												/>
												<div style={{ fontSize: "24px", fontWeight: "bold" }}>
													100%
												</div>
												<div style={{ fontSize: "14px", opacity: 0.9 }}>
													Hồ sơ hoàn thiện
												</div>
											</div>
										</Col>
									</Row>
								</Card>

								<Row gutter={[16, 16]} style={{ marginTop: "24px" }}>
									<Col span={8}>
										<Button
											type="primary"
											size="large"
											block
											icon={<EditOutlined />}
											onClick={() => navigate("/profile/edit")}
											style={{
												background: "linear-gradient(45deg, #722ed1, #1890ff)",
												border: "none",
												borderRadius: "12px",
												height: "48px",
												fontWeight: "600",
												boxShadow: "0 4px 15px rgba(114,46,209,0.4)",
											}}
										>
											Chỉnh sửa
										</Button>
									</Col>
									<Col span={8}>
										<Button
											size="large"
											block
											icon={<HomeOutlined />}
											onClick={() => navigate("/addresses")}
											style={{
												borderRadius: "12px",
												height: "48px",
												fontWeight: "600",
											}}
										>
											Địa chỉ
										</Button>
									</Col>
									<Col span={8}>
										<Button
											size="large"
											block
											icon={<LockOutlined />}
											style={{
												borderRadius: "12px",
												height: "48px",
												fontWeight: "600",
											}}
										>
											Đổi mật khẩu
										</Button>
									</Col>
								</Row>
							</Col>
						</Row>
					</Card>

					{/* Information Cards */}
					<Row gutter={[32, 32]}>
						<Col xs={24} lg={12}>
							<Card
								title={
									<div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
										<UserOutlined style={{ fontSize: "20px", color: "#722ed1" }} />
										<span>Thông tin cá nhân</span>
									</div>
								}
								style={{
									borderRadius: "20px",
									boxShadow: "0 12px 40px rgba(0,0,0,0.1)",
									background: "rgba(255,255,255,0.95)",
									backdropFilter: "blur(20px)",
								}}
							>
								<Space direction="vertical" size="large" style={{ width: "100%" }}>
									<div style={{ display: "flex", alignItems: "center", padding: "16px 0" }}>
										<UserOutlined
											style={{
												fontSize: "18px",
												color: "#8c8c8c",
												marginRight: "16px",
											}}
										/>
										<div style={{ flex: 1 }}>
											<Text
												style={{
													color: "#8c8c8c",
													fontSize: "12px",
													display: "block",
												}}
											>
												HỌ VÀ TÊN
											</Text>
											<Text style={{ fontSize: "16px", fontWeight: "500" }}>
												{user.fullName || "Chưa cập nhật"}
											</Text>
										</div>
									</div>

									<Divider style={{ margin: 0 }} />

									<div style={{ display: "flex", alignItems: "center", padding: "16px 0" }}>
										<MailOutlined
											style={{
												fontSize: "18px",
												color: "#8c8c8c",
												marginRight: "16px",
											}}
										/>
										<div style={{ flex: 1 }}>
											<Text
												style={{
													color: "#8c8c8c",
													fontSize: "12px",
													display: "block",
												}}
											>
												EMAIL
											</Text>
											<Text style={{ fontSize: "16px", fontWeight: "500" }}>
												{user.email}
											</Text>
										</div>
									</div>

									<Divider style={{ margin: 0 }} />

									<div style={{ display: "flex", alignItems: "center", padding: "16px 0" }}>
										<PhoneOutlined
											style={{
												fontSize: "18px",
												color: "#8c8c8c",
												marginRight: "16px",
											}}
										/>
										<div style={{ flex: 1 }}>
											<Text
												style={{
													color: "#8c8c8c",
													fontSize: "12px",
													display: "block",
												}}
											>
												SỐ ĐIỆN THOẠI
											</Text>
											<Text style={{ fontSize: "16px", fontWeight: "500" }}>
												{user.phoneNumber || "Chưa cập nhật"}
											</Text>
										</div>
									</div>
								</Space>
							</Card>
						</Col>

						<Col xs={24} lg={12}>
							<Card
								title={
									<div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
										<CalendarOutlined style={{ fontSize: "20px", color: "#722ed1" }} />
										<span>Thông tin bổ sung</span>
									</div>
								}
								style={{
									borderRadius: "20px",
									boxShadow: "0 12px 40px rgba(0,0,0,0.1)",
									background: "rgba(255,255,255,0.95)",
									backdropFilter: "blur(20px)",
								}}
							>
								<Space direction="vertical" size="large" style={{ width: "100%" }}>
									<div style={{ display: "flex", alignItems: "center", padding: "16px 0" }}>
										<CalendarOutlined
											style={{
												fontSize: "18px",
												color: "#8c8c8c",
												marginRight: "16px",
											}}
										/>
										<div style={{ flex: 1 }}>
											<Text
												style={{
													color: "#8c8c8c",
													fontSize: "12px",
													display: "block",
												}}
											>
												NGÀY SINH
											</Text>
											<Text style={{ fontSize: "16px", fontWeight: "500" }}>
												{user.dateOfBirth
													? new Date(user.dateOfBirth).toLocaleDateString(
															"vi-VN",
													  )
													: "Chưa cập nhật"}
											</Text>
										</div>
									</div>

									<Divider style={{ margin: 0 }} />

									<div style={{ display: "flex", alignItems: "center", padding: "16px 0" }}>
										{getGenderIcon(user.gender)}
										<div style={{ flex: 1, marginLeft: "16px" }}>
											<Text
												style={{
													color: "#8c8c8c",
													fontSize: "12px",
													display: "block",
												}}
											>
												GIỚI TÍNH
											</Text>
											<Text style={{ fontSize: "16px", fontWeight: "500" }}>
												{user.gender === "MALE"
													? "Nam"
													: user.gender === "FEMALE"
													? "Nữ"
													: "Chưa cập nhật"}
											</Text>
										</div>
									</div>

									<Divider style={{ margin: 0 }} />

									<div style={{ display: "flex", alignItems: "center", padding: "16px 0" }}>
										<UserOutlined
											style={{
												fontSize: "18px",
												color: "#8c8c8c",
												marginRight: "16px",
											}}
										/>
										<div style={{ flex: 1 }}>
											<Text
												style={{
													color: "#8c8c8c",
													fontSize: "12px",
													display: "block",
												}}
											>
												VAI TRÒ
											</Text>
											<div style={{ marginTop: "8px" }}>{getRoleTag(user.role)}</div>
										</div>
									</div>
								</Space>
							</Card>
						</Col>
					</Row>
				</div>

				{/* Avatar History Modal */}
				<Modal
					title={
						<div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
							<EyeOutlined />
							<span>Lịch sử ảnh đại diện</span>
						</div>
					}
					open={historyModalOpen}
					onCancel={() => setHistoryModalOpen(false)}
					footer={
						<Button
							type="primary"
							onClick={() => setHistoryModalOpen(false)}
							style={{
								background: "linear-gradient(45deg, #722ed1, #1890ff)",
								border: "none",
								borderRadius: "8px",
							}}
						>
							Đóng
						</Button>
					}
					width={600}
					styles={{
						body: { maxHeight: "60vh", overflowY: "auto" },
					}}
				>
					{loading ? (
						<Skeleton active />
					) : avatarHistory.length === 0 ? (
						<div style={{ textAlign: "center", padding: "40px" }}>
							<CameraOutlined
								style={{ fontSize: "48px", color: "#d9d9d9", marginBottom: "16px" }}
							/>
							<Text style={{ color: "#8c8c8c" }}>Chưa có lịch sử ảnh đại diện</Text>
						</div>
					) : (
						<List
							dataSource={avatarHistory}
							renderItem={(item, index) => (
								<List.Item>
									<List.Item.Meta
										avatar={
											<Avatar
												size={48}
												src={item.url}
												style={{
													border: "2px solid #f0f0f0",
												}}
											/>
										}
										title={`Ảnh đại diện ${index + 1}`}
										description={`Tải lên: ${new Date(item.uploadedAt).toLocaleString(
											"vi-VN",
										)}`}
									/>
								</List.Item>
							)}
						/>
					)}
				</Modal>
			</div>
		</Layout>
	);
};

export default ProfilePage;

import React, { useState, useEffect, useCallback } from "react";
import { Table, Card, Input, Select, Button, Space, Tag, Avatar, Typography, message, Modal, Tooltip } from "antd";
import {
	UserOutlined,
	SearchOutlined,
	ReloadOutlined,
	EyeOutlined,
	EditOutlined,
	StopOutlined,
	CheckCircleOutlined,
} from "@ant-design/icons";
import AdminLayout from "../../components/admin/AdminLayout";
import { userService } from "../../services/userService";

const { Title } = Typography;
const { Option } = Select;

interface AdminUser {
	id: string;
	userName: string;
	email: string;
	phoneNumber: string | null;
	fullName: string;
	avatar: string | null;
	accountStatus: string;
	role: string;
	createdAt: string;
	updatedAt: string;
}

const AdminUsersPage: React.FC = () => {
	const [users, setUsers] = useState<AdminUser[]>([]);
	const [loading, setLoading] = useState(false);
	const [pagination, setPagination] = useState({
		current: 1,
		pageSize: 10,
		total: 0,
	});
	const [filters, setFilters] = useState({
		search: "",
		role: "",
		status: "",
	});

	const fetchUsers = useCallback(
		async (page = 1, limit = 10) => {
			setLoading(true);
			try {
				const params = {
					page,
					limit,
					...(filters.role && { role: filters.role }),
					...(filters.status && { accountStatus: filters.status }),
					...(filters.search && { search: filters.search }),
				};

				const response = await userService.getAllUsers(params);
				console.log("API Response:", response);

				// Gọi trực tiếp từ response data thực tế
				const responseData = (response as any).data || response;
				setUsers((responseData.users || []) as unknown as AdminUser[]);
				setPagination({
					current: page,
					pageSize: limit,
					total: responseData.total || 0,
				});
			} catch (error: any) {
				message.error(error.message || "Lỗi khi tải danh sách người dùng");
			} finally {
				setLoading(false);
			}
		},
		[filters],
	);

	useEffect(() => {
		const timeoutId = setTimeout(() => {
			fetchUsers();
		}, 300);

		return () => clearTimeout(timeoutId);
	}, [fetchUsers]);

	const handleStatusChange = async (userId: string, newStatus: string) => {
		try {
			console.log(`Updating user ${userId} to status: ${newStatus}`);
			await userService.updateUserStatus(userId, newStatus);
			message.success(`Cập nhật trạng thái thành công: ${newStatus}`);
			fetchUsers(pagination.current, pagination.pageSize);
		} catch (error: any) {
			console.error("Error updating user status:", error);
			message.error(error.message || "Lỗi khi cập nhật trạng thái");
		}
	};

	const getStatusColor = (status: string) => {
		switch (status) {
			case "active":
				return "green";
			case "inactive":
				return "orange";
			case "blocked":
				return "red";
			default:
				return "default";
		}
	};

	const getStatusText = (status: string) => {
		switch (status) {
			case "active":
				return "Hoạt động";
			case "inactive":
				return "Không hoạt động";
			case "blocked":
				return "Bị chặn";
			default:
				return status;
		}
	};

	const getRoleColor = (role: string) => {
		return role === "admin" ? "purple" : "blue";
	};

	const getRoleText = (role: string) => {
		return role === "admin" ? "Quản trị viên" : "Người dùng";
	};

	const columns = [
		{
			title: "Người dùng",
			key: "user",
			render: (record: AdminUser) => (
				<div style={{ display: "flex", alignItems: "center" }}>
					<Avatar
						size={40}
						src={record.avatar}
						icon={!record.avatar && <UserOutlined />}
						style={{
							background: record.avatar
								? "transparent"
								: "linear-gradient(45deg, #667eea, #764ba2)",
							marginRight: "12px",
						}}
					/>
					<div>
						<div style={{ fontWeight: "500", fontSize: "14px" }}>
							{record.fullName || record.userName}
						</div>
						<div style={{ fontSize: "12px", color: "#666" }}>{record.email}</div>
					</div>
				</div>
			),
		},
		{
			title: "Vai trò",
			dataIndex: "role",
			key: "role",
			render: (role: string) => (
				<Tag color={getRoleColor(role)} style={{ fontWeight: "500" }}>
					{getRoleText(role)}
				</Tag>
			),
		},
		{
			title: "Trạng thái",
			dataIndex: "accountStatus",
			key: "accountStatus",
			render: (status: string) => (
				<Tag color={getStatusColor(status)} style={{ fontWeight: "500" }}>
					{getStatusText(status)}
				</Tag>
			),
		},
		{
			title: "Ngày tạo",
			dataIndex: "createdAt",
			key: "createdAt",
			render: (date: string) => new Date(date).toLocaleDateString("vi-VN"),
		},
		{
			title: "Thao tác",
			key: "actions",
			render: (record: AdminUser) => (
				<Space size="small">
					<Tooltip title="Xem chi tiết">
						<Button type="text" icon={<EyeOutlined />} size="small" />
					</Tooltip>
					<Tooltip title="Chỉnh sửa">
						<Button type="text" icon={<EditOutlined />} size="small" />
					</Tooltip>
					{record.accountStatus === "active" ? (
						<>
							<Tooltip title="Tạm ngưng người dùng">
								<Button
									type="text"
									icon={<StopOutlined />}
									size="small"
									onClick={() => {
										Modal.confirm({
											title: "Tạm ngưng người dùng",
											content: "Bạn có chắc chắn muốn tạm ngưng người dùng này?",
											onOk: () => handleStatusChange(record.id, "inactive"),
										});
									}}
									style={{ color: "#fa8c16" }}
								/>
							</Tooltip>
							<Tooltip title="Chặn người dùng">
								<Button
									type="text"
									icon={<StopOutlined />}
									size="small"
									onClick={() => {
										Modal.confirm({
											title: "Chặn người dùng",
											content: "Bạn có chắc chắn muốn chặn người dùng này?",
											onOk: () => handleStatusChange(record.id, "blocked"),
										});
									}}
									style={{ color: "#ff4d4f" }}
								/>
							</Tooltip>
						</>
					) : (
						<Tooltip title="Kích hoạt người dùng">
							<Button
								type="text"
								icon={<CheckCircleOutlined />}
								size="small"
								onClick={() => handleStatusChange(record.id, "active")}
								style={{ color: "#52c41a" }}
							/>
						</Tooltip>
					)}
				</Space>
			),
		},
	];

	return (
		<AdminLayout>
			<div style={{ padding: "24px" }}>
				<Card
					style={{
						borderRadius: "16px",
						boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
						marginBottom: "24px",
					}}
				>
					<div
						style={{
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							marginBottom: "24px",
						}}
					>
						<div>
							<Title level={3} style={{ margin: 0, color: "#1f2937" }}>
								👥 Quản lý người dùng
							</Title>
							<div style={{ color: "#666", marginTop: "4px" }}>
								Tổng cộng {pagination.total} người dùng
							</div>
						</div>
						<Button
							type="primary"
							icon={<ReloadOutlined />}
							onClick={() => fetchUsers(pagination.current, pagination.pageSize)}
							style={{
								borderRadius: "8px",
								background: "linear-gradient(45deg, #667eea, #764ba2)",
								border: "none",
							}}
						>
							Làm mới
						</Button>
					</div>

					{/* Filters */}
					<div
						style={{
							display: "flex",
							gap: "16px",
							marginBottom: "24px",
							flexWrap: "wrap",
						}}
					>
						<Input
							placeholder="Tìm kiếm theo email..."
							prefix={<SearchOutlined />}
							value={filters.search}
							onChange={(e) => setFilters({ ...filters, search: e.target.value })}
							style={{ minWidth: "200px", borderRadius: "8px" }}
						/>
						<Select
							placeholder="Vai trò"
							value={filters.role}
							onChange={(value) => setFilters({ ...filters, role: value })}
							style={{ minWidth: "150px" }}
							allowClear
						>
							<Option value="admin">Quản trị viên</Option>
							<Option value="user">Người dùng</Option>
						</Select>
						<Select
							placeholder="Trạng thái"
							value={filters.status}
							onChange={(value) => setFilters({ ...filters, status: value })}
							style={{ minWidth: "150px" }}
							allowClear
						>
							<Option value="active">Hoạt động</Option>
							<Option value="inactive">Không hoạt động</Option>
							<Option value="blocked">Bị chặn</Option>
						</Select>
					</div>

					{/* Table */}
					<Table
						columns={columns}
						dataSource={users}
						rowKey="id"
						loading={loading}
						pagination={{
							current: pagination.current,
							pageSize: pagination.pageSize,
							total: pagination.total,
							showSizeChanger: true,
							showQuickJumper: true,
							showTotal: (total, range) => `${range[0]}-${range[1]} trên ${total} người dùng`,
							onChange: (page, size) => {
								fetchUsers(page, size);
							},
						}}
						style={{
							borderRadius: "12px",
							overflow: "hidden",
						}}
					/>
				</Card>
			</div>
		</AdminLayout>
	);
};

export default AdminUsersPage;

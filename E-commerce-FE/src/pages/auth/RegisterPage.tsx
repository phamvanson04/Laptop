import React, { useState } from "react";
import { TextField, Typography, Box, Link } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiLock, FiPhone, FiUserPlus } from "react-icons/fi";
import styled from "@emotion/styled";
import { authService } from "../../services/authService";
import toast from "react-hot-toast";
import { Button } from "../../components/ui";

interface RegisterFormData {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	confirmPassword: string;
	phoneNumber: string;
}

const PageWrapper = styled.div`
	min-height: 100vh;
	background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 2rem 1rem;
	position: relative;
	overflow: hidden;

	&::before {
		content: "";
		position: absolute;
		top: -50%;
		left: -50%;
		width: 100%;
		height: 100%;
		background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
		animation: float 20s ease-in-out infinite reverse;
	}

	@keyframes float {
		0%,
		100% {
			transform: translate(0, 0) rotate(0deg);
		}
		50% {
			transform: translate(50px, 50px) rotate(180deg);
		}
	}
`;

const RegisterCard = styled(motion.div)`
	background: white;
	border-radius: 2rem;
	padding: 3rem 2.5rem;
	box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
	max-width: 550px;
	width: 100%;
	position: relative;
	z-index: 1;
	max-height: 90vh;
	overflow-y: auto;

	@media (max-width: 600px) {
		padding: 2rem 1.5rem;
	}
`;

const GradientText = styled.h1`
	background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
	-webkit-background-clip: text;
	-webkit-text-fill-color: transparent;
	background-clip: text;
	font-size: 2.5rem;
	font-weight: 700;
	margin-bottom: 0.5rem;
	text-align: center;
`;

const InputWrapper = styled.div`
	position: relative;
	margin-bottom: 1rem;

	.icon {
		position: absolute;
		left: 1rem;
		top: 1.5rem;
		color: var(--text-secondary);
		z-index: 1;
		pointer-events: none;
	}

	.MuiInputBase-input {
		padding-left: 3rem !important;
	}

	.MuiInputLabel-root {
		padding-left: 2.5rem;
	}

	.MuiInputLabel-shrink {
		padding-left: 0 !important;
	}
`;

const RegisterPage: React.FC = () => {
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();
	const {
		register,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm<RegisterFormData>();

	const password = watch("password");

	const onSubmit = async (data: RegisterFormData) => {
		try {
			setLoading(true);
			const response = await authService.register({
				firstName: data.firstName,
				lastName: data.lastName,
				email: data.email,
				password: data.password,
				phoneNumber: data.phoneNumber,
			});

			if (response.success) {
				toast.success("Đăng ký thành công! Vui lòng đăng nhập.");
				navigate("/login");
			}
		} catch (error: any) {
			// Handle both success: false in response and HTTP error responses
			const errorMessage = error.response?.data?.message || error.message || "Đăng ký thất bại";
			toast.error(errorMessage);
			console.error("Registration error:", error.response?.data || error);
		} finally {
			setLoading(false);
		}
	};

	return (
		<PageWrapper>
			<RegisterCard
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.5 }}
			>
				<GradientText>✨ Tạo tài khoản mới</GradientText>
				<Typography variant="body1" color="text.secondary" sx={{ textAlign: "center", mb: 3 }}>
					Tham gia cùng chúng tôi ngay hôm nay
				</Typography>

				<Box component="form" onSubmit={handleSubmit(onSubmit)}>
					<Box sx={{ display: "flex", gap: 2 }}>
						<InputWrapper style={{ flex: 1 }}>
							<FiUser className="icon" size={20} />
							<TextField
								{...register("firstName", {
									required: "Họ là bắt buộc",
									minLength: {
										value: 2,
										message: "Họ phải có ít nhất 2 ký tự",
									},
								})}
								fullWidth
								label="Họ"
								autoComplete="given-name"
								autoFocus
								error={!!errors.firstName}
								helperText={errors.firstName?.message}
								sx={{
									"& .MuiOutlinedInput-root": {
										borderRadius: "12px",
										"&:hover fieldset": { borderColor: "#f093fb" },
										"&.Mui-focused fieldset": { borderColor: "#f093fb" },
									},
								}}
							/>
						</InputWrapper>
						<InputWrapper style={{ flex: 1 }}>
							<FiUser className="icon" size={20} />
							<TextField
								{...register("lastName", {
									required: "Tên là bắt buộc",
									minLength: {
										value: 2,
										message: "Tên phải có ít nhất 2 ký tự",
									},
								})}
								fullWidth
								label="Tên"
								autoComplete="family-name"
								error={!!errors.lastName}
								helperText={errors.lastName?.message}
								sx={{
									"& .MuiOutlinedInput-root": {
										borderRadius: "12px",
										"&:hover fieldset": { borderColor: "#f093fb" },
										"&.Mui-focused fieldset": { borderColor: "#f093fb" },
									},
								}}
							/>
						</InputWrapper>
					</Box>

					<InputWrapper>
						<FiMail className="icon" size={20} />
						<TextField
							{...register("email", {
								required: "Email là bắt buộc",
								pattern: {
									value: /^\S+@\S+$/i,
									message: "Email không hợp lệ",
								},
							})}
							fullWidth
							label="Email"
							autoComplete="email"
							error={!!errors.email}
							helperText={errors.email?.message}
							sx={{
								"& .MuiOutlinedInput-root": {
									borderRadius: "12px",
									"&:hover fieldset": { borderColor: "#f093fb" },
									"&.Mui-focused fieldset": { borderColor: "#f093fb" },
								},
							}}
						/>
					</InputWrapper>

					<InputWrapper>
						<FiPhone className="icon" size={20} />
						<TextField
							{...register("phoneNumber", {
								required: "Số điện thoại là bắt buộc",
								pattern: {
									value: /^[0-9]+$/,
									message: "Số điện thoại không hợp lệ",
								},
							})}
							fullWidth
							label="Số điện thoại"
							autoComplete="tel"
							error={!!errors.phoneNumber}
							helperText={errors.phoneNumber?.message}
							sx={{
								"& .MuiOutlinedInput-root": {
									borderRadius: "12px",
									"&:hover fieldset": { borderColor: "#f093fb" },
									"&.Mui-focused fieldset": { borderColor: "#f093fb" },
								},
							}}
						/>
					</InputWrapper>

					<InputWrapper>
						<FiLock className="icon" size={20} />
						<TextField
							{...register("password", {
								required: "Mật khẩu là bắt buộc",
								minLength: {
									value: 6,
									message: "Mật khẩu phải có ít nhất 6 ký tự",
								},
							})}
							fullWidth
							label="Mật khẩu"
							type="password"
							autoComplete="new-password"
							error={!!errors.password}
							helperText={errors.password?.message}
							sx={{
								"& .MuiOutlinedInput-root": {
									borderRadius: "12px",
									"&:hover fieldset": { borderColor: "#f093fb" },
									"&.Mui-focused fieldset": { borderColor: "#f093fb" },
								},
							}}
						/>
					</InputWrapper>

					<InputWrapper>
						<FiLock className="icon" size={20} />
						<TextField
							{...register("confirmPassword", {
								required: "Xác nhận mật khẩu là bắt buộc",
								validate: (value) => value === password || "Mật khẩu xác nhận không khớp",
							})}
							fullWidth
							label="Xác nhận mật khẩu"
							type="password"
							autoComplete="new-password"
							error={!!errors.confirmPassword}
							helperText={errors.confirmPassword?.message}
							sx={{
								"& .MuiOutlinedInput-root": {
									borderRadius: "12px",
									"&:hover fieldset": { borderColor: "#f093fb" },
									"&.Mui-focused fieldset": { borderColor: "#f093fb" },
								},
							}}
						/>
					</InputWrapper>

					<Button
						type="submit"
						fullWidth
						size="lg"
						loading={loading}
						variant="secondary"
						style={{ marginTop: "1rem", marginBottom: "1rem" }}
					>
						{!loading && (
							<>
								<FiUserPlus style={{ marginRight: "8px" }} />
								Đăng ký ngay
							</>
						)}
					</Button>

					<Box sx={{ textAlign: "center", mt: 2 }}>
						<Typography variant="body2" color="text.secondary">
							Đã có tài khoản?{" "}
							<Link
								component={RouterLink}
								to="/login"
								style={{
									color: "#f5576c",
									fontWeight: 600,
									textDecoration: "none",
								}}
							>
								Đăng nhập ngay
							</Link>
						</Typography>
					</Box>
				</Box>
			</RegisterCard>
		</PageWrapper>
	);
};

export default RegisterPage;

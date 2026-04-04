import React, { useState } from "react";
import styled from "@emotion/styled";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { FiShoppingCart, FiUser, FiSearch, FiMenu, FiX, FiHeart, FiLogOut, FiPackage } from "react-icons/fi";
import { useAuth } from "../../contexts/AuthContext";
import { useCart } from "../../contexts/CartContext";

const NavWrapper = styled.nav`
	background: white;
	box-shadow: var(--shadow-md);
	position: sticky;
	top: 0;
	z-index: 1000;
`;

const NavContainer = styled.div`
	max-width: 1400px;
	margin: 0 auto;
	padding: 1rem 2rem;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 2rem;
`;

const Logo = styled(Link)`
	font-size: 1.75rem;
	font-weight: 700;
	background: var(--primary-gradient);
	-webkit-background-clip: text;
	-webkit-text-fill-color: transparent;
	background-clip: text;
	text-decoration: none;
	white-space: nowrap;
`;

const SearchBar = styled.div`
	flex: 1;
	max-width: 600px;
	position: relative;

	@media (max-width: 768px) {
		display: none;
	}
`;

const SearchInput = styled.input`
	width: 100%;
	padding: 0.75rem 3rem 0.75rem 1rem;
	border: 2px solid var(--border);
	border-radius: var(--radius-full);
	font-size: 1rem;
	transition: all var(--transition-fast);

	&:focus {
		outline: none;
		border-color: var(--primary-main);
		box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
	}

	&::placeholder {
		color: var(--text-secondary);
	}
`;

const SearchButton = styled.button`
	position: absolute;
	right: 0.5rem;
	top: 50%;
	transform: translateY(-50%);
	background: var(--primary-gradient);
	color: white;
	border: none;
	padding: 0.5rem 1rem;
	border-radius: var(--radius-full);
	cursor: pointer;
	display: flex;
	align-items: center;
	gap: 0.5rem;
	font-weight: 600;
	transition: all var(--transition-fast);

	&:hover {
		transform: translateY(-50%) scale(1.05);
	}
`;

const NavActions = styled.div`
	display: flex;
	align-items: center;
	gap: 1rem;
`;

const IconButton = styled(motion.button)`
	position: relative;
	background: transparent;
	color: var(--text-primary);
	border: none;
	padding: 0.75rem;
	border-radius: var(--radius-lg);
	cursor: pointer;
	display: flex;
	align-items: center;
	gap: 0.5rem;
	font-weight: 500;
	transition: all var(--transition-fast);

	&:hover {
		background: var(--surface);
		color: var(--primary-main);
	}
`;

const Badge = styled.span`
	position: absolute;
	top: 0.25rem;
	right: 0.25rem;
	background: var(--error);
	color: white;
	font-size: 0.75rem;
	font-weight: 700;
	padding: 0.125rem 0.4rem;
	border-radius: var(--radius-full);
	min-width: 1.25rem;
	text-align: center;
`;

const UserMenu = styled(motion.div)`
	position: absolute;
	top: calc(100% + 0.5rem);
	right: 0;
	background: white;
	border-radius: var(--radius-lg);
	box-shadow: var(--shadow-xl);
	border: 1px solid var(--border);
	min-width: 220px;
	overflow: hidden;
`;

const MenuItem = styled(Link)`
	display: flex;
	align-items: center;
	gap: 0.75rem;
	padding: 0.875rem 1.25rem;
	color: var(--text-primary);
	transition: all var(--transition-fast);

	&:hover {
		background: var(--surface);
		color: var(--primary-main);
	}

	svg {
		font-size: 1.125rem;
	}
`;

const MenuDivider = styled.div`
	height: 1px;
	background: var(--border);
	margin: 0.5rem 0;
`;

const MobileMenuButton = styled.button`
	display: none;
	background: transparent;
	color: var(--text-primary);
	border: none;
	padding: 0.5rem;
	cursor: pointer;

	@media (max-width: 768px) {
		display: block;
	}
`;

export const ModernNavbar: React.FC = () => {
	const [searchQuery, setSearchQuery] = useState("");
	const [showUserMenu, setShowUserMenu] = useState(false);
	const [showMobileMenu, setShowMobileMenu] = useState(false);
	const { user, logout } = useAuth();
	const { getTotalItems } = useCart();
	const navigate = useNavigate();

	const handleSearch = (e: React.FormEvent) => {
		e.preventDefault();
		if (searchQuery.trim()) {
			navigate(`/?search=${encodeURIComponent(searchQuery)}`);
		}
	};

	const handleLogout = async () => {
		await logout();
		navigate("/login");
	};

	return (
		<NavWrapper>
			<NavContainer>
				<Logo to="/">🚀 ShopTech</Logo>

				<SearchBar>
					<form onSubmit={handleSearch}>
						<SearchInput
							type="text"
							placeholder="Tìm kiếm sản phẩm..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
						/>
						<SearchButton type="submit">
							<FiSearch />
						</SearchButton>
					</form>
				</SearchBar>

				<NavActions>
					{user ? (
						<>
							<IconButton
								onClick={() => navigate("/cart")}
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
							>
								<FiShoppingCart size={20} />
								{getTotalItems() > 0 && <Badge>{getTotalItems()}</Badge>}
							</IconButton>

							<div style={{ position: "relative" }}>
								<IconButton
									onClick={() => setShowUserMenu(!showUserMenu)}
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
								>
									<FiUser size={20} />
									<span style={{ display: window.innerWidth > 768 ? "inline" : "none" }}>
										{user.fullName || "User"}
									</span>
								</IconButton>

								<AnimatePresence>
									{showUserMenu && (
										<UserMenu
											initial={{ opacity: 0, y: -10 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0, y: -10 }}
											transition={{ duration: 0.2 }}
										>
											<MenuItem to="/profile" onClick={() => setShowUserMenu(false)}>
												<FiUser />
												Tài khoản
											</MenuItem>
										<MenuItem to="/orders" onClick={() => setShowUserMenu(false)}>
											<FiPackage />
											Đơn hàng
										</MenuItem>
										<MenuItem to="/my-reviews" onClick={() => setShowUserMenu(false)}>
											<FiStar />
											Đánh giá của tôi
										</MenuItem>
										<MenuItem to="/wishlist" onClick={() => setShowUserMenu(false)}>
											<FiHeart />
											Yêu thích
										</MenuItem>
										<MenuDivider />
											<MenuItem
												as="button"
												onClick={handleLogout}
												style={{ width: "100%", textAlign: "left" }}
											>
												<FiLogOut />
												Đăng xuất
											</MenuItem>
										</UserMenu>
									)}
								</AnimatePresence>
							</div>
						</>
					) : (
						<>
							<IconButton
								onClick={() => navigate("/login")}
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
							>
								<FiUser size={20} />
								<span>Đăng nhập</span>
							</IconButton>
						</>
					)}

					<MobileMenuButton onClick={() => setShowMobileMenu(!showMobileMenu)}>
						{showMobileMenu ? <FiX size={24} /> : <FiMenu size={24} />}
					</MobileMenuButton>
				</NavActions>
			</NavContainer>
		</NavWrapper>
	);
};

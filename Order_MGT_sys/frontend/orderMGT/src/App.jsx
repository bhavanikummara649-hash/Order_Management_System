import React, { useState, useEffect, useCallback } from "react";
import {
    ThemeProvider,
    createTheme,
    CssBaseline,
    Container,
    Box,
    Typography,
    Snackbar,
    Alert
} from "@mui/material";
import Navbar from "./components/Navbar";
import DashboardStats from "./components/DashboardStats";
import OrderFilters from "./components/OrderFilters";
import OrderTable from "./components/OrderTable";
import OrderFormModal from "./components/OrderFormModal";
import OrderDetailsModal from "./components/OrderDetailsModal";
import ConfirmDeleteModal from "./components/ConfirmDeleteModal";
import Sidebar from "./components/Sidebar";

import {
    fetchOrders,
    fetchDashboardStats,
    createOrder,
    updateOrder,
    deleteOrder
} from "./services/api";

import { useProductStore } from "./store/useProductStore";
import { usePaymentStore } from "./store/usePaymentStore";

// Pages
import CategoriesPage from "./pages/CategoriesPage";
import AllProductsPage from "./pages/AllProductsPage";
import AddProductPage from "./pages/AddProductPage";
import StockManagementPage from "./pages/StockManagementPage";
import LowStockPage from "./pages/LowStockPage";
import OutOfStockPage from "./pages/OutOfStockPage";
import AllPaymentsPage from "./pages/AllPaymentsPage";

// Sidebar widths
const SIDEBAR_W = 240;
const SIDEBAR_COLLAPSED_W = 64;

// Executive Professional Material UI Theme
const theme = createTheme({
    palette: {
        mode: "dark",
        primary: {
            main: "#6366f1",
            light: "#818cf8",
            dark: "#4f46e5",
            contrastText: "#ffffff"
        },
        secondary: {
            main: "#94a3b8"
        },
        background: {
            default: "transparent",
            paper: "rgba(15, 23, 42, 0.68)"
        },
        text: {
            primary: "#f8fafc",
            secondary: "#94a3b8"
        }
    },
    typography: {
        fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        h4: {
            fontWeight: 800,
            letterSpacing: "-0.5px"
        },
        h6: {
            fontWeight: 700
        }
    },
    shape: {
        borderRadius: 12
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    fontWeight: 700
                }
            }
        }
    }
});

export default function App() {
    // ─── Navigation State ────────────────────────────────────────────────────
    const [currentPage, setCurrentPage] = useState("orders");
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    // ─── Orders & Stats state ────────────────────────────────────────────────
    const [orders, setOrders] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    // ─── Filter & Search state ───────────────────────────────────────────────
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortBy, setSortBy] = useState("newest");

    // ─── Pagination state ────────────────────────────────────────────────────
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    // ─── Modal Visibility state ──────────────────────────────────────────────
    const [formModalOpen, setFormModalOpen] = useState(false);
    const [detailsModalOpen, setDetailsModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);

    // ─── Form submission loading ─────────────────────────────────────────────
    const [submitting, setSubmitting] = useState(false);

    // ─── Toast Notification state ────────────────────────────────────────────
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success"
    });

    const showToast = (message, severity = "success") => {
        setSnackbar({ open: true, message, severity });
    };

    const handleCloseSnackbar = () => {
        setSnackbar((prev) => ({ ...prev, open: false }));
    };

    // ─── Product & Category Store ────────────────────────────────────────────
    const {
        categories, products,
        addCategory, updateCategory, deleteCategory,
        addProduct, updateProduct, deleteProduct, updateStock,
        getStockStatus, getProductsCountForCategory,
    } = useProductStore();

    // ─── Payment Store ───────────────────────────────────────────────────────
    const { payments, updatePaymentStatus, getStats: getPaymentStats } = usePaymentStore();
    const paymentStats = getPaymentStats();

    // ─── Load order data from backend ────────────────────────────────────────
    const loadData = useCallback(async () => {
        setLoading(true);
        try {
            const [ordersRes, statsRes] = await Promise.all([
                fetchOrders({ search, status: statusFilter, sortBy }),
                fetchDashboardStats()
            ]);

            if (ordersRes && ordersRes.orders) {
                setOrders(ordersRes.orders);
            }
            if (statsRes && statsRes.stats) {
                setStats(statsRes.stats);
            }
        } catch (error) {
            console.error("API Fetch Error:", error);
            showToast("Could not connect to backend API. Please verify MongoDB server is running.", "error");
        } finally {
            setLoading(false);
        }
    }, [search, statusFilter, sortBy]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    // ─── Filter Reset ────────────────────────────────────────────────────────
    const handleResetFilters = () => {
        setSearch("");
        setStatusFilter("All");
        setSortBy("newest");
        setPage(0);
    };

    // ─── Order Modal Handlers ────────────────────────────────────────────────
    const handleOpenCreateModal = () => {
        setSelectedOrder(null);
        setFormModalOpen(true);
    };

    const handleOpenEditModal = (order) => {
        setSelectedOrder(order);
        setFormModalOpen(true);
    };

    const handleOpenViewModal = (order) => {
        setSelectedOrder(order);
        setDetailsModalOpen(true);
    };

    const handleOpenDeleteModal = (order) => {
        setSelectedOrder(order);
        setDeleteModalOpen(true);
    };

    // ─── CRUD API Operations ─────────────────────────────────────────────────
    const handleFormSubmit = async (formData) => {
        setSubmitting(true);
        try {
            if (selectedOrder) {
                await updateOrder(selectedOrder._id, formData);
                showToast("Order updated successfully!", "success");
            } else {
                await createOrder(formData);
                showToast("New order created successfully!", "success");
            }
            setFormModalOpen(false);
            setSelectedOrder(null);
            loadData();
        } catch (error) {
            console.error("Form submit error:", error);
            const errMsg = error.response?.data?.message || "Failed to save order.";
            showToast(errMsg, "error");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteConfirm = async () => {
        if (!selectedOrder) return;
        setSubmitting(true);
        try {
            await deleteOrder(selectedOrder._id);
            showToast("Order deleted successfully!", "success");
            setDeleteModalOpen(false);
            setSelectedOrder(null);
            loadData();
        } catch (error) {
            console.error("Delete error:", error);
            const errMsg = error.response?.data?.message || "Failed to delete order.";
            showToast(errMsg, "error");
        } finally {
            setSubmitting(false);
        }
    };

    // ─── Sidebar width (sync with sidebar component state) ──────────────────
    // We detect collapse from CSS but provide the right offset. The sidebar itself
    // manages its own collapsed state. We approximate here.
    const sidebarW = 240; // default — sidebar manages its own collapse internally

    // ─── Page Renderer ───────────────────────────────────────────────────────
    const renderPage = () => {
        switch (currentPage) {
            case "categories":
                return (
                    <CategoriesPage
                        categories={categories}
                        getProductCount={getProductsCountForCategory}
                        onAdd={addCategory}
                        onEdit={updateCategory}
                        onDelete={deleteCategory}
                    />
                );

            case "all-products":
                return (
                    <AllProductsPage
                        products={products}
                        categories={categories}
                        getStockStatus={getStockStatus}
                        onAdd={addProduct}
                        onUpdate={updateProduct}
                        onDelete={deleteProduct}
                        onUpdateStock={updateStock}
                        onNavigate={setCurrentPage}
                    />
                );

            case "add-product":
                return (
                    <AddProductPage
                        categories={categories}
                        onAdd={addProduct}
                        onNavigate={setCurrentPage}
                    />
                );

            case "stock-management":
                return (
                    <StockManagementPage
                        products={products}
                        categories={categories}
                        getStockStatus={getStockStatus}
                        onUpdateStock={updateStock}
                    />
                );

            case "low-stock":
                return (
                    <LowStockPage
                        products={products}
                        categories={categories}
                        getStockStatus={getStockStatus}
                        onUpdateStock={updateStock}
                    />
                );

            case "out-of-stock":
                return (
                    <OutOfStockPage
                        products={products}
                        categories={categories}
                        getStockStatus={getStockStatus}
                        onUpdateStock={updateStock}
                    />
                );

            case "all-payments":
                return (
                    <AllPaymentsPage
                        payments={payments}
                        stats={paymentStats}
                        onUpdateStatus={updatePaymentStatus}
                    />
                );

            case "paid-payments":
                return (
                    <AllPaymentsPage
                        payments={payments}
                        stats={paymentStats}
                        onUpdateStatus={updatePaymentStatus}
                        filterStatus="Paid"
                    />
                );

            case "pending-payments":
                return (
                    <AllPaymentsPage
                        payments={payments}
                        stats={paymentStats}
                        onUpdateStatus={updatePaymentStatus}
                        filterStatus="Pending"
                    />
                );

            case "failed-payments":
                return (
                    <AllPaymentsPage
                        payments={payments}
                        stats={paymentStats}
                        onUpdateStatus={updatePaymentStatus}
                        filterStatus="Failed"
                    />
                );

            case "refunded-payments":
                return (
                    <AllPaymentsPage
                        payments={payments}
                        stats={paymentStats}
                        onUpdateStatus={updatePaymentStatus}
                        filterStatus="Refunded"
                    />
                );

            case "orders":
            default:
                return (
                    <>
                        {/* Dashboard Header */}
                        <Box sx={{ mb: 3.5 }}>
                            <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.8px" }}>
                                Orders Dashboard
                            </Typography>
                            <Typography variant="body1" sx={{ color: "#94a3b8", mt: 0.5, fontSize: "0.95rem" }}>
                                Monitor performance, filter transactions, and manage customer orders across all channels.
                            </Typography>
                        </Box>

                        {/* KPI Statistics */}
                        <DashboardStats stats={stats} loading={loading} />

                        {/* Filter & Search Toolbar */}
                        <OrderFilters
                            search={search}
                            onSearchChange={(val) => {
                                setSearch(val);
                                setPage(0);
                            }}
                            statusFilter={statusFilter}
                            onStatusChange={(val) => {
                                setStatusFilter(val);
                                setPage(0);
                            }}
                            sortBy={sortBy}
                            onSortChange={(val) => {
                                setSortBy(val);
                                setPage(0);
                            }}
                            onReset={handleResetFilters}
                        />

                        {/* Order Data Table */}
                        <OrderTable
                            orders={orders}
                            loading={loading}
                            onView={handleOpenViewModal}
                            onEdit={handleOpenEditModal}
                            onDelete={handleOpenDeleteModal}
                            page={page}
                            rowsPerPage={rowsPerPage}
                            onPageChange={(e, newPage) => setPage(newPage)}
                            onRowsPerPageChange={(e) => {
                                setRowsPerPage(parseInt(e.target.value, 10));
                                setPage(0);
                            }}
                        />
                    </>
                );
        }
    };

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box sx={{ display: "flex", minHeight: "100vh" }}>
                {/* Sidebar */}
                <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />

                {/* Main Content Area */}
                <Box
                    sx={{
                        flex: 1,
                        ml: `${sidebarW}px`,
                        minHeight: "100vh",
                        display: "flex",
                        flexDirection: "column",
                        backgroundColor: "transparent",
                        transition: "margin-left 0.25s cubic-bezier(.4,0,.2,1)",
                    }}
                >
                    {/* Top Navbar */}
                    <Navbar
                        onOpenAddModal={handleOpenCreateModal}
                        onRefresh={loadData}
                        loading={loading}
                        currentPage={currentPage}
                    />

                    {/* Page Content */}
                    <Box sx={{ flex: 1, pb: 8 }}>
                        <Container maxWidth="xl" sx={{ mt: 4, px: { xs: 2, md: 3 } }}>
                            {renderPage()}
                        </Container>
                    </Box>
                </Box>
            </Box>

            {/* ── Orders-specific modals (always mounted, only used on orders page) ── */}

            {/* Create & Edit Dialog */}
            <OrderFormModal
                open={formModalOpen}
                onClose={() => {
                    setFormModalOpen(false);
                    setSelectedOrder(null);
                }}
                onSubmit={handleFormSubmit}
                initialData={selectedOrder}
                loading={submitting}
            />

            {/* View Order Details Modal */}
            <OrderDetailsModal
                open={detailsModalOpen}
                onClose={() => {
                    setDetailsModalOpen(false);
                    setSelectedOrder(null);
                }}
                order={selectedOrder}
                onEdit={(order) => {
                    setDetailsModalOpen(false);
                    handleOpenEditModal(order);
                }}
            />

            {/* Confirm Delete Modal */}
            <ConfirmDeleteModal
                open={deleteModalOpen}
                onClose={() => {
                    setDeleteModalOpen(false);
                    setSelectedOrder(null);
                }}
                onConfirm={handleDeleteConfirm}
                order={selectedOrder}
                loading={submitting}
            />

            {/* Toast Snackbar Notification */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{ width: "100%", fontWeight: 700, borderRadius: 2 }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </ThemeProvider>
    );
}

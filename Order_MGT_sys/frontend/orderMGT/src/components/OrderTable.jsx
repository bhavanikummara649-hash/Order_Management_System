import React from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    IconButton,
    Tooltip,
    Typography,
    Box,
    Skeleton,
    TablePagination,
    Avatar
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import InboxIcon from "@mui/icons-material/Inbox";

export default function OrderTable({
    orders,
    loading,
    onView,
    onEdit,
    onDelete,
    page,
    rowsPerPage,
    onPageChange,
    onRowsPerPageChange
}) {
    // Helper to get initials from customer name
    const getInitials = (name) => {
        if (!name) return "O";
        const parts = name.trim().split(" ");
        if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
        return parts[0][0].toUpperCase();
    };

    // Helper to assign soft colors to avatars
    const getAvatarBg = (name) => {
        const colors = ["#6366f1", "#3b82f6", "#10b981", "#8b5cf6", "#ec4899", "#f59e0b"];
        let hash = 0;
        for (let i = 0; i < (name || "").length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        return colors[Math.abs(hash) % colors.length];
    };

    // Status Badge Styling Helper
    const getStatusChip = (status) => {
        const s = (status || "").toLowerCase();

        let config = {
            label: status || "Pending",
            bg: "rgba(245, 158, 11, 0.12)",
            color: "#f59e0b",
            border: "rgba(245, 158, 11, 0.3)"
        };

        if (s === "completed" || s === "delivered") {
            config = {
                label: status,
                bg: "rgba(16, 185, 129, 0.12)",
                color: "#10b981",
                border: "rgba(16, 185, 129, 0.3)"
            };
        } else if (s === "processing") {
            config = {
                label: status,
                bg: "rgba(99, 102, 241, 0.12)",
                color: "#818cf8",
                border: "rgba(99, 102, 241, 0.3)"
            };
        } else if (s === "cancelled") {
            config = {
                label: status,
                bg: "rgba(239, 68, 68, 0.12)",
                color: "#f87171",
                border: "rgba(239, 68, 68, 0.3)"
            };
        }

        return (
            <Chip
                label={config.label}
                size="small"
                sx={{
                    backgroundColor: config.bg,
                    color: config.color,
                    border: `1px solid ${config.border}`,
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    borderRadius: 1.5,
                    px: 0.5
                }}
            />
        );
    };

    if (loading) {
        return (
            <Paper elevation={0} sx={{ borderRadius: 3.5, p: 3, border: "1px solid #e2e8f0" }}>
                {[1, 2, 3, 4, 5].map((item) => (
                    <Skeleton key={item} variant="rectangular" height={52} sx={{ my: 1, borderRadius: 2 }} />
                ))}
            </Paper>
        );
    }

    if (!orders || orders.length === 0) {
        return (
            <Paper
                elevation={0}
                sx={{
                    p: 6,
                    textAlign: "center",
                    borderRadius: 3.5,
                    backgroundColor: "rgba(15, 23, 42, 0.68)",
                    backdropFilter: "blur(16px) saturate(180%)",
                    border: "1px solid rgba(255, 255, 255, 0.1)"
                }}
            >
                <InboxIcon sx={{ fontSize: 64, color: "#64748b", mb: 2 }} />
                <Typography variant="h6" sx={{ color: "#f8fafc", fontWeight: 700 }}>
                    No Orders Match Your Query
                </Typography>
                <Typography variant="body2" sx={{ color: "#94a3b8", mt: 0.5 }}>
                    Try modifying search parameters or resetting active filters.
                </Typography>
            </Paper>
        );
    }

    const paginatedOrders = orders.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <Paper
            elevation={0}
            sx={{
                borderRadius: 3.5,
                overflow: "hidden",
                backgroundColor: "rgba(15, 23, 42, 0.68)",
                backdropFilter: "blur(16px) saturate(180%)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)"
            }}
        >
            <TableContainer>
                <Table sx={{ minWidth: 800 }}>
                    <TableHead sx={{ backgroundColor: "rgba(30, 41, 59, 0.65)" }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 800, color: "#94a3b8", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                Order ID
                            </TableCell>
                            <TableCell sx={{ fontWeight: 800, color: "#94a3b8", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                Customer
                            </TableCell>
                            <TableCell sx={{ fontWeight: 800, color: "#94a3b8", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                Product
                            </TableCell>
                            <TableCell sx={{ fontWeight: 800, color: "#94a3b8", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }} align="center">
                                Qty
                            </TableCell>
                            <TableCell sx={{ fontWeight: 800, color: "#94a3b8", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }} align="right">
                                Total Amount
                            </TableCell>
                            <TableCell sx={{ fontWeight: 800, color: "#94a3b8", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }} align="center">
                                Status
                            </TableCell>
                            <TableCell sx={{ fontWeight: 800, color: "#94a3b8", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }} align="center">
                                Order Date
                            </TableCell>
                            <TableCell sx={{ fontWeight: 800, color: "#94a3b8", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" }} align="right">
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedOrders.map((order) => (
                            <TableRow
                                key={order._id}
                                hover
                                sx={{
                                    "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.04)" },
                                    transition: "background-color 0.15s ease"
                                }}
                            >
                                {/* Order ID */}
                                <TableCell>
                                    <Box
                                        component="span"
                                        sx={{
                                            fontWeight: 800,
                                            color: "#818cf8",
                                            backgroundColor: "rgba(99, 102, 241, 0.15)",
                                            px: 1.2,
                                            py: 0.5,
                                            borderRadius: 1.5,
                                            fontSize: "0.82rem",
                                            fontFamily: "monospace"
                                        }}
                                    >
                                        {order.orderId || `ORD-${order._id.substring(order._id.length - 4).toUpperCase()}`}
                                    </Box>
                                </TableCell>

                                {/* Customer Name with Avatar */}
                                <TableCell>
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                        <Avatar
                                            sx={{
                                                width: 32,
                                                height: 32,
                                                fontSize: "0.78rem",
                                                fontWeight: 800,
                                                backgroundColor: getAvatarBg(order.customer_name)
                                            }}
                                        >
                                            {getInitials(order.customer_name)}
                                        </Avatar>
                                        <Typography variant="body2" sx={{ fontWeight: 700, color: "#f8fafc" }}>
                                            {order.customer_name}
                                        </Typography>
                                    </Box>
                                </TableCell>

                                {/* Product Title */}
                                <TableCell sx={{ color: "#cbd5e1", fontWeight: 500 }}>
                                    {order.product}
                                </TableCell>

                                {/* Quantity */}
                                <TableCell align="center">
                                    <Box
                                        component="span"
                                        sx={{
                                            px: 1.5,
                                            py: 0.4,
                                            borderRadius: 1.5,
                                            backgroundColor: "rgba(30, 41, 59, 0.8)",
                                            fontWeight: 700,
                                            color: "#e2e8f0",
                                            fontSize: "0.85rem"
                                        }}
                                    >
                                        {order.quantity}
                                    </Box>
                                </TableCell>

                                {/* Total Price */}
                                <TableCell align="right" sx={{ fontWeight: 800, color: "#f8fafc", fontSize: "0.95rem" }}>
                                    ${Number(order.total_price || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </TableCell>

                                {/* Status */}
                                <TableCell align="center">
                                    {getStatusChip(order.status)}
                                </TableCell>

                                {/* Date */}
                                <TableCell align="center" sx={{ color: "#94a3b8", fontSize: "0.82rem" }}>
                                    {order.createdAt
                                        ? new Date(order.createdAt).toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "numeric",
                                            year: "numeric"
                                        })
                                        : "N/A"}
                                </TableCell>

                                {/* Actions */}
                                <TableCell align="right">
                                    <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 0.5 }}>
                                        <Tooltip title="View Order Details">
                                            <IconButton
                                                size="small"
                                                onClick={() => onView(order)}
                                                sx={{
                                                    color: "#60a5fa",
                                                    "&:hover": { backgroundColor: "rgba(59, 130, 246, 0.15)" }
                                                }}
                                            >
                                                <VisibilityIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>

                                        <Tooltip title="Edit Order">
                                            <IconButton
                                                size="small"
                                                onClick={() => onEdit(order)}
                                                sx={{
                                                    color: "#818cf8",
                                                    "&:hover": { backgroundColor: "rgba(99, 102, 241, 0.15)" }
                                                }}
                                            >
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>

                                        <Tooltip title="Delete Order">
                                            <IconButton
                                                size="small"
                                                onClick={() => onDelete(order)}
                                                sx={{
                                                    color: "#f87171",
                                                    "&:hover": { backgroundColor: "rgba(239, 68, 68, 0.15)" }
                                                }}
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </Box>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={orders.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={onPageChange}
                onRowsPerPageChange={onRowsPerPageChange}
                sx={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)", backgroundColor: "rgba(15, 23, 42, 0.68)", color: "#94a3b8" }}
            />
        </Paper>
    );
}

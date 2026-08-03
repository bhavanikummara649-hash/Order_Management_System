import React, { useState } from "react";
import { Box, Typography, Grid, Paper, Snackbar, Alert } from "@mui/material";
import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";
import InventoryTable from "../components/inventory/InventoryTable";
import StockUpdateModal from "../components/products/StockUpdateModal";

function StatCard({ title, value, icon, color, iconBg }) {
    return (
        <Paper elevation={0} sx={{
            p: 2.5, borderRadius: 3, bgcolor: "rgba(15,23,42,0.68)", backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.1)", borderTop: `3px solid ${color}`,
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)", transition: "all 0.25s ease",
            "&:hover": { transform: "translateY(-3px)", boxShadow: "0 12px 28px rgba(0,0,0,0.45)" }
        }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Box>
                    <Typography variant="caption" sx={{ color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", fontSize: "0.75rem" }}>
                        {title}
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", mt: 0.5, letterSpacing: "-0.5px" }}>
                        {value}
                    </Typography>
                </Box>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: iconBg, display: "flex" }}>
                    {icon}
                </Box>
            </Box>
        </Paper>
    );
}

export default function StockManagementPage({ products, categories, getStockStatus, onUpdateStock }) {
    const [stockOpen, setStockOpen] = useState(false);
    const [selected, setSelected] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    const totalProducts = products.length;
    const totalStock = products.reduce((s, p) => s + p.stock, 0);
    const inStockCount = products.filter(p => getStockStatus(p) === "In Stock").length;
    const lowStockCount = products.filter(p => getStockStatus(p) === "Low Stock").length;
    const outOfStockCount = products.filter(p => getStockStatus(p) === "Out of Stock").length;

    const handleStockSubmit = (action, quantity, reason) => {
        onUpdateStock(selected.id, action, quantity, reason);
        setSnackbar({ open: true, message: "Stock updated successfully!", severity: "success" });
        setStockOpen(false);
        setSelected(null);
    };

    const cards = [
        { title: "Total Products",      value: totalProducts,    color: "#6366f1", iconBg: "rgba(99,102,241,0.12)",  icon: <ShoppingBagIcon sx={{ color: "#6366f1", fontSize: 26 }} /> },
        { title: "Total Available Stock",value: totalStock,      color: "#3b82f6", iconBg: "rgba(59,130,246,0.12)",  icon: <InventoryIcon sx={{ color: "#3b82f6", fontSize: 26 }} /> },
        { title: "In Stock Products",    value: inStockCount,    color: "#10b981", iconBg: "rgba(16,185,129,0.12)",  icon: <CheckCircleIcon sx={{ color: "#10b981", fontSize: 26 }} /> },
        { title: "Low Stock Products",   value: lowStockCount,   color: "#f59e0b", iconBg: "rgba(245,158,11,0.12)",  icon: <WarningAmberIcon sx={{ color: "#f59e0b", fontSize: 26 }} /> },
        { title: "Out of Stock",         value: outOfStockCount, color: "#ef4444", iconBg: "rgba(239,68,68,0.12)",   icon: <RemoveShoppingCartIcon sx={{ color: "#ef4444", fontSize: 26 }} /> },
    ];

    return (
        <Box>
            <Box sx={{ mb: 3.5, display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: "rgba(99,102,241,0.12)", color: "#818cf8", display: "flex" }}>
                    <InventoryIcon sx={{ fontSize: 28 }} />
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.5px" }}>
                        Stock Management
                    </Typography>
                    <Typography variant="body1" sx={{ color: "#94a3b8", mt: 0.5, fontSize: "0.92rem" }}>
                        Monitor inventory levels and manage stock across all products.
                    </Typography>
                </Box>
            </Box>

            {/* Summary Cards */}
            <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
                {cards.map((c, i) => (
                    <Grid item xs={12} sm={6} md={4} lg={2.4} key={i}>
                        <StatCard {...c} />
                    </Grid>
                ))}
            </Grid>

            <InventoryTable
                products={products}
                categories={categories}
                getStockStatus={getStockStatus}
                onUpdateStock={(prod) => { setSelected(prod); setStockOpen(true); }}
                onRefresh={() => setSnackbar({ open: true, message: "Data refreshed.", severity: "info" })}
            />

            <StockUpdateModal
                open={stockOpen}
                onClose={() => { setStockOpen(false); setSelected(null); }}
                onSubmit={handleStockSubmit}
                product={selected}
            />

            <Snackbar open={snackbar.open} autoHideDuration={3500} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Alert severity={snackbar.severity} variant="filled" onClose={() => setSnackbar(s => ({ ...s, open: false }))} sx={{ fontWeight: 700, borderRadius: 2 }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}

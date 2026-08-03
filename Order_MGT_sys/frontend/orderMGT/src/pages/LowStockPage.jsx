import React, { useState } from "react";
import { Box, Typography, Snackbar, Alert } from "@mui/material";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import InventoryTable from "../components/inventory/InventoryTable";
import StockUpdateModal from "../components/products/StockUpdateModal";

export default function LowStockPage({ products, categories, getStockStatus, onUpdateStock }) {
    const [stockOpen, setStockOpen] = useState(false);
    const [selected, setSelected] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    const lowStockProducts = products.filter(p => getStockStatus(p) === "Low Stock");

    const handleStockSubmit = (action, quantity, reason) => {
        onUpdateStock(selected.id, action, quantity, reason);
        setSnackbar({ open: true, message: "Stock updated successfully!", severity: "success" });
        setStockOpen(false);
        setSelected(null);
    };

    return (
        <Box>
            <Box sx={{ mb: 3.5, display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: "rgba(245,158,11,0.12)", color: "#f59e0b", display: "flex" }}>
                    <WarningAmberIcon sx={{ fontSize: 28 }} />
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.5px" }}>
                        Low Stock Products
                    </Typography>
                    <Typography variant="body1" sx={{ color: "#94a3b8", mt: 0.5, fontSize: "0.92rem" }}>
                        {lowStockProducts.length} product{lowStockProducts.length !== 1 ? "s" : ""} running low on stock. Restock soon.
                    </Typography>
                </Box>
            </Box>

            <InventoryTable
                products={lowStockProducts}
                categories={categories}
                getStockStatus={getStockStatus}
                onUpdateStock={(prod) => { setSelected(prod); setStockOpen(true); }}
                onRefresh={() => setSnackbar({ open: true, message: "Data refreshed.", severity: "info" })}
                filterStatus="Low Stock"
            />

            <StockUpdateModal
                open={stockOpen}
                onClose={() => { setStockOpen(false); setSelected(null); }}
                onSubmit={handleStockSubmit}
                product={selected}
            />

            <Snackbar open={snackbar.open} autoHideDuration={3500} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Alert severity={snackbar.severity} variant="filled" sx={{ fontWeight: 700, borderRadius: 2 }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}

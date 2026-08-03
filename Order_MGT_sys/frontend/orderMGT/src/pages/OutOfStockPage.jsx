import React, { useState } from "react";
import { Box, Typography, Snackbar, Alert } from "@mui/material";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";
import InventoryTable from "../components/inventory/InventoryTable";
import StockUpdateModal from "../components/products/StockUpdateModal";

export default function OutOfStockPage({ products, categories, getStockStatus, onUpdateStock }) {
    const [stockOpen, setStockOpen] = useState(false);
    const [selected, setSelected] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    const outOfStockProducts = products.filter(p => getStockStatus(p) === "Out of Stock");

    const handleStockSubmit = (action, quantity, reason) => {
        onUpdateStock(selected.id, action, quantity, reason);
        setSnackbar({ open: true, message: "Stock updated successfully!", severity: "success" });
        setStockOpen(false);
        setSelected(null);
    };

    return (
        <Box>
            <Box sx={{ mb: 3.5, display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: "rgba(239,68,68,0.12)", color: "#f87171", display: "flex" }}>
                    <RemoveShoppingCartIcon sx={{ fontSize: 28 }} />
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.5px" }}>
                        Out of Stock Products
                    </Typography>
                    <Typography variant="body1" sx={{ color: "#94a3b8", mt: 0.5, fontSize: "0.92rem" }}>
                        {outOfStockProducts.length} product{outOfStockProducts.length !== 1 ? "s are" : " is"} currently out of stock.
                    </Typography>
                </Box>
            </Box>

            <InventoryTable
                products={outOfStockProducts}
                categories={categories}
                getStockStatus={getStockStatus}
                onUpdateStock={(prod) => { setSelected(prod); setStockOpen(true); }}
                onRefresh={() => setSnackbar({ open: true, message: "Data refreshed.", severity: "info" })}
                filterStatus="Out of Stock"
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

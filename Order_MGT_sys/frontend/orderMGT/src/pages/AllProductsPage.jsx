import React, { useState } from "react";
import { Box, Typography, Snackbar, Alert, Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ProductTable from "../components/products/ProductTable";
import ProductForm from "../components/products/ProductForm";
import StockUpdateModal from "../components/products/StockUpdateModal";

function DeleteDialog({ open, onClose, onConfirm, productName }) {
    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth
            PaperProps={{ sx: { borderRadius: 3, background: "rgba(15,23,42,0.97)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.12)" } }}>
            <DialogTitle sx={{ textAlign: "center", pt: 3 }}>
                <Box sx={{ width: 56, height: 56, borderRadius: "50%", bgcolor: "rgba(239,68,68,0.1)", color: "#ef4444", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 1.5 }}>
                    <WarningAmberIcon sx={{ fontSize: 32 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#f8fafc" }}>Delete Product?</Typography>
            </DialogTitle>
            <DialogContent sx={{ textAlign: "center", px: 3 }}>
                <Typography variant="body2" sx={{ color: "#94a3b8" }}>
                    Are you sure you want to delete <strong style={{ color: "#f8fafc" }}>{productName}</strong>?
                </Typography>
                <Typography variant="body2" sx={{ color: "#f87171", mt: 1, fontWeight: 600 }}>
                    This action cannot be undone.
                </Typography>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center", p: 2.5, gap: 1 }}>
                <Button onClick={onClose} variant="outlined" sx={{ borderRadius: 2, px: 2.5, borderColor: "rgba(255,255,255,0.15)", color: "#94a3b8", fontWeight: 600, textTransform: "none" }}>
                    Cancel
                </Button>
                <Button onClick={onConfirm} variant="contained"
                    sx={{ borderRadius: 2, px: 3, fontWeight: 700, textTransform: "none", bgcolor: "#ef4444", "&:hover": { bgcolor: "#dc2626" } }}>
                    Delete Product
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default function AllProductsPage({ products, categories, getStockStatus, onAdd, onUpdate, onDelete, onUpdateStock, onNavigate }) {
    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [stockOpen, setStockOpen] = useState(false);
    const [selected, setSelected] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    const toast = (message, severity = "success") => setSnackbar({ open: true, message, severity });

    const handleEdit = (product) => { setSelected(product); setEditOpen(true); };
    const handleDeleteClick = (product) => { setSelected(product); setDeleteOpen(true); };
    const handleStockClick = (product) => { setSelected(product); setStockOpen(true); };

    const handleEditSubmit = (formData) => {
        onUpdate(selected.id, formData);
        toast("Product updated successfully!");
        setEditOpen(false);
        setSelected(null);
    };

    const handleDeleteConfirm = () => {
        onDelete(selected.id);
        toast("Product deleted.", "info");
        setDeleteOpen(false);
        setSelected(null);
    };

    const handleStockSubmit = (action, quantity, reason) => {
        onUpdateStock(selected.id, action, quantity, reason);
        toast("Stock updated successfully!");
        setStockOpen(false);
        setSelected(null);
    };

    return (
        <Box>
            <Box sx={{ mb: 3.5, display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: "rgba(99,102,241,0.12)", color: "#818cf8", display: "flex" }}>
                    <ShoppingBagIcon sx={{ fontSize: 28 }} />
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.5px" }}>
                        All Products
                    </Typography>
                    <Typography variant="body1" sx={{ color: "#94a3b8", mt: 0.5, fontSize: "0.92rem" }}>
                        Manage, edit, and monitor all products in your catalogue.
                    </Typography>
                </Box>
            </Box>

            <ProductTable
                products={products}
                categories={categories}
                getStockStatus={getStockStatus}
                onAdd={() => onNavigate("add-product")}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
                onUpdateStock={handleStockClick}
                onRefresh={() => toast("Data refreshed.", "info")}
            />

            <ProductForm
                open={editOpen}
                onClose={() => { setEditOpen(false); setSelected(null); }}
                onSubmit={handleEditSubmit}
                initialData={selected}
                categories={categories}
                mode="edit"
            />

            <StockUpdateModal
                open={stockOpen}
                onClose={() => { setStockOpen(false); setSelected(null); }}
                onSubmit={handleStockSubmit}
                product={selected}
            />

            <DeleteDialog
                open={deleteOpen}
                onClose={() => { setDeleteOpen(false); setSelected(null); }}
                onConfirm={handleDeleteConfirm}
                productName={selected?.name}
            />

            <Snackbar open={snackbar.open} autoHideDuration={3500} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Alert severity={snackbar.severity} variant="filled" onClose={() => setSnackbar(s => ({ ...s, open: false }))} sx={{ fontWeight: 700, borderRadius: 2 }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}

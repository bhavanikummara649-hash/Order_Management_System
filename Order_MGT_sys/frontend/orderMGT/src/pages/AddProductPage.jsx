import React, { useState } from "react";
import { Box, Typography, Snackbar, Alert } from "@mui/material";
import AddBoxIcon from "@mui/icons-material/AddBox";
import ProductForm from "../components/products/ProductForm";

export default function AddProductPage({ categories, onAdd, onNavigate }) {
    const [open, setOpen] = useState(true);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    const handleSubmit = (formData) => {
        onAdd(formData);
        setSnackbar({ open: true, message: "Product added successfully!", severity: "success" });
        // Navigate back to all products after success
        setTimeout(() => onNavigate("all-products"), 1500);
    };

    const handleClose = () => onNavigate("all-products");

    return (
        <Box>
            <Box sx={{ mb: 3.5, display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: "rgba(99,102,241,0.12)", color: "#818cf8", display: "flex" }}>
                    <AddBoxIcon sx={{ fontSize: 28 }} />
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.5px" }}>
                        Add New Product
                    </Typography>
                    <Typography variant="body1" sx={{ color: "#94a3b8", mt: 0.5, fontSize: "0.92rem" }}>
                        Fill in product details to add a new item to your catalogue.
                    </Typography>
                </Box>
            </Box>

            <ProductForm
                open={open}
                onClose={handleClose}
                onSubmit={handleSubmit}
                categories={categories}
                mode="add"
            />

            <Snackbar open={snackbar.open} autoHideDuration={2000} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Alert severity={snackbar.severity} variant="filled" sx={{ fontWeight: 700, borderRadius: 2 }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}

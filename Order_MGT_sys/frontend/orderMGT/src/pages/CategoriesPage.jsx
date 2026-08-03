import React, { useState } from "react";
import { Box, Typography, Snackbar, Alert } from "@mui/material";
import CategoryIcon from "@mui/icons-material/Category";
import CategoryTable from "../components/categories/CategoryTable";
import CategoryForm from "../components/categories/CategoryForm";
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button
} from "@mui/material";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const pageTitle = { fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.5px" };
const pageSubtitle = { color: "#94a3b8", mt: 0.5, fontSize: "0.92rem" };

function DeleteConfirmDialog({ open, onClose, onConfirm, categoryName }) {
    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth
            PaperProps={{ sx: { borderRadius: 3, background: "rgba(15,23,42,0.97)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.12)" } }}>
            <DialogTitle sx={{ textAlign: "center", pt: 3 }}>
                <Box sx={{ width: 56, height: 56, borderRadius: "50%", bgcolor: "rgba(239,68,68,0.1)", color: "#ef4444", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 1.5 }}>
                    <WarningAmberIcon sx={{ fontSize: 32 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#f8fafc" }}>Delete Category?</Typography>
            </DialogTitle>
            <DialogContent sx={{ textAlign: "center", px: 3 }}>
                <Typography variant="body2" sx={{ color: "#94a3b8" }}>
                    Are you sure you want to delete <strong style={{ color: "#f8fafc" }}>{categoryName}</strong>? This action cannot be undone.
                </Typography>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center", p: 2.5, gap: 1 }}>
                <Button onClick={onClose} variant="outlined" sx={{ borderRadius: 2, px: 2.5, borderColor: "rgba(255,255,255,0.15)", color: "#94a3b8", fontWeight: 600, textTransform: "none" }}>
                    Cancel
                </Button>
                <Button onClick={onConfirm} variant="contained" color="error"
                    sx={{ borderRadius: 2, px: 3, fontWeight: 700, textTransform: "none", bgcolor: "#ef4444", "&:hover": { bgcolor: "#dc2626" } }}>
                    Delete
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default function CategoriesPage({ categories, getProductCount, onAdd, onEdit, onDelete }) {
    const [formOpen, setFormOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [selected, setSelected] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    const toast = (message, severity = "success") => setSnackbar({ open: true, message, severity });

    const handleAdd = () => { setSelected(null); setFormOpen(true); };
    const handleEdit = (cat) => { setSelected(cat); setFormOpen(true); };
    const handleDeleteClick = (cat) => { setSelected(cat); setDeleteOpen(true); };

    const handleFormSubmit = (formData) => {
        if (selected) {
            onEdit(selected.id, formData);
            toast("Category updated successfully!");
        } else {
            onAdd(formData);
            toast("Category added successfully!");
        }
        setFormOpen(false);
        setSelected(null);
    };

    const handleDeleteConfirm = () => {
        if (selected) {
            onDelete(selected.id);
            toast("Category deleted.", "info");
        }
        setDeleteOpen(false);
        setSelected(null);
    };

    return (
        <Box>
            {/* Page Header */}
            <Box sx={{ mb: 3.5, display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: "rgba(99,102,241,0.12)", color: "#818cf8", display: "flex" }}>
                    <CategoryIcon sx={{ fontSize: 28 }} />
                </Box>
                <Box>
                    <Typography variant="h4" sx={pageTitle}>Categories Management</Typography>
                    <Typography variant="body1" sx={pageSubtitle}>
                        Manage product categories for your electronics store.
                    </Typography>
                </Box>
            </Box>

            <CategoryTable
                categories={categories}
                getProductCount={getProductCount}
                onAdd={handleAdd}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
                onRefresh={() => toast("Data refreshed.", "info")}
            />

            <CategoryForm
                open={formOpen}
                onClose={() => { setFormOpen(false); setSelected(null); }}
                onSubmit={handleFormSubmit}
                initialData={selected}
            />

            <DeleteConfirmDialog
                open={deleteOpen}
                onClose={() => { setDeleteOpen(false); setSelected(null); }}
                onConfirm={handleDeleteConfirm}
                categoryName={selected?.name}
            />

            <Snackbar open={snackbar.open} autoHideDuration={3500} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Alert severity={snackbar.severity} variant="filled" onClose={() => setSnackbar(s => ({ ...s, open: false }))} sx={{ fontWeight: 700, borderRadius: 2 }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}

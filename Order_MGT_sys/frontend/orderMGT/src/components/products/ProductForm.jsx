import React, { useState, useEffect } from "react";
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button, TextField, FormControl, InputLabel, Select, MenuItem,
    Typography, Box, Grid, Avatar, InputAdornment, Divider
} from "@mui/material";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";

const EMPTY_FORM = {
    name: "", category: "", brand: "", modelNumber: "", sku: "",
    originalPrice: "", sellingPrice: "", discount: "", stock: "",
    lowStockLimit: "5", warranty: "", description: "", status: "Active", image: null
};

export default function ProductForm({ open, onClose, onSubmit, initialData, categories, mode = "add" }) {
    const [form, setForm] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState({});
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (open) {
            if (initialData) {
                setForm({
                    name: initialData.name || "", category: initialData.category || "",
                    brand: initialData.brand || "", modelNumber: initialData.modelNumber || "",
                    sku: initialData.sku || "", originalPrice: String(initialData.originalPrice || ""),
                    sellingPrice: String(initialData.sellingPrice || ""), discount: String(initialData.discount || ""),
                    stock: String(initialData.stock || ""), lowStockLimit: String(initialData.lowStockLimit || "5"),
                    warranty: initialData.warranty || "", description: initialData.description || "",
                    status: initialData.status || "Active", image: initialData.image || null
                });
                setPreview(initialData.image || null);
            } else {
                setForm(EMPTY_FORM);
                setPreview(null);
            }
            setErrors({});
        }
    }, [open, initialData]);

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            setPreview(ev.target.result);
            setForm(f => ({ ...f, image: ev.target.result }));
        };
        reader.readAsDataURL(file);
    };

    const handleReset = () => { setForm(EMPTY_FORM); setPreview(null); setErrors({}); };

    const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

    const validate = () => {
        const errs = {};
        if (!form.name.trim()) errs.name = "Product Name is required.";
        if (!form.category) errs.category = "Category is required.";
        if (!form.brand.trim()) errs.brand = "Brand is required.";
        if (!form.sku.trim()) errs.sku = "SKU is required.";
        if (!form.sellingPrice || Number(form.sellingPrice) <= 0) errs.sellingPrice = "Selling Price must be greater than 0.";
        if (form.stock === "" || Number(form.stock) < 0) errs.stock = "Stock Quantity cannot be negative.";
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) {
            onSubmit({
                ...form,
                originalPrice: Number(form.originalPrice) || 0,
                sellingPrice: Number(form.sellingPrice),
                discount: Number(form.discount) || 0,
                stock: Number(form.stock),
                lowStockLimit: Number(form.lowStockLimit) || 5,
            });
        }
    };

    const fieldSx = { "& .MuiInputLabel-root": { color: "#94a3b8" }, "& .MuiOutlinedInput-root": { color: "#f8fafc" } };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth
            PaperProps={{ sx: { borderRadius: 3, background: "rgba(15,23,42,0.97)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.12)", maxHeight: "90vh" } }}>
            <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1.5, pb: 1 }}>
                <Box sx={{ p: 1, borderRadius: 2, bgcolor: "rgba(99,102,241,0.12)", color: "#818cf8", display: "flex" }}>
                    <ShoppingBagIcon />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#f8fafc" }}>
                    {mode === "edit" ? "Edit Product" : "Add New Product"}
                </Typography>
            </DialogTitle>

            <DialogContent dividers sx={{ borderColor: "rgba(255,255,255,0.08)", overflowY: "auto" }}>
                <Grid container spacing={2.5}>
                    {/* Image Upload */}
                    <Grid item xs={12}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                            <Avatar src={preview} variant="rounded"
                                sx={{ width: 88, height: 88, bgcolor: "rgba(30,41,59,0.8)", border: "2px dashed rgba(99,102,241,0.4)", borderRadius: 2 }}>
                                <ShoppingBagIcon sx={{ color: "#6366f1", fontSize: 36 }} />
                            </Avatar>
                            <Box>
                                <Button component="label" variant="outlined" size="small" startIcon={<PhotoCameraIcon />}
                                    sx={{ borderColor: "rgba(99,102,241,0.5)", color: "#818cf8", textTransform: "none", borderRadius: 2,
                                        "&:hover": { borderColor: "#6366f1", bgcolor: "rgba(99,102,241,0.08)" } }}>
                                    {mode === "edit" ? "Replace Image" : "Upload Image"}
                                    <input type="file" accept="image/*" hidden onChange={handleImage} />
                                </Button>
                                <Typography variant="caption" sx={{ display: "block", color: "#64748b", mt: 0.5 }}>
                                    JPG, PNG or WebP.
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12}><Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }} /></Grid>

                    {/* Basic Info */}
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="Product Name *" value={form.name} onChange={set("name")} error={Boolean(errors.name)} helperText={errors.name} sx={fieldSx} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth error={Boolean(errors.category)}>
                            <InputLabel sx={{ color: "#94a3b8" }}>Category *</InputLabel>
                            <Select value={form.category} label="Category *" onChange={set("category")} sx={{ color: "#f8fafc" }}>
                                {(categories || []).map(c => <MenuItem key={c.id} value={c.name}>{c.name}</MenuItem>)}
                            </Select>
                            {errors.category && <Typography variant="caption" sx={{ color: "#f87171", mt: 0.5, ml: 1.5 }}>{errors.category}</Typography>}
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="Brand *" value={form.brand} onChange={set("brand")} error={Boolean(errors.brand)} helperText={errors.brand} sx={fieldSx} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="Model Number" value={form.modelNumber} onChange={set("modelNumber")} sx={fieldSx} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="SKU *" value={form.sku} onChange={set("sku")} error={Boolean(errors.sku)} helperText={errors.sku} sx={fieldSx} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="Warranty" placeholder="e.g. 1 Year" value={form.warranty} onChange={set("warranty")} sx={fieldSx} />
                    </Grid>

                    <Grid item xs={12}><Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }}><Typography variant="caption" sx={{ color: "#64748b", px: 1 }}>Pricing</Typography></Divider></Grid>

                    {/* Pricing */}
                    <Grid item xs={12} sm={4}>
                        <TextField fullWidth label="Original Price" type="number" value={form.originalPrice} onChange={set("originalPrice")}
                            InputProps={{ startAdornment: <InputAdornment position="start"><span style={{ color: "#64748b" }}>₹</span></InputAdornment> }} sx={fieldSx} />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <TextField fullWidth label="Selling Price *" type="number" value={form.sellingPrice} onChange={set("sellingPrice")}
                            error={Boolean(errors.sellingPrice)} helperText={errors.sellingPrice}
                            InputProps={{ startAdornment: <InputAdornment position="start"><span style={{ color: "#64748b" }}>₹</span></InputAdornment> }} sx={fieldSx} />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <TextField fullWidth label="Discount %" type="number" value={form.discount} onChange={set("discount")}
                            InputProps={{ endAdornment: <InputAdornment position="end"><span style={{ color: "#64748b" }}>%</span></InputAdornment> }} sx={fieldSx} />
                    </Grid>

                    <Grid item xs={12}><Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }}><Typography variant="caption" sx={{ color: "#64748b", px: 1 }}>Stock & Status</Typography></Divider></Grid>

                    {/* Stock */}
                    <Grid item xs={12} sm={4}>
                        <TextField fullWidth label="Stock Quantity *" type="number" value={form.stock} onChange={set("stock")}
                            error={Boolean(errors.stock)} helperText={errors.stock} inputProps={{ min: 0 }} sx={fieldSx} />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <TextField fullWidth label="Low Stock Limit" type="number" value={form.lowStockLimit} onChange={set("lowStockLimit")} inputProps={{ min: 0 }} sx={fieldSx} />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <FormControl fullWidth>
                            <InputLabel sx={{ color: "#94a3b8" }}>Product Status</InputLabel>
                            <Select value={form.status} label="Product Status" onChange={set("status")} sx={{ color: "#f8fafc" }}>
                                <MenuItem value="Active">Active</MenuItem>
                                <MenuItem value="Inactive">Inactive</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    {/* Description */}
                    <Grid item xs={12}>
                        <TextField fullWidth label="Product Description" multiline rows={3} value={form.description} onChange={set("description")}
                            placeholder="Enter product description..." sx={fieldSx} />
                    </Grid>
                </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 2, gap: 1 }}>
                <Button onClick={onClose} sx={{ color: "#94a3b8", fontWeight: 600, textTransform: "none" }}>Cancel</Button>
                {mode === "add" && (
                    <Button onClick={handleReset} variant="outlined"
                        sx={{ borderColor: "rgba(255,255,255,0.15)", color: "#94a3b8", textTransform: "none", borderRadius: 2, "&:hover": { borderColor: "rgba(255,255,255,0.3)", bgcolor: "rgba(255,255,255,0.05)" } }}>
                        Reset
                    </Button>
                )}
                <Button onClick={handleSubmit} variant="contained"
                    sx={{ background: "linear-gradient(135deg,#6366f1 0%,#4f46e5 100%)", color: "#fff", fontWeight: 700, px: 3, borderRadius: 2, textTransform: "none",
                        boxShadow: "0 4px 14px rgba(99,102,241,0.4)", "&:hover": { background: "linear-gradient(135deg,#4f46e5 0%,#4338ca 100%)" } }}>
                    {mode === "edit" ? "Update Product" : "Save Product"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

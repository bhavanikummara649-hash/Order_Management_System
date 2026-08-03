import React, { useState, useEffect } from "react";
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button, TextField, FormControl, InputLabel, Select, MenuItem,
    Typography, Box, Grid, Avatar
} from "@mui/material";
import CategoryIcon from "@mui/icons-material/Category";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";

const EMPTY = { name: "", description: "", status: "Active", image: null };

export default function CategoryForm({ open, onClose, onSubmit, initialData }) {
    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (open) {
            if (initialData) {
                setForm({ name: initialData.name || "", description: initialData.description || "", status: initialData.status || "Active", image: initialData.image || null });
                setPreview(initialData.image || null);
            } else {
                setForm(EMPTY);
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

    const validate = () => {
        const errs = {};
        if (!form.name.trim()) errs.name = "Category Name is required.";
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) onSubmit(form);
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth
            PaperProps={{ sx: { borderRadius: 3, background: "rgba(15,23,42,0.97)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.12)" } }}>
            <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1.5, pb: 1 }}>
                <Box sx={{ p: 1, borderRadius: 2, bgcolor: "rgba(99,102,241,0.12)", color: "#818cf8", display: "flex" }}>
                    <CategoryIcon />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#f8fafc" }}>
                    {initialData ? "Edit Category" : "Add New Category"}
                </Typography>
            </DialogTitle>

            <DialogContent dividers sx={{ borderColor: "rgba(255,255,255,0.08)" }}>
                <Grid container spacing={2.5}>
                    {/* Image Upload */}
                    <Grid item xs={12}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                            <Avatar
                                src={preview}
                                variant="rounded"
                                sx={{ width: 72, height: 72, bgcolor: "rgba(30,41,59,0.8)", border: "2px dashed rgba(99,102,241,0.4)", borderRadius: 2 }}
                            >
                                <CategoryIcon sx={{ color: "#6366f1", fontSize: 32 }} />
                            </Avatar>
                            <Box>
                                <Button
                                    component="label"
                                    variant="outlined"
                                    size="small"
                                    startIcon={<PhotoCameraIcon />}
                                    sx={{ borderColor: "rgba(99,102,241,0.5)", color: "#818cf8", textTransform: "none", borderRadius: 2,
                                        "&:hover": { borderColor: "#6366f1", bgcolor: "rgba(99,102,241,0.08)" } }}
                                >
                                    Upload Image
                                    <input type="file" accept="image/*" hidden onChange={handleImage} />
                                </Button>
                                <Typography variant="caption" sx={{ display: "block", color: "#64748b", mt: 0.5 }}>
                                    JPG, PNG or WebP. Max 2MB.
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    {/* Category Name */}
                    <Grid item xs={12}>
                        <TextField
                            fullWidth label="Category Name" required
                            value={form.name}
                            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                            error={Boolean(errors.name)} helperText={errors.name}
                            placeholder="e.g. Mobiles"
                        />
                    </Grid>

                    {/* Description */}
                    <Grid item xs={12}>
                        <TextField
                            fullWidth label="Description" multiline rows={3}
                            value={form.description}
                            onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                            placeholder="Short description of this category..."
                        />
                    </Grid>

                    {/* Status */}
                    <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                            <InputLabel>Status</InputLabel>
                            <Select value={form.status} label="Status" onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                                <MenuItem value="Active">Active</MenuItem>
                                <MenuItem value="Inactive">Inactive</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 2, gap: 1 }}>
                <Button onClick={onClose} sx={{ color: "#94a3b8", fontWeight: 600, textTransform: "none" }}>
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit} variant="contained"
                    sx={{ background: "linear-gradient(135deg,#6366f1 0%,#4f46e5 100%)", color: "#fff", fontWeight: 700, px: 3, borderRadius: 2, textTransform: "none",
                        boxShadow: "0 4px 14px rgba(99,102,241,0.4)", "&:hover": { background: "linear-gradient(135deg,#4f46e5 0%,#4338ca 100%)" } }}
                >
                    {initialData ? "Update Category" : "Add Category"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

import React, { useState, useEffect } from "react";
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button, TextField, FormControl, InputLabel, Select, MenuItem,
    Typography, Box, Grid, Avatar, Chip, Divider
} from "@mui/material";
import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import TuneIcon from "@mui/icons-material/Tune";

export default function StockUpdateModal({ open, onClose, onSubmit, product }) {
    const [action, setAction] = useState("add");
    const [quantity, setQuantity] = useState("");
    const [reason, setReason] = useState("");
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (open) { setAction("add"); setQuantity(""); setReason(""); setErrors({}); }
    }, [open, product]);

    const currentStock = product?.stock || 0;

    const computeNew = () => {
        const qty = Number(quantity) || 0;
        if (action === "add") return currentStock + qty;
        if (action === "remove") return Math.max(0, currentStock - qty);
        if (action === "set") return Math.max(0, qty);
        return currentStock;
    };

    const newStock = computeNew();

    const validate = () => {
        const errs = {};
        if (!quantity || Number(quantity) <= 0) errs.quantity = "Quantity must be greater than 0.";
        if (action === "remove" && Number(quantity) > currentStock) errs.quantity = `Cannot remove more than current stock (${currentStock}).`;
        if (!reason.trim()) errs.reason = "Update reason is required.";
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) onSubmit(action, Number(quantity), reason);
    };

    if (!product) return null;

    const actionConfigs = {
        add:    { label: "Add Stock",    icon: <ArrowUpwardIcon />,   color: "#10b981" },
        remove: { label: "Remove Stock", icon: <ArrowDownwardIcon />, color: "#f87171" },
        set:    { label: "Set New Stock",icon: <TuneIcon />,          color: "#6366f1" },
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth
            PaperProps={{ sx: { borderRadius: 3, background: "rgba(15,23,42,0.97)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.12)" } }}>
            <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1.5, pb: 1 }}>
                <Box sx={{ p: 1, borderRadius: 2, bgcolor: "rgba(245,158,11,0.12)", color: "#f59e0b", display: "flex" }}>
                    <InventoryIcon />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#f8fafc" }}>Update Stock</Typography>
            </DialogTitle>

            <DialogContent dividers sx={{ borderColor: "rgba(255,255,255,0.08)" }}>
                {/* Product Info */}
                <Box sx={{ display: "flex", gap: 2, mb: 3, p: 2, bgcolor: "rgba(30,41,59,0.5)", borderRadius: 2.5, border: "1px solid rgba(255,255,255,0.07)" }}>
                    <Avatar src={product.image} variant="rounded"
                        sx={{ width: 64, height: 64, bgcolor: "rgba(15,23,42,0.8)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 2 }}>
                        <ShoppingBagIcon sx={{ color: "#6366f1", fontSize: 28 }} />
                    </Avatar>
                    <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#f8fafc" }}>{product.name}</Typography>
                        <Typography variant="caption" sx={{ color: "#818cf8", fontFamily: "monospace" }}>{product.id}</Typography>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.5 }}>
                            <Typography variant="body2" sx={{ color: "#94a3b8" }}>Current Stock:</Typography>
                            <Chip label={currentStock} size="small" sx={{ fontWeight: 800, bgcolor: "rgba(30,41,59,0.8)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.1)" }} />
                        </Box>
                    </Box>
                </Box>

                <Grid container spacing={2.5}>
                    {/* Stock Action */}
                    <Grid item xs={12}>
                        <FormControl fullWidth>
                            <InputLabel sx={{ color: "#94a3b8" }}>Stock Action</InputLabel>
                            <Select value={action} label="Stock Action" onChange={e => { setAction(e.target.value); setErrors({}); }} sx={{ color: "#f8fafc" }}>
                                <MenuItem value="add">Add Stock</MenuItem>
                                <MenuItem value="remove">Remove Stock</MenuItem>
                                <MenuItem value="set">Set New Stock</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    {/* Quantity */}
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="Quantity *" type="number" value={quantity}
                            onChange={e => { setQuantity(e.target.value); setErrors({}); }}
                            error={Boolean(errors.quantity)} helperText={errors.quantity}
                            inputProps={{ min: 1 }} />
                    </Grid>

                    {/* Preview */}
                    <Grid item xs={12} sm={6}>
                        <Box sx={{ p: 2, bgcolor: "rgba(30,41,59,0.5)", borderRadius: 2, border: "1px solid rgba(255,255,255,0.07)", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                            <Typography variant="caption" sx={{ color: "#64748b", mb: 0.5 }}>New Stock Preview</Typography>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Typography variant="h5" sx={{ fontWeight: 800, color: newStock < 0 ? "#f87171" : "#10b981" }}>
                                    {Math.max(0, newStock)}
                                </Typography>
                                <Box sx={{ color: actionConfigs[action]?.color, display: "flex" }}>
                                    {actionConfigs[action]?.icon}
                                </Box>
                            </Box>
                            <Typography variant="caption" sx={{ color: "#64748b", mt: 0.5 }}>
                                Previous: {currentStock}
                            </Typography>
                        </Box>
                    </Grid>

                    {/* Reason */}
                    <Grid item xs={12}>
                        <TextField fullWidth label="Update Reason *" value={reason}
                            onChange={e => { setReason(e.target.value); setErrors({}); }}
                            error={Boolean(errors.reason)} helperText={errors.reason}
                            placeholder="e.g. New shipment received, Customer return, Manual adjustment..." />
                    </Grid>

                    {/* Last Updated */}
                    <Grid item xs={12}>
                        <Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }} />
                        <Typography variant="caption" sx={{ color: "#64748b", mt: 1, display: "block" }}>
                            Last Updated: {product.updatedAt ? new Date(product.updatedAt).toLocaleString() : "Never"}
                        </Typography>
                    </Grid>
                </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 2, gap: 1 }}>
                <Button onClick={onClose} sx={{ color: "#94a3b8", fontWeight: 600, textTransform: "none" }}>Cancel</Button>
                <Button onClick={handleSubmit} variant="contained"
                    sx={{ background: "linear-gradient(135deg,#f59e0b 0%,#d97706 100%)", color: "#fff", fontWeight: 700, px: 3, borderRadius: 2, textTransform: "none",
                        boxShadow: "0 4px 14px rgba(245,158,11,0.35)", "&:hover": { background: "linear-gradient(135deg,#d97706 0%,#b45309 100%)" } }}>
                    Update Stock
                </Button>
            </DialogActions>
        </Dialog>
    );
}

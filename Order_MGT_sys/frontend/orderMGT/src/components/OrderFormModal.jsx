import React, { useState, useEffect } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Typography,
    Box,
    Alert,
    InputAdornment
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function OrderFormModal({ open, onClose, onSubmit, initialData, loading }) {
    const [formData, setFormData] = useState({
        customer_name: "",
        product: "",
        quantity: 1,
        unit_price: 0,
        total_price: 0,
        status: "Pending"
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (initialData) {
            const qty = Number(initialData.quantity || 1);
            const total = Number(initialData.total_price || 0);
            const unit = qty > 0 ? (total / qty).toFixed(2) : total;

            setFormData({
                customer_name: initialData.customer_name || "",
                product: initialData.product || "",
                quantity: qty,
                unit_price: unit,
                total_price: total,
                status: initialData.status || "Pending"
            });
        } else {
            setFormData({
                customer_name: "",
                product: "",
                quantity: 1,
                unit_price: 25.00,
                total_price: 25.00,
                status: "Pending"
            });
        }
        setErrors({});
    }, [initialData, open]);

    const handleQuantityChange = (val) => {
        const qty = Math.max(1, parseInt(val, 10) || 1);
        const unit = parseFloat(formData.unit_price) || 0;
        const calcTotal = (qty * unit).toFixed(2);

        setFormData((prev) => ({
            ...prev,
            quantity: qty,
            total_price: parseFloat(calcTotal)
        }));
    };

    const handleUnitPriceChange = (val) => {
        const unit = Math.max(0, parseFloat(val) || 0);
        const qty = formData.quantity || 1;
        const calcTotal = (qty * unit).toFixed(2);

        setFormData((prev) => ({
            ...prev,
            unit_price: val,
            total_price: parseFloat(calcTotal)
        }));
    };

    const handleTotalPriceChange = (val) => {
        const total = Math.max(0, parseFloat(val) || 0);
        setFormData((prev) => ({
            ...prev,
            total_price: total
        }));
    };

    const validate = () => {
        const errs = {};
        if (!formData.customer_name.trim()) {
            errs.customer_name = "Customer name is required.";
        }
        if (!formData.product.trim()) {
            errs.product = "Product name is required.";
        }
        if (!formData.quantity || formData.quantity <= 0) {
            errs.quantity = "Quantity must be at least 1.";
        }
        if (formData.total_price === undefined || formData.total_price < 0) {
            errs.total_price = "Total price cannot be negative.";
        }
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit({
                customer_name: formData.customer_name,
                product: formData.product,
                quantity: Number(formData.quantity),
                total_price: Number(formData.total_price),
                status: formData.status
            });
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    p: 1
                }
            }}
        >
            <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Box
                        sx={{
                            p: 1,
                            borderRadius: 2,
                            backgroundColor: "rgba(99, 102, 241, 0.1)",
                            color: "#6366f1",
                            display: "flex"
                        }}
                    >
                        <ShoppingCartIcon />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b" }}>
                        {initialData ? "Edit Order Details" : "Create New Order"}
                    </Typography>
                </Box>
            </DialogTitle>

            <form onSubmit={handleSubmit}>
                <DialogContent dividers sx={{ borderColor: "#f1f5f9" }}>
                    <Grid container spacing={2.5}>
                        {/* Customer Name */}
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Customer Name"
                                placeholder="e.g. Jane Doe"
                                value={formData.customer_name}
                                onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                                error={Boolean(errors.customer_name)}
                                helperText={errors.customer_name}
                                required
                            />
                        </Grid>

                        {/* Product Name */}
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Product Name"
                                placeholder="e.g. Ergonomic Office Chair"
                                value={formData.product}
                                onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                                error={Boolean(errors.product)}
                                helperText={errors.product}
                                required
                            />
                        </Grid>

                        {/* Quantity */}
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Quantity"
                                value={formData.quantity}
                                onChange={(e) => handleQuantityChange(e.target.value)}
                                error={Boolean(errors.quantity)}
                                helperText={errors.quantity}
                                inputProps={{ min: 1 }}
                                required
                            />
                        </Grid>

                        {/* Unit Price */}
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Unit Price ($)"
                                value={formData.unit_price}
                                onChange={(e) => handleUnitPriceChange(e.target.value)}
                                InputProps={{
                                    startAdornment: <InputAdornment position="start">$</InputAdornment>
                                }}
                            />
                        </Grid>

                        {/* Total Price */}
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Total Price ($)"
                                value={formData.total_price}
                                onChange={(e) => handleTotalPriceChange(e.target.value)}
                                error={Boolean(errors.total_price)}
                                helperText={errors.total_price || "Calculated as Qty × Unit Price"}
                                InputProps={{
                                    startAdornment: <InputAdornment position="start">$</InputAdornment>
                                }}
                                required
                            />
                        </Grid>

                        {/* Order Status */}
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth required>
                                <InputLabel id="order-status-label">Order Status</InputLabel>
                                <Select
                                    labelId="order-status-label"
                                    value={formData.status}
                                    label="Order Status"
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                >
                                    <MenuItem value="Pending">Pending</MenuItem>
                                    <MenuItem value="Processing">Processing</MenuItem>
                                    <MenuItem value="Completed">Completed</MenuItem>
                                    <MenuItem value="Cancelled">Cancelled</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </DialogContent>

                <DialogActions sx={{ p: 2, pt: 1.5 }}>
                    <Button onClick={onClose} color="inherit" disabled={loading} sx={{ fontWeight: 600, color: "#64748b" }}>
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        sx={{
                            background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
                            color: "#fff",
                            fontWeight: 600,
                            px: 3,
                            borderRadius: 2
                        }}
                    >
                        {loading ? "Saving..." : initialData ? "Update Order" : "Save Order"}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}

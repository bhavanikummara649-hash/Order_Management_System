import React from "react";
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button, Typography, Box, Grid, Divider, Chip, Paper
} from "@mui/material";
import ReceiptIcon from "@mui/icons-material/Receipt";
import PersonIcon from "@mui/icons-material/Person";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import PaymentIcon from "@mui/icons-material/Payment";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SummarizeIcon from "@mui/icons-material/Summarize";
import PrintIcon from "@mui/icons-material/Print";
import EditIcon from "@mui/icons-material/Edit";

function StatusChip({ status }) {
    const configs = {
        Pending:    { bg: "rgba(245,158,11,0.15)",   color: "#f59e0b" },
        Processing: { bg: "rgba(59,130,246,0.15)",   color: "#60a5fa" },
        Completed:  { bg: "rgba(16,185,129,0.15)",   color: "#10b981" },
        Delivered:  { bg: "rgba(16,185,129,0.15)",   color: "#10b981" },
        Cancelled:  { bg: "rgba(239,68,68,0.15)",    color: "#f87171" },
        Paid:       { bg: "rgba(16,185,129,0.15)",   color: "#10b981" },
        Failed:     { bg: "rgba(239,68,68,0.15)",    color: "#f87171" },
    };
    const cfg = configs[status] || { bg: "rgba(100,116,139,0.15)", color: "#94a3b8" };
    return <Chip label={status || "N/A"} size="small" sx={{ fontWeight: 700, backgroundColor: cfg.bg, color: cfg.color, px: 0.5, fontSize: "0.8rem" }} />;
}

function SectionHeader({ icon, label }) {
    return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5, mt: 0.5 }}>
            <Box sx={{ color: "#6366f1", display: "flex" }}>{icon}</Box>
            <Typography variant="caption" sx={{ color: "#6366f1", fontWeight: 800, textTransform: "uppercase", letterSpacing: "1px", fontSize: "0.72rem" }}>
                {label}
            </Typography>
        </Box>
    );
}

function InfoRow({ label, value, mono }) {
    return (
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 0.7, borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
            <Typography variant="body2" sx={{ color: "#64748b", fontWeight: 600, fontSize: "0.82rem" }}>{label}</Typography>
            <Typography variant="body2" sx={{ color: "#e2e8f0", fontWeight: 600, fontSize: "0.85rem", fontFamily: mono ? "monospace" : "inherit", textAlign: "right" }}>
                {value || "N/A"}
            </Typography>
        </Box>
    );
}

function GlassSection({ children }) {
    return (
        <Paper elevation={0} sx={{ p: 2, mb: 2, borderRadius: 2.5, bgcolor: "rgba(30,41,59,0.45)", border: "1px solid rgba(255,255,255,0.07)" }}>
            {children}
        </Paper>
    );
}

export default function OrderDetailsModal({ open, onClose, order, onEdit }) {
    if (!order) return null;

    const qty = order.quantity || 1;
    const totalPrice = Number(order.total_price || 0);
    const unitPrice = qty > 0 ? (totalPrice / qty).toFixed(2) : totalPrice.toFixed(2);
    const shipping = Number(order.shipping_charge || 0);
    const discount = Number(order.discount || 0);
    const subtotal = totalPrice - shipping + discount;

    const handlePrint = () => {
        window.print();
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    background: "rgba(10,15,30,0.96)",
                    backdropFilter: "blur(28px) saturate(180%)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    boxShadow: "0 24px 64px rgba(0,0,0,0.7)",
                    maxHeight: "90vh",
                }
            }}
        >
            {/* Header */}
            <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.08)", py: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: "rgba(99,102,241,0.15)", color: "#818cf8", display: "flex" }}>
                        <ReceiptIcon />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.3px" }}>
                            Order Details
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#818cf8", fontFamily: "monospace", fontWeight: 700 }}>
                            {order.orderId || `ORD-${order._id?.substring(order._id.length - 6).toUpperCase()}`}
                        </Typography>
                    </Box>
                </Box>
                <StatusChip status={order.status} />
            </DialogTitle>

            <DialogContent sx={{ p: 3, overflowY: "auto" }}>
                <Grid container spacing={2.5}>
                    {/* Left Column */}
                    <Grid item xs={12} md={6}>
                        {/* Order Information */}
                        <GlassSection>
                            <SectionHeader icon={<ReceiptIcon fontSize="small" />} label="Order Information" />
                            <InfoRow label="Order ID" value={order.orderId || order._id} mono />
                            <InfoRow label="Order Date" value={order.createdAt ? new Date(order.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : null} />
                            <InfoRow label="Order Status" value={<StatusChip status={order.status} />} />
                            <InfoRow label="Payment Status" value={<StatusChip status={order.payment_status || "Pending"} />} />
                        </GlassSection>

                        {/* Customer Details */}
                        <GlassSection>
                            <SectionHeader icon={<PersonIcon fontSize="small" />} label="Customer Details" />
                            <InfoRow label="Customer Name" value={order.customer_name} />
                            <InfoRow label="Email" value={order.customer_email || "—"} />
                            <InfoRow label="Phone" value={order.customer_phone || "—"} />
                        </GlassSection>

                        {/* Payment Details */}
                        <GlassSection>
                            <SectionHeader icon={<PaymentIcon fontSize="small" />} label="Payment Details" />
                            <InfoRow label="Payment ID" value={order.payment_id || `PAY-${order._id?.substring(0, 8).toUpperCase()}`} mono />
                            <InfoRow label="Payment Method" value={order.payment_method || "Cash on Delivery"} />
                            <InfoRow label="Payment Amount" value={`$${totalPrice.toFixed(2)}`} />
                            <InfoRow label="Payment Status" value={<StatusChip status={order.payment_status || "Pending"} />} />
                            <InfoRow label="Payment Date" value={order.payment_date ? new Date(order.payment_date).toLocaleDateString() : (order.createdAt ? new Date(order.createdAt).toLocaleDateString() : null)} />
                        </GlassSection>
                    </Grid>

                    {/* Right Column */}
                    <Grid item xs={12} md={6}>
                        {/* Product Details */}
                        <GlassSection>
                            <SectionHeader icon={<ShoppingBagIcon fontSize="small" />} label="Product Details" />
                            <Box sx={{ display: "flex", gap: 2, mb: 1.5, p: 1.5, bgcolor: "rgba(15,23,42,0.4)", borderRadius: 2, border: "1px solid rgba(99,102,241,0.1)" }}>
                                <Box sx={{ width: 52, height: 52, borderRadius: 2, bgcolor: "rgba(99,102,241,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                    <ShoppingBagIcon sx={{ color: "#6366f1", fontSize: 24 }} />
                                </Box>
                                <Box>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#f8fafc" }}>{order.product}</Typography>
                                    <Typography variant="caption" sx={{ color: "#94a3b8" }}>{order.category || "Electronics"}</Typography>
                                </Box>
                            </Box>
                            <InfoRow label="Product Price" value={`$${unitPrice}`} />
                            <InfoRow label="Quantity" value={qty} />
                            <InfoRow label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
                        </GlassSection>

                        {/* Shipping Details */}
                        <GlassSection>
                            <SectionHeader icon={<LocalShippingIcon fontSize="small" />} label="Shipping Details" />
                            <InfoRow label="Shipping Address" value={order.shipping_address || "—"} />
                            <InfoRow label="City" value={order.city || "—"} />
                            <InfoRow label="State" value={order.state || "—"} />
                            <InfoRow label="Postal Code" value={order.postal_code || "—"} />
                            <InfoRow label="Country" value={order.country || "—"} />
                        </GlassSection>

                        {/* Order Summary */}
                        <GlassSection>
                            <SectionHeader icon={<SummarizeIcon fontSize="small" />} label="Order Summary" />
                            <InfoRow label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
                            <InfoRow label="Shipping Charge" value={`$${shipping.toFixed(2)}`} />
                            <InfoRow label="Discount" value={`-$${discount.toFixed(2)}`} />
                            <Divider sx={{ my: 1, borderColor: "rgba(99,102,241,0.2)" }} />
                            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pt: 0.5 }}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#f8fafc" }}>Total Amount</Typography>
                                <Typography variant="h6" sx={{ fontWeight: 800, color: "#10b981" }}>${totalPrice.toFixed(2)}</Typography>
                            </Box>
                        </GlassSection>
                    </Grid>
                </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 2, borderTop: "1px solid rgba(255,255,255,0.08)", gap: 1 }}>
                <Button onClick={onClose} sx={{ color: "#94a3b8", fontWeight: 600, textTransform: "none" }}>
                    Close
                </Button>
                {onEdit && (
                    <Button
                        onClick={() => { onClose(); onEdit(order); }}
                        variant="outlined" startIcon={<EditIcon />}
                        sx={{ borderColor: "rgba(99,102,241,0.4)", color: "#818cf8", textTransform: "none", borderRadius: 2, "&:hover": { bgcolor: "rgba(99,102,241,0.08)", borderColor: "#6366f1" } }}>
                        Edit Order
                    </Button>
                )}
                <Button
                    onClick={handlePrint} variant="contained" startIcon={<PrintIcon />}
                    sx={{ background: "linear-gradient(135deg,#6366f1 0%,#4f46e5 100%)", color: "#fff", fontWeight: 700, px: 2.5, borderRadius: 2, textTransform: "none",
                        boxShadow: "0 4px 14px rgba(99,102,241,0.4)", "&:hover": { background: "linear-gradient(135deg,#4f46e5 0%,#4338ca 100%)" } }}>
                    Print Order
                </Button>
            </DialogActions>
        </Dialog>
    );
}

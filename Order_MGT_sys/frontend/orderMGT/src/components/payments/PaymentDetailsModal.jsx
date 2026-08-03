import React, { useState } from "react";
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button, Typography, Box, Grid, Divider, Chip,
    FormControl, InputLabel, Select, MenuItem
} from "@mui/material";
import PaymentIcon from "@mui/icons-material/Payment";
import CloseIcon from "@mui/icons-material/Close";

function statusChip(status) {
    const configs = {
        Paid:     { bg: "rgba(16,185,129,0.15)",  color: "#10b981" },
        Pending:  { bg: "rgba(245,158,11,0.15)",  color: "#f59e0b" },
        Failed:   { bg: "rgba(239,68,68,0.15)",   color: "#f87171" },
        Refunded: { bg: "rgba(139,92,246,0.15)",  color: "#a78bfa" },
    };
    const cfg = configs[status] || configs.Pending;
    return <Chip label={status} sx={{ fontWeight: 700, backgroundColor: cfg.bg, color: cfg.color, px: 1 }} />;
}

function Row({ label, value }) {
    return (
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 0.8, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <Typography variant="body2" sx={{ color: "#64748b", fontWeight: 600 }}>{label}</Typography>
            <Typography variant="body2" sx={{ color: "#e2e8f0", fontWeight: 600, textAlign: "right" }}>{value || "—"}</Typography>
        </Box>
    );
}

const PAYMENT_STATUSES = ["Paid", "Pending", "Failed", "Refunded"];

export default function PaymentDetailsModal({ open, onClose, payment, onUpdateStatus }) {
    const [editMode, setEditMode] = useState(false);
    const [newStatus, setNewStatus] = useState("");

    const handleEdit = () => { setNewStatus(payment?.status || "Pending"); setEditMode(true); };
    const handleSave = () => { if (onUpdateStatus) onUpdateStatus(payment.id, newStatus); setEditMode(false); onClose(); };

    if (!payment) return null;

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth
            PaperProps={{ sx: { borderRadius: 3, background: "rgba(15,23,42,0.97)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.12)" } }}>
            <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", pb: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: "rgba(99,102,241,0.12)", color: "#818cf8", display: "flex" }}>
                        <PaymentIcon />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: "#f8fafc" }}>Payment Details</Typography>
                        <Typography variant="caption" sx={{ color: "#818cf8", fontFamily: "monospace" }}>{payment.id}</Typography>
                    </Box>
                </Box>
                {statusChip(payment.status)}
            </DialogTitle>

            <DialogContent dividers sx={{ borderColor: "rgba(255,255,255,0.08)" }}>
                <Box sx={{ p: 2, bgcolor: "rgba(30,41,59,0.4)", borderRadius: 2, border: "1px solid rgba(255,255,255,0.06)" }}>
                    <Row label="Payment ID" value={payment.id} />
                    <Row label="Order ID" value={payment.orderId} />
                    <Row label="Customer Name" value={payment.customerName} />
                    <Row label="Payment Method" value={payment.paymentMethod} />
                    <Row label="Amount" value={`₹${Number(payment.amount || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}`} />
                    <Row label="Payment Status" value={payment.status} />
                    <Row label="Payment Date" value={payment.paymentDate ? new Date(payment.paymentDate).toLocaleString() : "—"} />
                </Box>

                {editMode && (
                    <Box sx={{ mt: 2.5 }}>
                        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 2 }} />
                        <Typography variant="subtitle2" sx={{ color: "#94a3b8", mb: 1.5 }}>Update Payment Status</Typography>
                        <FormControl fullWidth size="small">
                            <InputLabel sx={{ color: "#94a3b8" }}>New Status</InputLabel>
                            <Select value={newStatus} label="New Status" onChange={e => setNewStatus(e.target.value)} sx={{ color: "#f8fafc" }}>
                                {PAYMENT_STATUSES.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                            </Select>
                        </FormControl>
                    </Box>
                )}
            </DialogContent>

            <DialogActions sx={{ p: 2, gap: 1 }}>
                <Button onClick={onClose} sx={{ color: "#94a3b8", fontWeight: 600, textTransform: "none" }}>Close</Button>
                {!editMode ? (
                    <Button onClick={handleEdit} variant="outlined"
                        sx={{ borderColor: "rgba(99,102,241,0.5)", color: "#818cf8", textTransform: "none", borderRadius: 2, "&:hover": { bgcolor: "rgba(99,102,241,0.08)" } }}>
                        Edit Status
                    </Button>
                ) : (
                    <Button onClick={handleSave} variant="contained"
                        sx={{ background: "linear-gradient(135deg,#6366f1 0%,#4f46e5 100%)", color: "#fff", fontWeight: 700, px: 3, borderRadius: 2, textTransform: "none" }}>
                        Save Status
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
}

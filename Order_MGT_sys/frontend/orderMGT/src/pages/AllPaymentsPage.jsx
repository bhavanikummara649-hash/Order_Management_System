import React, { useState } from "react";
import { Box, Typography, Grid, Paper, Snackbar, Alert } from "@mui/material";
import PaymentIcon from "@mui/icons-material/Payment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import ReplayIcon from "@mui/icons-material/Replay";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import PaymentTable from "../components/payments/PaymentTable";
import PaymentDetailsModal from "../components/payments/PaymentDetailsModal";

function StatCard({ title, value, icon, color, iconBg }) {
    return (
        <Paper elevation={0} sx={{
            p: 2.5, borderRadius: 3, bgcolor: "rgba(15,23,42,0.68)", backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.1)", borderTop: `3px solid ${color}`,
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)", transition: "all 0.25s ease",
            "&:hover": { transform: "translateY(-3px)", boxShadow: "0 12px 28px rgba(0,0,0,0.45)" }
        }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <Box>
                    <Typography variant="caption" sx={{ color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", fontSize: "0.73rem" }}>
                        {title}
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: "#f8fafc", mt: 0.5, letterSpacing: "-0.4px" }}>
                        {value}
                    </Typography>
                </Box>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: iconBg, display: "flex" }}>
                    {icon}
                </Box>
            </Box>
        </Paper>
    );
}

export default function AllPaymentsPage({ payments, stats, onUpdateStatus, onRefresh, filterStatus }) {
    const [viewOpen, setViewOpen] = useState(false);
    const [selected, setSelected] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    const handleView = (pay) => { setSelected(pay); setViewOpen(true); };
    const handleEditStatus = (pay) => { setSelected(pay); setViewOpen(true); };

    const handleStatusUpdate = (id, status) => {
        onUpdateStatus(id, status);
        setSnackbar({ open: true, message: "Payment status updated!", severity: "success" });
        setViewOpen(false);
        setSelected(null);
    };

    const displayStats = stats || {};
    const fmt = (v) => `₹${Number(v || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    const cards = [
        { title: "Total Payments",     value: displayStats.total || 0,                  color: "#6366f1", iconBg: "rgba(99,102,241,0.12)",  icon: <PaymentIcon sx={{ color: "#6366f1", fontSize: 22 }} /> },
        { title: "Total Amount",       value: fmt(displayStats.totalAmount),             color: "#3b82f6", iconBg: "rgba(59,130,246,0.12)",   icon: <AttachMoneyIcon sx={{ color: "#3b82f6", fontSize: 22 }} /> },
        { title: "Paid Amount",        value: fmt(displayStats.paidAmount),              color: "#10b981", iconBg: "rgba(16,185,129,0.12)",   icon: <CheckCircleIcon sx={{ color: "#10b981", fontSize: 22 }} /> },
        { title: "Pending Amount",     value: fmt(displayStats.pendingAmount),           color: "#f59e0b", iconBg: "rgba(245,158,11,0.12)",   icon: <HourglassEmptyIcon sx={{ color: "#f59e0b", fontSize: 22 }} /> },
        { title: "Failed Payments",    value: displayStats.failedCount || 0,             color: "#ef4444", iconBg: "rgba(239,68,68,0.12)",    icon: <ErrorOutlineIcon sx={{ color: "#ef4444", fontSize: 22 }} /> },
        { title: "Refunded Amount",    value: fmt(displayStats.refundedAmount),          color: "#8b5cf6", iconBg: "rgba(139,92,246,0.12)",   icon: <ReplayIcon sx={{ color: "#8b5cf6", fontSize: 22 }} /> },
    ];

    return (
        <Box>
            <Box sx={{ mb: 3.5, display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.2, borderRadius: 2.5, bgcolor: "rgba(99,102,241,0.12)", color: "#818cf8", display: "flex" }}>
                    <PaymentIcon sx={{ fontSize: 28 }} />
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.5px" }}>
                        {filterStatus ? `${filterStatus} Payments` : "All Payments"}
                    </Typography>
                    <Typography variant="body1" sx={{ color: "#94a3b8", mt: 0.5, fontSize: "0.92rem" }}>
                        Monitor payment transactions and manage payment statuses.
                    </Typography>
                </Box>
            </Box>

            {/* Summary Cards (only on All Payments) */}
            {!filterStatus && (
                <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
                    {cards.map((c, i) => (
                        <Grid item xs={12} sm={6} md={4} lg={2} key={i}>
                            <StatCard {...c} />
                        </Grid>
                    ))}
                </Grid>
            )}

            <PaymentTable
                payments={filterStatus ? payments.filter(p => p.status === filterStatus) : payments}
                onView={handleView}
                onEditStatus={handleEditStatus}
                onRefresh={() => { if (onRefresh) onRefresh(); setSnackbar({ open: true, message: "Data refreshed.", severity: "info" }); }}
                filterStatus={filterStatus}
            />

            <PaymentDetailsModal
                open={viewOpen}
                onClose={() => { setViewOpen(false); setSelected(null); }}
                payment={selected}
                onUpdateStatus={handleStatusUpdate}
            />

            <Snackbar open={snackbar.open} autoHideDuration={3500} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Alert severity={snackbar.severity} variant="filled" onClose={() => setSnackbar(s => ({ ...s, open: false }))} sx={{ fontWeight: 700, borderRadius: 2 }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}
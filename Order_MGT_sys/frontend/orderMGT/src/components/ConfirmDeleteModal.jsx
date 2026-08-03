import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box
} from "@mui/material";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

export default function ConfirmDeleteModal({ open, onClose, onConfirm, order, loading }) {
    if (!order) return null;

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
            PaperProps={{
                sx: { borderRadius: 3, p: 1 }
            }}
        >
            <DialogTitle sx={{ textAlign: "center", pt: 2 }}>
                <Box
                    sx={{
                        width: 56,
                        height: 56,
                        borderRadius: "50%",
                        backgroundColor: "rgba(239, 68, 68, 0.1)",
                        color: "#ef4444",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                        mb: 1.5
                    }}
                >
                    <WarningAmberIcon sx={{ fontSize: 32 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b" }}>
                    Delete Order?
                </Typography>
            </DialogTitle>

            <DialogContent sx={{ textAlign: "center", px: 3, py: 1 }}>
                <Typography variant="body2" sx={{ color: "#64748b" }}>
                    Are you sure you want to delete order{" "}
                    <strong style={{ color: "#0f172a" }}>
                        {order.orderId || order.customer_name}
                    </strong>
                    ? This action cannot be undone.
                </Typography>
            </DialogContent>

            <DialogActions sx={{ justifyContent: "center", p: 2.5, gap: 1 }}>
                <Button
                    onClick={onClose}
                    disabled={loading}
                    variant="outlined"
                    sx={{
                        borderRadius: 2,
                        px: 2.5,
                        borderColor: "#cbd5e1",
                        color: "#64748b",
                        fontWeight: 600,
                        textTransform: "none"
                    }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={onConfirm}
                    disabled={loading}
                    variant="contained"
                    color="error"
                    sx={{
                        borderRadius: 2,
                        px: 3,
                        fontWeight: 600,
                        textTransform: "none",
                        backgroundColor: "#ef4444",
                        "&:hover": { backgroundColor: "#dc2626" }
                    }}
                >
                    {loading ? "Deleting..." : "Delete Order"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

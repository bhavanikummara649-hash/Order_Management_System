import React from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Container,
    Chip,
    Stack
} from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";

export default function Navbar({ onOpenAddModal, onRefresh, loading }) {
    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                background: "rgba(11, 15, 25, 0.82)",
                backdropFilter: "blur(20px) saturate(180%)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                py: 0.5
            }}
        >
            <Container maxWidth="xl">
                <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
                    {/* Brand Logo & Tagline */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Box
                            sx={{
                                width: 44,
                                height: 44,
                                background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
                                borderRadius: 2.5,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                boxShadow: "0 4px 16px rgba(99, 102, 241, 0.4)"
                            }}
                        >
                            <LocalShippingIcon sx={{ color: "#ffffff", fontSize: 26 }} />
                        </Box>
                        <Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 800,
                                        letterSpacing: "-0.5px",
                                        color: "#ffffff",
                                        fontFamily: "'Plus Jakarta Sans', sans-serif"
                                    }}
                                >
                                    OrderHub
                                </Typography>
                                <Chip
                                    label="PRO"
                                    size="small"
                                    sx={{
                                        height: 18,
                                        fontSize: "0.65rem",
                                        fontWeight: 800,
                                        backgroundColor: "rgba(99, 102, 241, 0.2)",
                                        color: "#818cf8",
                                        border: "1px solid rgba(99, 102, 241, 0.4)"
                                    }}
                                />
                            </Box>
                            <Typography variant="caption" sx={{ color: "#94a3b8", display: "block", fontSize: "0.75rem" }}>
                                Enterprise Order Management System
                            </Typography>
                        </Box>
                    </Box>

                    {/* Right Side Actions */}
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Box
                            sx={{
                                display: { xs: "none", sm: "flex" },
                                alignItems: "center",
                                gap: 1,
                                px: 1.5,
                                py: 0.6,
                                borderRadius: 5,
                                backgroundColor: "rgba(255, 255, 255, 0.05)",
                                border: "1px solid rgba(255, 255, 255, 0.1)"
                            }}
                        >
                            <Box className="pulsing-dot" />
                            <Typography variant="caption" sx={{ color: "#cbd5e1", fontWeight: 600, fontSize: "0.75rem" }}>
                                System Online
                            </Typography>
                        </Box>

                        <Button
                            variant="outlined"
                            size="small"
                            onClick={onRefresh}
                            disabled={loading}
                            startIcon={<RefreshIcon sx={{ animation: loading ? "spin 1s linear infinite" : "none" }} />}
                            sx={{
                                color: "#cbd5e1",
                                borderColor: "rgba(255, 255, 255, 0.15)",
                                textTransform: "none",
                                fontWeight: 600,
                                borderRadius: 2,
                                px: 1.8,
                                "&:hover": {
                                    borderColor: "rgba(255, 255, 255, 0.3)",
                                    backgroundColor: "rgba(255, 255, 255, 0.05)"
                                }
                            }}
                        >
                            Sync
                        </Button>

                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={onOpenAddModal}
                            sx={{
                                background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
                                color: "#ffffff",
                                fontWeight: 700,
                                px: 2.5,
                                py: 0.9,
                                borderRadius: 2.5,
                                textTransform: "none",
                                fontSize: "0.9rem",
                                boxShadow: "0 4px 14px rgba(99, 102, 241, 0.4)",
                                "&:hover": {
                                    background: "linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)",
                                    boxShadow: "0 6px 20px rgba(99, 102, 241, 0.6)"
                                }
                            }}
                        >
                            Create Order
                        </Button>
                    </Stack>
                </Toolbar>
            </Container>
        </AppBar>
    );
}

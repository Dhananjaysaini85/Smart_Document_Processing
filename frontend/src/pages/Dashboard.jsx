import { useRef, useState, useEffect } from "react";

import {

    Box,
    ButtonBase,
    Chip,
    Divider,
    Stack,
    Typography

} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import DescriptionIcon from "@mui/icons-material/Description";
import HistoryIcon from "@mui/icons-material/History";
import PsychologyIcon from "@mui/icons-material/Psychology";
import SettingsIcon from "@mui/icons-material/Settings";

import Header from "../components/common/Header";

import UploadSection from "../components/upload/UploadSection";

import DocumentPreview from "../components/preview/DocumentPreview";

import ExtractedFields from "../components/fields/ExtractedFields";

import ProcessingTimeline from "../components/timeline/ProcessingTimeline";

import RecentDocuments from "../components/history/RecentDocuments";

import DashboardStats from "../components/dashboard/DashboardStats";

import api from "../services/api";

function Dashboard() {

    const [uploadedFile, setUploadedFile] = useState(null);
    const [documentData, setDocumentData] = useState(null);
    const [refreshDocuments, setRefreshDocuments] = useState(false);
    const [stats, setStats] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [timelineStatus, setTimelineStatus] = useState("idle");
    const [activeConsoleItem, setActiveConsoleItem] = useState("dashboard");
    const dashboardRef = useRef(null);
    const workspaceRef = useRef(null);
    const historyRef = useRef(null);

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {

        const response = await api.get("/dashboard");

        setStats(response.data);

    }

    const navItems = [
        {
            id: "dashboard",
            label: "Dashboard",
            icon: DashboardIcon,
            description: "Overview cards show document volume, extracted value, categories, and today's uploads.",
            ref: dashboardRef,
        },
        {
            id: "documents",
            label: "Documents",
            icon: DescriptionIcon,
            description: "Use this workspace to upload a document, preview it, and review extracted fields.",
            ref: workspaceRef,
        },
        {
            id: "history",
            label: "History",
            icon: HistoryIcon,
            description: "Recent Documents lets you search, view, download, reprocess, or delete prior uploads.",
            ref: historyRef,
        },
        {
            id: "settings",
            label: "Settings",
            icon: SettingsIcon,
            description: "Settings are not configured yet. This area can later hold model, OCR, and storage options.",
            ref: null,
        },
    ];

    const selectedConsoleItem = navItems.find((item) => item.id === activeConsoleItem) || navItems[0];

    function handleConsoleClick(item) {

        setActiveConsoleItem(item.id);

        item.ref?.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });

    }

    return (

        <Box
            sx={{
                width: "100vw",
                minHeight: "100vh",
                bgcolor: "#eef2f7",
                overflowX: "hidden",
                display: "flex",
            }}
        >

            <Box
                component="aside"
                sx={{
                    width: 264,
                    minHeight: "100vh",
                    display: { xs: "none", lg: "flex" },
                    flexDirection: "column",
                    bgcolor: "#101828",
                    color: "white",
                    px: 2,
                    py: 2.5,
                    flexShrink: 0,
                }}
            >

                <Stack direction="row" spacing={1.25} alignItems="center" sx={{ px: 1, mb: 4 }}>
                    <Box
                        sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 1,
                            display: "grid",
                            placeItems: "center",
                            bgcolor: "rgba(255,255,255,0.1)",
                        }}
                    >
                        <PsychologyIcon />
                    </Box>

                    <Box>
                        <Typography sx={{ fontWeight: 800 }}>
                            DocAI
                        </Typography>
                        <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.62)" }}>
                            Processing console
                        </Typography>
                    </Box>
                </Stack>

                <Stack spacing={0.75}>
                    {navItems.map((item) => {
                        const NavIcon = item.icon;
                        const active = item.id === activeConsoleItem;

                        return (
                            <ButtonBase
                                key={item.label}
                                onClick={() => handleConsoleClick(item)}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "flex-start",
                                    gap: 1.25,
                                    px: 1.5,
                                    py: 1.15,
                                    width: "100%",
                                    borderRadius: 1,
                                    bgcolor: active ? "rgba(255,255,255,0.12)" : "transparent",
                                    color: active ? "white" : "rgba(255,255,255,0.72)",
                                    textAlign: "left",
                                    transition: "background-color 150ms ease, color 150ms ease",
                                    "&:hover": {
                                        bgcolor: "rgba(255,255,255,0.1)",
                                        color: "white",
                                    },
                                }}
                            >
                                <NavIcon fontSize="small" />
                                <Typography variant="body2" sx={{ fontWeight: active ? 700 : 500 }}>
                                    {item.label}
                                </Typography>
                            </ButtonBase>
                        );
                    })}
                </Stack>

                <Box
                    sx={{
                        mt: 2,
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 1,
                        p: 1.5,
                        bgcolor: "rgba(255,255,255,0.05)",
                    }}
                >
                    <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.58)" }}>
                        Console info
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, mt: 0.75 }}>
                        {selectedConsoleItem.label}
                    </Typography>
                    <Typography
                        variant="caption"
                        sx={{
                            display: "block",
                            color: "rgba(255,255,255,0.68)",
                            mt: 0.5,
                            lineHeight: 1.55,
                        }}
                    >
                        {selectedConsoleItem.description}
                    </Typography>
                </Box>

                <Box sx={{ flex: 1 }} />

                <Box
                    sx={{
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 1,
                        p: 1.5,
                        bgcolor: "rgba(255,255,255,0.06)",
                    }}
                >
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Extraction engine
                    </Typography>
                    <Typography variant="caption" sx={{ display: "block", color: "rgba(255,255,255,0.62)", mt: 0.5 }}>
                        OCR and AI extraction run on upload.
                    </Typography>
                    <Chip
                        size="small"
                        label="Online"
                        color="success"
                        sx={{ mt: 1.5 }}
                    />
                </Box>

            </Box>

            <Box
                component="main"
                sx={{
                    flex: 1,
                    minWidth: 0,
                    px: { xs: 2, sm: 3, xl: 4 },
                    py: { xs: 2, sm: 3 },
                }}
            >

                <Header />

                <Box ref={dashboardRef}>
                    <DashboardStats stats={stats} />
                </Box>

                <Box
                    ref={workspaceRef}
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            lg: "330px minmax(0, 1fr)",
                            xl: "340px minmax(0, 1fr) 360px",
                        },
                        gap: 3,
                        alignItems: "start",
                        width: "100%",
                    }}
                >

                    <Stack spacing={3}>
                            
                        <UploadSection
                            uploadedFile={uploadedFile}
                            setUploadedFile={setUploadedFile}
                            setDocumentData={setDocumentData}
                            setRefreshDocuments={setRefreshDocuments}
                            setProcessing={setProcessing}
                            setTimelineStatus={setTimelineStatus}
                        />

                        <ProcessingTimeline
                            status={timelineStatus}
                        />

                    </Stack>

                    {/* Preview Panel */}
                    <Box>

                        <DocumentPreview
                            uploadedFile={uploadedFile}
                            documentData={documentData}
                        />

                    </Box>
                            
                    <Stack spacing={3}>
                            
                        <ExtractedFields
                            document={documentData}
                            loading={processing}
                        />

                        <Box
                            sx={{
                                borderRadius: 1,
                                border: "1px solid",
                                borderColor: "divider",
                                bgcolor: "background.paper",
                                p: 2,
                            }}
                        >
                            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                                Review Checklist
                            </Typography>
                            <Divider sx={{ my: 1.5 }} />
                            {["Confirm document type", "Check extracted amount", "Review patient/vendor fields"].map((item) => (
                                <Typography key={item} variant="body2" color="text.secondary" sx={{ mb: 0.75 }}>
                                    {item}
                                </Typography>
                            ))}
                        </Box>
                            
                    </Stack>
                            
                </Box>
                            
                <Box
                    ref={historyRef}
                    sx={{
                        mt: 4,
                        width: "100%",
                    }}
                >
                
                    <RecentDocuments
                        refreshDocuments={refreshDocuments}
                        onDocumentsChanged={loadDashboard}
                    />
                
                </Box>
                
            </Box>

        </Box>

    );

}

export default Dashboard;

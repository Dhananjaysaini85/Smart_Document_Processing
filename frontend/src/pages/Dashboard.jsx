import { useState, useEffect } from "react";

import {

    Grid,
    Container

} from "@mui/material";

import Header from "../components/common/Header";

import UploadSection from "../components/upload/UploadSection";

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

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {

        const response = await api.get("/dashboard");

        setStats(response.data);

    }

    return (

        <>

            <Header />

            <Container
                maxWidth={false}
                disableGutters
                sx={{
                    px: 4,
                    py: 4,
                }}
            >
            
                {/* Statistics */}
            
                <DashboardStats stats={stats} />
            
            
            
                {/* Main Section */}
            
                <Grid container spacing={3} alignItems="stretch">

                    {/* Left Panel */}
                    <Grid item xs={12} lg={3}>
                            
                        <UploadSection
                            uploadedFile={uploadedFile}
                            setUploadedFile={setUploadedFile}
                            setDocumentData={setDocumentData}
                            setRefreshDocuments={setRefreshDocuments}
                        />
                
                    </Grid>
                            
                    {/* Middle Panel */}
                    <Grid item xs={12} lg={5}>
                            
                        <ExtractedFields
                            document={documentData}
                        />
                
                    </Grid>
                            
                    {/* Right Panel */}
                    <Grid item xs={12} lg={4}>
                            
                        <ProcessingTimeline />
                            
                    </Grid>
                            
                </Grid>
                            
                <Grid
                    container
                    sx={{
                        mt: 4
                    }}
                >
                
                    <Grid item xs={12}>
                
                        <RecentDocuments
                            refreshDocuments={refreshDocuments}
                        />
                
                    </Grid>
                
                </Grid>
                
            </Container>

        </>

    );

}

export default Dashboard;
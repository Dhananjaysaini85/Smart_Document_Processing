import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Stack,
    Typography
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DescriptionIcon from "@mui/icons-material/Description";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";
import { useRef, useState } from "react";
import api from "../../services/api";

const acceptedTypes = ".pdf,.png,.jpg,.jpeg,.docx";

function formatFileSize(size) {
    if (!size) return "0 KB";

    const sizeInKb = size / 1024;

    if (sizeInKb < 1024) {
        return `${sizeInKb.toFixed(1)} KB`;
    }

    return `${(sizeInKb / 1024).toFixed(1)} MB`;
}

function getFileType(file) {
    const extension = file?.name?.split(".").pop();

    return extension ? extension.toUpperCase() : "FILE";
}

function UploadSection({
    uploadedFile,
    setUploadedFile,
    setDocumentData,
    setRefreshDocuments,
    setProcessing,
    setTimelineStatus
}) {

    const [loading, setLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const [status, setStatus] = useState("idle");
    const fileInputRef = useRef(null);

    function selectFile(file) {
        if (!file) return;

        setUploadedFile(file);
        setDocumentData(null);
        setStatus("selected");
        setTimelineStatus?.("selected");
    }

    function handleDragOver(event) {
        event.preventDefault();
        setDragActive(true);
    }

    function handleDragLeave(event) {
        event.preventDefault();
        setDragActive(false);
    }

    function handleDrop(event) {
        event.preventDefault();
        setDragActive(false);
        selectFile(event.dataTransfer.files[0]);
    }

    async function uploadDocument() {

        if (!uploadedFile) {

            setStatus("missing");

            return;
        }

        const formData = new FormData();

        formData.append("file", uploadedFile);

        let processingTimer;

        try {

            setLoading(true);
            setStatus("uploading");
            setProcessing?.(true);
            setTimelineStatus?.("uploading");
            processingTimer = setTimeout(() => {
                setTimelineStatus?.("processing");
            }, 700);

            const response = await api.post("/upload", formData);
            console.log(response.data);
            console.log(response.data.preview_url);
            setDocumentData(response.data);
            setRefreshDocuments(prev => !prev);
            setStatus("success");
            setTimelineStatus?.("completed");
        }

        catch (error) {

            console.error("Upload Error:", error);
                
            if (error.response) {
                console.log("Status:", error.response.status);
                console.log("Data:", error.response.data);
            }
        
            setStatus("error");
            setTimelineStatus?.("failed");
        
        }

        finally {

            clearTimeout(processingTimer);
            setLoading(false);
            setProcessing?.(false);

        }

    }

    return (

        <Card
            sx={{
                height: "100%",
                borderRadius: 1,
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "0 10px 30px rgba(16, 24, 40, 0.06)",
            }}
        >

            <CardContent>

                <Typography
                    variant="h6"
                    gutterBottom
                >
                    Upload Document
                </Typography>

                <Box
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                            fileInputRef.current?.click();
                        }
                    }}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    sx={{
                        border: "2px dashed",
                        borderColor: dragActive ? "primary.main" : "divider",
                        borderRadius: 1,
                        bgcolor: dragActive ? "rgba(25, 118, 210, 0.06)" : "#f8fafc",
                        cursor: "pointer",
                        minHeight: 190,
                        px: 2,
                        py: 3,
                        textAlign: "center",
                        transition: "border-color 150ms ease, background-color 150ms ease",
                    }}
                >
                    <CloudUploadIcon
                        color="primary"
                        sx={{
                            fontSize: 42,
                            mb: 1,
                        }}
                    />

                    <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 700 }}
                    >
                        Drop document here
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        or click to choose a file
                    </Typography>

                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                            display: "block",
                            mt: 1,
                        }}
                    >
                        PDF, PNG, JPG, JPEG, DOCX
                    </Typography>
                </Box>

                <input
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    type="file"
                    accept={acceptedTypes}
                    onChange={(e) => {
                        selectFile(e.target.files[0]);
                    }}
                />

                {uploadedFile && (
                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1.5}
                        sx={{
                            mt: 2,
                            p: 1.5,
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 1,
                            bgcolor: "background.paper",
                        }}
                    >
                        <DescriptionIcon color="action" />

                        <Box sx={{ minWidth: 0, flex: 1 }}>
                            <Typography
                                variant="body2"
                                sx={{
                                    fontWeight: 700,
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                }}
                                title={uploadedFile.name}
                            >
                                {uploadedFile.name}
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                {formatFileSize(uploadedFile.size)}
                            </Typography>
                        </Box>

                        <Chip
                            size="small"
                            label={getFileType(uploadedFile)}
                            color="primary"
                            variant="outlined"
                        />
                    </Stack>
                )}

                {status !== "idle" && (
                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                        sx={{ mt: 2 }}
                    >
                        {status === "success" && <CheckCircleIcon color="success" fontSize="small" />}
                        {status === "error" && <ErrorOutlineIcon color="error" fontSize="small" />}
                        {status === "missing" && <ErrorOutlineIcon color="warning" fontSize="small" />}

                        <Typography
                            variant="body2"
                            color={
                                status === "success"
                                    ? "success.main"
                                    : status === "error"
                                        ? "error.main"
                                        : status === "missing"
                                            ? "warning.main"
                                            : "text.secondary"
                            }
                        >
                            {status === "selected" && "Ready to upload"}
                            {status === "uploading" && "Uploading and extracting document..."}
                            {status === "success" && "Upload complete"}
                            {status === "error" && "Upload failed. Try again."}
                            {status === "missing" && "Choose a document first"}
                        </Typography>
                    </Stack>
                )}

                <Button
                    fullWidth
                    sx={{
                        mt: 2,
                        height: 45,
                    }}
                    variant="contained"
                    startIcon={<CloudUploadIcon />}
                    onClick={uploadDocument}
                    disabled={loading || !uploadedFile}
                >

                    {loading ? "Uploading..." : "Upload"}

                </Button>

            </CardContent>

        </Card>

    );

}

export default UploadSection;


import {
    Card,
    CardContent,
    Typography,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TableContainer,
    Chip,
    TextField,
    Paper,
    IconButton,
    Tooltip,
    Dialog,
    DialogTitle,
    DialogContent,
    Divider,
    Stack,
    Box,
    CircularProgress,
    Button,
    InputAdornment
} from "@mui/material";

import ClearIcon from "@mui/icons-material/Clear";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import DownloadIcon from "@mui/icons-material/Download";
import ReplayIcon from "@mui/icons-material/Replay";
import SearchIcon from "@mui/icons-material/Search";

import { useEffect, useState } from "react";

import api from "../../services/api";

function RecentDocuments({ refreshDocuments, onDocumentsChanged }) {

    const [documents, setDocuments] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedDocument, setSelectedDocument] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [actionLoadingId, setActionLoadingId] = useState(null);

    useEffect(() => {

        fetchDocuments();

    }, [refreshDocuments]);

    async function fetchDocuments() {

        try {
            setLoading(true);
            setError(false);

            const response = await api.get("/documents");

            setDocuments(response.data);

        }

        catch (error) {

            console.log(error);
            setError(true);

        }

        finally {

            setLoading(false);

        }

    }

    const documentRows = Array.isArray(documents) ? documents : [];
    const normalizedSearch = search.trim().toLowerCase();

    const filteredDocuments = documentRows.filter((doc) => {

        const documentName = doc.document_name || "";
        const documentCategory = doc.document_category || "";
        const patientName = doc.patient_name || "";

        return (
            documentName.toLowerCase().includes(normalizedSearch) ||
            documentCategory.toLowerCase().includes(normalizedSearch) ||
            patientName.toLowerCase().includes(normalizedSearch)
        );

    });

    function downloadDocument(documentId) {

        window.open(
            `${api.defaults.baseURL}/documents/${documentId}/download`,
            "_blank",
            "noopener,noreferrer"
        );

    }

    async function deleteDocument(documentId) {

        const shouldDelete = window.confirm("Delete this document and its extracted data?");

        if (!shouldDelete) return;

        try {

            setActionLoadingId(documentId);

            await api.delete(`/documents/${documentId}`);
            await fetchDocuments();
            await onDocumentsChanged?.();

        }

        catch (error) {

            console.log(error);
            alert("Delete failed");

        }

        finally {

            setActionLoadingId(null);

        }

    }

    async function reprocessDocument(documentId) {

        try {

            setActionLoadingId(documentId);

            await api.post(`/documents/${documentId}/reprocess`);
            await fetchDocuments();
            await onDocumentsChanged?.();

        }

        catch (error) {

            console.log(error);
            alert("Reprocess failed");

        }

        finally {

            setActionLoadingId(null);

        }

    }

    return (

        <Card
            sx={{
                borderRadius: 1,
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "0 10px 30px rgba(16, 24, 40, 0.06)",
            }}
        >

            <CardContent>

                <Stack
                    direction={{ xs: "column", md: "row" }}
                    alignItems={{ xs: "stretch", md: "center" }}
                    justifyContent="space-between"
                    spacing={2}
                    sx={{ mb: 2.5 }}
                >
                    <Stack direction="row" alignItems="center" spacing={1.25}>
                        <Box>
                            <Typography variant="h5">
                                Recent Documents
                            </Typography>

                            <Typography variant="body2" color="text.secondary">
                                Search and manage previously processed files.
                            </Typography>
                        </Box>

                        <Chip
                            size="small"
                            label={`${filteredDocuments.length} shown`}
                            variant="outlined"
                        />
                    </Stack>

                    <TextField
                        size="small"
                        placeholder="Search file or category"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                            }
                        }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon color="action" fontSize="small" />
                                </InputAdornment>
                            ),
                            endAdornment: search ? (
                                <InputAdornment position="end">
                                    <Tooltip title="Clear search">
                                        <IconButton
                                            edge="end"
                                            size="small"
                                            onClick={() => setSearch("")}
                                        >
                                            <ClearIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                </InputAdornment>
                            ) : null,
                        }}
                        sx={{
                            width: { xs: "100%", md: 360 },
                            bgcolor: "background.paper",
                        }}
                    />
                </Stack>

                {search && (
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 1.5 }}
                    >
                        Searching for "{search}"
                    </Typography>
                )}

                <TableContainer
                    component={Paper}
                    sx={{
                        maxHeight: 430,
                    }}
                >

                    <Table stickyHeader>

                        <TableHead>

                            <TableRow>

                                <TableCell><b>File</b></TableCell>

                                <TableCell><b>Category</b></TableCell>

                                <TableCell><b>Patient</b></TableCell>

                                <TableCell align="right"><b>Amount</b></TableCell>

                                <TableCell align="center"><b>Actions</b></TableCell>

                            </TableRow>

                        </TableHead>

                        <TableBody>

                            {loading && (
                                <TableRow>
                                    <TableCell colSpan={5}>
                                        <Box
                                            sx={{
                                                minHeight: 160,
                                                display: "grid",
                                                placeItems: "center",
                                                textAlign: "center",
                                            }}
                                        >
                                            <Box>
                                                <CircularProgress size={32} />

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{ mt: 1 }}
                                                >
                                                    Loading recent documents...
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            )}

                            {!loading && error && (
                                <TableRow>
                                    <TableCell colSpan={5}>
                                        <Box
                                            sx={{
                                                minHeight: 160,
                                                display: "grid",
                                                placeItems: "center",
                                                textAlign: "center",
                                                px: 2,
                                            }}
                                        >
                                            <Box>
                                                <Typography
                                                    variant="subtitle1"
                                                    sx={{ fontWeight: 700 }}
                                                >
                                                    Could not load documents
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{ mt: 0.5 }}
                                                >
                                                    Please check the backend connection and try again.
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            )}

                            {!loading && !error && filteredDocuments.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5}>
                                        <Box
                                            sx={{
                                                minHeight: 160,
                                                display: "grid",
                                                placeItems: "center",
                                                textAlign: "center",
                                                px: 2,
                                            }}
                                        >
                                            <Box>
                                                <Typography
                                                    variant="subtitle1"
                                                    sx={{ fontWeight: 700 }}
                                                >
                                                    {documentRows.length === 0
                                                        ? "No documents uploaded yet"
                                                        : "No matching documents"}
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{ mt: 0.5 }}
                                                >
                                                    {documentRows.length === 0
                                                        ? "Uploaded documents will appear here with their extracted details."
                                                        : "Try a different file name or category search."}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            )}

                            {!loading && !error && filteredDocuments.map((doc) => (

                                    <TableRow
                                        key={doc.id}
                                        hover
                                    >

                                        <TableCell>

                                            {doc.document_name || "Untitled document"}

                                        </TableCell>

                                        <TableCell>

                                            <Chip
                                                label={doc.document_category || "Uncategorized"}
                                                color={
                                                    doc.document_category === "Invoice"
                                                        ? "primary"
                                                        : doc.document_category === "Medical Bill"
                                                            ? "success"
                                                            : doc.document_category === "Insurance Claim"
                                                                ? "warning"
                                                                : "default"
                                                }
                                                size="small"
                                            />

                                        </TableCell>

                                        <TableCell>

                                            {doc.patient_name || "-"}

                                        </TableCell>

                                        <TableCell align="right">

                                            Rs. {Number(doc.bill_amount || 0).toLocaleString()}

                                        </TableCell>

                                        <TableCell align="center">

                                            <Stack
                                                direction="row"
                                                justifyContent="center"
                                                spacing={0.5}
                                            >
                                                <Tooltip title="View Details">

                                                    <span>
                                                        <IconButton
                                                            color="primary"
                                                            disabled={actionLoadingId === doc.id}
                                                            onClick={() => {

                                                                setSelectedDocument(doc);

                                                                setOpenDialog(true);

                                                            }}
                                                        >
                                                        
                                                            <VisibilityIcon />

                                                        </IconButton>
                                                    </span>

                                                </Tooltip>

                                                <Tooltip title="Download File">

                                                    <span>
                                                        <IconButton
                                                            color="primary"
                                                            disabled={actionLoadingId === doc.id}
                                                            onClick={() => downloadDocument(doc.id)}
                                                        >

                                                            <DownloadIcon />

                                                        </IconButton>
                                                    </span>

                                                </Tooltip>

                                                <Tooltip title="Reprocess Document">

                                                    <span>
                                                        <IconButton
                                                            color="warning"
                                                            disabled={actionLoadingId === doc.id}
                                                            onClick={() => reprocessDocument(doc.id)}
                                                        >

                                                            <ReplayIcon />

                                                        </IconButton>
                                                    </span>

                                                </Tooltip>

                                                <Tooltip title="Delete Document">

                                                    <span>
                                                        <IconButton
                                                            color="error"
                                                            disabled={actionLoadingId === doc.id}
                                                            onClick={() => deleteDocument(doc.id)}
                                                        >

                                                            <DeleteIcon />

                                                        </IconButton>
                                                    </span>

                                                </Tooltip>
                                            </Stack>

                                        </TableCell>

                                    </TableRow>

                            ))}

                        </TableBody>

                    </Table>

                </TableContainer>

            </CardContent>

            <Dialog
                open={openDialog}
                onClose={() => setOpenDialog(false)}
                maxWidth="sm"
                fullWidth
            >

                <DialogTitle>

                    Document Details

                </DialogTitle>

                <DialogContent>

                    {selectedDocument && (
                    
                        <Stack spacing={2}>
                        
                            <Divider />
                    
                            <Typography>
                    
                                <b>File :</b>
                    
                                {selectedDocument.document_name || "Untitled document"}
                    
                            </Typography>
                    
                            <Typography>
                    
                                <b>Category :</b>
                    
                                {selectedDocument.document_category || "Uncategorized"}
                    
                            </Typography>
                    
                            <Typography>
                    
                                <b>Patient :</b>
                    
                                {selectedDocument.patient_name || "-"}
                    
                            </Typography>
                    
                            <Typography>
                    
                                <b>Amount :</b>
                    
                                Rs. {Number(selectedDocument.bill_amount).toLocaleString()}
                    
                            </Typography>
                    
                            <Typography>
                    
                                <b>Uploaded :</b>
                    
                                {selectedDocument.upload_time}
                    
                            </Typography>

                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{ pt: 1 }}
                            >
                                <Button
                                    variant="outlined"
                                    startIcon={<DownloadIcon />}
                                    onClick={() => downloadDocument(selectedDocument.id)}
                                >
                                    Download
                                </Button>

                                <Button
                                    variant="outlined"
                                    color="warning"
                                    startIcon={<ReplayIcon />}
                                    onClick={() => reprocessDocument(selectedDocument.id)}
                                    disabled={actionLoadingId === selectedDocument.id}
                                >
                                    Reprocess
                                </Button>

                                <Button
                                    variant="outlined"
                                    color="error"
                                    startIcon={<DeleteIcon />}
                                    onClick={() => {
                                        deleteDocument(selectedDocument.id);
                                        setOpenDialog(false);
                                    }}
                                    disabled={actionLoadingId === selectedDocument.id}
                                >
                                    Delete
                                </Button>
                            </Stack>
                    
                        </Stack>

                    )}

                </DialogContent>
                
            </Dialog>

        </Card>

    );

}

export default RecentDocuments;



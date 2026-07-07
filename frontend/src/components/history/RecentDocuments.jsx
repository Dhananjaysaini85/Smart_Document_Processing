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
    Stack
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";

import { useEffect, useState } from "react";

import api from "../../services/api";

function RecentDocuments({ refreshDocuments }) {

    const [documents, setDocuments] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedDocument, setSelectedDocument] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);

    useEffect(() => {

        fetchDocuments();

    }, [refreshDocuments]);

    async function fetchDocuments() {

        try {

            const response = await api.get("/documents");

            setDocuments(response.data);

        }

        catch (error) {

            console.log(error);

        }

    }

    const filteredDocuments = documents.filter((doc) =>

        doc.document_name.toLowerCase().includes(search.toLowerCase()) ||

        doc.document_category.toLowerCase().includes(search.toLowerCase())

    );

    return (

        <Card
            sx={{
                borderRadius: 3,
            }}
        >

            <CardContent>

                <Typography
                    variant="h5"
                    gutterBottom
                >
                    Recent Documents
                </Typography>

                <TextField
                    fullWidth
                    size="small"
                    placeholder="🔍 Search by file name or category..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    sx={{ mb: 3 }}
                />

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

                            {

                                filteredDocuments.map((doc) => (

                                    <TableRow
                                        key={doc.id}
                                        hover
                                    >

                                        <TableCell>

                                            {doc.document_name}

                                        </TableCell>

                                        <TableCell>

                                            <Chip
                                                label={doc.document_category}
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

                                            ₹{Number(doc.bill_amount || 0).toLocaleString()}

                                        </TableCell>

                                        <TableCell align="center">

                                            <Tooltip title="View Document">

                                                <IconButton
                                                    color="primary"
                                                    onClick={() => {

                                                        setSelectedDocument(doc);

                                                        setOpenDialog(true);

                                                    }}
                                                >
                                                
                                                    <VisibilityIcon />

                                                </IconButton>

                                            </Tooltip>

                                        </TableCell>

                                    </TableRow>

                                ))

                            }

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
                    
                                {selectedDocument.document_name}
                    
                            </Typography>
                    
                            <Typography>
                    
                                <b>Category :</b>
                    
                                {selectedDocument.document_category}
                    
                            </Typography>
                    
                            <Typography>
                    
                                <b>Patient :</b>
                    
                                {selectedDocument.patient_name || "-"}
                    
                            </Typography>
                    
                            <Typography>
                    
                                <b>Amount :</b>
                    
                                ₹{Number(selectedDocument.bill_amount).toLocaleString()}
                    
                            </Typography>
                    
                            <Typography>
                    
                                <b>Uploaded :</b>
                    
                                {selectedDocument.upload_time}
                    
                            </Typography>
                    
                        </Stack>

                    )}

                </DialogContent>
                
            </Dialog>

        </Card>

    );

}

export default RecentDocuments;
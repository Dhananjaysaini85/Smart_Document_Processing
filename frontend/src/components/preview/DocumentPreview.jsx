import { useEffect, useMemo, useState } from "react";
import {
    Box,
    Card,
    CardContent,
    Chip,
    Divider,
    IconButton,
    Stack,
    Typography
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import DescriptionIcon from "@mui/icons-material/Description";
import { Document, Page } from "react-pdf";
import "react-pdf/dist/pdf.worker.entry.js";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

function getFileExtension(fileName = "") {
    return fileName.split(".").pop()?.toLowerCase() || "";
}

function DocumentPreview({ uploadedFile, documentData }) {

    const [localPreviewUrl, setLocalPreviewUrl] = useState("");
    const [pageNumber, setPageNumber] = useState(1);
    const [totalPages, setTotalPages] = useState(null);
    const [pdfError, setPdfError] = useState(false);

    const previewUrl = documentData?.preview_url || localPreviewUrl;
    const fileExtension = getFileExtension(uploadedFile?.name);
    const isImage = uploadedFile?.type?.startsWith("image/");
    const isPdf = uploadedFile?.type === "application/pdf" || fileExtension === "pdf";
    const canPreview = Boolean(previewUrl && (isImage || isPdf));
    const fileType = useMemo(() => {
        if (!uploadedFile) return "";

        return fileExtension ? fileExtension.toUpperCase() : "FILE";
    }, [fileExtension, uploadedFile]);

    useEffect(() => {
        if (!uploadedFile) {
            setLocalPreviewUrl("");
            return undefined;
        }

        const nextPreviewUrl = URL.createObjectURL(uploadedFile);
        setLocalPreviewUrl(nextPreviewUrl);
        setPageNumber(1);
        setTotalPages(null);
        setPdfError(false);

        return () => URL.revokeObjectURL(nextPreviewUrl);
    }, [uploadedFile]);

    if (!uploadedFile) {

        return (

            <Card
                sx={{
                    height: "100%",
                    minHeight: { xs: 420, lg: 620 },
                    borderRadius: 1,
                    border: "1px solid",
                    borderColor: "divider",
                    boxShadow: "0 10px 30px rgba(16, 24, 40, 0.06)",
                }}
            >

                <CardContent>

                    <Typography variant="h5" gutterBottom>
                        Document Preview
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    <Box
                        sx={{
                            minHeight: { xs: 310, lg: 500 },
                            border: "1px dashed",
                            borderColor: "divider",
                            borderRadius: 1,
                            display: "grid",
                            placeItems: "center",
                            bgcolor: "grey.50",
                            px: 2,
                            textAlign: "center",
                        }}
                    >
                        <Box>
                            <DescriptionIcon
                                color="disabled"
                                sx={{
                                    fontSize: 44,
                                    mb: 1,
                                }}
                            />

                            <Typography color="text.secondary">
                                No document selected
                            </Typography>
                        </Box>
                    </Box>

                </CardContent>

            </Card>

        );

    }

    return (

        <Card
            sx={{
                height: "100%",
                minHeight: { xs: 420, lg: 620 },
                borderRadius: 1,
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "0 10px 30px rgba(16, 24, 40, 0.06)",
            }}
        >

            <CardContent
                sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                }}
            >

                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    spacing={2}
                    sx={{ mb: 1 }}
                >
                    <Typography variant="h5">
                        Document Preview
                    </Typography>

                    <Chip
                        size="small"
                        label={fileType}
                        color="primary"
                        variant="outlined"
                    />
                </Stack>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                    }}
                    title={uploadedFile.name}
                >
                    {uploadedFile.name}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Box
                    sx={{
                        flex: 1,
                        minHeight: { xs: 300, lg: 500 },
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 1,
                        overflow: "hidden",
                        bgcolor: "grey.50",
                    }}
                >
                    {canPreview && isImage && (
                        <Box
                            component="img"
                            src={previewUrl}
                            alt={uploadedFile.name}
                            sx={{
                                display: "block",
                                width: "100%",
                                height: "100%",
                                objectFit: "contain",
                            }}
                        />
                    )}

                    {canPreview && isPdf && (
                        <Box
                            sx={{
                                height: "100%",
                                minHeight: { xs: 300, lg: 500 },
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            <Box
                                sx={{
                                    flex: 1,
                                    overflow: "auto",
                                    display: "grid",
                                    placeItems: "start center",
                                    p: 2,
                                }}
                            >
                                {!pdfError && (
                                    <Document
                                        file={previewUrl}
                                        onLoadSuccess={({ numPages }) => {
                                            setTotalPages(numPages);
                                            setPageNumber(1);
                                            setPdfError(false);
                                        }}
                                        onLoadError={() => setPdfError(true)}
                                        loading={
                                            <Typography color="text.secondary">
                                                Loading PDF preview...
                                            </Typography>
                                        }
                                    >
                                        <Page
                                            pageNumber={pageNumber}
                                            width={520}
                                            renderAnnotationLayer={false}
                                            renderTextLayer={false}
                                        />
                                    </Document>
                                )}

                                {pdfError && (
                                    <Box
                                        sx={{
                                            minHeight: 260,
                                            display: "grid",
                                            placeItems: "center",
                                            px: 2,
                                            textAlign: "center",
                                        }}
                                    >
                                        <Box>
                                            <DescriptionIcon
                                                color="disabled"
                                                sx={{
                                                    fontSize: 44,
                                                    mb: 1,
                                                }}
                                            />

                                            <Typography color="text.secondary">
                                                PDF preview could not be loaded
                                            </Typography>
                                        </Box>
                                    </Box>
                                )}
                            </Box>

                            {totalPages > 1 && (
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="center"
                                    spacing={1}
                                    sx={{
                                        borderTop: "1px solid",
                                        borderColor: "divider",
                                        py: 1,
                                        bgcolor: "background.paper",
                                    }}
                                >
                                    <IconButton
                                        size="small"
                                        onClick={() => setPageNumber((page) => Math.max(page - 1, 1))}
                                        disabled={pageNumber <= 1}
                                    >
                                        <ChevronLeftIcon />
                                    </IconButton>

                                    <Typography variant="body2" color="text.secondary">
                                        Page {pageNumber} of {totalPages}
                                    </Typography>

                                    <IconButton
                                        size="small"
                                        onClick={() => setPageNumber((page) => Math.min(page + 1, totalPages))}
                                        disabled={pageNumber >= totalPages}
                                    >
                                        <ChevronRightIcon />
                                    </IconButton>
                                </Stack>
                            )}
                        </Box>
                    )}

                    {!canPreview && (
                        <Box
                            sx={{
                                minHeight: 300,
                                height: "100%",
                                display: "grid",
                                placeItems: "center",
                                px: 2,
                                textAlign: "center",
                            }}
                        >
                            <Box>
                                <DescriptionIcon
                                    color="disabled"
                                    sx={{
                                        fontSize: 44,
                                        mb: 1,
                                    }}
                                />

                                <Typography color="text.secondary">
                                    Preview is not available for this file type
                                </Typography>
                            </Box>
                        </Box>
                    )}
                </Box>

            </CardContent>

        </Card>

    );

}

export default DocumentPreview;


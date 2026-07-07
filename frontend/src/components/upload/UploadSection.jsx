import { Button, Card, CardContent, Typography } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useState } from "react";
import api from "../../services/api";

function UploadSection({
    uploadedFile,
    setUploadedFile,
    setDocumentData,
    setRefreshDocuments
}) {

    const [loading, setLoading] = useState(false);

    async function uploadDocument() {

        if (!uploadedFile) {

            alert("Choose a file");

            return;
        }

        const formData = new FormData();

        formData.append("file", uploadedFile);

        try {

            setLoading(true);

            const response = await api.post("/upload", formData);
            console.log(response.data);
            console.log(response.data.preview_url);
            setDocumentData(response.data);
            setRefreshDocuments(prev => !prev);
        }

        catch (error) {

            console.error("Upload Error:", error);
                
            if (error.response) {
                console.log("Status:", error.response.status);
                console.log("Data:", error.response.data);
            }
        
            alert("Upload Failed");
        
        }

        finally {

            setLoading(false);

        }

    }

    return (

        <Card
            sx={{
                height: "100%"
            }}
        >

            <CardContent>

                <Typography
                    variant="h6"
                    gutterBottom
                >
                    Upload Document
                </Typography>

                <input
                style={{
                    width: "100%",
                }}
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg,.docx"
                    onChange={(e) => {
                        const selectedFile = e.target.files[0];

                        setUploadedFile(selectedFile);
                    }}
                />

                <br />

                <br />

                <Button
                fullWidth
                sx={{
                    mt: 2,
                    height: 45,
                }}
                    variant="contained"
                    startIcon={<CloudUploadIcon />}
                    onClick={uploadDocument}
                    disabled={loading}
                >

                    {loading ? "Uploading..." : "Upload"}

                </Button>

            </CardContent>

        </Card>

    );

}

export default UploadSection;
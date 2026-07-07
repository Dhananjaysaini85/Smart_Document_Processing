import { Card, Typography } from "@mui/material";

function DocumentPreview({ uploadedFile, documentData }) {

    if (!uploadedFile || !documentData){

        return (

            <Card sx={{ p: 2, height: 420 }}>

                <Typography variant="h5">

                    Document Preview

                </Typography>

                No Document Uploaded

            </Card>

        );

    }

    console.log("uploadedFile =", uploadedFile);
    console.log("documentData =", documentData);
    console.log("preview =", documentData?.preview_url);

    return (

        <Card sx={{ p: 2, height: 420 }}>

            <Typography variant="h5">

                Document Preview

            </Typography>

            <object
                data={documentData.preview_url}
                type="application/pdf"
                width="100%"
                height="340"
                style={{
                    marginTop: "10px"
                }}
            >
                PDF cannot be displayed.
            </object>

        </Card>

    );

}

export default DocumentPreview;
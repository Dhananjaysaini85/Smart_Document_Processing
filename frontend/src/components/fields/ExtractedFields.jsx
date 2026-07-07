import {
  Card,
  CardContent,
  Typography,
  Divider,
  Chip,
  Stack,
} from "@mui/material";

function ExtractedFields({ document }) {
  if (!document) {
    return (
      <Card
            sx={{
                height: "100%",
                minHeight: 360
            }}
        >
        <CardContent>
          <Typography variant="h5" gutterBottom>
            AI Extracted Fields
          </Typography>

          <Divider sx={{ mb: 2 }} />

          No Data
        </CardContent>
      </Card>
    );
  }

  const fields = document.fields;

  return (
    <Card
        sx={{
            height: "100%",
            minHeight: 360
        }}
    >
      <CardContent>

        <Typography variant="h5">
          AI Extracted Fields
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Stack direction="row" sx={{ mb: 2 }}>
          <Chip
            color="primary"
            label={fields.document_type || "Unknown"}
          />
        </Stack>

        {/* Medical Bill */}
        {fields.document_type === "Medical Bill" && (
          <>
            <Typography><b>Patient :</b> {fields.patient_name || "-"}</Typography>

            <Typography><b>Hospital :</b> {fields.hospital_name || "-"}</Typography>

            <Typography><b>Claim :</b> {fields.claim_number || "-"}</Typography>

            <Typography><b>Policy :</b> {fields.policy_number || "-"}</Typography>

            <Typography><b>Amount :</b> ₹{fields.bill_amount || "-"}</Typography>
          </>
        )}

        {/* Insurance Claim */}
        {fields.document_type === "Insurance Claim" && (
          <>
            <Typography><b>Patient :</b> {fields.patient_name || "-"}</Typography>

            <Typography><b>Hospital :</b> {fields.hospital_name || "-"}</Typography>

            <Typography><b>Policy :</b> {fields.policy_number || "-"}</Typography>

            <Typography><b>Claim No :</b> {fields.claim_number || "-"}</Typography>

            <Typography><b>Amount :</b> ₹{fields.bill_amount || "-"}</Typography>

            <Typography>
              <b>Confidence :</b> {fields.confidence_score || "-"}
            </Typography>
          </>
        )}

        {/* Invoice */}
        {fields.document_type === "Invoice" && (
          <>
            <Typography><b>Vendor :</b> {fields.vendor_name || "-"}</Typography>

            <Typography><b>Invoice No :</b> {fields.invoice_number || "-"}</Typography>

            <Typography><b>Date :</b> {fields.invoice_date || "-"}</Typography>

            <Typography><b>GST :</b> {fields.gst_number || "-"}</Typography>

            <Typography><b>Amount :</b> ₹{fields.bill_amount || "-"}</Typography>

            <Typography>
              <b>Confidence :</b> {fields.confidence_score || "-"}
            </Typography>
          </>
        )}

        {/* Receipt */}
        {fields.document_type === "Receipt" && (
          <>
            <Typography><b>Vendor :</b> {fields.vendor_name || "-"}</Typography>

            <Typography><b>Date :</b> {fields.invoice_date || "-"}</Typography>

            <Typography><b>Amount :</b> ₹{fields.bill_amount || "-"}</Typography>

            <Typography>
              <b>Confidence :</b> {fields.confidence_score || "-"}
            </Typography>
          </>
        )}

      </CardContent>
    </Card>
  );
}

export default ExtractedFields;
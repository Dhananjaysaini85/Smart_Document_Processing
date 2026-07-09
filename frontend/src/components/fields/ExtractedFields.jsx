import {
  Box,
  Card,
  CardContent,
  Typography,
  Divider,
  Chip,
  CircularProgress,
  Stack,
} from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

function EmptyState({ icon, title, message }) {
  return (
    <Box
      sx={{
        minHeight: 245,
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        px: 2,
      }}
    >
      <Box>
        {icon}

        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 700, mt: 1 }}
        >
          {title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 0.5 }}
        >
          {message}
        </Typography>
      </Box>
    </Box>
  );
}

function ExtractedFields({ document, loading = false }) {
  if (loading) {
    return (
      <Card
        sx={{
          height: "100%",
          minHeight: 360,
          borderRadius: 1,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "0 10px 30px rgba(16, 24, 40, 0.06)",
        }}
      >
        <CardContent>
          <Typography variant="h5" gutterBottom>
            AI Extracted Fields
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <EmptyState
            icon={<CircularProgress size={38} />}
            title="Extracting document fields"
            message="The document is being read and structured by AI."
          />
        </CardContent>
      </Card>
    );
  }

  if (!document) {
    return (
      <Card
            sx={{
                height: "100%",
                minHeight: 360,
                borderRadius: 1,
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "0 10px 30px rgba(16, 24, 40, 0.06)",
            }}
        >
        <CardContent>
          <Typography variant="h5" gutterBottom>
            AI Extracted Fields
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <EmptyState
            icon={
              <AutoAwesomeIcon
                color="disabled"
                sx={{ fontSize: 44 }}
              />
            }
            title="Upload a document to start extraction"
            message="Extracted names, dates, amounts, and document details will appear here."
          />
        </CardContent>
      </Card>
    );
  }

  const fields = document.fields;

  return (
    <Card
        sx={{
            height: "100%",
            minHeight: 360,
            borderRadius: 1,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "0 10px 30px rgba(16, 24, 40, 0.06)",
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

            <Typography><b>Amount :</b> Rs. {fields.bill_amount || "-"}</Typography>
          </>
        )}

        {/* Insurance Claim */}
        {fields.document_type === "Insurance Claim" && (
          <>
            <Typography><b>Patient :</b> {fields.patient_name || "-"}</Typography>

            <Typography><b>Hospital :</b> {fields.hospital_name || "-"}</Typography>

            <Typography><b>Policy :</b> {fields.policy_number || "-"}</Typography>

            <Typography><b>Claim No :</b> {fields.claim_number || "-"}</Typography>

            <Typography><b>Amount :</b> Rs. {fields.bill_amount || "-"}</Typography>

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

            <Typography><b>Amount :</b> Rs. {fields.bill_amount || "-"}</Typography>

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

            <Typography><b>Amount :</b> Rs. {fields.bill_amount || "-"}</Typography>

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


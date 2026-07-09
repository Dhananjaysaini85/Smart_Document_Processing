import {
  Box,
  Card,
  CardContent,
  Typography,
  Stepper,
  Step,
  StepLabel,
  CircularProgress,
  Chip,
} from "@mui/material";

const steps = [
  {
    key: "selected",
    label: "Document Selected",
    description: "A file is ready for upload.",
  },
  {
    key: "uploading",
    label: "Document Uploaded",
    description: "The file is being sent to the server.",
  },
  {
    key: "processing",
    label: "OCR and AI Extraction",
    description: "Text is read and fields are extracted.",
  },
  {
    key: "saved",
    label: "Database Saved",
    description: "Extracted data is saved and ready to review.",
  },
];

const statusConfig = {
  idle: {
    activeStep: -1,
    completedSteps: [],
    activeKey: null,
    chip: null,
    emptyTitle: "Waiting for upload",
    emptyMessage: "Progress will update after a document is selected and uploaded.",
  },
  selected: {
    activeStep: 0,
    completedSteps: ["selected"],
    activeKey: null,
    chip: { label: "Ready", color: "info" },
  },
  uploading: {
    activeStep: 1,
    completedSteps: ["selected"],
    activeKey: "uploading",
    chip: { label: "Uploading", color: "primary" },
  },
  processing: {
    activeStep: 2,
    completedSteps: ["selected", "uploading"],
    activeKey: "processing",
    chip: { label: "Processing", color: "primary" },
  },
  completed: {
    activeStep: steps.length,
    completedSteps: steps.map((step) => step.key),
    activeKey: null,
    chip: { label: "Complete", color: "success" },
  },
  failed: {
    activeStep: 1,
    completedSteps: ["selected"],
    activeKey: "uploading",
    chip: { label: "Failed", color: "error" },
  },
};

function ProcessingTimeline({ status = "idle" }) {
  const currentStatus = statusConfig[status] || statusConfig.idle;
  const showEmptyState = status === "idle";

  return (
    <Card
        sx={{
            height: "100%",
            minHeight: 300,
            borderRadius: 1,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "0 10px 30px rgba(16, 24, 40, 0.06)",
        }}
    >   
      <CardContent>

        <Typography variant="h5" gutterBottom>
          Processing Timeline
        </Typography>

        {currentStatus.chip && (
          <Chip
            size="small"
            label={currentStatus.chip.label}
            color={currentStatus.chip.color}
            sx={{ mb: 2 }}
          />
        )}

        {showEmptyState && (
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
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700 }}
              >
                {currentStatus.emptyTitle}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                {currentStatus.emptyMessage}
              </Typography>
            </Box>
          </Box>
        )}

        {!showEmptyState && (
          <Stepper
            activeStep={currentStatus.activeStep}
            orientation="vertical"
          >
            {steps.map((step, index) => (
              <Step
                key={step.key}
                completed={currentStatus.completedSteps.includes(step.key)}
              >
                <StepLabel
                  optional={
                    <Box sx={{ mt: 0.5 }}>
                      <Typography variant="caption" color="text.secondary">
                        {step.description}
                      </Typography>

                      {currentStatus.activeKey === step.key && (
                        <Box sx={{ mt: 0.75 }}>
                          <CircularProgress
                            size={14}
                            color={status === "failed" ? "error" : "primary"}
                          />
                        </Box>
                      )}
                    </Box>
                  }
                  error={status === "failed" && step.key === currentStatus.activeKey}
                >
                  {step.label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        )}

      </CardContent>
    </Card>
  );
}

export default ProcessingTimeline;

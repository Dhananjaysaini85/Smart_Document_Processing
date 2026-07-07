import {
  Card,
  CardContent,
  Typography,
  Stepper,
  Step,
  StepLabel,
} from "@mui/material";

const steps = [
  "Document Uploaded",
  "OCR Completed",
  "AI Extraction",
  "Database Saved",
];

function ProcessingTimeline() {
  return (
    <Card
        sx={{
            height: "100%",
            minHeight: 360
        }}
    >   
      <CardContent>

        <Typography variant="h5" gutterBottom>
          Processing Timeline
        </Typography>

        <Stepper
          activeStep={4}
          orientation="vertical"
        >
          {steps.map((step) => (
            <Step key={step} completed>
              <StepLabel>{step}</StepLabel>
            </Step>
          ))}
        </Stepper>

      </CardContent>
    </Card>
  );
}

export default ProcessingTimeline;
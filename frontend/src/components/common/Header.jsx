import { Box, Chip, Stack, Typography } from "@mui/material";
import PsychologyIcon from "@mui/icons-material/Psychology";
import BoltIcon from "@mui/icons-material/Bolt";

function Header() {

    return (

        <Box
            sx={{
                display: "flex",
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                gap: 2,
                mb: 3,
            }}
        >

            <Stack direction="row" spacing={1.5} alignItems="center">
                <Box
                    sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 1.5,
                        display: "grid",
                        placeItems: "center",
                        bgcolor: "primary.main",
                        color: "primary.contrastText",
                        boxShadow: "0 10px 24px rgba(25, 118, 210, 0.22)",
                    }}
                >
                    <PsychologyIcon />
                </Box>

                <Box>
                    <Typography
                    variant="h5"
                    sx={{ fontWeight: 700 }}
                >
                        Document Intelligence
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        Upload, preview, extract, and manage processed documents.
                    </Typography>
                </Box>
            </Stack>

            <Chip
                icon={<BoltIcon />}
                label="AI pipeline ready"
                color="success"
                variant="outlined"
                sx={{
                    display: { xs: "none", sm: "inline-flex" },
                    bgcolor: "background.paper",
                }}
            />

        </Box>

    );

}

export default Header;


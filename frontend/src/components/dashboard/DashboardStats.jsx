import {
    Card,
    CardContent,
    Grid,
    Typography
} from "@mui/material";

function DashboardStats({ stats }) {

    if (!stats) return null;

    return (

        <Grid
            container
            spacing={3}
            sx={{
                width: "100%",
                mb: 4,
            }}
        >

            <Grid item xs={12} sm={6} lg={3}>
                <Card
                    sx={{
                        borderRadius: 3,
                        height: 120,
                    }}
                >
                    <CardContent>
                        <Typography variant="h6">
                            📄 Documents
                        </Typography>

                        <Typography variant="h4">
                            {stats.total_documents}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid item xs={12} sm={6} lg={3}>
                <Card
                    sx={{
                        borderRadius: 3,
                        height: 120,
                    }}
                >
                    <CardContent>
                        <Typography variant="h6">
                            💰 Amount
                        </Typography>

                        <Typography variant="h4">
                            ₹{stats.total_amount}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid item xs={12} sm={6} lg={3}>
                <Card
                    sx={{
                        borderRadius: 3,
                        height: 120,
                    }}
                >
                    <CardContent>
                        <Typography variant="h6">
                            🏥 Categories
                        </Typography>

                        <Typography variant="h4">
                            {stats.categories}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid item xs={12} sm={6} lg={3}>   
                <Card
                    sx={{
                        borderRadius: 3,
                        height: 120,
                    }}
                >
                    <CardContent>
                        <Typography variant="h6">
                            📅 Today
                        </Typography>

                        <Typography variant="h4">
                            {stats.today}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>

        </Grid>

    );

}

export default DashboardStats;  
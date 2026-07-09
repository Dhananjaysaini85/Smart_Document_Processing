import {
    Card,
    CardContent,
    Box,
    Skeleton,
    Stack,
    Typography
} from "@mui/material";
import CategoryIcon from "@mui/icons-material/Category";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import DescriptionIcon from "@mui/icons-material/Description";
import TodayIcon from "@mui/icons-material/Today";

function DashboardStats({ stats }) {

    const formattedAmount = Number(stats?.total_amount || 0).toLocaleString();

    const statCards = stats
        ? [
            { label: "Documents", value: stats.total_documents, icon: DescriptionIcon },
            { label: "Amount", value: `Rs. ${formattedAmount}`, icon: CurrencyRupeeIcon },
            { label: "Categories", value: stats.categories, icon: CategoryIcon },
            { label: "Today", value: stats.today, icon: TodayIcon },
        ]
        : [
            { label: "Documents", icon: DescriptionIcon },
            { label: "Amount", icon: CurrencyRupeeIcon },
            { label: "Categories", icon: CategoryIcon },
            { label: "Today", icon: TodayIcon },
        ];

    return (

        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                    lg: "repeat(4, minmax(0, 1fr))",
                },
                gap: 3,
                width: "100%",
                mb: 4,
            }}
        >

            {statCards.map((stat) => {
                const StatIcon = stat.icon;

                return (
                    <Box key={stat.label}>
                        <Card
                            sx={{
                                borderRadius: 1,
                                height: 128,
                                border: "1px solid",
                                borderColor: "divider",
                                boxShadow: "0 10px 30px rgba(16, 24, 40, 0.06)",
                            }}
                        >
                            <CardContent>
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={1}
                                >
                                    <StatIcon color="primary" />

                                    <Typography variant="h6">
                                        {stat.label}
                                    </Typography>
                                </Stack>

                                {stats ? (
                                    <Typography
                                        sx={{
                                            mt: 1,
                                            fontSize: { xs: 26, xl: 28 },
                                            lineHeight: 1.08,
                                            fontWeight: 700,
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                        }}
                                    >
                                        {stat.value}
                                    </Typography>
                                ) : (
                                    <Skeleton
                                        variant="text"
                                        width="55%"
                                        height={48}
                                        sx={{ mt: 1 }}
                                    />
                                )}
                            </CardContent>
                        </Card>
                    </Box>
                );
            })}

        </Box>

    );

}

export default DashboardStats;

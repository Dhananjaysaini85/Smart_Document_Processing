import { AppBar, Toolbar, Typography } from "@mui/material";

function Header() {

    return (

        <AppBar position="static">

            <Toolbar>

                <Typography
                    variant="h5"
                    sx={{ fontWeight: "bold" }}
                >
                    🧠 Smart Document Processing Platform
                </Typography>

            </Toolbar>

        </AppBar>

    );

}

export default Header;
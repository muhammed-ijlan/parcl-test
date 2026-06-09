import React from "react";
import {
  Box,
  Button,
  Typography,
  useTheme,
  Table,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import PlaceIcon from "@mui/icons-material/Place";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import Text1 from "../../components/text/Text1";

const Sell = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const brandDark      = isDark ? "#0d1e25" : "#173039";
  const accentColor    = "#00dbe3";
  const accentSecondary = "#23a2bb";
  const pageBg         = theme.palette.background.default;
  const paperBg        = theme.palette.background.paper;
  const textSecondary  = theme.palette.text.secondary;
  const tableBorder    = accentColor;

  return (
    <Box sx={{ backgroundColor: pageBg, transition: "background-color 0.3s ease" }}>
      <Box
        sx={{
          padding: { xs: "24px 16px 32px", sm: "48px 32px", md: "100px 80px 50px" },
          [theme.breakpoints.up("sm")]: { maxWidth: "1400px" },
          width: "calc(100vw - 6px)",
          margin: "auto",
          textAlign: "left",
        }}
      >
        {/* ── SELL banner ── */}
        <Box>
          <Box
            sx={{
              height: { xs: "44px", md: "52px" },
              background: accentColor,
              fontSize: { xs: "24px", md: "36px" },
              lineHeight: { xs: "44px", md: "60px" },
              textTransform: "uppercase",
              color: "#ffffff",
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            SELL
          </Box>

          {/* ── Hero image + offer card ── */}
          {/* On md+: card is absolutely overlaid. On xs/sm: card flows below image. */}
          <Box
            sx={{
              position: { xs: "static", md: "relative" },
              width: "100%",
            }}
          >
            <img
              alt="sell"
              src="/images/sell.jpg"
              style={{ width: "100%", display: "block" }}
            />

            {/* Offer overlay card */}
            <Box
              sx={{
                background: accentColor,
                borderRadius: "6px",
                textAlign: "center",
                boxShadow: isDark
                  ? "0 8px 32px rgba(0,0,0,0.6)"
                  : "0 8px 24px rgba(0,0,0,0.2)",
                // Desktop: absolute over image
                [theme.breakpoints.up("md")]: {
                  position: "absolute",
                  right: "-10%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "367px",
                },
                // Mobile/tablet: below image, full width
                [theme.breakpoints.down("md")]: {
                  position: "static",
                  width: "100%",
                  mt: 2,
                },
              }}
            >
              <Box
                sx={{
                  fontSize: { xs: "26px", md: "36px" },
                  lineHeight: "60px",
                  color: "#173039",
                  fontWeight: 700,
                }}
              >
                Original Offer
              </Box>
              <Box sx={{ padding: "2px" }}>
                <Table sx={{ background: paperBg, transition: "background-color 0.3s ease" }}>
                  <TableBody>
                    {[
                      { label: "Yield", value: "10.00%", note: "----" },
                      { label: "Price", value: "50.19",  note: "NaN"  },
                    ].map((row) => (
                      <TableRow
                        key={row.label}
                        hover
                        sx={{
                          "& td": {
                            padding: "0px 5px",
                            borderRight: `2px solid ${tableBorder}`,
                            width: "110px",
                            height: { xs: "72px", md: "110px" },
                          },
                          "& td:last-child": { borderRight: "0px" },
                        }}
                      >
                        <TableCell align="center"><Text1>{row.label}</Text1></TableCell>
                        <TableCell align="center"><Text1>{row.value}</Text1></TableCell>
                        <TableCell align="center"><Text1>{row.note}</Text1></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            </Box>
          </Box>

          {/* ── Address bar ── */}
          <Box
            sx={{
              minHeight: "52px",
              background: brandDark,
              fontSize: { xs: "13px", sm: "18px", md: "24px" },
              textTransform: "uppercase",
              color: "#ffffff",
              fontWeight: 400,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "4px",
              px: { xs: 1, md: 2 },
              py: { xs: 1, md: 0 },
              textAlign: "center",
              transition: "background-color 0.3s ease",
            }}
          >
            <PlaceIcon sx={{ color: accentColor, fontSize: { xs: "18px", md: "24px" } }} />
            <span>20550 Townsen Blvd Bldg 2 unit 101</span>
            <span style={{ color: accentColor }}>Humble Tx 77338</span>
          </Box>
        </Box>

        {/* ── Offer details section ── */}
        <Box
          sx={{
            padding: { xs: "24px 0", sm: "32px 20px", md: "40px 150px" },
          }}
        >
          {/* Offer Number card */}
          <Box
            sx={{
              borderRadius: "6px",
              backgroundColor: brandDark,
              textAlign: "center",
              width: { xs: "100%", sm: "352px" },
              padding: "10px",
              transition: "background-color 0.3s ease",
              boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.5)" : "none",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "24px", md: "36px" },
                lineHeight: "60px",
                color: accentSecondary,
                fontWeight: 700,
              }}
            >
              Offer Number
            </Typography>
            <Typography sx={{ fontSize: { xs: "22px", md: "30px" }, color: "#ffffff", fontWeight: 400 }}>
              1111
            </Typography>
          </Box>

          {/* Detail fields */}
          <Box sx={{ paddingLeft: { xs: 0, sm: "20px" } }}>
            {[
              { label: "Offer Token Name", detail: "Detail Token name" },
              { label: "Buyer Token Name", detail: "USDC/" },
              { label: "Seller Address",   detail: "Seller wallet address" },
              { label: "Quantity",         detail: "149.888441" },
              { label: "Price",            detail: "1 Property Token name = Given Crypto name Quantity" },
            ].map(({ label, detail }) => (
              <Box key={label} sx={{ margin: { xs: "14px 0", md: "20px" } }}>
                <Typography
                  sx={{
                    fontSize: { xs: "20px", md: "30px" },
                    color: accentColor,
                    fontWeight: 600,
                  }}
                >
                  {label}
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "15px", md: "20px" },
                    color: textSecondary,
                    fontWeight: 400,
                    transition: "color 0.25s ease",
                    wordBreak: "break-word",
                  }}
                >
                  {detail}
                </Typography>
              </Box>
            ))}
          </Box>

          <Button
            variant="contained"
            sx={{
              backgroundColor: accentSecondary,
              borderRadius: "6px",
              width: "100%",
              height: { xs: "52px", md: "64px" },
              fontSize: { xs: "18px", md: "24px" },
              textTransform: "uppercase",
              color: "#ffffff",
              fontWeight: 700,
              gap: "20px",
              "&:hover": { backgroundColor: "#1a8da4" },
            }}
          >
            Cart
            <ShoppingCartOutlinedIcon sx={{ fontSize: { xs: "24px", md: "32px" }, color: accentColor }} />
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Sell;

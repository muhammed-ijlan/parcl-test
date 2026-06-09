import React, { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  useTheme,
} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import SearchBar from "../../components/text/SearchText";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { getAllBlogs } from "../../store/blogs";
import { selectBlogSearch } from "../../store/blogs/selectors";
import Text2 from "../../components/text/Text2";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [isPublished, setIsPublished] = useState(false);

  const dispatch = useAppDispatch();
  const searchText = useAppSelector(selectBlogSearch);
  const navigate = useNavigate();

  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [search, setSearch] = useState(searchText);

  const handleSearchChange = (str: string) => {
    setSearch(str);
  };

  const handleSearchSubmit = (evt: any) => {
    if (evt.key === "Enter") dispatch(getAllBlogs({ search: search, page: 1 }));
  };

  const handleDetail = () => {
    navigate("/sell");
  };

  const label = { inputProps: { "aria-label": "Checkbox demo" } };

  // ── colour tokens ──────────────────────────────────────────────────────────
  const heroGradient = isDark
    ? "linear-gradient(to bottom, #0d1e25, #005f73)"
    : "linear-gradient(to bottom, #173039, #00b4c9)";
  const accent    = "#00dbe3";
  const pageBg    = theme.palette.background.default;
  const headBg    = isDark ? "#1e3040" : "#f0f4f5";
  const border    = isDark ? "rgba(0,219,227,0.35)" : accent;
  const btnDarkBg = isDark ? "#1a3a45" : "#173039";
  // ───────────────────────────────────────────────────────────────────────────

  const btnSx = {
    borderRadius: "6px",
    height: { xs: "44px", sm: "52px", md: "64px" },
    fontSize: { xs: "13px", sm: "16px", md: "20px", lg: "24px" },
    lineHeight: 1.2,
    textTransform: "uppercase" as const,
    color: "#ffffff",
    fontWeight: 700,
    width: "100%",
    minWidth: 0,
    px: { xs: 1, sm: 2 },
  };

  return (
    <Box sx={{ backgroundColor: pageBg, transition: "background-color 0.3s ease" }}>

      {/* ── Filters / hero ── */}
      <Box sx={{ background: heroGradient, transition: "background 0.3s ease" }}>
        <Box
          sx={{
            padding: { xs: "20px 12px", sm: "36px 40px", md: "50px 80px" },
            [theme.breakpoints.up("sm")]: { maxWidth: "1400px" },
            width: "100%",
            margin: "auto",
            textAlign: "left",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "32px", md: "45px" },
              lineHeight: { xs: "44px", md: "60px" },
              color: "#fff",
              fontWeight: 700,
              marginBottom: "20px",
            }}
          >
            Filters
          </Typography>
          <SearchBar
            search={search}
            handleSearch={handleSearchChange}
            handleKeyDown={handleSearchSubmit}
          />
          <Box sx={{ display: "flex", alignItems: "center", paddingLeft: "4px" }}>
            <Checkbox
              {...label}
              checked={isPublished}
              sx={{ "& .MuiSvgIcon-root": { fill: "#ffffff" } }}
              onClick={(e: any) => setIsPublished(!isPublished)}
            />
            <Typography
              sx={{
                fontSize: { xs: "14px", sm: "16px", md: "18px" },
                lineHeight: "60px",
                color: "#fff",
                fontWeight: 400,
              }}
            >
              Show only whitelisted properties's offers
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* ── Main content ── */}
      {/* Background stretches full width; inner box owns the padding */}
      <Box sx={{ minHeight: "calc(100vh - 450px)", backgroundColor: pageBg, transition: "background-color 0.3s ease" }}>
      <Box
        sx={{
          padding: { xs: "16px 12px", sm: "40px 20px", md: "60px 24px" },
          display: "flex",
          flexDirection: { xs: "column", lg: "row" },
          gap: { xs: "16px", md: "20px" },
          alignItems: { xs: "stretch", lg: "flex-start" },
        }}
      >
        {/* Action buttons */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "row", lg: "column" },
            gap: { xs: "8px", sm: "12px" },
            flexShrink: 0,
            width: { xs: "100%", lg: "220px", xl: "280px" },
          }}
        >
          <Button variant="contained" sx={{ ...btnSx, backgroundColor: accent }}>Sell</Button>
          <Button variant="contained" sx={{ ...btnSx, backgroundColor: "#23a2bb" }}>Buy</Button>
          <Button
            variant="contained"
            sx={{ ...btnSx, backgroundColor: btnDarkBg, transition: "background-color 0.3s ease" }}
          >
            Exchange
          </Button>
        </Box>

        {/* Offers table — minWidth:0 lets it shrink properly in flex */}
        <Box sx={{ flex: 1, minWidth: 0, overflow: "auto" }}>
          <Table
            aria-label="simple table"
            sx={{
              borderCollapse: "unset",
              whiteSpace: "nowrap",
              borderRadius: "8px",
              border: `2px solid ${border}`,
              transition: "border-color 0.3s ease",
            }}
          >
            <TableHead sx={{ background: headBg, transition: "background 0.3s ease" }}>
              <TableRow
                sx={{
                  "& th": {
                    padding: { xs: "0px 2px", md: "0px 5px" },
                    borderRight: `2px solid ${border}`,
                  },
                  "& th:first-child": { borderTopLeftRadius: "8px" },
                  "& th:last-child": { borderRight: "0px", borderTopRightRadius: "8px" },
                }}
              >
                <TableCell align="center"><Text2>Offer ID</Text2></TableCell>
                <TableCell><Text2>Offer Token</Text2></TableCell>
                <TableCell><Text2>Buyer token</Text2></TableCell>
                <TableCell align="center"><Text2>Rate of Return</Text2></TableCell>
                <TableCell align="center"><Text2>offer Yield</Text2></TableCell>
                <TableCell align="center"><Text2>% Difference</Text2></TableCell>
                <TableCell align="center"><Text2>Official price</Text2></TableCell>
                <TableCell align="center"><Text2>Asked Price</Text2></TableCell>
                <TableCell align="center"><Text2>% Difference</Text2></TableCell>
                <TableCell align="center"><Text2>Stock</Text2></TableCell>
                <TableCell align="center"><Text2>Cart</Text2></TableCell>
                <TableCell align="center"><Text2>View</Text2></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow
                hover
                sx={{
                  cursor: "pointer",
                  "& td": { padding: { xs: "0px 2px", md: "0px 5px" }, borderRight: `2px solid ${border}` },
                  "& td:last-child": { borderRight: "0px" },
                }}
              >
                <TableCell align="center"><Text2>371</Text2></TableCell>
                <TableCell><Text2>Token 1</Text2></TableCell>
                <TableCell><Text2>USDC</Text2></TableCell>
                <TableCell align="center"><Text2>10%</Text2></TableCell>
                <TableCell align="center"><Text2>12%</Text2></TableCell>
                <TableCell align="center"><Text2>20%</Text2></TableCell>
                <TableCell align="center"><Text2>$51.35</Text2></TableCell>
                <TableCell align="center"><Text2>$60.00</Text2></TableCell>
                <TableCell align="center"><Text2>$16.85%</Text2></TableCell>
                <TableCell align="center"><Text2>12.28838</Text2></TableCell>
                <TableCell align="center">
                  <IconButton aria-label="delete" onClick={(e: any) => e.stopPropagation()}>
                    <ShoppingCartOutlinedIcon sx={{ fontSize: "24px", color: accent }} />
                  </IconButton>
                </TableCell>
                <TableCell align="center">
                  <IconButton aria-label="delete" onClick={(e: any) => { e.stopPropagation(); handleDetail(); }}>
                    <RemoveRedEyeOutlinedIcon sx={{ fontSize: "24px", color: accent }} />
                  </IconButton>
                </TableCell>
              </TableRow>
              <TableRow
                hover
                sx={{
                  cursor: "pointer",
                  "& td": { padding: { xs: "0px 2px", md: "0px 5px" }, borderRight: `2px solid ${border}` },
                  "& td:last-child": { borderRight: "0px" },
                }}
              >
                <TableCell align="center"><Text2>371</Text2></TableCell>
                <TableCell><Text2>Token 1</Text2></TableCell>
                <TableCell><Text2>USDC</Text2></TableCell>
                <TableCell align="center"><Text2>10%</Text2></TableCell>
                <TableCell align="center"><Text2>12%</Text2></TableCell>
                <TableCell align="center"><Text2>20%</Text2></TableCell>
                <TableCell align="center"><Text2>$51.35</Text2></TableCell>
                <TableCell align="center"><Text2>$60.00</Text2></TableCell>
                <TableCell align="center"><Text2>$16.85%</Text2></TableCell>
                <TableCell align="center"><Text2>12.28838</Text2></TableCell>
                <TableCell align="center">
                  <IconButton aria-label="delete" onClick={(e: any) => e.stopPropagation()}>
                    <ShoppingCartOutlinedIcon sx={{ fontSize: "24px", color: accent }} />
                  </IconButton>
                </TableCell>
                <TableCell align="center">
                  <IconButton aria-label="delete" onClick={(e: any) => { e.stopPropagation(); handleDetail(); }}>
                    <RemoveRedEyeOutlinedIcon sx={{ fontSize: "24px", color: accent }} />
                  </IconButton>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Box>
      </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;

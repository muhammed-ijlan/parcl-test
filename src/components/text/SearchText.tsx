import * as React from "react";
import { styled, alpha } from "@mui/material/styles";
import Box from "@mui/material/Box";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(to right, rgba(0,180,192,0.25), rgba(0,160,172,0.2))"
      : "linear-gradient(to right, #64aeb8, #64bdb7)",
  border: theme.palette.mode === "dark" ? "1px solid rgba(0,219,227,0.3)" : "none",
  borderRadius: "5px",
  height: "57px",
  width: "100%",
  transition: "background 0.3s ease, border-color 0.3s ease",
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  "& svg": {
    color: "white",
    width: "38px",
    height: "38px",
  },
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "white",
  width: "100%",
  height: "100%",
  fontSize: "24px",
  fontWeight: 400,
  lineHeight: "48px",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: "80px",
    transition: theme.transitions.create("width"),
    width: "100%",
    "&::placeholder": {
      color: "rgba(255,255,255,0.75)",
      opacity: 1,
    },
  },
}));

interface Props {
  search: string;
  handleSearch: (str: string) => void;
  handleKeyDown: (evt: any) => void;
}

const SearchBar = ({ search, handleSearch, handleKeyDown }: Props) => {
  return (
    <Search>
      <SearchIconWrapper>
        <SearchIcon />
      </SearchIconWrapper>
      <StyledInputBase
        placeholder="Search for articles…"
        inputProps={{ "aria-label": "search" }}
        value={search}
        onChange={(e: any) => handleSearch(e.target.value)}
        onKeyDown={(evt: any) => handleKeyDown(evt)}
      />
    </Search>
  );
};

export default SearchBar;

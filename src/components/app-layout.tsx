import { Search } from "@mui/icons-material";
import { AppBar, Avatar, Button, Divider, List, ListItem, ListItemButton, Stack, TextField, Toolbar, Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router";
import type { Category, Database } from "../types/types";

export function AppLayout() {
  const [categories, setCategories] = useState<Category[]>([]);

  // Escreve o dia de hoje no topo da página
  const today = new Date().toLocaleDateString("pt-br", { dateStyle: "full" });

  // Carrega as categorias
  useEffect(() => {
    async function loadCategories() {
      const response = await axios.get<Database>("database.json");
      setCategories(response.data.categories);
    }

    loadCategories();
  }, []);

  return (
    <div className="flex h-lvh w-full bg-gray-100">
      {/** SideBar */}
      <div className="flex flex-col w-48 h-dvh pt-4 text-white bg-green-600">
        <Avatar className="mx-auto mb-4 size-24" variant="square">
          ULF
        </Avatar>

        <Typography variant="h4" className="text-center" style={{ fontFamily: "Monotype corsiva" }}>
          Central Net
        </Typography>

        {/** Menu List */}
        <List>
          {categories.map((category) => {
            return (
              <ListItem disablePadding>
                <NavLink to={`/${category.id}`} className="w-full no-underline text-inherit">
                  {({ isActive }) => {
                    return <ListItemButton className={isActive ? "bg-gray-100 text-emerald-600" : ""}>{category.title}</ListItemButton>;
                  }}
                </NavLink>
              </ListItem>
            );
          })}
        </List>
      </div>

      {/** Content */}
      <div className="flex flex-col flex-1 overflow-y-auto">
        {/** Green Header */}
        <AppBar variant="outlined" position="static" className="max-h-20">
          <Toolbar className="min-h-12">
            <Typography>Hoje: {today}</Typography>
          </Toolbar>
        </AppBar>

        {/** Search Bar */}
        <Stack direction="row" className="p-4 bg-white" spacing={1}>
          <TextField size="small" label="Pesquisar" slotProps={{ input: { startAdornment: <Search className="text-gray-400 size-5" /> } }} />
          <Button size="small" variant="contained">
            Buscar
          </Button>
        </Stack>

        <Divider />

        {/** Content */}
        <Outlet />
      </div>
    </div>
  );
}

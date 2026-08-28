// Essa página foi criada apenas para registrar informações da versão antiga no arquivo JSON.

import { CloudUpload } from "@mui/icons-material";
import { Button, Card, CardContent, Container, FormControl, InputLabel, MenuItem, Select, Stack, TextField, Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState, type SubmitEvent } from "react";
import { api } from "../libraries/axios";
import type { Category, Database } from "../types/types";

export function AdminPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  const [categoryTitle, setCategoryTitle] = useState("");

  const [postTitle, setPostTitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [date, setDate] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState("");

  async function createCategory(event: SubmitEvent) {
    event.preventDefault();
    if (!categoryTitle) return;
    await api.post("/categories", { title: categoryTitle });
    alert("Categoria criada com sucesso!");
    setCategoryTitle("");
    return;
  }

  async function createPost(event: SubmitEvent) {
    event.preventDefault();
    return;
  }

  useEffect(() => {
    async function loadData() {
      const response = await axios.get<Database>("database.json");
      setCategories(response.data.categories);
    }
    loadData();
  }, []);

  return (
    <Container className="p-4">
      <Stack spacing={2}>
        <Card>
          <CardContent component={"form"} onSubmit={(event) => createCategory(event)}>
            <Stack spacing={1}>
              <Typography>Criar Categoria</Typography>
              <TextField required label="Título" onChange={(event) => setCategoryTitle(event.target.value)} />
              <Button type="submit" variant="contained">
                Criar
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Card>
          <CardContent component={"form"} onSubmit={(event) => createPost(event)}>
            <Stack spacing={1}>
              <Typography>Criar Post</Typography>
              <FormControl fullWidth>
                <InputLabel required id="category-label">
                  Categoria
                </InputLabel>
                <Select required labelId="category-label" label="Categoria">
                  {categories.map((category) => {
                    return (
                      <MenuItem key={category.id} value={category.id}>
                        {category.title}
                      </MenuItem>
                    );
                  })}
                </Select>
              </FormControl>
              <TextField type="date" label="Data" />
              <TextField required label="Título" />
              <TextField required multiline label="Conteúdo" rows={5} />
              <Button variant={file ? "contained" : "outlined"} component="label" startIcon={<CloudUpload />}>
                <input type="file" onChange={(event) => console.log(event.target.files)} className="hidden" />
                Adicionar arquivo
              </Button>
              <Button type="submit" variant="contained">
                Criar
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Container>
  );
}

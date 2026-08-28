import { Alert, Container, Stack, Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { PostCard } from "../components/post-card";
import type { Category, Database } from "../types/types";

export function CategoryPage() {
  const [category, setCategory] = useState<Category | null>(null);

  const { categoryId } = useParams();

  // Carrega a categoria e os posts
  useEffect(() => {
    async function loadCategories() {
      const response = await axios.get<Database>("database.json");
      const dbCategory = response.data.categories.find((item) => item.id === categoryId);
      if (!dbCategory) return;
      setCategory(dbCategory);
    }

    loadCategories();
  }, [categoryId]);

  if (!category) {
    return (
      <Container className="p-4">
        <Alert severity="error">Categoria não encontrada.</Alert>
      </Container>
    );
  }

  return (
    <Container className="flex flex-col flex-1 bg-gray-100 p-4 text-gray-800">
      <Typography className="mb-4" variant="h5">
        {category.title}
      </Typography>

      <Stack spacing={1}>
        {["a", "b"].map(() => {
          return <PostCard />;
        })}
      </Stack>
    </Container>
  );
}

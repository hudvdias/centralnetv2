import { Card, CardContent, Chip, Container, Stack, Typography } from "@mui/material";

export function Home() {
  return (
    <Container className="flex flex-col flex-1 bg-gray-100 p-4">
      <Typography className="mb-4" variant="h5">
        Informativo
      </Typography>

      <Stack spacing={1}>
        <Card>
          <CardContent>
            <Chip label="18/03/2029" size="small" />
            <Typography variant="h6" className="mt-4">
              Título
            </Typography>
            <Typography className="whitespace-pre-line mt-4">{`conteúdo com quebra de linha.\n\nDeveria funcionar...`}</Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Chip label="18/03/2029" size="small" />
            <Typography variant="h6" className="mt-4">
              Título
            </Typography>
            <Typography className="whitespace-pre-line mt-4">{`conteúdo com quebra de linha.\n\nDeveria funcionar...`}</Typography>
          </CardContent>
        </Card>
      </Stack>
    </Container>
  );
}

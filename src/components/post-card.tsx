import { Download, ExpandMore } from "@mui/icons-material";
import { Accordion, AccordionDetails, AccordionSummary, Button, Chip, Stack, Typography } from "@mui/material";

export function PostCard() {
  return (
    <Accordion defaultExpanded={false}>
      <AccordionSummary expandIcon={<ExpandMore />}>
        <Stack>
          <Chip size="small" label="29/03/1995" className="mb-2 text-xs w-max" />
          <Typography variant="h6">Título da informação</Typography>
        </Stack>
      </AccordionSummary>
      <AccordionDetails className="p-4 pt-0">
        <p className="whitespace-pre-line text-sm m-0">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.</p>
        <Button className="mt-4" size="small" variant="contained" startIcon={<Download />}>
          Baixar arquivo
        </Button>
      </AccordionDetails>
    </Accordion>
  );
}

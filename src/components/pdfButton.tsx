import { Button } from "@mui/material";
import { PictureAsPdf as PdfIcon } from "@mui/icons-material";

interface PdfButtonProps {
  url?: string;
  text?: string;
}

export const PdfButton: React.FC<PdfButtonProps> = ({
  url = "/resume.pdf",
  text = "View résumé",
}) => (
  <Button
    startIcon={<PdfIcon />}
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    variant="text"
  >
    {text}
  </Button>
);

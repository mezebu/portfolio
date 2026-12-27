import { useId } from "react";
import {
  Box,
  ButtonBase,
  Collapse,
  Container,
  Typography,
} from "@mui/material";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

import { StyledAccordion } from "./styles";
import { FlexAlignCenter } from "@/styles/globalStyles";

interface AccordionProps {
  pos: number;
  title: string;
  content: string;
  selected: boolean;
  setSelected: (pos: number | null) => void;
}

const Accordion = ({
  pos,
  title,
  content,
  selected,
  setSelected,
}: AccordionProps) => {
  const id = useId();

  return (
    <StyledAccordion>
      <Typography component="h4" variant="inherit">
        <ButtonBase
          id={`${id}-header`}
          aria-expanded={selected}
          aria-controls={selected ? `${id}-content` : undefined}
          onClick={() => setSelected(selected ? null : pos)}
          disableRipple
          sx={{
            width: "100%",
            py: { xs: 4, md: 5 },
            justifyContent: "space-between",
            textAlign: "left",
            font: "inherit",
            "&.Mui-focusVisible": {
              outline: "2px solid currentColor",
              outlineOffset: 4,
            },
          }}
        >
          <FlexAlignCenter component="span">
            <Typography
              component="span"
              sx={{ fontWeight: 600, mr: 4 }}
              variant="subtitle1"
            >
              {pos}
            </Typography>
            <Typography
              component="span"
              sx={{ fontWeight: 600, letterSpacing: 3 }}
              variant="button"
            >
              {title}
            </Typography>
          </FlexAlignCenter>
          {selected ? <RemoveRoundedIcon /> : <AddRoundedIcon />}
        </ButtonBase>
      </Typography>

      <Collapse in={selected} timeout={500} unmountOnExit>
        <Box
          id={`${id}-content`}
          role="region"
          aria-labelledby={`${id}-header`}
          sx={{ pb: { xs: 4, md: 5 }, pl: { xs: 3, sm: 2.5 } }}
        >
          <Container maxWidth="lg">
            <Typography sx={{ fontWeight: 500 }} variant="body2">
              {content}
            </Typography>
          </Container>
        </Box>
      </Collapse>
    </StyledAccordion>
  );
};

export default Accordion;

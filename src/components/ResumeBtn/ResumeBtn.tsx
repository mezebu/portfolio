import { Button } from "@mui/material";

import SlideUp from "@/components/FramerAnimations/SlideUp";
import { FlexCenter } from "@/styles/globalStyles";

const RESUME_URL =
  "https://drive.google.com/file/d/1j-4Ba07QaN2NC3-3rd4HyguNhmclEXM_/view?usp=drive_link";

const ResumeBtn = () => {
  return (
    <FlexCenter sx={{ my: 3, overflow: "hidden" }}>
      <SlideUp>
        <Button
          variant="contained"
          size="large"
          disableElevation
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            bgcolor: (theme) =>
              theme.palette.mode === "light"
                ? theme.palette.common.black
                : theme.palette.secondary.light,
            color: "common.white",
          }}
        >
          Resume
        </Button>
      </SlideUp>
    </FlexCenter>
  );
};

export default ResumeBtn;

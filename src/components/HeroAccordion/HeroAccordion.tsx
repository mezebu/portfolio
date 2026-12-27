import { ListItem, ListItemAvatar, ListItemText } from "@mui/material";
import { List, Typography } from "@mui/material";
import Image from "next/image";

import { computer, iphone } from "@/assets";
import { StyledDivider } from "./styles";
import AnimateDivider from "@/components/FramerAnimations/AnimateDivider";

const HeroAccordion = () => {
  return (
    <List sx={{ width: "100%", maxWidth: 500, py: 5 }}>
      <AnimateDivider delay={1.8}>
        <StyledDivider />
      </AnimateDivider>

      <ListItem sx={{ py: 3 }}>
        <ListItemAvatar sx={{ width: 56, flexShrink: 0 }}>
          <Image
            src={computer}
            alt="ecommerce-illustration"
            sizes="56px"
            style={{ width: "100%", height: "auto" }}
          />
        </ListItemAvatar>
        <ListItemText
          primary={
            <Typography variant="subtitle2" sx={{ px: 2, fontWeight: 600 }}>
              I build clean and simple websites with unique designs.
            </Typography>
          }
        />
        <ListItemText
          primary={
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
              }}
            >
              01
            </Typography>
          }
        />
      </ListItem>
      <AnimateDivider delay={2.2}>
        <StyledDivider />
      </AnimateDivider>
      <ListItem sx={{ py: 3 }}>
        <ListItemAvatar sx={{ width: 56, flexShrink: 0 }}>
          <Image
            src={iphone}
            alt="ecommerce-illustration"
            sizes="56px"
            style={{ width: "100%", height: "auto" }}
          />
        </ListItemAvatar>

        <ListItemText
          primary={
            <Typography variant="subtitle2" sx={{ px: 2, fontWeight: 600 }}>
              Responsive and mobile-first approach.
            </Typography>
          }
        />
        <ListItemText
          primary={
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
              }}
            >
              02
            </Typography>
          }
        />
      </ListItem>
    </List>
  );
};

export default HeroAccordion;

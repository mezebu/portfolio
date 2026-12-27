import Box from "@mui/material/Box";
import SpeedDial from "@mui/material/SpeedDial";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import SpeedDialAction from "@mui/material/SpeedDialAction";
import GitHubIcon from "@mui/icons-material/GitHub";
import PublicIcon from "@mui/icons-material/Public";
import type { Project } from "@/data/projects";

export default function BasicSpeedDial({
  title,
  code,
  link,
}: Pick<Project, "title" | "code" | "link">) {
  const newTab = { target: "_blank", rel: "noopener noreferrer" };
  const actions = [
    {
      name: "Live",
      icon: <PublicIcon />,
      linkProps: { href: link, ...newTab },
    },
    {
      name: "Code",
      icon: <GitHubIcon />,
      linkProps: { href: code, ...newTab },
    },
  ];

  return (
    <Box sx={{ height: 60, transform: "translateZ(0px)", flexGrow: 1 }}>
      <SpeedDial
        ariaLabel={`${title} links`}
        sx={{ position: "absolute", bottom: 16, right: 16 }}
        icon={<SpeedDialIcon />}
      >
        {actions.map(({ name, icon, linkProps }) => (
          <SpeedDialAction
            key={name}
            icon={icon}
            slotProps={{
              tooltip: { title: name },
              fab: linkProps,
            }}
          />
        ))}
      </SpeedDial>
    </Box>
  );
}

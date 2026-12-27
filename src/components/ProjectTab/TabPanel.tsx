import type { ReactNode } from "react";
import Box from "@mui/material/Box";

interface TabPanelProps {
  children: ReactNode;
  index: number;
  value: number;
  /** Unique per tab group, so that ids never clash on the page */
  idPrefix: string;
}

/** Props that link a Tab to its TabPanel for assistive technology */
export const tabProps = (idPrefix: string, index: number) => ({
  id: `${idPrefix}-tab-${index}`,
  "aria-controls": `${idPrefix}-tabpanel-${index}`,
});

const TabPanel = ({ children, value, index, idPrefix }: TabPanelProps) => {
  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      id={`${idPrefix}-tabpanel-${index}`}
      aria-labelledby={`${idPrefix}-tab-${index}`}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </Box>
  );
};

export default TabPanel;

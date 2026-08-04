import { Box, IconButton, type BoxProps } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";

export interface SocialLink {
  Icon: SvgIconComponent;
  url: string;
  ariaLabel: string;
}

interface SocialProps {
  socialList: SocialLink[];
}

export const Socials: React.FC<BoxProps & SocialProps> = ({
  socialList,
  className,
  ...props
}) => {
  return (
    <Box {...props} className={className ? className : "flex gap-2"}>
      {socialList.map(({ Icon, url, ariaLabel }) => (
        <IconButton
          key={ariaLabel}
          aria-label={ariaLabel}
          href={url}
          target="_blank"
        >
          <Icon />
        </IconButton>
      ))}
    </Box>
  );
};

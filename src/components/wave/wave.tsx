import type { SvgIconProps } from "@mui/material";
import "./wave.css";
import WavingHandIcon from "@mui/icons-material/WavingHand";

const WaveIcon: React.FC<SvgIconProps> = ({ ...props }) => {
  const { className, fontSize, ...rest } = props;

  return (
    <WavingHandIcon
      {...rest}
      fontSize={fontSize ?? "inherit"}
      className={className ? className + " wave-icon" : "wave-icon"}
    />
  );
};

export default WaveIcon;

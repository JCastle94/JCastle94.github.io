import type { SvgIconProps } from "@mui/material";
import "./wave.css";
import WavingHandIcon from "@mui/icons-material/WavingHand";

const WaveIcon: React.FC<SvgIconProps> = ({ ...props }) => {
  return (
    <WavingHandIcon
      {...props}
      fontSize={props.fontSize ?? "inherit"}
      className={props.className ? props.className + " wave-icon" : "wave-icon"}
    />
  );
};

export default WaveIcon;

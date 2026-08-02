
import './wave.css';
import WavingHandIcon from '@mui/icons-material/WavingHand';

const WaveIcon = ({ ...props}) => {
  return (
    <WavingHandIcon {...props} fontSize='inherit' className='wave-icon'/>
  );
};

export default WaveIcon;
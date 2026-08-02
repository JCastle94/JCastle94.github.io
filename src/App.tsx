import './App.css'
import { IconButton, Typography } from '@mui/material'
import WaveIcon from './components/wave/wave'
import { GitHub, LinkedIn } from '@mui/icons-material'

export const App: React.FC = () => {

  return (
    <>
      <section style={{
        justifyContent: 'center'
      }}>
        <div>
          <Typography  variant="h2">Hello! <WaveIcon/></Typography>
          <Typography variant="h2">My name is Jaden Castle</Typography>
          <Typography variant="h3">
            I am a Full Stack Software Developer
          </Typography>
        </div>
      </section>

      <section id="next-steps">
        <div id="social">
          <Typography variant='h4'>Connect</Typography>
          <ul>
            <li>
              <IconButton aria-label="github" href="https://github.com/JCastle94" target="_blank">
                <GitHub/>
              </IconButton>
            </li>
            <li>
              <IconButton color="default" aria-label="LinkedIn" href="https://www.linkedin.com/in/jaden-castle-a6483aa4/" target="_blank">
                <LinkedIn />
              </IconButton>
            </li>
          </ul>
        </div>
      </section>

      <section id="spacer"></section>
    </>
  )
}

export default App

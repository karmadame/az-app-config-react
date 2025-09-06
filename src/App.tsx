import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import useAzConfigFeatureFlag from './hooks/azConfigFeatureFlags';

function App() {
  const [count, setCount] = useState(0);
  const  {isEnabled: featureExampleIsEnabled} = useAzConfigFeatureFlag('FeatureExample');

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
        <br></br>
        <p>
          {
            featureExampleIsEnabled? <>Feature Flag de ejemplo ON</>: <>Feature Flag de ejemplo OFF</>
          }
      
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App

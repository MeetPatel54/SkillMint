import { RouterProvider } from 'react-router-dom'
import { router } from './app.routes.jsx'
import { SkillMintProvider } from './context/skillmint-context.jsx'

function App() {
  return (
    <SkillMintProvider>
      <RouterProvider router={router} />
    </SkillMintProvider>
  )
}

export default App

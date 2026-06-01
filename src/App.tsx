import { Button } from './components/Button'

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-lg gap-xl">
      <div className="bg-surface-base p-lg rounded-md shadow-card w-full max-w-sm text-center">
        <h1 className="font-heading text-brand-primary font-bold mb-md">
          SMARTVANTAGE
        </h1>
        <p className="text-ui-muted text-sm mb-lg">
          Gestão Inteligente de Riscos Financeiros.
        </p>
        
        <div className="flex flex-col gap-md">
          <Button variant="primary">Entrar</Button>
          <Button variant="ghost">Acessar por Biometria</Button>
          <Button variant="danger">Notificar Risco</Button>
        </div>
      </div>
    </div>
  )
}

export default App

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import cartridgeConnector from './lib/cartridgeController'
import { StarknetConfig, voyager } from '@starknet-react/core'
import { RpcProvider } from 'starknet'
import { sepolia } from '@starknet-react/chains'
import { Toaster } from 'sonner'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('React root not found')

const root = createRoot(rootElement as HTMLElement)

const main = async () => {
  return (
    <StrictMode>
      <StarknetConfig
        chains={[sepolia]}
        provider={() => new RpcProvider({ nodeUrl: import.meta.env.VITE_PUBLIC_RPC_URL })}
        connectors={[cartridgeConnector]}
        explorer={voyager}
        autoConnect
      >
        <App />
        <Toaster richColors position='bottom-right' closeButton />
      </StarknetConfig>
    </StrictMode>
  )
}

root.render(await main())

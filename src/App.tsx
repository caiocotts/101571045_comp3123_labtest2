import './App.css'
import { AlbumList } from './components'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } })
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AlbumList />
    </QueryClientProvider>
  )
}

export default App

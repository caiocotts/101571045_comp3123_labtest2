import './App.css'
import { MainScreen } from './components'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } })

const theme = createTheme({
  palette: {
    mode: 'dark',
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        <MainScreen />
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export default App

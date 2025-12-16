import { MainPage } from "./pages/MainPage"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

function App() {
  const client = new QueryClient();
  return (
    <QueryClientProvider client={client}>
      <MainPage />
    </QueryClientProvider>
  )
}

export default App

import "./App.css";
import { Provider } from "./components/ui/provider"

import {
  Header,
  MainContent,
  ProductSection,
  Footer,
  FAQ
} from './components/LandingPage'

function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <Provider>
        <FAQ />
      </Provider>
      <Footer />
    </div>
  );
}

export default App;

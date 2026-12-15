import { ErrorBoundary } from 'react-error-boundary';
import Products from './components/Products';
import './App.css';

const App = () => (
  <ErrorBoundary
    fallbackRender={({ resetErrorBoundary }) => (
      <section className="app-error" role="alert">
        <h1>Something went wrong</h1>
        <p>We couldn't display the products. Please try again.</p>
        <button className="app-error__button" onClick={resetErrorBoundary} type="button">
          Try again
        </button>
      </section>
    )}
  >
    <main>
      <Products />
    </main>
  </ErrorBoundary>
);

export default App;

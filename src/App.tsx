import { Builder } from './components/Builder';
import { ReviewPanel } from './components/ReviewPanel';

export default function App() {
  return (
    <main className="layout">
      <h1 className="page-title">Let’s get started!</h1>
      <Builder />
      <ReviewPanel />
    </main>
  );
}

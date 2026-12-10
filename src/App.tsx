import { Suspense, lazy } from 'react';

import { Route, Routes } from 'react-router-dom';

import Home from './pages/Home';
import Error from './pages/Error';
import Navbar from './elements/Navbar';
import Loader from './elements/Loader';
import { Toaster } from './components/ui/toaster';

const Compiler = lazy(() => import('./pages/Compiler'));

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="compiler"
          element={
            <Suspense fallback={<Loader />}>
              <Compiler />
            </Suspense>
          }
        />
        <Route path="*" element={<Error />} />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;

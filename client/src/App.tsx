import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from 'react-router-dom';
import Home from './pages/Home';
import AnimeDetails from './pages/AnimeDetails';
import Forum from './pages/Forum';
import RootLayout from './layout/RootLayout';

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path='details' element={<AnimeDetails />} />
        <Route path='forum' element={<Forum />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
};

export default App;

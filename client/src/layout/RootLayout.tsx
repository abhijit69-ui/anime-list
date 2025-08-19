import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const RootLayout = () => {
  return (
    <div className='bg-dark-500 h-screen'>
      <Navbar />
      <div className='text-center'>
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;

import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <nav className='flex justify-between items-center px-4 py-2 text-foreground'>
      <span className='font-bold text-xl'>AniKura</span>

      <ul className='flex gap-6 relative'>
        <Link to='/' className='hover:text-accent cursor-pointer'>
          Home
        </Link>

        {/* Search with tooltip */}
        <li
          className='relative'
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <span className='cursor-pointer hover:text-accent'>Search</span>

          {showTooltip && (
            <div className='absolute left-0 mt-2 w-40 bg-popover shadow-lg rounded-md p-2 z-50'>
              <Link
                to='/search/anime'
                className='block px-3 py-1 hover:bg-accent rounded'
              >
                Search Anime
              </Link>
              <Link
                to='/search/manga'
                className='block px-3 py-1 hover:bg-accent rounded'
              >
                Search Manga
              </Link>
            </div>
          )}
        </li>

        <Link to='/forum' className='hover:text-accent cursor-pointer'>
          Forum
        </Link>
      </ul>

      <div className='flex gap-2'>
        <button className='border border-transparent hover:border-muted-foreground px-2 py-1 rounded'>
          Log In
        </button>
        <button className='bg-accent px-2 py-1 rounded'>Sign Up</button>
      </div>
    </nav>
  );
};

export default Navbar;

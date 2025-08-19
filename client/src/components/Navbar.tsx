import { NavLink } from 'react-router-dom';
import { BookOpen, Play, ChevronDown } from 'lucide-react';
import Button from './UI/Button';

const Navbar = () => {
  return (
    <nav className='flex justify-between items-center px-24 py-4 text-foreground'>
      <span className='font-bold text-xl'>AniKura</span>

      <ul className='flex gap-8 relative text-sm'>
        <NavLink
          to='/'
          className={({ isActive }) =>
            `cursor-pointer hover:text-accent ${isActive ? 'text-accent' : ''}`
          }
        >
          <li>Home</li>
        </NavLink>

        {/* Search with tooltip */}
        <li className='relative group/link'>
          <span className='cursor-pointer hover:text-accent flex'>
            Search
            <ChevronDown className='w-5 mt-[0.6px] group-hover/link:rotate-180 duration-200' />
          </span>
          <div
            className='absolute -left-1/2 top-full mt-2 w-40 rounded-lg bg-border
          opacity-0 invisible scale-95
          group-hover/link:opacity-100 group-hover/link:visible group-hover/link:scale-100 transition-all duration-200 origin-top
          '
          >
            <div className='flex flex-col p-2'>
              <NavLink
                to='/'
                className='flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent/10 hover:text-accent transition'
              >
                <Play className='w-4 h-4' />
                Anime
              </NavLink>
              <NavLink
                to='/'
                className='flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent/10 hover:text-accent transition'
              >
                <BookOpen className='w-4 h-4' />
                Manga
              </NavLink>
            </div>
          </div>
        </li>

        <NavLink
          to='/forum'
          className={({ isActive }) =>
            `cursor-pointer hover:text-accent ${isActive ? 'text-accent' : ''}`
          }
        >
          <li>Forum</li>
        </NavLink>
      </ul>

      <div className='flex gap-2'>
        <Button
          label='Log In'
          variant='secondary'
          onClick={() => console.log('')}
        />
        <Button
          label='Sign Up'
          variant='primary'
          onClick={() => console.log('')}
        />
      </div>
    </nav>
  );
};

export default Navbar;

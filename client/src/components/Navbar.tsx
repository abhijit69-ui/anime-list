import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  Play,
  ChevronDown,
  Menu,
  X,
  MessageCircle,
  Users,
  Search,
  UserPlus,
  LogIn,
} from 'lucide-react';
import Button from './UI/Button';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const modalItems = [
    { to: '/forum', icon: MessageCircle, label: 'Forum' },
    { to: '/social', icon: Users, label: 'Social' },
    { to: '/search', icon: Search, label: 'Search' },
    { to: '/login', icon: UserPlus, label: 'Sign Up' },
    { to: '/login', icon: LogIn, label: 'Log In' },
  ];

  return (
    <header>
      <nav className='lg:flex justify-between items-center max-w-screen mx-auto px-6 lg:px-12 xl:px-24 py-4 text-foreground hidden'>
        <span className='font-bold text-xl'>AniKura</span>

        <ul className='flex gap-8 relative text-sm'>
          <li>
            <NavLink
              to='/'
              className={({ isActive }) =>
                `cursor-pointer hover:text-accent ${
                  isActive ? 'text-accent' : ''
                }`
              }
            >
              Home
            </NavLink>
          </li>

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

          <li>
            <NavLink
              to='/forum'
              className={({ isActive }) =>
                `cursor-pointer hover:text-accent ${
                  isActive ? 'text-accent' : ''
                }`
              }
            >
              Forum
            </NavLink>
          </li>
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

      {/* hamburger Button */}
      {!isOpen && (
        <div className='fixed bottom-6 right-6 z-50'>
          <button
            className='cursor-pointer bg-border p-[1px] rounded lg:hidden'
            onClick={() => setIsOpen(true)}
          >
            <Menu className='text-foreground h-10 w-10' />
          </button>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className='fixed bottom-6 right-6 z-50 bg-border p-6 rounded-xl shadow-lg'
          >
            <div className='grid grid-cols-3 gap-6 text-shadow-muted-foreground'>
              {modalItems.map(({ to, icon: Icon, label }) => (
                <NavLink
                  key={label}
                  to={to}
                  className='flex flex-col items-center gap-2 hover:text-foreground'
                >
                  <Icon className='h-7 w-7' />
                  <span className='text-xs'>{label}</span>
                </NavLink>
              ))}
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className='flex flex-col items-center gap-2 hover:text-foreground'
              >
                <X className='h-7 w-7' />
                <span className='text-xs'>Close</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

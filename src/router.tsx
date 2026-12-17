import { createBrowserRouter } from 'react-router';

export const router = createBrowserRouter([
  {
    path: '/',
    lazy: async () => {
      const { Home } = await import('@/pages/home-page');
      return { Component: Home };
    },
  },
  {
    path: '/login',
    lazy: async () => {
      const { Login } = await import('@/pages/login');
      return { Component: Login };
    },
  },
  {
    path: '/signup',
    lazy: async () => {
      const { Signup } = await import('@/pages/signup');
      return { Component: Signup };
    },
  },
  {
    path: '/memory',
    lazy: async () => {
      const { Memory } = await import('@/pages/memory');
      return { Component: Memory };
    },
  },
  {
    path: '/speed',
    lazy: async () => {
      const { Speed } = await import('@/pages/speed');
      return { Component: Speed };
    },
  },
  {
    path: '/analytical',
    lazy: async () => {
      const { Analytical } = await import('@/pages/analytical');
      return { Component: Analytical };
    },
  },
  {
    path: '/logical',
    lazy: async () => {
      const { Logical } = await import('@/pages/logical');
      return { Component: Logical };
    },
  },
  {
    path: '/pingpong',
    lazy: async () => {
      const { Pingpong } = await import('@/pages/pingpong');
      return { Component: Pingpong };
    },
  },
  {
    path: '/story',
    lazy: async () => {
      const { Story } = await import('@/pages/story');
      return { Component: Story };
    },
  },
  {
    path: '/puzzle',
    lazy: async () => {
      const { Puzzle } = await import('@/pages/puzzle');
      return { Component: Puzzle };
    },
  },
  {
    path: '*',
    lazy: async () => {
      const { NotFound } = await import('@/pages/not-found-page');
      return { Component: NotFound };
    },
  },
]);

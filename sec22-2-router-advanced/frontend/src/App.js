import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import EditEventPage from './Pages/EditEvent';
import ErrorPage from './Pages/Error';
import EventDetailPage from './Pages/EventDetail';
import EventsPage from './Pages/Events';
import EventsRootLayout from './Pages/EventsRoot';
import HomePage from './Pages/Home';
import NewEventPage from './Pages/NewEvent';
import RootLayout from './Pages/Root';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'events',
        element: <EventsRootLayout />,
        children: [
          { index: true, element: <EventsPage /> },
          { path: ':eventId', element: <EventDetailPage /> },
          { path: 'new', element: <NewEventPage /> },
          { path: ':eventId/edit', element: <EditEventPage /> },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;

import { Toaster } from 'sonner';
import { AppRouter } from "./app-router";


export const App = () => {
  return (
    <>
      <AppRouter />
      <Toaster />
    </>
  );
};

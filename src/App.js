import React, { useEffect, useState } from 'react';
import Layout from './containers/Layout/Layout';
import PokeBuilder from './containers/PokeBuilder/PokeBuilder';
import { Route, Routes, useLocation, Navigate } from 'react-router-dom';
import CheckOut from './containers/CheckOut/CheckOut';
import Orders from './containers/Orders/Orders';
import Auth from './containers/Auth/Auth';
import Logout from './containers/Auth/Logout/Logout';
import { useSelector, useDispatch } from 'react-redux';
import *  as actions from './store/actions/index';
import Cursor from './components/UI/Cursor/Cursor';
import { AnimatePresence } from 'framer-motion';


// Wrapper component to handle routing with hooks
const AppRoutes = ({ isAuthenticated, smallScreen }) => {
  const location = useLocation();
  
  let routes = (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={<PokeBuilder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );

  //paths after log in
  if (isAuthenticated) {
    routes = (
      <Routes>
        <Route path="/logout" element={<Logout />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={<PokeBuilder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  //only load custom cursor on large screen
  let page = (
    <div>
      <Cursor />
      <Layout>
        {routes}
      </Layout>
    </div>);
  if (smallScreen) {
    page = <div>
      <Layout>
        {routes}
      </Layout>
    </div>
  }
  return <div>{page}</div>;
};

const App = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(state => state.auth.token !== null);
  const [smallScreen, setSmallScreen] = useState(window.matchMedia('(max-device-width: 480px)').matches);

  useEffect(() => {
    dispatch(actions.authCheckState());
    
    const updateDimensions = () => {
      if (window.matchMedia('(max-device-width: 480px)').matches) {
        setSmallScreen(true);
      } else {
        setSmallScreen(false);
      }
    };

    window.addEventListener('resize', updateDimensions);
    
    // Cleanup function
    return () => {
      window.removeEventListener('resize', updateDimensions);
    };
  }, [dispatch]);

  return (
    <AppRoutes 
      isAuthenticated={isAuthenticated} 
      smallScreen={smallScreen} 
    />
  );
};

export default App;

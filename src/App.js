import React, { Component } from 'react';
import Layout from './containers/Layout/Layout';
import PokeBuilder from './containers/PokeBuilder/PokeBuilder';
import { Route, Routes, useLocation, Navigate } from 'react-router-dom';
import CheckOut from './containers/CheckOut/CheckOut';
import Orders from './containers/Orders/Orders';
import Auth from './containers/Auth/Auth';
import Logout from './containers/Auth/Logout/Logout';
import { connect } from 'react-redux';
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

class App extends Component {

  componentDidMount() {
    this.props.onTryAutoSignup();
    window.addEventListener('resize', this.updateDimensions);
  }

  state = { smallScreen: window.matchMedia('(max-device-width: 480px)').matches };

  updateDimensions = () => {
    if (window.matchMedia('(max-device-width: 480px)').matches) {
      this.setState({ smallScreen: true });
    }
    else {
      this.setState({ smallScreen: false });
    }
  }

  render() {
    return (
      <AppRoutes 
        isAuthenticated={this.props.isAuthenticated} 
        smallScreen={this.state.smallScreen} 
      />
    );
  }
}

const mapStateToProps = state => {
  return {
    isAuthenticated: state.auth.token !== null
  };
}


const mapDispatchToProps = dispatch => {
  return {
    onTryAutoSignup: () => dispatch(actions.authCheckState())
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(App);

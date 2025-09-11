import React, { useState } from 'react';
import Auxilliary from '../../hoc/Auxilliary';
import classes from './Layout.module.css';
import Toolbar from '../../components/Navigation/Toolbar/Toolbar';
import SideDrawer from '../../components/Navigation/SideDrawer/SideDrawer';
import { useSelector } from 'react-redux';

const Layout = ({ children }) => {
    const isAuthenticated = useSelector(state => state.auth.token !== null);
    const [showSideDrawer, setShowSideDrawer] = useState(false);

    const closeSideDrawerHandler = () => {
        setShowSideDrawer(false);
    };

    const toggleSideDrawerHandler = () => {
        setShowSideDrawer(prevState => !prevState);
    };

    return (
        <Auxilliary>
            <div>
                <Toolbar
                    isAuth={isAuthenticated}
                    menuClicked={toggleSideDrawerHandler} />
                <SideDrawer
                    isAuth={isAuthenticated}
                    open={showSideDrawer} 
                    closed={closeSideDrawerHandler} />
            </div>
            <main className={classes.Content}>
                {children}
            </main>
        </Auxilliary>
    );
};

export default Layout;
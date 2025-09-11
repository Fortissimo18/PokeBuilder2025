import React, { useEffect } from 'react';
import Order from '../../components/Order/Order';
import axios from '../../axios-orders';
import withErrorHandler from '../../hoc/withErrorHandler/withErrorHandler';
import * as actions from '../../store/actions/index';
import { useSelector, useDispatch } from 'react-redux';
import Spinner from '../../components/UI/Spinner/Spinner';
import classes from './Orders.module.css';

const Orders = () => {
    const dispatch = useDispatch();
    const orders = useSelector(state => state.order.orders);
    const loading = useSelector(state => state.order.loading);
    const token = useSelector(state => state.auth.token);
    const userId = useSelector(state => state.auth.userId);

    useEffect(() => {
        dispatch(actions.fetchOrders(token, userId));
    }, [dispatch, token, userId]);

    let ordersDisplay = null;

    if (window.visualViewport.width <= 480) {
        ordersDisplay = <Spinner displaytop='25vh' displayleft='40vw' />
    }
    else {
        ordersDisplay = <Spinner displaytop='33vh' displayleft='46%' />
    }

    if (!loading) {
        ordersDisplay = orders.map(order => (
            <Order
                key={order.id}
                ingredients={order.ingredients}
                price={order.price} />
        ))
    }
    if (orders.length === 0) {
        ordersDisplay = <div className={classes.NoOrder}><h1>Enjoy your first order with us now!</h1></div>
    }
    return (
        <div >
            <div className={classes.OrdersBG}></div>
            <div className={classes.Orders}>{ordersDisplay}</div>
        </div>);
};

export default withErrorHandler(Orders, axios);
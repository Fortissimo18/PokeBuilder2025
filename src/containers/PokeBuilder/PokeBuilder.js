import React, { useState, useEffect, useCallback } from 'react';
import Auxilliary from '../../hoc/Auxilliary';
import Poke from '../../components/Poke/Poke';
import Modal from '../../components/UI/Modal/Modal';
import OrderSummary from '../../components/Poke/OrderSummary/OrderSummary';
import axios from '../../axios-orders';
import Spinner from '../../components/UI/Spinner/Spinner';
import withErrorHandler from '../../hoc/withErrorHandler/withErrorHandler';
import { useSelector, useDispatch } from 'react-redux';
import * as actions from '../../store/actions/index';
import classes from './PokeBuilder.module.css';
import Carousel from '../Carousel/Carousel';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const PokeBuilder = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [purchasing, setPurchasing] = useState(false);
    
    const ings = useSelector(state => state.pokeBuilder.ingredients);
    const price = useSelector(state => state.pokeBuilder.totalPrice);
    const error = useSelector(state => state.pokeBuilder.error);
    const isAuthenticated = useSelector(state => state.auth.token !== null);

    useEffect(() => {
        dispatch(actions.initIngredients());
    }, [dispatch]);

    const purchasingHandler = useCallback(() => {
        if (isAuthenticated) {
            setPurchasing(true);
        } else {
            dispatch(actions.setAuthRedirectPath('/checkout'));
            navigate('/auth');
        }
    }, [isAuthenticated, dispatch, navigate]);

    const purchaseCancelHandler = useCallback(() => {
        setPurchasing(false);
    }, []);

    const purchaseContinueHandler = useCallback(() => {
        dispatch(actions.purchaseInit());
        navigate('/checkout');
    }, [dispatch, navigate]);

    const updatePurchaseState = useCallback((ingredients) => {
        const sum = Object.keys(ingredients)
            .map(igKey => {
                return ingredients[igKey];
            })
            .reduce((sum, el) => {
                return sum + el;
            }, 0);
        return sum > 0;
    }, []);


    //if ingredients cannot be loaded
    const disableInfo = {
        ...ings
    };
    for (let key in disableInfo) {
        disableInfo[key] = disableInfo[key] <= 0;
    }

    let orderSummary = null;
    let poke = null;
    if (error) {
        poke = <p>Ingredients cannot be loaded</p>
    }
    else {
        if (window.visualViewport.width <= 480) {
            poke = <Spinner displaytop='25vh' displayleft='40vw' />
        }
        else {
            poke = <Spinner displaytop='33vh' displayleft='48vw' />
        }
    }

    if (ings) {
        poke = (<Auxilliary>
            <motion.div
                initial={{
                    opacity: 0
                }}
                animate={{ opacity: 1, transition: { duration: 1, delay: 0.5 } }}
                exit={{ opacity: 0, transition: { delay: 0 } }} className={classes.PokeBuilder}>

                {window.innerWidth <= 480 ? <h1 className={classes.Neon}>Build Your Own Bowl</h1> : null}

                <div className={classes.Left}> <Poke ingredients={ings} /></div>
                <div className={classes.Right}>
                    {window.innerWidth <= 480 ? null : <h1 className={classes.Neon}>Build Your Own Bowl</h1>}

                    <Carousel
                        isAuth={isAuthenticated}
                        ingredientAdded={(ingName) => dispatch(actions.addIngredient(ingName))}
                        ingredientRemoved={(ingName) => dispatch(actions.removeIngredient(ingName))}
                        ingredientsReset={(ingNames) => dispatch(actions.resetIngredients(ingNames))}
                        totalPrice={price}
                        purchasable={updatePurchaseState(ings)}
                        ordered={purchasingHandler}
                        disable={disableInfo}
                        ings={ings} />
                </div>
            </motion.div>
        </Auxilliary>);

        orderSummary = <OrderSummary
            price={price.toFixed(2)}
            ingredients={ings}
            purchaseCancelled={purchaseCancelHandler}
            purchaseContinued={purchaseContinueHandler} />
    }

    if (ings === null) {
        if (window.visualViewport.width <= 480) {
            orderSummary = <Spinner displaytop='25vh' displayleft='40vw' />
        }
        else {
            orderSummary = <Spinner displaytop='33vh' displayleft='48vw' />
        }
    }

    return (
        <Auxilliary>
            <motion.div
                initial={{
                    opacity: 0,
                    x: -500,
                    scale: 2,
                    backgroundColor: 'whitesmoke'
                }}
                animate={{ opacity: 1, x: 0, scale: 1, backgroundColor: 'whitesmoke' }}
                transition={{ ease: [0.43, 0.13, 0.23, 0.96], duration: 0.5 }}
                exit={{ opacity: 0.4, x: -500, scale: 2, backgroundColor: 'whitesmoke', transition: { ease: [0.43, 0.13, 0.23, 0.96], duration: 0.5, delay: 1 } }}
                className={classes.PokeBG}>
            </motion.div>
            <Modal
                show={purchasing}
                modalClosed={purchaseCancelHandler}>
                {orderSummary}
            </Modal>

            {poke}

        </Auxilliary>
    );
};

export default withErrorHandler(PokeBuilder, axios);
import React from 'react';
import classes from './OrderSummary.module.css'

//order preview popup
const OrderSummary = ({ ingredients, price, purchaseContinued, purchaseCancelled }) => {
    const ingredientSummary = Object.keys(ingredients)
        .map(igKey => {
            if (ingredients[igKey] !== 0) {
                return <li key={igKey}>
                    <span style={{ textTransform: 'capitalize' }}>
                        {igKey}
                    </span>
                    : {ingredients[igKey]}</li>
            }
            else {
                return <div key={igKey}/>;
            }
        });

    return (
        <div id="summary" className={classes.OrderSummary}>
            <h1>Your Order: </h1>
            <ul className={classes.List}>
                {ingredientSummary}
            </ul>
            <p><strong>Total Price: {price}</strong></p>
            <p></p>
            <p>Continue to Checkout?</p>
            <button className={classes.ContinueButton} onClick={purchaseContinued}>Continue</button>
            <button className={classes.CancelButton} onClick={purchaseCancelled}>Cancel</button>
        </div>
    );
};

export default OrderSummary;
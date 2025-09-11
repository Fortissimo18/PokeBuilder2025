import React, { useState, useCallback } from 'react';
import axios from '../../../axios-orders';
import Spinner from '../../../components/UI/Spinner/Spinner';
import { useSelector, useDispatch } from 'react-redux';
import withErrorHandler from '../../../hoc/withErrorHandler/withErrorHandler';
import * as actions from '../../../store/actions/index';
import { checkValidity } from '../../../shared/utility';
import classes from './ContactData.module.css';
import Input from '../../../components/UI/Input/Input';
import Auxilliary from '../../../hoc/Auxilliary';


const ContactData = () => {
    const dispatch = useDispatch();
    const ings = useSelector(state => state.pokeBuilder.ingredients);
    const price = useSelector(state => state.pokeBuilder.totalPrice);
    const loading = useSelector(state => state.order.loading);
    const token = useSelector(state => state.auth.token);
    const userId = useSelector(state => state.auth.userId);

    const [orderForm, setOrderForm] = useState({
        name: {
            elementType: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'Your Name'
            },
            value: '',
            validation: {
                required: true
            },
            validity: { value: false, errorMessage: null },
            touched: false
        },
        street: {
            elementType: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'Street',
            },
            value: '',
            validation: {
                required: true
            },
            validity: { value: false, errorMessage: null },
            touched: false
        },
        postcode: {
            elementType: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'Postcode'
            },
            value: '',
            validation: {
                required: true,
                minLength: 4,
                maxLength: 4,
                isNumeric: true
            },
            validity: { value: false, errorMessage: null },
            touched: false
        },
        phone: {
            elementType: 'input',
            elementConfig: {
                type: 'text',
                placeholder: 'Phone Number'
            },
            value: '',
            validation: {
                required: true,
                minLength: 10,
                maxLength: 10,
                isNumeric: true
            },
            validity: { value: false, errorMessage: null },
            touched: false
        },
    });
    const [formValidity, setFormValidity] = useState(false);


    const orderHandler = useCallback((event) => {
        event.preventDefault(); //prevent page reload
        const formData = {};
        for (let formElementIdentifier in orderForm) {
            formData[formElementIdentifier] = orderForm[formElementIdentifier].value;
        }

        const order = {
            ingredients: ings,
            price: price,
            orderData: formData,
            userId: userId
        };

        dispatch(actions.purchasePoke(order, token));
    }, [orderForm, ings, price, userId, token, dispatch]);

    //display the typed in content on the form in real time (two-way binding)
    const inputChangedHandler = useCallback((event, inputIdentifier) => {
        const updatedOrderForm = {
            ...orderForm
        };
        const updatedFormElement = {
            ...updatedOrderForm[inputIdentifier]
        }; //deep clone

        updatedFormElement.value = event.target.value;
        updatedFormElement.validity = checkValidity(updatedFormElement.value, updatedFormElement.validation);
        updatedFormElement.touched = true;
        updatedOrderForm[inputIdentifier] = updatedFormElement;

        let formValidity = true;
        for (let inputIdentifier in updatedOrderForm) {
            formValidity = updatedOrderForm[inputIdentifier].validity.value && formValidity
        }

        setOrderForm(updatedOrderForm);
        setFormValidity(formValidity);
    }, [orderForm]);

    const formElementsArray = [];
    for (let key in orderForm) {
        formElementsArray.push({
            id: key,
            config: orderForm[key]
        });
    }

    let form = (<form >
        {formElementsArray.map(formElement => (
            <Input
                key={formElement.id}
                mode='2'
                elementType={formElement.config.elementType}
                elementConfig={formElement.config.elementConfig}
                value={formElement.config.value}
                valid={formElement.config.validity}
                touched={formElement.config.touched}
                changed={(event) => inputChangedHandler(event, formElement.id)}
            />
        ))}
        <button disabled={!formValidity} onClick={orderHandler}>Order</button>
    </form>);

    if (loading) {
        if (window.visualViewport.width <= 480) {
            form = <Spinner displaytop='5vh' displayleft='23vw' />
        }
        else {
            form = <Spinner displaytop='5vh' displayleft='37%' />
        }
    }
    return (
        <Auxilliary>
            <div className={classes.ContactData}>
                {form}
            </div>
        </Auxilliary>
    );
};

export default withErrorHandler(ContactData, axios);
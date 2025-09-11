import React, { useState, useEffect, useRef, useCallback } from 'react';
import classes from './Carousel.module.css';
import BuildControls from '../../components/Poke/BuildControls/BuildControls';
import Auxilliary from '../../hoc/Auxilliary';

const TOTAL_STEPS = "3";

const Carousel = ({ 
    ingredientAdded, 
    ingredientRemoved, 
    ingredientsReset, 
    totalPrice, 
    purchasable, 
    ordered, 
    disable, 
    ings, 
    isAuth 
}) => {
    const button1 = useRef();
    const button2 = useRef();
    const button3 = useRef();

    const [index, setIndex] = useState("1");
    const [goUpDisable, setGoUpDisable] = useState(true);
    const [goDownDisable, setGoDownDisable] = useState(false);
    const [animation, setAnimation] = useState("played");

    useEffect(() => {
        button1.current.checked = true;
    }, []);

    const toggleSteps = useCallback((idx, direction) => {
        if (idx === "1") {
            setIndex("1");
            setGoUpDisable(true);
            setGoDownDisable(false);
            setAnimation(direction);
            button1.current.checked = true;
            button2.current.checked = false;
            button3.current.checked = false;
        }
        if (idx === "2") {
            setIndex("2");
            setGoUpDisable(false);
            setGoDownDisable(false);
            setAnimation(direction);
            button1.current.checked = false;
            button2.current.checked = true;
            button3.current.checked = false;
        }
        if (idx === "3") {
            setIndex("3");
            setGoUpDisable(false);
            setGoDownDisable(true);
            setAnimation(direction);
            button1.current.checked = false;
            button2.current.checked = false;
            button3.current.checked = true;
        }
    }, []);

    const loadSteps = useCallback((event) => {
        if (Number(event.target.value) > Number(index)) {
            toggleSteps(event.target.value, "down");
        }
        if (Number(event.target.value) < Number(index)) {
            toggleSteps(event.target.value, "up");
        }
    }, [index, toggleSteps]);

    const stepsGoDown = useCallback(() => {
        if (index !== TOTAL_STEPS) {
            toggleSteps(String(Number(index) + 1), "down");
        }
    }, [index, toggleSteps]);

    const stepsGoUp = useCallback(() => {
        if (index !== "1") {
            toggleSteps(String(Number(index) - 1), "up");
        }
    }, [index, toggleSteps]);

    const resetAnimation = useCallback(() => {
        setAnimation("played");
    }, []);
    let step = null;
    if (index === "1") {
        step = <BuildControls
            ingredientAdded={ingredientAdded}
            ingredientRemoved={ingredientRemoved}
            ingredientsReset={ingredientsReset}
            totalPrice={totalPrice}
            disable={disable}
            ings={ings}
            animationCSS={animation}
            animationReset={resetAnimation}
            category="base" />;
    }
    if (index === "2") {
        step = <BuildControls
            ingredientAdded={ingredientAdded}
            ingredientRemoved={ingredientRemoved}
            ingredientsReset={ingredientsReset}
            totalPrice={totalPrice}
            disable={disable}
            ings={ings}
            animationCSS={animation}
            animationReset={resetAnimation}
            category="proteins" />;
    }
    if (index === "3") {
        step = <BuildControls
            ingredientAdded={ingredientAdded}
            ingredientRemoved={ingredientRemoved}
            ingredientsReset={ingredientsReset}
            totalPrice={totalPrice}
            disable={disable}
            ings={ings}
            animationCSS={animation}
            animationReset={resetAnimation}
            category="toppings" />;
    }

    let leftArrowClasses = [classes.ArrowImg, classes.Left];
    let leftArrowDisabledClasses = [classes.ArrowImg, classes.Left, classes.Disabled];
    let rightArrowClasses = [classes.ArrowImg, classes.Right];
    let rightArrowDisabledClasses = [classes.ArrowImg, classes.Right, classes.Disabled];

    return (
        <Auxilliary >
            <div className={classes.Carousel}>
                <div className={classes.ProgressInner}>

                    <input id={classes.Step1} name="step" type="radio"
                        ref={button1} value="1" onClick={event => { loadSteps(event) }} />
                    <input id={classes.Step2} name='step' type='radio'
                        ref={button2} value="2" onClick={event => { loadSteps(event) }} />
                    <input id={classes.Step3} name='step' type='radio'
                        ref={button3} value="3" onClick={event => { loadSteps(event) }} />

                    <div className={classes.ProgressInnerStep}>
                        <label htmlFor={classes.Step1}>Base</label>
                    </div>
                    <div className={classes.ProgressInnerStep}>
                        <label htmlFor={classes.Step2}>Proteins</label>
                    </div>
                    <div className={classes.ProgressInnerStep}>
                        <label htmlFor={classes.Step3}>Toppings</label>
                    </div>
                    <div className={classes.ProgressInnerBar}></div>
                    <div className={classes.ProgressInnerBarSet}></div>
                </div>
                <div className={classes.Card} >
                    <fieldset>
                        {step}
                    </fieldset>
                </div>
                {goUpDisable ?
                    <a href="/#" className={leftArrowDisabledClasses.join(' ')}> </a> :
                    <a href="/#"  className={leftArrowClasses.join(' ')}
                        onClick={event => stepsGoUp(event)}
                    > </a>}
                {goDownDisable ?
                    <a href="/#" className={rightArrowDisabledClasses.join(' ')}> </a> :
                    <a href="/#" className={rightArrowClasses.join(' ')}
                        onClick={event => stepsGoDown(event)}
                    > </a>}
            </div>
            <button
                className={classes.NeonButton}
                disabled={!purchasable}
                onClick={ordered}>
                {isAuth ? "Order Now" : "Sign In to Order"}
            </button>
        </Auxilliary>
    );
};


export default Carousel;
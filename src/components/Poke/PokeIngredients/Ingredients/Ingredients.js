import React from 'react';
import classes from './Ingredients.module.css';

// Import all ingredient images
import EggImg from '../../../../assets/images/pokeIngredients/Ingredients/Egg.png';
import PrawnImg from '../../../../assets/images/pokeIngredients/Ingredients/Prawn.png';
import TofuImg from '../../../../assets/images/pokeIngredients/Ingredients/Tofu.png';
import LettuceImg from '../../../../assets/images/pokeIngredients/Ingredients/Lettuce.png';
import PeasImg from '../../../../assets/images/pokeIngredients/Ingredients/Peas.png';
import TomatoImg from '../../../../assets/images/pokeIngredients/Ingredients/Tomato.png';
import QuinoaImg from '../../../../assets/images/pokeIngredients/Ingredients/Quinoa.png';
import WhiteRiceImg from '../../../../assets/images/pokeIngredients/Ingredients/WhiteRice.png';
import BrownRiceImg from '../../../../assets/images/pokeIngredients/Ingredients/BrownRice.png';

// Create a mapping object for images
const imageMap = {
    'Egg.png': EggImg,
    'Prawn.png': PrawnImg,
    'Tofu.png': TofuImg,
    'Lettuce.png': LettuceImg,
    'Peas.png': PeasImg,
    'Tomato.png': TomatoImg,
    'Quinoa.png': QuinoaImg,
    'WhiteRice.png': WhiteRiceImg,
    'BrownRice.png': BrownRiceImg
};

const ingredients = (props) => {           
    let ingStyle = {};
    let ingClasses = '';
    if(props.ingType === 'base'){
        ingClasses=classes.IngredientsBase;
    }
    else{
        ingStyle={transform: "rotate("+360*props.indx/props.numOfIngs+"deg) translate("+45+"%) rotate(-"+360*props.indx/props.numOfIngs +"deg)"};
        ingClasses=classes.Ingredients;
    }
    
    const imageSrc = imageMap[props.imgName];
    
    return (
    <li className={ingClasses} style={ingStyle}>
        <img src={imageSrc} alt={props.imgName}></img>
    </li>);
}

export default ingredients;
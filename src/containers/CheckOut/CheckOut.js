import React from 'react';
import { Navigate } from 'react-router-dom';
import ContactData from './ContactData/ContactData';
import classes from './CheckOut.module.css';
import { useSelector } from 'react-redux';
import Auxilliary from '../../hoc/Auxilliary';
import Poke from '../../components/Poke/Poke';
import CheckOutSuccess from './CheckOutSuccess';
import Modal from '../../components/UI/Modal/Modal';

const CheckOut = () => {
  const ings = useSelector(state => state.pokeBuilder.ingredients);
  const purchased = useSelector(state => state.order.purchased);

  //redirect to the main page when the user hasn't select any ingredients
  let summary = <Navigate to='/' replace />;

  if (ings) {
    const purchaseRedirect = purchased ?
      <Modal show={true} modalClosed={<Navigate to='/' replace />}>
        {<CheckOutSuccess />}
      </Modal> : null

    summary = (
      <Auxilliary>
        <div className={classes.CheckOutBG}></div>
        {purchaseRedirect}

        <div className={classes.CardContainer}>
          {window.innerWidth <= 480 ?
            <Auxilliary>
              <h1>Please Enter your Contact Info</h1>
              <div className={classes.Right}><Poke ingredients={ings} mode='preview' /></div>
              <div className={classes.Left}><ContactData /></div>
            </Auxilliary>
            : <Auxilliary>
              <div className={classes.Left}>
                <h1>Please Enter your Contact Info</h1>
                <ContactData />
              </div>
              <div className={classes.Right}><Poke ingredients={ings} mode='preview' /></div>
            </Auxilliary>}
        </div>
        <div className={classes.CardShadow}></div>
      </Auxilliary>
    )
  }
  return summary;
};

export default CheckOut;
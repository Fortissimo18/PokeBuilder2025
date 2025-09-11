import React, { memo } from 'react';
import classes from './Modal.module.css';
import Auxilliary from '../../../hoc/Auxilliary';
import Backdrop from '../Backdrop/Backdrop';

const Modal = memo(({ show, modalClosed, children }) => {
    return (
        <Auxilliary>
            <Backdrop
                show={show}
                clicked={modalClosed} />
            <div className={classes.Modal}
                style={{
                    transform: show ? 'translateY(0)' : 'translateY(-200vh)',
                    opacity: show ? '1' : '0'
                }}>
                {children}
            </div>
        </Auxilliary>
    );
});

Modal.displayName = 'Modal';

export default Modal;
import React, { useState, useEffect } from 'react';
import Modal from '../../components/UI/Modal/Modal';
import Auxilliary from '../Auxilliary';

const withErrorHandler = (WrappedComponent, axios) => {
    return (props) => {
        const [error, setError] = useState(null);

        useEffect(() => {
            const reqInterceptor = axios.interceptors.request.use(req => {
                setError(null);
                return req;
            });
            
            const resInterceptor = axios.interceptors.response.use(
                res => res, 
                error => {
                    setError(error);
                }
            );

            // Cleanup function to prevent memory leak
            return () => {
                axios.interceptors.request.eject(reqInterceptor);
                axios.interceptors.response.eject(resInterceptor);
            };
        }, []);

        const errorConfirmedHandler = () => {
            setError(null);
        };

        return (
            <Auxilliary>
                <Modal show={error} modalClosed={errorConfirmedHandler}>
                    {error ? error.message : null}
                </Modal>
                <WrappedComponent {...props} />
            </Auxilliary>
        );
    };
};

export default withErrorHandler;
import React from 'react';
import Header from '../Components/Shared/Header';
import { Outlet } from 'react-router';
import Footer from '../Components/Shared/Footer';

const Root = () => {
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;
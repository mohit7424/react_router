import React from 'react';
import Header from './components/Header/header';
import Footer from './components/footer/footer';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <>
    <Header />
    <Outlet /> // This is where the child routes will be rendered based on the current route.
    <Footer /> // 
    </>
  );
}

export default Layout;

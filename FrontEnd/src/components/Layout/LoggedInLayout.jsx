import React, { Fragment } from 'react'

import Footer from '../Footer/Footer';
import Routers from '../../routers/Routers';
import CustomerLoggedInHeader from '../Header/CustomerLoggedInHeader';

const LoggedInLayout = () => {

    return (
      <Fragment>
        <CustomerLoggedInHeader/>
        <div>
          <Routers />
        </div>
        <Footer />
      </Fragment>
    );
}

export default LoggedInLayout

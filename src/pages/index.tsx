import * as React from 'react';
import Header from '../component/header'
import OrderMenu from '../component/ordermenu'

const Index: React.FC = () => {
    return (
        <div id='root'>
            <Header />
            <OrderMenu />
        </div>
    );
};

export default Index;

import * as React from 'react';
import Header from '../component/header'
import MenuCard, { CardContainer } from '../component/card';

const Index: React.FC = () => {
    return (
        <div id='root'>
            <Header />
            <CardContainer>
                <MenuCard />
                <MenuCard />
                <MenuCard />
                <MenuCard />
                <MenuCard />
                <MenuCard />
                <MenuCard />
            </CardContainer>
        </div>
    );
};

export default Index;

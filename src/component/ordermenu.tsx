import * as React from 'react';
import MenuCard, { CardContainer } from '../component/card';
import OrderModal from './modal';
import Products from '../data/products.json'

export default () => {
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [selectedProcunt, setSelectedProduct] = React.useState(false);

    const handleCardClick = (productData) => {
        setSelectedProduct(productData);
        setIsModalOpen(true);
    }

    return (
        <CardContainer>
            {Products.item.map(product => (
                <MenuCard
                    key={product.id}
                    product={product}
                    onCardClick={() => handleCardClick(product)}
                />
            ))}
        </CardContainer>
    )
}
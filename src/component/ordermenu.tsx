import * as React from 'react';
import MenuCard, { CardContainer } from '../component/card';
import OrderModal from './modal';
import Products from '../data/products.json'

export default () => {
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [selectedProduct, setSelectedProduct] = React.useState(null);

    const handleCardClick = (productData) => {
        setSelectedProduct(productData);
        setIsModalOpen(true);
    }

    return (
        <div>
            <CardContainer>
                {Products.item.map(product => (
                    <MenuCard
                        key={product.id}
                        product={product}
                        onCardClick={() => handleCardClick(product)}
                    />
                ))}
            </CardContainer>
            <OrderModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                product={selectedProduct}
            />
        </div>
    )
}
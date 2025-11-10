import * as React from "react";
import { Button } from "baseui/button";
import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    ModalButton,
} from "baseui/modal";

export default ({ product, isOpen, onClose}) => {
    const productName = product?.name || '商品名なし';
    const productDescription = product?.description || '説明がありません。';

    return (
        <>
            <Modal
                onClose={onClose}
                isOpen={isOpen}
                overrides={{
                    Dialog: {
                        style: {
                            width: "80vw",
                            height: "80vh",
                            display: "flex",
                            flexDirection: "column",
                        },
                    },
                }}
            >
                <ModalHeader>{productName}</ModalHeader>
                <ModalBody style={{ flex: "1 1 0" }}>
                    {productDescription}
                </ModalBody>
                <ModalFooter>
                    <ModalButton kind="tertiary">
                        Cancel
                    </ModalButton>
                    <ModalButton >Okay</ModalButton>
                </ModalFooter>
            </Modal>
        </>
    );
}

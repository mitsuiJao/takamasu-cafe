import * as React from "react";
import { Card } from "baseui/card";
import { Button } from "baseui/button";
import { styled, useStyletron } from "baseui";

export const CardContainer = styled("div", {
    display: "flex",
    flexWrap: "wrap",
    width: "100%",
    maxWidth: "1500px",
    margin: "10px auto",
    gap: "16px"
});

export default ({ product, onCardClick }) => {
    const [css, theme] = useStyletron();

    return (
        <Card 
            title={product.name}
            headerImage={product.image}
            overrides={{ 
                Root: {
                    style: ({ $theme }) => ({
                        width: "calc(50% - 8px)",
                        boxSizing: "border-box",
                        cursor: "pointer",
                    }),
                    props: {
                        onclick: onCardClick,
                    }
                },
                Title: {
                    style: ({ $theme }) => ({
                        ...$theme.typography.LabelSmall,
                        marginBottom: $theme.sizing.scale200,
                        marginTop: 0,
                        marginLeft: 0
                    })
                },
                Body: {
                    style: ({ $theme }) => ({
                        ...$theme.typography.ParagraphLarge,
                        fontWeight: 700,
                    })
                },
                HeaderImage: {
                    style: ({ $theme }) => ({
                        
                    })
                }
            }}
        >
            {product.value} yen
        </Card>
    );
}
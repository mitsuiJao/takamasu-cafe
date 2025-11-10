import * as React from "react";
import { Card } from "baseui/card";
import { Button } from "baseui/button";
import { styled } from "baseui";

export const CardContainer = styled("div", {
    display: "flex",
    flexWrap: "wrap",
    width: "100%",
    maxWidth: "1500px",
    margin: "10px auto",
    gap: "16px"
});

export default () => {
    return (
        <Card 
            title="ホットコーヒー"
            headerImage={"/img/image.png"}
            overrides={{ 
                Root: {
                    style: ({ $theme }) => ({
                        width: "calc(50% - 8px)",
                        boxSizing: "border-box",
                    })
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
                }
            }}
        >
            100yen
        </Card>
    );
}
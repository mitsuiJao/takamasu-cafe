import * as React from "react";
import {
    HeaderNavigation,
    ALIGN,
    StyledNavigationList,
    StyledNavigationItem
} from "baseui/header-navigation";


const Header = () => {
    return (
        <HeaderNavigation
            overrides={{
                Root: {
                    style: ({ $theme }) => ({
                        height: "60px"
                    })
                }
            }}
        >
            <StyledNavigationList $align={ALIGN.left}>
                <StyledNavigationItem
                    $style={({ $theme }) => ({
                        ...$theme.typography.HeadingLarge
                    })}
                >
                    高増研究室
                </StyledNavigationItem>
            </StyledNavigationList>
            {/* <StyledNavigationList $align={ALIGN.center} />
            <StyledNavigationList $align={ALIGN.right}>
                <StyledNavigationItem>
                    <StyledLink href="#basic-link1">
                        Tab Link One
                    </StyledLink>
                </StyledNavigationItem>
                <StyledNavigationItem>
                    <StyledLink href="#basic-link2">
                        Tab Link Two
                    </StyledLink>
                </StyledNavigationItem>
            </StyledNavigationList>
            <StyledNavigationList $align={ALIGN.right}>
                <StyledNavigationItem>
                    <Button>Get started</Button>
                </StyledNavigationItem>
            </StyledNavigationList> */}
        </HeaderNavigation>
    );
}

export default Header;
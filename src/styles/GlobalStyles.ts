import { createGlobalStyle } from "styled-components";
import reset from "styled-reset";
// import "../assets/fonts/font.css";

const GlobalStyles = createGlobalStyle`
    ${reset}
    a{
        text-decoration: none;
        color: inherit;
    }
    *{
        box-sizing: border-box;
    }
    html, body, div, span, h1, h2, h3, h4, h5, h6, p, 
    a, dl, dt, dd, ol, ul, li, form, label, table{
        margin: 0;
        padding: 0;
        border: 0;
        font-size: 10px;
        vertical-align: baseline;
    }
    html{
        font-size: 62.5%;
    }
    body{
        font-family: Pretendard;
        font-weight: normal;  
        letter-spacing: -3%;
        line-height: 1;
        background-color: #fff;
    }
    ol, ul{
        list-style: none;
    }
    button {
        border: 0;
        cursor: pointer;
    }
    /* input type=number 화살표 숨기기 */
    /* Chrome, Safari, Edge, Opera */
    input::-webkit-outer-spin-button,
    input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
    }

    /* Firefox  */
    input[type='number'] {
    -moz-appearance: textfield;
    }
`;

export default GlobalStyles;

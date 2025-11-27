import React from "react";
import ReactDOM from "react-dom/client";
// it's react element that can be pass in this only in functional component by this => {}
const heading = (
    <h1 id="title" key="h2" > hi ashu1</h1>
);
// it's functional that can be pass in functional component by => {Heading1()}, <Heading1/>
// always write functional component name with capital letter 
const Heading1 = () => (
    <h1 id="title" key="h3" > hi ashu2</h1>
);
const HeaderComponent = () => {
    return(
    <div>
        <h1> heloo we have completed jsx and functional components
        lets run it now</h1>
        {Heading1()}
        {heading}    
    </div>
    );
};
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeaderComponent />);
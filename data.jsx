//JSX-JavaScript XML 

// jsx  is a syntax extension thats let you  write HTML-like code inside javascript.
//it's primarily used in react.

//Vanila.js 

// function createElementJS(){
// const h1 = document.createElement("h1");
// const p=document.createElement("p");
// h1.setAttribute("class","heading");
// const body=document.querySelector("body");
// body.append(h1,p);

// }
// createElementJS();//function call

//using jsx
//first Character:uppercase
//jsx must return(<div> </div>);
//jsx call:<CreateElementJS/>
function CreateElementsJS(){
    return (
        <>//fragment(wrap multiple div)
        <div className="container">
            <h1>Heading</h1>
            <p>Paragraph</p>
        </div>

       < div className="container">
            <h1>Heading</h1>
            <p>Paragraph</p>
        </div>
        </>
    );
}
<CreateElementsJS/>;
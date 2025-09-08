import React from "react";
import ReactDOM from "react-dom/client";


// Single element create in React using React.createElement
const heading = React.createElement("h1", 
    {
        id: "heading", h1attr: "CustomAttr"
    }, 
    "Hello World from React...");

// React.createElement is same as below code
/*
    <h1 id="heading" h1Attr="CustomAttr">
        Hello World from React...
    </h1>
*/

// heading = react object
console.log(heading);

const root = ReactDOM.createRoot(document.getElementById("root"));

// render method converting the react object to DOM element
root.render(heading);

// Element heirarchy create in React using React.createElement
/*
    <div id="parent">
        <div id="child1">
            <h1>This is h1 tag</h1>
        </div>
        <div id="child2">
            <h2>This is h2 tag</h2>
        </div>
    </div>
*/
const parent = React.createElement("div", {id: "parent1"}, 
    React.createElement("div", {id: "child1"},
        React.createElement("h1", {id: "p1h1"}, "This is h1 tag")
    ),
    React.createElement("div", {id: "child2"},
        React.createElement("h2", {id: "p1h2"}, "This is h2 tag")
    )
);

// Element heirarchy create in React using React.createElement
/*
    <div id="parent">
        <div id="child1">
            <h1>This is h1 tag</h1>
            <h2>This is h2 tag</h2>
        </div>
    </div>
*/
const parent1 = React.createElement("div", {id: "parent2"}, 
    React.createElement("div", {id: "child3"}, [
        React.createElement("h1", {id: "p2h1"}, "This is h1 tag..."),
        React.createElement("h2", {id: "p2h2"}, "This is h2 tag...")
    ])
);

// Element heirarchy create in React using React.createElement
/*
    <div id="parent">
        <div id="child1">
            <h1>This is h1 tag</h1>
            <h2>This is h2 tag</h2>
        </div>
        <div id="child2">
            <h1>This is h1 tag</h1>
            <h2>This is h2 tag</h2>
        </div>
    </div>
*/
const parent2 = React.createElement("div", {id: "parent3"}, [
    React.createElement("div", {id: "child4"}, [
        React.createElement("h1", {id: "p3h1"}, "This is h1 tag !"),
        React.createElement("h2", {id: "p3h2"}, "This is h2 tag !")
    ]),
     React.createElement("div", {id: "child5"}, [
        React.createElement("h1", {id: "p3h3"}, "This is h1 tag !"),
        React.createElement("h2", {id: "p3h4"}, "This is Namaste React...")
    ])
]);

root.render(parent2);
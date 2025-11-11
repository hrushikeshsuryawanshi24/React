//1. Creating a h1 element

/*const heading = React.createElement("h1",
   {id: "title", className: "header"},
    "Hello, World!");
//  React takes 3 arguments a. what tag you need to create b. an object c. what do we need to put inside h1 tag (as a child)
// React.CreateElement is creating an element inside react virtual DOM
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);*/

/*
<div id="parent">
  <div id="child">
    <h1>I am h1 tag</h1>
    <h2>I am h2 tag</h2>
  </div>
  <div id="child">
    <h1>I am h1 tag</h1>
    <h2>I am h2 tag</h2>
  </div>
</div>
*/

import React from "react";
import ReactDOM from "react-dom/client";
const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "I am a h1 tag"),
    React.createElement("h2", {}, "I am a h2 tag"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "I am a h1 tag from child 2"),
    React.createElement("h2", {}, "I am a h2 tag from child 2"),
  ]),
]);
//ReactDOM.createRoot is used to create a root for rendering React elements a root is a container where React components will be rendered and managed.
const root = ReactDOM.createRoot(document.getElementById("root"));
// The render() method is used to render React elements into the DOM. It takes a React element as an argument and mounts it to the specified root container in the DOM.
root.render(parent);

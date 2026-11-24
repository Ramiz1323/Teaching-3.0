import app from "./app.js";
import app2 from "./app2.js";

let h2 = React.createElement('h2', { class: 'h2class' }, 'This is H2')

let root = ReactDOM.createRoot(document.getElementById("root"));

const parent = () => React.createElement('div', null, [app(), app2()])

root.render(parent());
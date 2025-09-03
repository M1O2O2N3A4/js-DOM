// document.writeln("hi");
let h1_heading = document.getElementById("heading");
// console.log(h1_heading);
// document.writeln(h1_heading);
h1_heading.textContent = "h1 content is changed";

let new_p = document.getElementById("new_p");
new_p.textContent = "paragraph content is changed";
let ul_menu = document.getElementById("ul_menu");
ul_menu.innerHTML +=
    /* <ul>
        <li>second item</li>
        <li>third item</li>
    </ul>; */
    `<ul>
    <li>second item</li>
    <li>third item</li>
</ul>`;
// .........................

let name = document.getElementById("name");
name.textContent = "content has been changed";

let students_name = document.getElementById("students_name");
students_name.innerHTML +=
    `<ul>
    <li>fakeha</li>
    <li>salu</li>
    <li>moona</li>
    <li>saman</li>
</ul>`;

// calculate result
function calculateResult() {
    let num1 = parseInt(document.getElementById("txt_num1").value);
    let num2 = parseInt(document.getElementById("txt_num2").value);
    let operator = document.getElementById("txt_operator").value;
    let result = 0;
    if (operator === "+") {
        result = num1 + num2;
        document.getElementById("txt_result").value = result;}
          else if (operator === "-") {
            result = num1 - num2;
            document.getElementById("txt_result").value = result;
        }
        else if (operator === "*") {
            result = num1 * num2;
            document.getElementById("txt_result").value = result;
        }
        else if (operator === "/") {
            result = num1 / num2;
            document.getElementById("txt_result").value = result;
        }
    }

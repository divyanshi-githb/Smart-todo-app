taskinput = document.querySelector("#taskinput");
btn = document.querySelector("#addbtn");
tasklist = document.querySelector("#tasklist");
btn.addEventListener("click", function () {
    if(taskinput.value === ""){
        return;
    }
    // console.log("Button Clicked.")
    li = document.createElement("li");
    li.innerText = taskinput.value;
    ul = document.getElementsByTagName("ul")[0];
    //    ul = document.querySelector("ul"); Above one gives same output as this one.
    ul.append(li);
    taskinput.value = "";
})

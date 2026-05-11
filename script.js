let taskinput = document.querySelector("#taskinput");
let btn = document.querySelector("#addbtn");
let tasklist = document.querySelector("#tasklist");
taskinput.addEventListener("keypress", function (event) {
    if (taskinput.value === "") {
        return;
    }
    if(event.key === "Enter") {
        let li = document.createElement("li");
        li.innerText = taskinput.value;
        li.classList.add("bg-gray-100", "p-3", "rounded-lg", "mb-2");
        let del = document.createElement("button");
        del.innerText = "Delete"; 
        del.classList.add("bg-red-500", "text-white", "font-semibold","ml-5", "p-2", "rounded-lg", "transitionduration-200", "mb-4") ;   // del.id = count+10;
        del.classList.add( "hover:bg-blue-650") // Not working
        li.append(del);
        let ul = document.getElementsByTagName("ul")[0];
        ul.append(li);
        del.addEventListener("click", function () {
            ul.removeChild(li);
        });

        taskinput.value = "";
    }
});

btn.addEventListener("click", function () {
    if (taskinput.value === "") {
        return;
    }
    // console.log("Button Clicked.")
    let li = document.createElement("li");
    li.innerText = taskinput.value;
    li.classList.add("bg-gray-100", "p-3", "rounded-lg", "mb-2");
    let del = document.createElement("button");
    del.innerText = "Delete";
    del.classList.add("bg-red-500", "text-white", "font-semibold","ml-5", "p-2", "rounded-lg", "transitionduration-200", "mb-4")  ;  // del.id = count+10;
    del.classList.add( "hover:bg-blue-650") //Not working
    li.append(del);
    let ul = document.getElementsByTagName("ul")[0];
    //    ul = document.querySelector("ul"); Above one gives same output as this one.
    ul.append(li);
    del.addEventListener("click", function () {
        ul.removeChild(li); //only last one deleted
        // li.removeChild(); ---> didn't work
        // li.remove(); //only last one deleted
    })

    taskinput.value = "";
    // count++;
});



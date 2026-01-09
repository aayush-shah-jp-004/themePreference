function setTheme(){
    if(window.matchMedia('(prefers-color-scheme: dark)').matches){
    document.body.classList.add("dark");
    document.body.classList.remove("light");
    }
    else{
        document.body.classList.add("light");
        document.body.classList.remove("dark");
    }
}

setTheme();

let btn = document.querySelector("button");

window.matchMedia('(prefers-color-scheme: dark)').addEventListener("change", function(){
    if(!localStorage.getItem("theme")){
        setTheme();
    }
})

btn.addEventListener("click",function(){
    if(document.body.classList.contains("dark")){
        document.body.classList.add("light");
        document.body.classList.remove("dark");

        localStorage.setItem("dark");
    }
    else{
        document.body.classList.add("light");
        document.body.classList.remove("dark");

        localStorage.setItem("light");
    }
});

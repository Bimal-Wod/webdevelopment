console.log("Hello rohan");
console.log("Hello bimal");

setTimeout(() => {
    console.log("Hello after 2 seconds");
}, 2000);

console.log("Hello again rohan");

const callback =(arg)=>{
    console.log(arg);
}

const loadScript = (src, callback) => {
    let script = document.createElement('script');
    script.src = src;
    script.onload = () => callback("Script loaded successfully");
    document.head.append(script);
}

loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js", callback);

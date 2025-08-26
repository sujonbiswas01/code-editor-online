function run(){
    const HTmlCode = document.getElementById("html-code").value;
    const CssCode = document.getElementById("css-code").value;
    const JSCode = document.getElementById("js-code").value;
    const output = document.getElementById("output");
    output.contentDocument.body.innerHTML = HTmlCode + "<style>"+CssCode+"</style>"
    output.contentWindow.eval(JSCode)

}
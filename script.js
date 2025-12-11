document.addEventListener("DOMContentLoaded", function () {
    const includeElements = document.querySelectorAll("[include-html]");

    includeElements.forEach(el => {
        const file = el.getAttribute("include-html");

        fetch(file)
            .then(response => response.text())
            .then(data => {
                el.innerHTML = data;

                // Run scripts inside included files
                const scripts = el.querySelectorAll("script");
                scripts.forEach(script => eval(script.innerText));
            });
    });
});
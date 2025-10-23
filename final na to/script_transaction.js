const urlParams = new URLSearchParams(window.location.search);
    const car = urlParams.get("car");
    const price = parseInt(urlParams.get("price"));
    const days = parseInt(urlParams.get("days"));

    document.getElementById("car").textContent = car;
    document.getElementById("price").textContent = price;
    document.getElementById("days").textContent = days;
    document.getElementById("total").textContent = price * days;
function filterCars(type) {

  let cars = document.getElementsByClassName("card");

  for (let i = 0; i < cars.length; i++) {

    if (type === "all") {
      cars[i].style.display = "block";
    }
    else if (cars[i].classList.contains(type)) {
      cars[i].style.display = "block";
    }
    else {
      cars[i].style.display = "none";
    }
  }
}

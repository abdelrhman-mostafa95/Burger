const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
  body.classList.toggle('bg-dark-1');
  body.classList.toggle('bg-dark-2');

  const icon = themeToggle.querySelector('i');
  if (body.classList.contains('bg-dark-1')) {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
    console.log("Switched to bg-dark-1");
  } else {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
    console.log("Switched to bg-dark-2");
  }
});


const butContainer = document.querySelector(".btn-list");

butContainer.addEventListener("click", function (e) {
  if (e.target.tagName === "BUTTON") {
    resetActive();
    e.target.classList.remove("btn-dark");
    e.target.classList.add("btn-warning");

    const mealType = e.target.innerText.toLowerCase();
    if (mealType === "all") {
      getMeal("pizza");
    } else {
      getMeal(mealType);
    }
  }
});

function getMeal(mealType) {
  document.getElementById("loading").style.display = "block";
  document.querySelector("#error").style.display = "none";

  display([]);
  const xhr = new XMLHttpRequest();

  xhr.open("GET", `https://forkify-api.herokuapp.com/api/search?q=${mealType}`);
  xhr.send();

  xhr.addEventListener("readystatechange", function () {
    if (xhr.readyState === 4) {
      document.getElementById("loading").style.display = "none";
      if (xhr.status === 200) {
        display(JSON.parse(xhr.response).recipes);
      } else {
        document.querySelector("#error").style.display = "block";
      }
    }
  });
}

function display(list) {
  let menu = ``;
  for (let i = 0; i < list.length; i++) {
    menu += `
     <div class="col-md-3 mb-4">
        <div class="card text-white h-100 shadow-sm" id="card-left">
          <img src="${list[i].image_url}" 
     class="card-img-top w-100" 
     style="height: 200px; object-fit: cover;" 
     alt="">
          <div class="card-body text-center">
            <h6 class="card-title fw-bold text-uppercase">
              ${list[i].title}
            </h6>
          </div>
        </div>
      </div>`;
  }
  document.getElementById("content").innerHTML = menu;
}

function resetActive() {
  let btns = document.querySelectorAll(".btn-list button");
  btns.forEach(function (ele) {
    ele.classList.remove("btn-warning");
    ele.classList.add("btn-dark");
  });
}

getMeal("pizza");
"use strict";

fetch("/api/pets")
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById("list");
    data.forEach(pet => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="detail.html?id=${pet.id}">
                        ${pet.name}
                      </a>`;
      list.appendChild(li);
    });
  });

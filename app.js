const sideMenu = document.querySelector("aside");
const menuBtn = document.querySelector("#menu-btn");
const closeBtn = document.querySelector("#close-btn");
const themeToggler = document.querySelector(".theme-toggler");

// show sidebar
menuBtn.addEventListener("click", () => {
  sideMenu.classList.add("show");
});

//close sidebar
closeBtn.addEventListener("click", () => {
  sideMenu.classList.remove("show");
});

// change theme
themeToggler.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme-variables");

  themeToggler.querySelector("i:nth-child(1)").classList.toggle("active");

  themeToggler.querySelector("i:nth-child(2)").classList.toggle("active");
});

// fill orders in table
orders.forEach((order) => {
  const tr = document.createElement("tr");
  const trContent = `
    <td> ${order.productName} </td>
    <td> ${order.productNumber} </td>
    <td> ${order.payment} </td>
    <td class = "${
      order.status === "Declined"
        ? "danger"
        : order.status === "Pending"
        ? "warning"
        : "primary"
    }"> ${order.status} </td>
    <td class = "primary"> Details </td>
      `;
  tr.innerHTML = trContent;
  document.querySelector("table tbody").appendChild(tr);
});

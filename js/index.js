var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescriptionInput = document.getElementById("productDescription");
var productImageInput = document.getElementById("productImage");
var productSearchInput = document.getElementById("productSearch");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var updateIndex = 0;
var regex = {
  productName: {
    value: /^[A-Z][a-z]{2,10}$/,
    isValid: false,
  },
  productPrice: {
    value: /^([1-9][0-9]|[1-9][0-9]{2}|[1-9][0-9]{3}|10000)$/,
    isValid: false,
  },
  productCategory: {
    value: /^(tv|mobile|screen|laptop)$/i,
    isValid: false,
  },
  productDescription: {
    value: /^[A-Za-z0-9.,'()/-]+(?:\s+[A-Za-z0-9.,'()/-]+){0,9}$/,
    isValid: false,
  },
  productImage: {
    value: /^[\w,\s-]+\.(jpg|png)$/i,
    isValid: false,
  },
};

var products = [];
if (localStorage.getItem("productslist") !== null) {
  products = JSON.parse(localStorage.getItem("productslist"));
  displayProducts(products);
}
function addProduct() {
  var product = {
    id: products.length,
    name: productNameInput.value,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    desc: productDescriptionInput.value,
    img: productImageInput.files[0]?.name,
  };
  products.push(product);
  displayProducts(products);
  localStorage.setItem("productslist", JSON.stringify(products));
  clearForm();
}
function displayProducts(lists) {
  var productList = "";
  for (var i = 0; i < lists.length; i++) {
    if (lists[i] == null) {
      continue;
    }
    if (productSearchInput.value == "") {
      lists[i].NewName = null;
    }
    productList += `
                     <tr>
                    <th scope="row">${i + 1}</th>
                    <td><img src="./images/${
                      lists[i].img ? lists[i].img : "noImage.png"
                    }" style= " width :50px" alt=""></td>  
                    <td>${
                      lists[i].NewName ? lists[i].NewName : lists[i].name
                    }</td>
                    <td>${lists[i].price}$</td>
                    <td>${lists[i].category}</td>
                    <td>${lists[i].desc}</td>
                    <td>
                                       <div class="d-flex justify-content-center column-gap-1">
                     <button onclick="deleteProduct(${
                       lists[i].id
                     })" class="btn btn-danger"><i class="fa-solid fa-trash"></i>delete</button>
                        <button onclick="editeProduct(${
                          lists[i].id
                        })" class="btn btn-success"><i class="fa-solid fa-pen-to-square"></i>update</button>
                </div>
                    </td>
                </tr>
        `;
  }
  document.getElementById("productList").innerHTML = productList;
}
function deleteProduct(id) {
  products[id] = null;
  localStorage.setItem("productslist", JSON.stringify(products));
  displayProducts(products);
}
function editeProduct(id) {
  for (let i = 0; i < products.length; i++) {
    if (id == products[i]?.id) {
      productNameInput.value = products[i]?.name;
      productPriceInput.value = products[i]?.price;
      productCategoryInput.value = products[i]?.category;
      productDescriptionInput.value = products[i]?.desc;
      updateIndex = i;
      addBtn.classList.replace("d-block", "d-none");
      updateBtn.classList.replace("d-none", "d-block");
      break;
    }
  }
}
function updateProduct() {
  products[updateIndex].name = productNameInput.value;
  products[updateIndex].price = productPriceInput.value;
  products[updateIndex].category = productCategoryInput.value;
  products[updateIndex].desc = productDescriptionInput.value;
  products[updateIndex].img = productImageInput.files[0]?.name;

  displayProducts(products);
  localStorage.setItem("productslist", JSON.stringify(products));
  addBtn.classList.replace("d-none", "d-block");
  updateBtn.classList.replace("d-block", "d-none");
  clearForm();
}
function clearForm() {
  productNameInput.value = "";
  productPriceInput.value = "";
  productCategoryInput.value = "";
  productDescriptionInput.value = "";
  productImageInput.value = "";

  productNameInput.classList.remove("is-valid");
  productPriceInput.classList.remove("is-valid");
  productCategoryInput.classList.remove("is-valid");
  productDescriptionInput.classList.remove("is-valid");
  addBtn.disabled = true;
  updateBtn.disabled = true;
}
function productSearch(term) {
  if (term == "") {
    displayProducts(products);
    return;
  }
  var searchItmes = [];
  for (var i = 0; i < products.length; i++) {
    if (products[i]?.name.toLowerCase().includes(term.toLowerCase())) {
      products[i].NewName = products[i]?.name.replace(
        term,
        `<span class="text-danger">${term.toLowerCase()}</span>`
      );
      searchItmes.push(products[i]);
    }
  }
  displayProducts(searchItmes);
}
function productValidation(ele) {
  var valueToTest = ele.value;

  if (ele.type === "file") {
    valueToTest = ele.value.split("\\").pop();
  }

  if (regex[ele.id].value.test(valueToTest)) {
    ele.classList.add("is-valid");
    ele.classList.remove("is-invalid");
    regex[ele.id].isValid = true;
    ele.nextElementSibling?.classList.replace("d-block", "d-none");
  } else {
    ele.classList.add("is-invalid");
    ele.classList.remove("is-valid");
    regex[ele.id].isValid = false;
    ele.nextElementSibling?.classList.replace("d-none", "d-block");

    if (ele.id === "productImage") {
      alert("Please upload a valid image file (jpg, png)");
    }
  }

  if (ele.value == "") {
    ele.classList.remove("is-invalid");
    regex[ele.id].isValid = false;
  }

  addBtntogele();
}

function addBtntogele() {
  if (
    regex.productCategory.isValid == true &&
    regex.productDescription.isValid == true &&
    regex.productName.isValid == true &&
    regex.productPrice.isValid == true
  ) {
    addBtn.disabled = false;
    updateBtn.disabled = false;
  } else {
    addBtn.disabled = true;
    updateBtn.disabled = true;
  }
}

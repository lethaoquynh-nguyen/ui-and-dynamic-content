const itemInput = document.querySelector("#item-input");
const addButton = document.querySelector("#add-button");
const clearButton = document.querySelector("#clear-button");
const itemList = document.querySelector("#item-list");
const feedback = document.querySelector("#feedback");

function createListItem(itemValue) {
  const listItem = document.createElement("li");

  const itemText = document.createElement("span");
  itemText.className = "item-text";
  itemText.textContent = itemValue;

  const removeButton = document.createElement("button");
  removeButton.className = "remove-item";
  removeButton.type = "button";
  removeButton.textContent = "×";
  removeButton.setAttribute("aria-label", `Remove ${itemValue}`);

  listItem.appendChild(itemText);
  listItem.appendChild(removeButton);

  return listItem;
}

function addItem() {
  const inputValue = itemInput.value.trim();

  if (inputValue !== "") {
    const newListItem = createListItem(inputValue);
    itemList.appendChild(newListItem);

    feedback.textContent = "";
    itemInput.value = "";
    itemInput.focus();
  } else {
    feedback.textContent = "Nothing entered!";
    itemInput.focus();
  }
}

function clearList() {
  itemList.innerHTML = "";
  feedback.textContent = "";
  itemInput.focus();
}

addButton.addEventListener("click", addItem);

clearButton.addEventListener("click", clearList);

itemInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addItem();
  }
});

itemList.addEventListener("click", function (event) {
  if (event.target.classList.contains("remove-item")) {
    const listItem = event.target.parentElement;
    listItem.remove();
    feedback.textContent = "";
  }
});
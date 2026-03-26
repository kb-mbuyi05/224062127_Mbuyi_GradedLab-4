document.addEventListener("DOMContentLoaded", () => {
  const picsDiv = document.getElementById("pics");
  const favouritesDiv = document.getElementById("favourites");
  const actionsList = document.getElementById("actions");

  /* This variable keeps track of how many images were selected*/
  let selectedCount = 0;
  const totalPics = picsDiv.querySelectorAll("img").length;

  let counter = document.getElementById("counter");
  
  /* This function updates the counter display with the remaining images*/
  function updateCounter() {
    if (counter) {
      const remaining = totalPics - selectedCount;
      counter.textContent = `Remaining pics: ${remaining}`;
    }
  }

  /* This function logs actions to the actions list*/
  function logAction(message) {
    const li = document.createElement("li");
    li.textContent = message;
    actionsList.appendChild(li);
  }

  /* Adds click event listeners to each image in the picsDiv*/
  picsDiv.querySelectorAll("img").forEach((img, index) => {
    img.addEventListener("click", () => {
      if (img.dataset.selected === "true")
        return;
  
  /* When an image is clicked, it is moved to the favouritesDiv, marked as selected, logs the action, and updates the counter*/
      selectedCount++;
      img.dataset.selected = "true";
      img.style.border = "2px solid green";

      favouritesDiv.appendChild(img);
      logAction(`Moved ${img.src} to favourites`);
      updateCounter();

 /* A message is displayed in the favouritesDiv indicating which image was selected and its' favourite number*/
      const msg = document.createElement("p");
      msg.textContent = `Image ${index + 1} selected as favourite number ${selectedCount}`;
      favouritesDiv.appendChild(msg);
 /* If all images have been selected, a final message is displayed in the favouritesDiv*/
      if (selectedCount === totalPics) {
        const finalMsg = document.createElement("p");
        finalMsg.textContent = "All pics have been selected!";
        favouritesDiv.appendChild(finalMsg);
      }
    });

  /* Each image's title attribute is set to its' alternate text for better user experience*/
    img.title = img.alt;
  });

  /*Adds a click event listner to the favouritesDiv to allow the user to revert the selected images back to the original order*/
  favouritesDiv.addEventListener("click", (e) => {
    if (e.target.tagName === "IMG"){
      const img = e.target;
      favouritesDiv.removeChild(img);
      picsDiv.appendChild(img);
      img.style.border = "";
      img.dataset.selected = "false";
      selectedCount--;
      logAction(`Reverted ${img.src} back to the main list`);
      updateCounter();
    }
  });

  updateCounter();
});
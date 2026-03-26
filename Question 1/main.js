document.addEventListener("DOMContentLoaded", () => {
  const expected = document.getElementById("expected");
  const actual = document.getElementById("actual");
  const compareBtn = document.getElementById("compare-btn");
  const clearBtn = document.getElementById("clear-btn");
  const resultArea = document.getElementById("result");
  
  /*Clears previous results*/

  function clearResults() {
    resultArea.innerHTML = "";
    resultArea.className = "";
  }

  /*The Compare function*/

  compareBtn.addEventListener("click", () => {
    clearResults();

    const expectedLines = expected.value.trim().split("\n");
    const actualLines = actual.value.trim().split("\n");

    /*Passing through validation checks to ensure both are empty*/

    if (!expected.value.trim() || !actual.value.trim()) {
      const li = document.createElement("li");
      li.textContent = "Please enter text on both areas";
      resultArea.appendChild(li);
      resultArea.className = "change";
      return;
    }

    let differences = [];
    const minLength = Math.min(expectedLines.length, actualLines.length);

    /*Comparing line by line */

    for (let i = 0; i < minLength; i++) {
      if (expectedLines[i] !== actualLines[i]) {
        differences.push(`Line ${i + 1}:\n< ${expectedLines[i]}\n> ${actualLines[i]}`);
      }
    }

    /*Checking the length difference */

    if (expectedLines.length !== actualLines.length) {
      differences.push(`Lengths differ: <${expectedLines.length}, > ${actualLines.length}`);
    }

    /*Displaying the results */

    if (differences.length > 0) {
      resultArea.className = "change";
      const header = document.createElement("li");
      header.textContent = "The texts are different";
      resultArea.appendChild(header);

      differences.forEach(diff => {
        const li = document.createElement("li");
        li.textContent = diff;
        resultArea.appendChild(li);
      });
    }
    else{
      resultArea.className = "nochange";
      const li = document.createElement("li");
      li.textContent = "No differences have been found";
      resultArea.appendChild(li);
    }
  });
  
  /*The Clear button*/

  clearBtn.addEventListener("click", () => {
    expected.value = "";
    actual.value = "";
    clearResults();
  });
});
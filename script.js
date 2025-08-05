const DATABASE_URL = "https://force-analytics-default-rtdb.firebaseio.com/"; // Replace with your actual URL

const treeContainer = document.getElementById("tree-view");

function createNode(key, value) {
  const node = document.createElement("div");
  node.className = "node";

  const label = document.createElement("div");
  label.className = "node-label";

  if (typeof value === "object" && value !== null) {
    label.textContent = key;
    label.classList.add("expandable");

    const childrenContainer = document.createElement("div");
    childrenContainer.className = "children";

    for (const childKey in value) {
      const childNode = createNode(childKey, value[childKey]);
      childrenContainer.appendChild(childNode);
    }

    node.appendChild(label);
    node.appendChild(childrenContainer);

    label.addEventListener("click", (e) => {
      e.stopPropagation();
      const parentNode = e.currentTarget.parentNode;
      parentNode.classList.toggle("expanded");
    });
  } else {
    label.textContent = `${key}: ${JSON.stringify(value)}`;
    node.appendChild(label);
  }

  return node;
}

function renderData(data) {
  treeContainer.innerHTML = "";
  for (const key in data) {
    const node = createNode(key, data[key]);
    treeContainer.appendChild(node);
  }
}

var myDataRef = new Firebase('https://force-analytics-default-rtdb.firebaseio.com/');
myDataRef.on('value', function(snapshot) {
            renderData(snapshot.val());
});
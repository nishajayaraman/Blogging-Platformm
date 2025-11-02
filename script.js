function addBlog() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  if (title.trim() === "" || content.trim() === "") {
    alert("Please enter both title and content!");
    return;
  }

  const blogDiv = document.createElement("div");
  blogDiv.classList.add("blog-post");

  blogDiv.innerHTML = `
    <h3 contenteditable="false">${title}</h3>
    <p contenteditable="false">${content}</p>
    <div class="blog-actions">
      <button onclick="editBlog(this)">✏ Edit</button>
      <button onclick="deleteBlog(this)">🗑 Delete</button>
      <button onclick="likeBlog(this)">❤ Like (<span>0</span>)</button>
    </div>
  `;

  document.getElementById("blog-list").prepend(blogDiv);

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
}

// 🗑 Delete Blog
function deleteBlog(btn) {
  btn.parentElement.parentElement.remove();
}

// ✏ Edit Blog
function editBlog(btn) {
  const post = btn.parentElement.parentElement;
  const title = post.querySelector("h3");
  const content = post.querySelector("p");

  if (btn.textContent.includes("Edit")) {
    title.contentEditable = true;
    content.contentEditable = true;
    btn.textContent = "💾 Save";
  } else {
    title.contentEditable = false;
    content.contentEditable = false;
    btn.textContent = "✏ Edit";
  }
}

// ❤ Like Button
function likeBlog(btn) {
  const countSpan = btn.querySelector("span");
  let count = parseInt(countSpan.textContent);
  count++;
  countSpan.textContent = count;
}

// 🌙 Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") 
    ? "☀ Light Mode" 
    : "🌙 Dark Mode";
});
let ideas = [];

document.getElementById("ideaForm").onsubmit = function(e) {
  e.preventDefault();

  const idea = {
    title: title.value,
    desc: desc.value,
    type: type.value,
    status: "New"
  };

  ideas.push(idea);
  showIdeas();
};

function showIdeas() {
  const box = document.getElementById("ideas");
  box.innerHTML = "";

  ideas.forEach(i => {
    box.innerHTML += `
      <div>
        <h3>${i.title}</h3>
        <p>${i.desc}</p>
        <small>${i.type} | ${i.status}</small>
        <hr>
      </div>
    `;
  });
}

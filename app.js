const steps = [
  "Acetyl-CoA + Oxaloacetate → Citrate",
  "Citrate → Isocitrate",
  "Isocitrate → α-Ketoglutarate",
  "α-Ketoglutarate → Succinyl-CoA",
  "Succinyl-CoA → Succinate",
  "Succinate → Fumarate",
  "Fumarate → Malate",
  "Malate → Oxaloacetate"
];

function startGame() {
  const game = document.getElementById('gameArea');
  game.innerHTML = "<h2>Drag & Arrange Steps</h2>";
  shuffle([...steps]).forEach(step => {
    const div = document.createElement('div');
    div.className='card';
    div.draggable=true;
    div.innerText=step;
    div.ondragstart = e => e.dataTransfer.setData('text', step);
    game.appendChild(div);
  });
}

function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()* (i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; }

function startQuiz(){
  const q = document.getElementById('gameArea');
  let score = 0;
  let index = 0;

  function ask(){
    q.innerHTML = "<h2>Quiz Mode</h2>";
    const question = steps[index];
    q.innerHTML += "<p>What comes next?</p>";
    q.innerHTML += "<p><b>" + question + "</b></p>";

    const options = shuffle([...steps]).slice(0,3);
    options.push(steps[index+1] || steps[0]);
    shuffle(options);

    options.forEach(opt=>{
      const btn = document.createElement('button');
      btn.className='btn';
      btn.innerText = opt;
      btn.onclick = ()=>{
        if(opt === (steps[index+1] || steps[0])) score++;
        index++;
        if(index >= steps.length-1){
          q.innerHTML = "<h2>Quiz Completed!</h2><p>Score: " + score + "</p>";
        } else ask();
      }
      q.appendChild(btn);
    });
  }

  ask();
}

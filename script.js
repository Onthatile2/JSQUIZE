var quiz = {
  data: [
    {
      q: "What is the standard distance between the target and archer in Olympics?",
      o: ["50 meters", "70 meters", "100 meters", "120 meters"],
      a: 1
    },
    {
      q: "Which is the highest number on a standard roulette wheel?",
      o: ["22", "24", "32", "36"],
      a: 3
    },
    {
      q: "How much wood could a woodchuck chuck if a woodchuck would chuck wood?",
      o: ["400 pounds", "550 pounds", "700 pounds", "750 pounds"],
      a: 2
    },
    {
      q: "Which is the seventh planet from the sun?",
      o: ["Uranus", "Earth", "Pluto", "Mars"],
      a: 0
    },
    {
      q: "Which is the largest ocean on Earth?",
      o: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
      a: 3
    }
  ],

  // current question index
  now: 0,

  // HTML elements
  hWrap: null,
  hQn: null,
  hAns: null,

  init: function () {
    this.hWrap = document.getElementById("quizWrap");

    // Create question container
    this.hQn = document.createElement("div");
    this.hQn.id = "quizQn";
    this.hWrap.appendChild(this.hQn);

    // Create answer container
    this.hAns = document.createElement("div");
    this.hAns.id = "quizAns";
    this.hWrap.appendChild(this.hAns);

    this.draw();
  },

  draw: function () {
    this.hQn.innerHTML = this.data[this.now].q;

    this.hAns.innerHTML = "";
    for (let i in this.data[this.now].o) {
      let radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "quiz";
      radio.id = "quizo" + i;

      let label = document.createElement("label");
      label.innerHTML = this.data[this.now].o[i];
      label.setAttribute("for", "quizo" + i);

      label.addEventListener("click", () => this.select(label, i));

      this.hAns.appendChild(radio);
      this.hAns.appendChild(label);
    }
  },

  select: function (label, choice) {
    let correct = this.data[this.now].a;

    // disable all labels
    let allLabels = this.hAns.querySelectorAll("label");
    allLabels.forEach(l => {
      l.removeEventListener("click", () => {});
      l.classList.add("disabled");
    });

    // mark correct and incorrect
    if (choice == correct) {
      label.classList.add("correct");
    } else {
      label.classList.add("wrong");
      // highlight correct one
      this.hAns.querySelectorAll("label")[correct].classList.add("correct");
    }

    // wait a bit, then show next question or end
    setTimeout(() => {
      this.now++;
      if (this.now < this.data.length) {
        this.draw();
      } else {
        this.hQn.innerHTML = "You have completed the quiz!";
        this.hAns.innerHTML = "";
      }
    }, 1000);
  }
};

// Initialize quiz when page loads
window.addEventListener("load", () => quiz.init());
  

    var progressBar = document.getElementById("progressBar");
    var indicator = document.getElementById("questionIndicator");
    var currentQuestionDisplay = document.getElementById("current-question");
    var examCard = document.getElementById("examCard");
    var resultCard = document.getElementById("resultCard");
    var scoreText = document.getElementById("scoreText");
    var prevBtn = document.getElementById("prevBtn");
    var nextBtn = document.getElementById("nextBtn");
    var markBtn = document.getElementById("markBtn");
    var markedSection = document.getElementById("markedSection");
    var markedList = document.getElementById("markedList");

    // ============ Questions ============
    var ques = document.querySelectorAll(".question");

    // hide all questions 
    for (var i = 0; i < ques.length; i++) {
      ques[i].style.display = "none";
    }

    
    var order = [];
    for (var i = 0; i < ques.length; i++) {
      order.push(i);
    }

    
    for (var i = order.length - 1; i > 0; i--) {
      var randomIndex = Math.floor(Math.random() * (i + 1));
      var temp = order[i];
      order[i] = order[randomIndex];
      order[randomIndex] = temp;
    }

    var currentIndex = 0;
    var markedIndexes = []; 

    ques[order[currentIndex]].style.display = "block";
    updateProgress();

    
    function updateProgress() {
      var progress = ((currentIndex + 1) / ques.length) * 100;
      progressBar.style.width = progress + "%";
      indicator.textContent = "Question " + (currentIndex + 1) + " of " + ques.length;
      currentQuestionDisplay.textContent = (currentIndex + 1) + " / " + ques.length;
      updateMarkBtn();
    }

    // ============ Mark Button  ============
    function updateMarkBtn() {
      var qIndex = order[currentIndex];
      var isMarked = false;

      for (var i = 0; i < markedIndexes.length; i++) {
        if (markedIndexes[i] === qIndex) {
          isMarked = true;
          break;
        }
      }

      if (isMarked) {
        markBtn.style.borderColor = "#f59e0b";
        markBtn.style.backgroundColor = "#fef3c7";
        markBtn.style.color = "#b45309";
      } else {
        markBtn.style.borderColor = "";
        markBtn.style.backgroundColor = "";
        markBtn.style.color = "#ca8a04";
      }
    }

    
    markBtn.addEventListener("click", function () {
      var qIndex = order[currentIndex];
      var alreadyMarked = false;
      var foundAt = -1;

      for (var i = 0; i < markedIndexes.length; i++) {
        if (markedIndexes[i] === qIndex) {
          alreadyMarked = true;
          foundAt = i;
          break;
        }
      }

      if (alreadyMarked) {
        // remove from marked (Day 2 - splice)
        markedIndexes.splice(foundAt, 1);
      } else {
        // add to marked (Day 1 - push)
        markedIndexes.push(qIndex);
      }

      updateMarkBtn();
      renderMarkedList();
    });

   
    function renderMarkedList() {
      
      markedList.textContent = "";

      if (markedIndexes.length === 0) {
        markedSection.style.display = "none";
        return;
      }

      markedSection.style.display = "block";

      for (var i = 0; i < markedIndexes.length; i++) {
        var qIndex = markedIndexes[i];
        var questionText = ques[qIndex].querySelector("h2").textContent.trim();

        
        var item = document.createElement("div");
        item.textContent = "Q" + (qIndex + 1) + ": " + questionText;
        item.style.cursor = "pointer";
        item.style.padding = "8px";
        item.style.borderRadius = "8px";
        item.style.backgroundColor = "#fef3c7";
        item.style.color = "#92400e";
        item.style.fontSize = "13px";
        item.style.borderLeft = "3px solid #f59e0b";

        
        item.addEventListener("click", goToMarked(qIndex));

        markedList.append(item);
      }
    }

    function goToMarked(qIndex) {
      return function () {
       
        for (var i = 0; i < order.length; i++) {
          if (order[i] === qIndex) {
            ques[order[currentIndex]].style.display = "none";
            currentIndex = i;
            ques[order[currentIndex]].style.display = "block";
            updateProgress();
            break;
          }
        }
      };
    }

   
    nextBtn.addEventListener("click", function () {
      ques[order[currentIndex]].style.display = "none";
      currentIndex++;

      if (currentIndex < ques.length) {
        ques[order[currentIndex]].style.display = "block";
        updateProgress();
      } else {
        showResult();
      }
    });

    prevBtn.addEventListener("click", function () {
      if (currentIndex === 0) return;
      ques[order[currentIndex]].style.display = "none";
      currentIndex--;
      ques[order[currentIndex]].style.display = "block";
      updateProgress();
    });

    // ============ Timer ============
    var totalSeconds = 30 * 60;

    
    function addZero(num) {
      if (num < 10) {
        return "0" + num;
      }
      return String(num);
    }

    function updateTimerDisplay() {
      var m = Math.floor(totalSeconds / 60);
      var s = totalSeconds % 60;

      document.getElementById("minutes").textContent = addZero(m);
      document.getElementById("seconds").textContent = addZero(s);
    }

    updateTimerDisplay();

    var timerInterval = setInterval(function () {
      if (totalSeconds <= 0) {
        clearInterval(timerInterval);
        showResult();
        return;
      }
      totalSeconds--;
      updateTimerDisplay();
    }, 1000);

    // ============ Show Result ============
    function showResult() {
      clearInterval(timerInterval);

      var answers = document.querySelectorAll("input[type=radio]:checked");
      var score = 0;

      
      answers.forEach(function (answer) {
        if (answer.dataset.correct === "true") {
          score++;
        }
      });

      
      examCard.style.display = "none";
      markedSection.style.display = "none";
      resultCard.style.display = "block";
      scoreText.textContent = score + " / " + ques.length;
    }






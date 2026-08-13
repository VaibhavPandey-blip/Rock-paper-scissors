let score = JSON.parse(localStorage.getItem('score')) || {
      
      wins: 0,
      losses: 0,
      ties: 0

    };

      updateScoreElement();

      let isAutoPlaying = false;
      let intervalId;

      // const autoPlay = () => {
        //};

      function autoPlay() {

        if(!isAutoPlaying) {
          intervalId = setInterval(() => {
          const playerMove = pickComputerMove();
          playGame(playerMove);

        }, 1000);

        isAutoPlaying = true;
        } else {
          clearInterval(intervalId);
          isAutoPlaying = false;

        }
        
      }

    document.querySelector('.js-rock-button')
      .addEventListener('click', () => {
        playGame('rock');
      });

    document.querySelector('.js-paper-button')
      .addEventListener('click', () => {
        playGame('paper');
      });
      
    document.querySelector('.js-scissors-button')
      .addEventListener('click', () => {
        playGame('scissors');
      });

    document.querySelector('.js-reset-button')
      .addEventListener('click', () => {
        score.wins = 0;
        score.losses = 0;
        score.ties = 0;
        localStorage.removeItem('score');
        updateScoreElement();
            
    });

    document.querySelector('.js-autoplay-button')
      .addEventListener('click', () => {

      autoPlay();


    });

    document.body.addEventListener('keydown', (event) => {
     if(event.key === 'r') {
      playGame('rock');
     } else if(event.key === 'p') {
      playGame('paper');
     } else if(event.key === 's') {
      playGame('scissors');
     }
    });

    



    function playGame (playMove) {
      const computerMove = pickComputerMove();

      let result = '';

      if (playMove=== 'scissors') {

        if (computerMove=== 'rock') {
        result = 'you lose';

      } else if (computerMove=== 'paper') {
        result = 'you win';

      }  else if (computerMove === 'scissors') {
        result = 'tie';
      } 


    } else if (playMove === 'paper') {

    if (computerMove === 'rock') {

      result = 'you win';

    } else if (computerMove === 'paper') {
      result = 'tie';
    } else if (computerMove === 'scissors') {
      result = 'you lose';
    }


  } else if (playMove === 'rock') {


    if (computerMove === 'rock') {

      result = 'tie';

    } else if (computerMove === 'paper') {
      result = 'you lose';
    } else if (computerMove === 'scissors') {
      result = 'you win';
    }

  }

  if (result === 'you win') {

    score.wins += 1;

  } else if (result === 'you lose') {
    score.losses += 1;
  } else if(result === 'tie') {
    score.ties +=1;
  }
    
    
    
  localStorage.setItem('score' , JSON.stringify(score));

   updateScoreElement();

   document.querySelector('.js-result').innerHTML = result;

   document.querySelector('.js-moves').innerHTML =`You <img src="rock-paper-images/${playMove}-emoji.png" alt="">
  <img src="rock-paper-images/${computerMove}-emoji.png" alt=""> Computer`;

  
    }


     function updateScoreElement () {

      document.querySelector('.js-score')
    .innerHTML =`wins: ${score.wins} , losses: ${score.losses} , ties: ${score.ties}`;

     }

    

    function pickComputerMove () {

       const randoMnumber = Math.random();

      let computerMove = '';

      if (randoMnumber>=0 && randoMnumber < 1/3) {

       computerMove = 'rock';
    } else if (randoMnumber >= 1/3 && randoMnumber < 2/3) {
       computerMove = 'paper';
    } else if (randoMnumber >= 2/3 && randoMnumber < 1) {
       computerMove ='scissors';
    }

    return computerMove;


    
   }
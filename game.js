// Array of button colors
var buttonColours = ["red", "blue", "green", "yellow"];

// Game patterns
var gamePattern = [];
var userClickedPattern = [];

// Track game state
var started = false;
var level = 0;

// Start the game on first keypress
$(document).on("keydown", function() {
  if (!started) {
    $("#level-title").text("Level " + level);
    nextSequence();
    started = true;
  }
});

// Handle button clicks
$(".btn").on("click", function() {
  var userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);

  // Animate and play sound
  animatePress(userChosenColour);
  playSound(userChosenColour);

  // Check user's answer
  checkAnswer(userClickedPattern.length - 1);
});

// Generate next color sequence
function nextSequence() {
  userClickedPattern = []; // reset for new level
  level++;
  $("#level-title").text("Level " + level);

  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColours[randomNumber];
  gamePattern.push(randomChosenColour);

  // Flash button and play sound
  $("#" + randomChosenColour).fadeOut(100).fadeIn(100);
  playSound(randomChosenColour);

  console.log("Game pattern:", gamePattern);
}

// Play sound for a given color
function playSound(name) {
  var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}

// Animate button press
function animatePress(currentColour) {
  $("#" + currentColour).addClass("pressed");
  setTimeout(function() {
    $("#" + currentColour).removeClass("pressed");
  }, 100);
}

// Check user's answer
function checkAnswer(currentLevel) {
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
    // Correct so far
    if (userClickedPattern.length === gamePattern.length) {
      // Full sequence correct → next level after delay
      setTimeout(function() {
        nextSequence();
      }, 1000);
    }
  } else {
    // Wrong answer
    playSound("wrong"); // optional: add a "wrong.mp3"
    $("body").addClass("game-over");
    $("#level-title").text("Game Over! Press Any Key to Restart");

    setTimeout(function() {
      $("body").removeClass("game-over");
    }, 200);

    startOver();
  }
}

// Reset game
function startOver() {
  level = 0;
  gamePattern = [];
  started = false;
}

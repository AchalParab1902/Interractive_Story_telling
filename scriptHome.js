function startStory(choice) {
   
    window.location.href = choice + ".html"; // will open Friendship.html, Kindness.html, etc.
}


document.getElementById("friendship_story").addEventListener("click", function() {
    startStory("Friendship");
});

document.getElementById("Kindness_Story").addEventListener("click", function() {
    startStory("Kindness");
});
document.getElementById("Courage_Story").addEventListener("click", function() {
    startStory("Courage");
});

document.getElementById("adventure_Story").addEventListener("click", function() {
    startStory("adventure");
});

document.getElementById("imagination_Story").addEventListener("click", function() {
    startStory("imagination");
});
document.getElementById("closeBtn").addEventListener("click", function() {
            window.location.href = "index.html"; // Change to your home page path
        });

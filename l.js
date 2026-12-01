function showProfile() {

    let name = "Teti";
    let myScore = 265;
    let highScore = 475;
    let bonus = null;
    let team;


    let isTopScore = myScore == highScore;

    let rank;
    if (myScore >= 250) {
        rank = "Gold";
    } else if (myScore >= 150) {
        rank = "silver";
    }
    else if (myScore >= 100) {
        rank = "bronze";
    }
    else {
        rank = "poop";
    }

    let hour = new Date().getHours();
    let greeting; 
    if (hour < 12) {
        greeting = "Good Morning!";
    } else if (hour < 17) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }

    let stars = "";
    let count = 0;
    while (count < 5) {
        stars = stars + "*  ";
        count = count + 1;
    }

    document.getElementById("name").innerHTML = name;
    document.getElementById("score").innerHTML = myScore + " out of " + highScore;
    document.getElementById("record").innerHTML = isTopScore;
    document.getElementById("rank").innerHTML = rank;
    document.getElementById("greeting").innerHTML = greeting;
    document.getElementById("stars").innerHTML = stars;
    document.getElementById("bonus").innerHTML = bonus;
    document.getElementById("team").innerHTML = team;
    
}
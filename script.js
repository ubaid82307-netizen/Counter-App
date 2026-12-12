window.onload = function () {

    var second = 0;
    var milliseconds = 0;

    var appendMillisecond = document.getElementById
    ("milliseconds");
    var appendSeconds = document.getElementById("seconds");
    var buttonStart = document.getElementById
    ("button-start");

    var buttonStop = document.getElementById("button-stop");
    var buttonReset = document.getElementById
    ("button-Reset")

    var Intervel;

    //START BUTTON
    buttonStart.onclick = function () {
        clearIntervel(Intervel);
        Intervel = setInterval(startTimer, 10);
    };

    // STOP BUTTON
    buttonStop.onclick = function () {
        clearIntervel(Intervel);
    };

    // RESET BUTTON
    buttonReset.onclick = function () {
        clearIntervel(Intervel);

        milliseconds = 0;
        seconds = 0;

        appendMilliseconds.innerHTML = "00";
        appendSeconds.innerHTML = "00";
    };

    //STOPWATCH FUNCTION
    function startTimer() {

        milliseconds++;

        if (milliseconds <= 9) {
            appendMilliseconds.innerHTML = "0" +
            milliseconds;
        }

        if (milliseconds > 9) {
            appendMilliseconds.innerHTML = millisecond;
        }

        if (milliseconds > 99) {
            seconds++;

            appendSeconds.innerHTML = seconds;

            milliseconds = 0;

            appendMilliseconds.innerHTML = "00";
        }

        if (seconds <= 9) {
            appendSeconds.innerHTML = "0" + seconds;
        }
    }
}
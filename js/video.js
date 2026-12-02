const video = document.querySelector("#player1");

window.addEventListener("load", function() {
	console.log("Good job opening the window");
	video.autoplay = false;
	console.log("Auto play is set to " + video.autoplay);
	video.loop = false;
	console.log("Loop is set to " + video.loop);
});

// Play Video
document.querySelector("#play").addEventListener("click", function() {
 	console.log("Play Video");
	video.play();
	document.querySelector("#volume").innerHTML = video.volume * 100 + "%";
});

// Pause Video
document.querySelector("#pause").addEventListener("click", function(){
	console.log("Pause Video");
	video.pause();
})

// Slow Video
document.querySelector("#slower").addEventListener("click", function(){
	console.log("Slow down video");
	video.playbackRate = video.playbackRate * 0.9;
	console.log("Video speed is " + video.playbackRate);
});

// Speed Up Video
document.querySelector("#faster").addEventListener("click", function(){
	console.log("Speed up video");
	video.playbackRate = video.playbackRate / 0.9;
	console.log("Video speed is " + video.playbackRate);
});

// Skip Video
document.querySelector("#skip").addEventListener("click", function(){
	console.log("Skip ahead");
	if (video.currentTime + 10 >= video.duration) {
		video.currentTime = 0;
	} else {
		video.currentTime += 10;
	}
	console.log("Video current time is " + video.currentTime);
});

// Mute Video
document.querySelector("#mute").addEventListener("click", function(){
	console.log("Mute video");
	if (video.muted == false) {
		video.muted = true;
		document.querySelector("#mute").innerHTML = "Unmute";
	} else {
		video.muted = false;
		document.querySelector("#mute").innerHTML = "Mute";
	}
});

// Volume
document.querySelector("#slider").addEventListener("input", function(){
	video.volume = document.querySelector("#slider").value / 100;
	document.querySelector("#volume").innerHTML = video.volume * 100 + "%";
	console.log("The current value is " + document.querySelector("#slider").value);
});

// Old School
document.querySelector("#vintage").addEventListener("click", function(){
	video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function(){
	video.classList.remove("oldSchool");
});
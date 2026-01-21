
function handleNoClick() {
    const noButton = document.querySelector(".No-button");
    const yesButton = document.querySelector(".yes-button");
    noButton.textContent = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window 
                                .getComputedStyle(yesButton)
                                .fontSize);
    yesButton.style.fontSize = '${currentSize * 1.5}px';
}
	
	function goToYes() {
    window.location.href = "yes.html";
  
}
const textToType = "Aleesya Azhariyah!";
const textElement = document.getElementById('typing-text');
const typingSpeed = 75; 
let charIndex = 0;

function typeWriter() {
    if (charIndex < textToType.length) {
        textElement.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, typingSpeed);
    }
}

typeWriter();

document.getElementById("btndownload").addEventListener("click", function() {
  const link = document.createElement("a");
  link.href = "files/CV.pdf";  
  link.download = "Aleesya_Azhar_Resume.pdf";  
  link.click();
});

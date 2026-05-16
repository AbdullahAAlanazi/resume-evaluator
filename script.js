const form = document.getElementById("resume-form");

form.addEventListener("submit", function(event) {

  event.preventDefault();

  const jobDescription = document.getElementById("job-description").value;
  const prompt = document.getElementById("prompt").value;
  const fileInput = document.getElementById("resume");
  const resultsDiv = document.getElementById("results");

  if (jobDescription === "") {
    resultsDiv.textContent = "Please enter a job description.";
    return;
  }

  if (fileInput.files.length === 0) {
    resultsDiv.textContent = "Please upload a PDF resume.";
    return;
  }

  const fileName = fileInput.files[0].name;
  resultsDiv.textContent = "Evaluating " + fileName + " against the job description... (ChatGPT integration coming in Stage 5)";

});

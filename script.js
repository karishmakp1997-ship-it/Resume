function generateResume(){
  document.getElementById("pname").innerText =
    document.getElementById("name").value;

  document.getElementById("prole").innerText =
    document.getElementById("role").value;

  document.getElementById("pskills").innerText =
    document.getElementById("skills").value;

  document.getElementById("pexp").innerText =
    document.getElementById("experience").value;

  document.getElementById("pedu").innerText =
    document.getElementById("education").value;
}

function downloadPDF(){
  const resume = document.getElementById("resume");
  html2pdf().from(resume).save("My_Resume.pdf");
}

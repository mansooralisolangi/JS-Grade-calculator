
  function grade_cal() {
    // console.log("dfd");
    let s1 = document.getElementById("sub_1").value;
    let s2 = document.getElementById("sub_2").value;
    let s3 = document.getElementById("sub_3").value;
    let s4 = document.getElementById("sub_4").value;
    let s5 = document.getElementById("sub_5").value;

    if (s1 === "" || s2 === "" || s3 === "" || s4 === "" || s5 === "") {
      alert("Enter your marks in all the fields");
      return;
    } else if (s1 > 100 || s2 > 100 || s3 > 100 || s4 > 100 || s5 > 100) {
      alert("Marks must be 100 or less");
      return;
    }
    

    let mark1 = parseFloat(s1);
    let mark2 = parseFloat(s2);
    let mark3 = parseFloat(s3);
    let mark4 = parseFloat(s4);
    let mark5 = parseFloat(s5);

    let total = mark1 + mark2 + mark3 + mark4 + mark5;
    let percentage = (total / 500) * 100;

    let grade = "";
    let status = "";

    if (percentage > 95) {
      grade = "A1";
      status = "Pass";
    }
    if (percentage > 80 && percentage < 95) {
      grade = "A";
      status = "Pass";
    }
    if (percentage > 70 && percentage < 80) {
      grade = "B";
      status = "Pass";
    }
    if (percentage > 60 && percentage < 70) {
      grade = "C";
      status = "Pass";
    }
    if (percentage < 60) {
      grade = "F";
      status = "Your Fail ! || Mahnat karo yar ";
    }

    document.getElementById("total").innerText = "Total: " + total;
    document.getElementById("show_per").innerText =
      "Percentage: " + percentage + "%";
    document.getElementById("grade").innerText = "Grade: " + grade;
    document.getElementById("passs").innerText = "Result: " + status;
  }

function grade_calculator() {
    let per = prompt("Enter your percentage here");
    per = Number(per); 
    if(isNaN(per) || per < 0 || per > 100) {
        alert("Please enter a valid percentage between 0 and 100");
        return;
    }

    let grade = "";
    let status = "";

    if(per > 95) {
        grade = "A1";
        status = "Pass";
    } else if(per > 80) {
        grade = "A";
        status = "Pass";
    } else if(per > 70) {
        grade = "B";
        status = "Pass";
    } else if(per > 60) {
        grade = "C";
        status = "Pass";
    } else {
        grade = "F";
        status = "Fail - mahnat kar prayra !";
    }

   
    document.getElementById("resultDiv").style.display = "block";
    document.getElementById("show_per").innerText = "Percentage: " + per + "%";
    document.getElementById("grade").innerText = "Grade: " + grade;
    document.getElementById("passs").innerText = "Result: " + status;
}
    

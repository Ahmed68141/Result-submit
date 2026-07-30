    let nameInput = document.querySelector(".name-div input");
    let rollnoInput = document.querySelector("#rollno-div input");
    let engInput = document.querySelector("#eng-div input");
    let urduInput = document.querySelector("#urdu-div input");
    let mathInput = document.querySelector("#math-div input");
    let scienceInput = document.querySelector("#Science-div input");
    let totalInput = document.querySelector("#total-div input");
    let submitBtn = document.querySelector("#Submit-div button");
      let deleteBtn = document.querySelector("#Delete-div button");
    let tableDiv = document.getElementById("table")
function load(){
    window.location.reload();

}
deleteBtn.addEventListener("click",load)
    function tableMaker(){

            if(nameInput.value.trim() === "" 
            || rollnoInput.value.trim() === "" 
            || engInput.value.trim() === "" 
            || urduInput.value.trim() === ""
            || mathInput.value.trim() === ""
            || scienceInput.value.trim() === ""
            || totalInput.value.trim() === ""

        ){
    alert("Anything is missing")
            
        }else if ( !isNaN(nameInput.value)
        || isNaN(rollnoInput.value) 
        || isNaN(engInput.value) 
        || isNaN(urduInput.value)
        || isNaN(mathInput.value) 
        || isNaN(scienceInput.value)
        || isNaN(totalInput.value) 
    ) {
        alert("Everything except the name should be a number.");
    }else{
   let eng = Number(engInput.value);
        let urdu = Number(urduInput.value);
        let math = Number(mathInput.value);
        let science = Number(scienceInput.value);
        let userTotal = Number(totalInput.value);

        let obt = eng + urdu + math + science;
        let totalmarks = 400;

      

        let per = ((obt / totalmarks) * 100).toFixed(2);

        tableDiv.innerHTML = `
        <table border="1">
            <tr>
                <th>Naam</th>
                <th>Rollno</th>
                <th>English marks</th>
                <th>Urdu marks</th>
                <th>Math marks</th>
                <th>Science marks</th>
                <th>Total marks</th>
                <th>Percentage</th>
            </tr>
            <tr>
                <td>${nameInput.value}</td>
                <td>${rollnoInput.value}</td>
                <td>${eng}</td>
                <td>${urdu}</td>
                <td>${math}</td>
                <td>${science}</td>
                <td>${userTotal}</td>
                <td>${per}%</td>
            </tr>
        </table>`;
        }

    }
    submitBtn.addEventListener("click",tableMaker)
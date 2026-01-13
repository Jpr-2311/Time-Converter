let hoursInput = document.getElementById("hoursInput");
      let minutesInput = document.getElementById("minutesInput");
      let convertBtn = document.getElementById("convertBtn");
      let timeInSeconds = document.getElementById("timeInSeconds");
      let errorMsg = document.getElementById("errorMsg");

      convertBtn.addEventListener("click", function() {
          let hoursValue = hoursInput.value;
          let minutesValue = minutesInput.value;

          errorMsg.textContent = "";
          timeInSeconds.textContent = "";

          if (hoursValue === "" && minutesValue === "") {
              errorMsg.textContent = "Please enter hours and minutes";
          } else if (hoursValue === "") {
              errorMsg.textContent = "Please enter hours";
          } else if (minutesValue === "") {
              errorMsg.textContent = "Please enter minutes";
          } else {
              let seconds =
                  parseInt(hoursValue) * 3600 + parseInt(minutesValue) * 60;
              timeInSeconds.textContent = seconds;
          }
      });
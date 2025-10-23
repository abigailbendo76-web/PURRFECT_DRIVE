function editRow(button) {
      let row = button.closest("tr");
      let priceCell = row.cells[3]; 

      if (button.innerText === "Edit") {
        priceCell.contentEditable = "true";
        priceCell.focus();
        button.innerText = "Save";
        button.className = "save";
      } else {
        priceCell.contentEditable = "false";
        button.innerText = "Edit";
        button.className = "edit";
        alert("New price saved: " + priceCell.innerText);
      }

       if (button.innerText === "Cancel") {
        priceCell.contentEditable = "true";
        button.innerText = "Cancel";
        button.className = "Cancel";
        alert("Canceled the Reservation: " );
      }
      
    }
    
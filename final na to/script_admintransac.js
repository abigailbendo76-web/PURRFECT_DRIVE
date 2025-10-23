 function toggleDropdown(containerId) {
        const container = document.getElementById(containerId);
        // I-toggle ang 'open' class
        container.classList.toggle('open');
    }

    // Function para baguhin ang status
    function changeStatus(transId, newStatus, newColor) {
        const containerId = 'statusContainer_' + transId;
        const buttonId = 'statusBtn_' + transId;
        
        const statusButton = document.getElementById(buttonId);
        const container = document.getElementById(containerId);
        
        // 1. Baguhin ang text at kulay ng button
        statusButton.textContent = newStatus.toUpperCase();
        statusButton.style.backgroundColor = newColor;
        
        // 2. Itago ang dropdown
        container.classList.remove('open');
        
        // 3. Opsyonal: Dito mo ilalagay ang AJAX call para i-update ang database
        console.log("Trans.ID " + transId + ": Status updated to " + newStatus);
    }

    // Itago ang dropdown kapag nag-click sa labas ng button
    document.addEventListener('click', function(event) {
        // Hanapin ang lahat ng dropdown containers
        document.querySelectorAll('.status-dropdown-container').forEach(container => {
            // Kung ang click ay HINDI nasa loob ng container, itago ang dropdown
            if (!container.contains(event.target) && container.classList.contains('open')) {
                container.classList.remove('open');
            }
        });
    });
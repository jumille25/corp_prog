document.getElementById(registrationForm).addEventListener("submit", function (e) {
    e.preventDefault(); //prevent form default 

        //get form values
        const firstName = document.getElementById("firstName").value.trim();
        const middleName = document.getElementById("middleName").value.trim();
        const lastName = document.getElementById("lastName").value.trim();
        const email = document.getElementById("email").value.trim();
        const contactNo = document.getElementById("contactNo").value.trim();
        const batch = document.getElementById("batch").value.trim();
        const idNo = document.getElementById("idNo").value.trim();
        const tech = document.getElementById("tech").value.trim();



            //regex pattern
            const nameRegex = /^[A-Za-z\s]+$/;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const contactRegex = /^\d{10,15}$/; //allows 10 to 15 digits
            const batchRegex = /^[A-Za-z0-9\s\-]+$/;
            const idNoRegex =  /^[A-Za-z0-9\-]+$/;

                    //validation checks
                    if (!nameRegex.test(firstName)) {
                        alert("First Name must contain only letters and spaces.");
                        return;
                    }

                    if (!nameRegex.test(middleName)) {
                        alert("Middle name must contain only letters and spaces.");
                        return;
                    }
                    if (!nameRegex.test(lastName)) {
                        alert("Last name must contain only letters and spaces.");
                        return;
                    }

                    if (!emailRegex.test(email)) {
                         alert("Invalid email format.");
                         return;
                    }
                    
                    if (!contactRegex.text(contactNo)) {
                        alert("Contact no. must be 11 digits.");
                        return;
                    }

                    if (!batchRegex.test(batch)) {
                        alert("Batch must contain only letters, numbers, spaces, and hypens.");
                        return;
                    }

                    if (!idNoRegex.test(idNo)) {
                        alert("ID No. must contain only letters, numbers, hypens.");
                        return;
                    }

                    if (tech === " ") {
                        alert("Please select a technology.");
                        return;
                    }

                    //if all validations pass
                    alert("Forms submitted successfully!");
                    this.submit(); //optionally, allwo submission
                    
});
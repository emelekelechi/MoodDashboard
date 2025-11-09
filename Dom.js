        
        // Styling the box container
        let wholeBody = document.getElementById("body");
            wholeBody.style.color = "black";
            wholeBody.style.width = "363px";
            wholeBody.style.marginLeft = "2px";
            wholeBody.style.marginTop = "15px"
            wholeBody.style.height = "auto";
            wholeBody.style.boxShadow = "0px 2px 4px 2px grey";
    
        // Styling and positioning my image
        let img = document.getElementById("image");
            img.style.marginLeft = "25%";
            img.style.marginTop = "20px";

        //styling my H1
        let header = document.querySelector("h1");
            header.style.textAlign = "Center";
            header.style.fontFamily = "arial";
            header.style.marginTop = "0px";

        //styling my input
        let enterInput = document.querySelector("input");
            enterInput.style.border = "1px solid grey";
            enterInput.style.borderRadius = "3px";
            enterInput.style.marginLeft = "14%";
            enterInput.style.boxShadow = "0px 2px 4px 2px green";
            enterInput.style.padding = "9px";

        // styling the submit button
        let s_btn = document.getElementById("myButton");
        s_btn.style.padding = "9px";
        s_btn.style.boxShadow = "0px 2px 4px 2px grey";
        s_btn.style.border = "1px solid grey";
        s_btn.style.borderRadius = "3px";
        s_btn.style.marginLeft = "-4";
        s_btn.style.color = "white";
        s_btn.style.fontWeight = "bolder";
        s_btn.style.backgroundColor = "green";


        //Getting greetings from the input box
        const input= inputName= document.getElementById("name");
        const btn= inputName= document.getElementById("myButton");
        const output = document.getElementById("myName");

        btn.addEventListener('click', ()=>{
            const value = input.value;
            if(value.trim() !== ""){
                output.textContent = `Hello,  ${value}!`;
                input.value = "";
                output.style.color= "green";
                output.style.fontSize= "26px";
                output.style.marginTop= "12px";

            }
        });

        // styling the output
        let outerInput = document.getElementById("myName");
            outerInput.style.fontSize = "24px";
            outerInput.style.fontWeight = "bolder";
            outerInput.style.fontFamily = "arial";
            outerInput.style.textAlign = "center";
            outerInput.style.marginTop = "10px";

        // style h3 for mood dashboard intro
        let moodTitle = document.querySelector("h3");
            moodTitle.style.textAlign = "center";
            moodTitle.style.fontFamily = "arial";
            moodTitle.style.fontWeight = "bolder";

        //styling my moodBox
        let moodDashboardBox = document.getElementById("myMood");
            moodDashboardBox.style.height = "80px";
            moodDashboardBox.style.width = "100px"
            moodDashboardBox.style.marginLeft = "35%";
            moodDashboardBox.style.backgroundColor = "green";
            moodDashboardBox.style.borderRadius = "2px";
            moodDashboardBox.style.border = "2px solid yellow"; 
            
            
          // styling of growing button
        let btnGrowShrinkMood = document.getElementById("growBtn");
            btnGrowShrinkMood.style.marginLeft = "33%";
            btnGrowShrinkMood.style.marginBottom = "15px";
            btnGrowShrinkMood.style.marginTop = "10px";
            btnGrowShrinkMood.style.padding = "9px";
            btnGrowShrinkMood.style.boxShadow = "0px 2px 4px 2px grey";
            btnGrowShrinkMood.style.border = "1px solid grey";
            btnGrowShrinkMood.style.borderRadius = "3px";
            btnGrowShrinkMood.style.color = "white";
            btnGrowShrinkMood.style.fontWeight = "bolder";
            btnGrowShrinkMood.style.backgroundColor = "green"; 
            
        // styling of shrinking button
        let shrinkingBtn = document.getElementById("shrinkBtn");
            shrinkingBtn.style.marginLeft = "5px";
            shrinkingBtn.style.marginBottom = "15px";
            shrinkingBtn.style.marginTop = "10px";
            shrinkingBtn.style.padding = "9px";
            shrinkingBtn.style.boxShadow = "0px 2px 4px 2px grey";
            shrinkingBtn.style.border = "1px solid grey";
            shrinkingBtn.style.borderRadius = "3px";
            shrinkingBtn.style.color = "white";
            shrinkingBtn.style.fontWeight = "bolder";
            shrinkingBtn.style.backgroundColor = "green"; 



        // programming for growing and shrinking of the mood Dashboard
        let moodBox = document.getElementById("myMood");
        let growButton = document.getElementById("growBtn");
        let shrinkButton = document.getElementById("shrinkBtn");
        let growSize = 100;

        growButton.addEventListener('click', ()=>{
            growSize += 10; 
            moodBox.style.width=   `${growSize}px`;
            moodBox.style.height= `${growSize}px`;
        });

        shrinkButton.addEventListener('click', ()=>{
            growSize -= 10; 
            moodBox.style.width=   `${growSize}px`;
            moodBox.style.height= `${growSize}px`;
        });

      

        // Styling and programming of Day/Night or Bright/Dark mode
        let dayNightButton = document.getElementById("day_nightBtn");
        let body = document.getElementById("body");
        let darkmode = false;

        dayNightButton.style.padding = "8px";
        dayNightButton.style.marginLeft = "31%";
        dayNightButton.style.marginBottom = "10px";

        dayNightButton.addEventListener("click", ()=>{
            if (!darkmode){
                document.body.style.backgroundColor = "black";
                document.body.style.color = "white";
                dayNightButton.innerText = "Switch to Bright Mode";
                dayNightButton.style.color = "green";
                dayNightButton.style.backgroundColor = "white";
                dayNightButton.style.padding = "8px";
                dayNightButton.style.marginLeft = "31%";
                dayNightButton.style.marginBottom = "10px";

                body.style.border = "3px solid green";
                body.style.borderRadius = "3px";
                body.style.color = "white";

                darkmode = true;
            }else{
                document.body.style.backgroundColor = "white";
                document.body.style.color = "black";
                dayNightButton.innerText = "Switch to Dark Mode";
                dayNightButton.style.color = "white";
                dayNightButton.style.backgroundColor = "black";

                dayNightButton.style.padding = "8px";
                dayNightButton.style.marginLeft = "31%";
                dayNightButton.style.marginBottom = "10px";

                body.style.border = "none";
                body.style.borderRadius = "3px";
                body.style.color = "black";

                darkmode = false;
            }
        });

        // styling of the secret button
        let SecretButton = document.getElementById("Secretbtn");
        let hiddenWord = document.getElementById("hiddenWord");

        SecretButton.style.padding = "8px 17px" ;
        SecretButton.style.marginLeft = "31%";
        SecretButton.style.marginBottom = "10px";
        SecretButton.style.backgroundColor = "green";
        SecretButton.style.color = "white";
        SecretButton.style.borderRadius = "2px";
        SecretButton.style.border = "none";


        hiddenWord.style.textAlign= "center";
        hiddenWord.style.paddingBottom= "10px";
        hiddenWord.style.fontSize = "14px";
        hiddenWord.style.fontFamily = "arial";
        hiddenWord.style.fontWeight = "bold";
        hiddenWord.style.display = "none";

        //toggle between open secret word and collapsing it
        SecretButton.addEventListener("click", ()=>{
            if (hiddenWord.style.display === "none"){
                hiddenWord.style.display = "block";
                SecretButton.innerText = "Hide Secret Word..";
                SecretButton.style.backgroundColor = "orangered";
            }else{
                hiddenWord.style.display = "none";
                SecretButton.innerHTML = "Show Secret Word";
                SecretButton.style.backgroundColor = "green";
            }
        })
        
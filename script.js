



document.getElementById('resultBtn').addEventListener('click',function(){

    let dob = document.getElementById('dob').value
    if (!dob){
        document.getElementById('resultArea').innerText = 'Invalid Input'
        return 
    }

    let dateOfBirth = new Date(dob)
    let today = new Date()

    let dobYear = dateOfBirth.getFullYear()
    let dobMonth = dateOfBirth.getMonth()
    let dobDate = dateOfBirth.getDate()

    let todayYear = today.getFullYear()
    let todayMonth = today.getMonth()
    let todayDay = today.getDate()


    let age = todayYear - dobYear
    let age_month= todayMonth - dobMonth 
    
    if (todayDay < dobDate) {
      age_month -= 1
    }
    if(age_month < 0){
        age_month += 12
    }
    
    
  
    if(dobMonth > todayMonth || (dobMonth == todayMonth && todayDay < dobDate )){
        age -= 1
    } 


    document.getElementById("resultArea").innerText = "Your age:  " + age + ' years and '+ age_month+ ' months old';

})
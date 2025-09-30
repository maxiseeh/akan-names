window.onload = function() {
    var form = document.getElementById('classForm');
    var bdayInput = document.getElementById('bday');
    var results = document.getElementById('result');  // fixed ID
    var nameOut = document.getElementById('akanNameResult');  // fixed ID
    var dateOut = document.getElementById('birthdayInfo');  // fixed ID
    var guyNames = ['Kwasi', 'Kwadwo', 'Kwabena', 'Kwaku', 'Yaw', 'Kofi', 'Kwame'];
    var girlNames = ['Akosua', 'Adwoa', 'Abenaa', 'Akua', 'Yaa', 'Afua', 'Ama'];
    var weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var now = new Date();
    var todayStr = now.getFullYear() + '-' + 
                   String(now.getMonth() + 1).padStart(2, '0') + '-' + 
                   String(now.getDate()).padStart(2, '0');
    bdayInput.max = todayStr;

    function checkDate(inputDate) {
        if (!inputDate) {
            alert('Hey, pick a birthdate!');
            return false;
        }
        var date = new Date(inputDate);
        if (isNaN(date.getTime())) {
            alert('That date looks wrong. Try again.');
            return false;
        }
        if (date > now) {
            alert("Can't be born in the future, right? Pick an earlier date.");
            return false;
        }
        var month = date.getMonth() + 1;
        var day = date.getDate();
        if (month < 1 || month > 12) {
            alert('Month has to be between 1 and 12.');
            return false;
        }
        if (day < 1 || day > 31) {
            alert('Day should be 1 to 31.');
            return false;
        }
        if (date.getFullYear() < 1900) {
            alert('Pick a date from 1900 or newer, please.');
            return false;
        }
        return true;
    }

    function getWeekday(dateStr) {
        var date = new Date(dateStr);
        return date.getDay();
    }

    function pickName(dayNum, gender) {
        if (gender === 'male') {
            return guyNames[dayNum];
        } else {
            return girlNames[dayNum];
        }
    }

    form.onsubmit = function(e) {  // fixed lowercase 'onsubmit'
        e.preventDefault();
        var bday = bdayInput.value;
        var genderSel = document.querySelector('input[name="gender"]:checked');
        if (!genderSel) {
            alert('Select male or female, please.');
            return;
        }
        var gender = genderSel.value;
        if (!checkDate(bday)) {
            return;
        }
        var dayNum = getWeekday(bday);
        var dayWord = weekdays[dayNum];
        var akanName = pickName(dayNum, gender);
        var fullDate = new Date(bday);
        var dateStr = fullDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        nameOut.innerHTML = akanName;
        dateOut.innerHTML = 'Born on ' + dateStr;
        results.style.display = 'block';
        results.scrollIntoView();
    };
};